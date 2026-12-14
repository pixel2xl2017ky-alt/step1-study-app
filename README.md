# Step 1 study app

An open source study app for the USMLE Step 1 exam. It runs in any web browser, on a computer or a phone.

## What it does

- **Questions:** clinical-vignette practice questions in tutor or timed blocks, with an explanation for every answer choice.
- **Flashcards:** high-yield cards with spaced repetition (cards you know come back after 1, 3, 7, 16, then 35 days).
- **Progress:** accuracy by organ system and how many cards you know well.
- **Study plan:** a week-by-week plan up to your exam date.

Progress is saved in your browser.

## Try it

Open the website: https://pixel2xl2017ky-alt.github.io/step1-study-app/

Or download `index.html` and open it in your browser. There is nothing to install.

### Put it on your iPhone home screen

1. Open the website above in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.

It opens full screen like an app and works without internet after the first visit.

## Content warning

This is a prototype. The 24 questions and 36 flashcards were written for this app and have not been reviewed by a physician or medical educator. Don't rely on them yet. For real practice, use the free official sample questions at usmle.org and NBME self-assessments.

## License

The app's code and the questions and flashcards written for it are released under the [MIT License](LICENSE). Content from other sources keeps its own license, listed below.

## Question sources

- **Written for this app:** the 24 original sample questions and 36 flashcards (MIT License).
- **MedMCQA** (coming soon): a selection of basic-science questions from [MedMCQA](https://medmcqa.github.io) by Pal, Umapathi and Sankarasubbu (CHIL 2022), used under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). These come from Indian medical entrance exams, so they are shorter recall questions rather than Step 1-style patient vignettes. `tools/import_medmcqa.py` rebuilds the selection from the original data.
