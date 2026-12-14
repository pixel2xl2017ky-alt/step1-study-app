"""Build questions-medmcqa.js from the MedMCQA dataset.

MedMCQA (https://medmcqa.github.io) is released under the Apache License 2.0.
This script picks a small, Step 1-relevant subset and writes it as a JavaScript
file the app loads next to index.html.

Usage:
    python tools/import_medmcqa.py path/to/train.json [--count 500] [--seed 1]

The input is MedMCQA's JSON Lines file (one question per line), with fields
question, opa, opb, opc, opd, cop, exp, subject_name, topic_name, choice_type, id.
cop is 1-4 in the original release and 0-3 in the Hugging Face copy; both work.

The Hugging Face copy (openlifescienceai/medmcqa) is a Parquet file. Convert it to JSON Lines
first, or page through it with the datasets-server.huggingface.co /filter endpoint. The committed
questions-medmcqa.js was built from about 6,100 single-answer train rows fetched that way.
"""
import argparse
import os
import html
import json
import random
import re
from collections import defaultdict

# MedMCQA subject -> discipline label used in the app. Clinical subjects are left out.
SUBJECTS = {
    'Anatomy': 'Anatomy',
    'Physiology': 'Physiology',
    'Biochemistry': 'Biochemistry',
    'Pathology': 'Pathology',
    'Pharmacology': 'Pharmacology',
    'Microbiology': 'Microbiology',
    'Psychiatry': 'Behavioral science',
    'Social & Preventive Medicine': 'Biostatistics',
}

# Organ system, guessed from keywords in the topic and question. First match wins.
SYSTEMS = [
    ('Biostats & ethics', r'sensitivity|specificity|predictive value|odds ratio|relative risk|incidence|prevalence|bias|study design|cohort|case.control|confidence interval|p.value|ethic|consent'),
    ('Psychiatry', r'schizophren|depress|bipolar|anxiety|antipsychotic|antidepressant|lithium|personality disorder|psychos|delusion|hallucinat|benzodiazepine'),
    ('Cardiovascular', r'heart|cardiac|myocard|coronary|aort|arter|vein|venous|atri|ventric|valve|murmur|hypertens|angina|ecg|endocardit|pericard|digoxin|statin|antiarrhythm'),
    ('Respiratory', r'lung|pulmon|bronch|alveol|pleura|trache|larynx|asthma|copd|pneumon|tubercul|respirat|surfactant|ventilation|dead space|spirometr'),
    ('Renal', r'kidney|renal|nephr|glomerul|tubul|urin|bladder|ureter|diuretic|acid.base|acidosis|alkalosis|sodium|potassium'),
    ('Gastrointestinal', r'liver|hepat|biliar|gall|pancrea|stomach|gastr|duoden|jejun|ileum|colon|bowel|intestin|esophag|oesophag|cirrhos|jaundice|bilirubin|diarrh'),
    ('Endocrine', r'thyroid|parathyroid|adrenal|cortisol|insulin|diabet|pituitar|hypothalam|growth hormone|aldosterone|pheochromocytoma|glucagon'),
    ('Reproductive', r'ovar|uter|cervi|testi|prostat|breast|pregnan|placent|sperm|estrogen|oestrogen|progesterone|testosterone|menstru|gonad'),
    ('Neurology', r'brain|cereb|spinal|nerve|neuro|cranial|seizure|epilep|stroke|mening|parkinson|alzheimer|dementia|plexus|thalam|cortex|cortical|basal ganglia|retina|eye|ear'),
    ('Musculoskeletal', r'bone|muscle|joint|tendon|ligament|fractur|arthrit|osteo|gout|skin|derm|collagen|cartilage'),
    ('Heme & onc', r'anemi|anaemi|hemoglobin|haemoglobin|platelet|coagul|bleeding|thromb|leukemi|leukaemi|lymphoma|myeloma|blood|erythro|neutrophil|iron|b12|folate|tumou?r|cancer|carcinoma|sarcoma|oncogene|chemotherap'),
    ('Immunology', r'immun|antibod|antigen|hypersensitiv|complement|t.cell|b.cell|mhc|hla|cytokine|vaccin|transplant'),
    ('Biochem & genetics', r'enzyme|metabol|glycoly|krebs|citric acid|gluconeogen|glycogen|lipid|cholesterol|amino acid|urea cycle|vitamin|dna|rna|gene|chromosom|mutation|inherit|purine|pyrimidine'),
]
DEFAULT_SYSTEM = {
    'Anatomy': 'Musculoskeletal', 'Physiology': 'General principles', 'Biochemistry': 'Biochem & genetics',
    'Pathology': 'General principles', 'Pharmacology': 'General principles', 'Microbiology': 'Infectious disease',
    'Psychiatry': 'Psychiatry', 'Social & Preventive Medicine': 'Biostats & ethics',
}

