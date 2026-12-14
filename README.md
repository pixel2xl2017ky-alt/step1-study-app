# Step 1 study app

An open source study app for the USMLE Step 1 exam. It runs in any web browser, on a computer or a phone.

## What it does

- **Questions:** 277 scenario questions (patient cases and experiments), balanced across systems roughly in line with the Step 1 content outline, in tutor or timed blocks of up to 40.
  - Questions include exhibits drawn by the app where they fit: EKG rhythm strips, graphs, patient charts, lab tables and family pedigrees.
  - Some questions show a real photo (skin, blood smears, microscope slides, x-rays and scans). Every photo is openly licensed (public domain, CC0, CC BY or CC BY-SA, mostly from Wikimedia Commons) and has a credit line with the author, licence and source under it. The full list is in [images/CREDITS.md](images/CREDITS.md). Tap a photo to see it full screen.
  - Some questions have a heart or lung sound with a play button (murmurs, a third heart sound, a friction rub, wheezes, crackles and stridor). These are simulated sounds made by `tools/make_sounds.py`, not patient recordings. They are short and saved for offline use, and they sound best with headphones.
  - Each question has 6 to 7 answer choices, all plausible, with an explanation for every one, and an educational objective (the one thing to remember).
  - Answer choices are shuffled every time, so the right answer isn't always in the same spot.
  - Mark questions to come back to, cross out choices you've ruled out, open a lab values reference, and keep your own notes on any question.
  - Every question shows an ID and a "Report a problem" link.
  - **Exam simulation:** 1, 2, 4 or 7 blocks of 40 questions with 60 minutes each, like a real test day. Once a block ends you can't go back to it, a break screen tracks your 45 minutes of break time, and you see your score by block and every explanation at the end. An exam in progress survives closing the page.
  - `tools/check_questions.js` also checks exam wording rules: no "EXCEPT" or "NOT" questions, no "all of the above", and no "always" or "never" in answer choices.
  - **Difficulty:** every question is labeled easy, medium or hard, and you can build blocks by difficulty. Once 30 or more people have answered a question, its label comes from the share who got it right (70% or more is easy, under 45% is hard). Until then it's an estimate from how many reasoning steps the question needs. `node tools/check_questions.js` prints the estimated mix for each system.
  - **How others did:** after you answer, the app shows "% of users got this right" once 10 or more people have answered that question. This needs shared answer statistics to be turned on (see below).
  - **Question review flags:** the Progress tab lists questions that almost everyone gets right (95% or more), that very few get right (under 25%), or where a wrong choice is picked more often than the right one, with a link to report each one.
  - **Quick review:** 365 short recall questions from MedMCQA, kept separate from the scenario questions.
- **Flashcards:** high-yield cards with spaced repetition (cards you know come back after 1, 3, 7, 16, then 35 days).
- **Progress:** accuracy by organ system and how many cards you know well.
- **Study plan:** a week-by-week plan up to your exam date.

Progress is saved in your browser. Use **Share with classmates** at the bottom of the page to send them the link.

## Privacy

There are no accounts. Your answers, flashcards, marks and notes stay in your browser.

If shared answer statistics are turned on, the first time you answer each question the app also sends a random ID made by your browser, the question ID, the choice you picked and whether it was right. Nothing that identifies you. Answers wait on your device while you're offline and are sent later. Anyone can turn this off on the Progress tab. See `stats.js` and `supabase/setup.sql` for exactly what is sent and stored.

### Turning on shared answer statistics

Follow [docs/shared-stats-setup.md](docs/shared-stats-setup.md): make a free Supabase project, run `supabase/setup.sql`, and put the Project URL and publishable key in `config.js`. Never put a secret key in the app.

## Try it

Open the website: https://pixel2xl2017ky-alt.github.io/step1-study-app/

Or download `index.html`, `exhibits.js`, `questions-original.js`, `questions-medmcqa.js`, `config.js`, `stats.js` and the `images` and `audio` folders into the same folder and open `index.html` in your browser. There is nothing to install.

### Put it on your iPhone home screen

1. Open the website above in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.

It opens full screen like an app and works without internet after the first visit.

## Content warning

This is a prototype. The questions and 36 flashcards were written for this app and have not been reviewed by a physician or medical educator, and neither have the MedMCQA questions. Don't rely on them yet. For real practice, use the free official sample questions at usmle.org and NBME self-assessments.

## Adding questions

Questions written for this app live in `questions-original.js` and, for the growing 2,000-question bank, in `questions/bank-01.js` to `questions/bank-12.js`. `tools/topic_map.tsv` lists every planned question slot by organ system, discipline and topic, balanced to the USMLE Step 1 content outline, so new questions do not repeat a topic. The top of `questions-original.js` explains the format, and `exhibits.js` explains how to add graphs, EKG strips, patient charts and tables. Write every question in your own words, then run `node tools/check_questions.js`, which flags missing explanations, duplicates and other mistakes. You can set a question's difficulty by hand with `df:'easy'`, `'medium'` or `'hard'`; otherwise the app works it out.

## License

The app's code and the questions and flashcards written for it are released under the [MIT License](LICENSE). Content from other sources keeps its own license, listed below.

## Question sources

- **Written for this app:** 277 scenario questions in `questions-original.js` and 36 flashcards (MIT License). The question format follows the style of the big commercial question banks, but every question is written from scratch. Nothing is copied from any commercial question bank.
- **MedMCQA:** 365 basic-science questions (anatomy, physiology, biochemistry, pathology, pharmacology, microbiology, behavioral science and biostatistics) in `questions-medmcqa.js`, selected from [MedMCQA](https://medmcqa.github.io) by Pal, Umapathi and Sankarasubbu (CHIL 2022), used under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). These come from Indian medical entrance exams, so they are shorter recall questions rather than Step 1-style patient vignettes. `tools/import_medmcqa.py` rebuilds the selection from the original data, sorts each question into an organ system by keyword, and repairs words where the public MedMCQA text lost the letters "rt" (for example "ahritis" for "arthritis"). Every MedMCQA question was then checked by hand (December 2026): unclear, out-of-scope, duplicate or doubtful questions were dropped, wrong answer keys and organ-system labels were fixed, and wording and explanations were rewritten where needed. Those edits live in `tools/medmcqa_review.json`, so rebuilding keeps them. This was an AI-assisted review, not a review by a physician.

MedQA is not included because it has no clear license.

## Photo and sound sources

- **Photos** in `images/` keep their own licences, listed with author and source link in [images/CREDITS.md](images/CREDITS.md) and under each photo in the app. Photos were resized (and some cropped) to keep the app small; CC BY-SA photos stay under CC BY-SA. No images come from commercial question banks.
- **Sounds** in `audio/` are simulated with `tools/make_sounds.py` (MIT License). Run `python3 tools/make_sounds.py audio-wav` to rebuild them, then convert to MP3.
