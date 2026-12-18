# MediType & Click

MediType & Click is a browser-based clinical training application for typing, keyboard practice, mouse control, and ICD-10 reference lookup. It is built by Borderless Technology for clinicians, medical coders, receptionists, and healthcare trainees.

The application is a single-page web app. The main interface and game logic live in `index.html`, while clinical datasets are loaded from the `data/` directory. Vercel serverless endpoints provide score-image upload, social-share metadata, and scheduled score cleanup.

## Main Sections

### Typing Games

Three arcade-style typing games are available:

- **MedDrop Capsules** — type falling ICD-10 codes and clinical terms before they reach the ward floor.
- **Point & Chart Defense** — lock targets with single or double clicks, then type the displayed clinical text.
- **Ambulance Dispatch Sprint** — race a rival ambulance by completing clinical dispatch terms.

The games include:

- Increasing levels and difficulty.
- Level-up banners with Continue / Stop choices.
- Session score, accuracy, streak, speed, and level summaries.
- Challenge nicknames.
- Copyable challenge text.
- Generated PNG score cards.
- Facebook sharing through the Vercel share endpoint.
- Replay from the results modal.

MedDrop advances every 20 cleared terms. Point & Chart Defense advances every 5 cleared alerts. Ambulance Dispatch uses level-based route difficulty and a rival route.

### Myanmar Keyboard Practice

The Myanmar Keyboard Practice section provides structured Pyidaungsu Unicode lessons with:

- Clinical Myanmar vocabulary and sentences.
- A physical QWERTY-to-Pyidaungsu keyboard map.
- Live keystroke recipes.
- Base characters, `ေ`, medial forms, and pat-sint (`်`) guidance.
- An interactive virtual keyboard.
- Opposite-hand Shift guidance.
- Live speed, accuracy, and missed-character feedback.

### English Keyboard Practice

The English Keyboard Practice section contains clinical lessons covering:

- Home-row foundations.
- Vital signs.
- Pharmacology dosages.
- ICD-10 codes.
- Medical abbreviations.
- Clinical progress sentences.

It includes live WPM/CPM, accuracy, lesson progress, Shift guidance, and missed-key feedback.

### Mouse Games

The Mouse Games section contains four modes:

1. **Multi-Button Target Grid** — practice left-click, right-click, and double-click accuracy.
2. **Balloon Catch** — pop rising balloons using the click shown on each balloon:
   - `1x` = single left-click
   - `2x` = double left-click
   - `R` = right-click
3. **25-Patient Roster Lookup** — scan a dense patient roster and verify requested records.
4. **Triage Drag & Drop** — sort patient cases into Urgent, Observation, and Routine bins.

Balloon Catch includes:

- A 60-second timed session.
- Level increases every 5 popped balloons.
- Slightly faster rising speed and shorter spawn intervals at higher levels.
- Score and best-streak tracking.
- A squashing balloon pop, expanding ring, and scattered color fragments.
- A level-up banner and Continue / Stop popup.
- Three misses in a level fail the level and stop the session immediately.
- A shared results and score-sharing modal.

### Clinical Reference Browser

The reference browser searches:

- WHO ICD-10 2019 leaf codes.
- Expanded clinical training terms.
- Myanmar clinical terminology.
- Clinical sentences and descriptions.

The bundled data is loaded locally from the `data/` directory.

## Session History and Sharing

The application stores staff profile data, challenge nickname, and recent session logs in browser `localStorage`.

The profile UI tracks:

- Staff ID, name, and role.
- XP earned from completed sessions.
- Recent session history.
- Session count.

The detailed results modal supports:

- Copy Challenge.
- Share Score.
- Save Score Image.
- Play Again.
- Close.

The score-image flow uploads the generated PNG to Vercel Blob, creates a public share page, and opens Facebook sharing.

## Progress Backup

The profile, XP history, and challenge nickname can be exported as a JSON backup and imported on another computer.

## Project Structure

```text
.
├── index.html
├── README.md
├── LICENSE
├── package.json
├── vercel.json
├── api/
│   ├── upload-score.js
│   ├── share-score.js
│   └── cleanup-scores.js
└── data/
    ├── who-icd10-2019.js
    ├── clinical-training.js
    └── myanmar-clinical-expanded.js
```

## Run Locally

No build step is required.

1. Keep `index.html` and the `data/` directory together.
2. Open `index.html` in a modern browser.

The main application uses Tailwind CSS and Google Fonts from CDNs, so internet access is needed for those external styles and fonts. The local clinical datasets and application logic are included in the repository.

For a local web server, any static server can be used. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it into Vercel with the **Other** framework preset.
3. Leave the build command and output directory blank.
4. Add a custom domain if required.

### Vercel Blob

Create a public Vercel Blob store and connect it to the project. Vercel adds the required server-side connection variables.

The `api/upload-score.js` endpoint uploads generated score PNGs and returns a public URL.

### Scheduled Score Cleanup

The `vercel.json` cron runs `/api/cleanup-scores` every Sunday at 00:00 UTC.

Add a `CRON_SECRET` environment variable with a random value of at least 16 characters. The cleanup endpoint removes score PNGs older than seven days.

New uploaded score images also receive a seven-day Blob TTL.

## Browser Requirements

Use a current version of Chrome, Edge, Firefox, or Safari.

Some features depend on browser APIs such as:

- `localStorage`
- Canvas image generation
- Clipboard access
- `requestAnimationFrame`
- Vercel serverless endpoints

## License

Copyright © 2026 Borderless Technology.

This project is released under the MIT License. See [LICENSE](LICENSE) for the full terms.