# Question styles that don't fit a single-best-answer quiz.
SKIP = re.compile(r'all of the above|none of the above|both a and b|all except|except\b|not true|false statement|\ba\s*&\s*b\b|\(\s*[a-d]\s*\)\s*&', re.I)

# The public MedMCQA text lost every "rt" (arthritis -> ahritis, artery -> aery).
# Put it back for the common damaged words. Each entry: damaged text -> repaired text.
RT_FIXES = [
    (r'aer(?=y|ies|ial|iol|io|itis)', 'arter'), (r'impoan', 'importan'), (r'moali', 'mortali'),
    (r'\bcoex', 'cortex'), (r'coic', 'cortic'), (r'coiso', 'cortiso'), (r'hypee', 'hyperte'),
    (r'hyperoph', 'hypertroph'), (r'paicul', 'particul'), (r'paicle', 'particle'), (r'paial', 'partial'),
    (r'paicip', 'particip'), (r'\bpaner', 'partner'), (r'\baoa\b', 'aorta'), (r'\baoic', 'aortic'),
    (r'cailag', 'cartilag'), (r'veebr', 'vertebr'), (r'ceain', 'certain'), (r'ceifica', 'certifica'),
    (r'\bahri', 'arthri'), (r'poion', 'portion'), (r'\bpoal\b', 'portal'), (r'fuher', 'further'),
    (r'\bconve(?=ed|s\b|ing)', 'convert'), (r'teiary', 'tertiary'),
    (r'transpo(?=\b|er|ed|ing|ation)', 'transport'), (r'transpos\b', 'transports'), (r'\bfouh\b', 'fourth'),
    (r'propey', 'property'), (r'propei', 'properti'), (r'propoion', 'proportion'), (r'compame', 'compartme'),
    (r'\bsta(?=ed\b|ing\b)', 'start'), (r'feili', 'fertili'), (r'veical', 'vertical'),
    (r'\bshoe(?=r\b|st\b|n)', 'short'), (r'\bshone', 'shortne'), (r'\bsholy', 'shortly'), (r'repoed', 'reported'),
    (r'inseion', 'insertion'), (r'\bpubey', 'puberty'), (r'aboion', 'abortion'), (r'\bpovey', 'poverty'),
    (r'depame', 'departme'), (r'\bsuppo(?=ive|ed|ing|s?\b)', 'support'), (r'\b(child|still)?bih(s?)\b', r'\1birth\2'),
    (r'heabeat', 'heartbeat'), (r'postpaum', 'postpartum'), (r'postmoem', 'postmortem'), (r'oppouni', 'opportuni'),
    (r'aifici', 'artifici'), (r'\baicul', 'articul'), (r'nohern', 'northern'), (r'exeion', 'exertion'),
    (r'distoion', 'distortion'), (r'comfoable', 'comfortable'), (r'neveheless', 'nevertheless'),
    (r'\bviual', 'virtual'), (r'\binveed', 'inverted'), (r'\bveigo', 'vertigo'), (r'\bunfounate', 'unfortunate'),
    (r'\bfounate', 'fortunate'), (r'hypeh', 'hyperth'), (r'uicaria', 'urticaria'),
    (r'diveicul', 'diverticul'), (r'\bohop', 'orthop'), (r'\baoae\b', 'aortae'), (r'\bexeed\b', 'exerted'),
    (r'\bexpoed\b', 'exported'), (r'\bthiy\b', 'thirty'), (r'\b(?-i:pa)(?= of\b)', 'part'), (r'\bquaan\b', 'quartan'), (r'\bteian\b', 'tertian'), (r'\bexpeise', 'expertise'), (r'\bundeake', 'undertake'),
]
RT_FIXES = [(re.compile(a, re.I), b) for a, b in RT_FIXES]

def fix_rt(s):
    def sub(m, rep):
        out = m.expand(rep)
        return out[:1].upper() + out[1:] if m.group(0)[:1].isupper() else out
    for pat, rep in RT_FIXES:
        s = pat.sub(lambda m, rep=rep: sub(m, rep), s)
    return s

def clean(s):
    s = re.sub(r'(\d)\s*deg(?=\b|C\b|F\b)', '\\1°', s or '')
    s = fix_rt(re.sub(r'\s+', ' ', (s or '').replace(' ', ' ')).strip())
    return html.escape(s, quote=False)

def short_exp(s, limit=700):
    s = clean(s)
    s = re.sub(r'^(ans(wer)?[\s.:\-]*(is)?\s*[\'"(]?[a-d][\'")]?[\s.:\-]*(i\.?\s?e\.?[\s,:]*)?)', '', s, flags=re.I)
    s = re.sub(r'\s*ref[\s.:\-]+.*$', '', s, flags=re.I)  # drop textbook page references
    if len(s) > limit:
        cut = s[:limit]
        s = cut[:cut.rfind('. ') + 1] if '. ' in cut else cut + '...'
    return s

SYSTEMS = [(name, re.compile(r'\b(?:' + pat + ')')) for name, pat in SYSTEMS]

def system_for(row):
    text = ((row.get('topic_name') or '') + ' ' + row['question']).lower()
    for name, pat in SYSTEMS:
        if pat.search(text):
            return name
    return DEFAULT_SYSTEM[row['subject_name']]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('--count', type=int, default=500)
    ap.add_argument('--seed', type=int, default=1)
    ap.add_argument('--out', default='questions-medmcqa.js')
    ap.add_argument('--review', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'medmcqa_review.json'))
    args = ap.parse_args()

    pools = defaultdict(list)
    one_based = True
    with open(args.src, encoding='utf-8') as f:
        rows = [json.loads(line) for line in f if line.strip()]
    if any(r.get('cop') == 0 for r in rows):
        one_based = False
    for r in rows:
        if r.get('subject_name') not in SUBJECTS or r.get('choice_type') != 'single':
            continue
        exp = r.get('exp') or ''
        opts = [r.get(k) or '' for k in ('opa', 'opb', 'opc', 'opd')]
        if len(exp.strip()) < 80 or not all(o.strip() for o in opts) or len(set(o.strip().lower() for o in opts)) < 4:
            continue
        if SKIP.search(r['question']) or any(SKIP.search(o) for o in opts):
            continue
        if len(r['question']) < 25 or '?' in r['question'][:3]:
            continue
        # Preventive medicine is mostly public-health trivia; keep only the biostatistics and ethics questions.
        if r['subject_name'] == 'Social & Preventive Medicine' and not SYSTEMS[0][1].search((r['question'] + ' ' + (r.get('topic_name') or '')).lower()):
            continue
        pools[r['subject_name']].append(r)

    rng = random.Random(args.seed)
    per = args.count // len(SUBJECTS)
    picked = []
    for subj in SUBJECTS:
        pool = sorted(pools[subj], key=lambda r: r['id'])
        rng.shuffle(pool)
        picked += pool[:per]

    # Hand review (tools/medmcqa_review.json), keyed by MedMCQA id:
    #   {"drop": "reason"} leaves the question out;
    #   q, k (explanation), a (0-3), s (system), d (discipline) replace those fields;
    #   c is {"index": "new choice text"}; "note" is for reviewers only.
    review = {}
    if os.path.exists(args.review):
        with open(args.review, encoding='utf-8') as f:
            review = json.load(f)
    dropped = 0
    out = []
    for r in picked:
        rev = review.get(r['id'], {})
        if 'drop' in rev:
            dropped += 1
            continue
        a = r['cop'] - 1 if one_based else r['cop']
        out.append({
            'id': 'mm-' + r['id'],
            's': system_for(r),
            'd': SUBJECTS[r['subject_name']],
            'q': clean(r['question']),
            'c': [[clean(r[k]), ''] for k in ('opa', 'opb', 'opc', 'opd')],
            'a': a,
            'k': short_exp(r['exp']),
            'src': 'MedMCQA',
        })
        q = out[-1]
        for key in ('q', 'k'):
            if key in rev:
                q[key] = clean(rev[key])
        for key in ('a', 's', 'd'):
            if key in rev:
                q[key] = rev[key]
        for i, text in rev.get('c', {}).items():
            q['c'][int(i)][0] = clean(text)
        if not q['k']:
            raise SystemExit('No explanation for ' + r['id'] + '; add one in the review file or drop it.')
    with open(args.out, 'w', encoding='utf-8') as f:
        f.write('// Generated by tools/import_medmcqa.py from MedMCQA (https://medmcqa.github.io), Apache License 2.0.\n')
        f.write('// Pal, Umapathi and Sankarasubbu, "MedMCQA", CHIL 2022. Do not edit by hand.\n')
        f.write('window.MEDMCQA=')
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    counts = defaultdict(int)
    for q in out:
        counts[q['s']] += 1
    print(len(out), 'questions written to', args.out, f'({dropped} dropped in review)')
    for k, v in sorted(counts.items(), key=lambda x: -x[1]):
        print(f'  {v:4d}  {k}')

if __name__ == '__main__':
    main()
