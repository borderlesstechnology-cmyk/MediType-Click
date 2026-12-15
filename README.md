MediType & Click — Clinical Typing & ICD-10 Arcade

MediType & Click is an open-source, zero-dependency clinical typing, Pyidaungsu Myanmar Unicode, and EHR mouse-precision training web application built by Borderless Technology.

Designed for doctors, nurses, medical coders, clinic receptionists, and healthcare trainees, the application runs entirely offline with local data files, local progress tracking, and CSV export.

Key Features

Typing Tutor Arcade

MedDrop Capsules: Type falling ICD-10 diagnosis codes, clinical pharmacology terms, or Myanmar Unicode medical terms before they reach the ward floor.

Point & Chart Defense: Combine single-click and double-click target locking with rapid clinical text entry under a 60-second shift timer.

Ambulance Dispatch Sprint: Race head-to-head against a Rival Ambulance across 5-term clinical dispatch legs calibrated to Intern, Nurse, or Specialist speed.

WHO ICD-10 & Clinical Reference Browser: Search the complete WHO ICD-10 Version 2019 classification (10,673 leaf codes), plus expanded common clinical terms, sentences, and 500 Myanmar Unicode terms.

English Keyboard Lab

Structured clinical lessons covering home-row foundations, vital signs, pharmacology dosages, ICD-10 codes, medical abbreviations, and clinical progress sentences with live opposite-hand Shift guidance.

Myanmar Keyboard Lab (Pyidaungsu Unicode)

Built-in physical QWERTY-to-Pyidaungsu Unicode auto-mapper (Base + ေ logical typing order, medials, and pat-sint ္), live keystroke recipes, and an interactive virtual keyboard.

Mouse Precision Drills

Multi-Button Target Grid: Left-click, right-click, and double-click accuracy training.

25-Patient Roster Lookup: Rapid Hospital Number (HN) scanning and verification.

Clinical Triage Drag & Drop: Sort patient cases into Urgent (Red), Observation (Yellow), and Routine (Green) bins.

Clinician Profile & Reporting

Local staff ID & XP tracking (localStorage), detailed post-round analytics (CPM, WPM, accuracy, missed keys), and one-click CSV session export.

Score Sharing

After each arcade round, users can upload the generated score image to Vercel Blob, open Facebook's share dialog in a new tab, and share a public page with the score image preview.

MedDrop and Ambulance Dispatch require 20 cleared terms per level. Point & Chart Defense requires 10 cleared alerts per level. At every level-up, the arcade pauses and asks whether to continue to the next level or stop and view the session score/share options. In Ambulance Dispatch, the race continues until either ambulance reaches 100%; the faster arrival determines the win, tie, or loss. The rival route takes 100 seconds, which is 40% slower than the previous 60-second route.

Challenge Score Cards

Players can enter a display nickname, copy challenge text, and generate a score card showing their score, WPM, accuracy, streak, level, and Rival Ambulance outcome.

Progress Backup / Transfer

The profile, XP history, and challenge nickname can be exported to a JSON file and imported on another computer.

Project Structure

.
├── index.html   # Main web application
├── api/
│   ├── upload-score.js # Upload generated score PNGs to Vercel Blob
│   ├── share-score.js  # Render Facebook Open Graph metadata
│   └── cleanup-scores.js # Delete score PNGs older than seven days
├── vercel.json # Weekly score cleanup schedule
├── package.json # Vercel Blob SDK dependency
├── data/
│   ├── who-icd10-2019.js       # Complete WHO ICD-10 2019 leaf-code catalog
│   ├── clinical-training.js    # Curated clinical terms, sentences, and base Myanmar terms
│   └── myanmar-clinical-expanded.js # Additional Myanmar clinical terms
├── LICENSE      # MIT License (Copyright (c) 2026 Borderless Technology)
└── README.md    # Project documentation


Quick Start & Deployment

Run Locally

No build tools, package managers, or backend servers are required. Keep the `data` folder beside `index.html`, then open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).

Deploy on Vercel

Push the repository to GitHub or run `npx vercel --prod` inside the project folder.

Import the repository in Vercel with Framework Preset set to Other and leave the build command and output directory blank.

Attach your custom domain under Project Settings → Domains.

Configure Vercel Blob

In the Vercel project, open **Storage → Create Database → Blob**, create a public Blob store, and connect it to the project.

Vercel adds the Blob connection variables to the project. Redeploy after connecting the store. The upload endpoint in `api/upload-score.js` uses the server-side connection and returns a public PNG URL.

Configure automatic score cleanup

Add a `CRON_SECRET` environment variable to the Vercel project for the Production environment. Use a random string with at least 16 characters.

The `vercel.json` cron runs `/api/cleanup-scores` every Sunday at 00:00 UTC. The endpoint deletes score PNGs older than seven days. New PNGs also receive a seven-day Blob TTL, so Vercel can remove them automatically even before the weekly cleanup runs.

License & Attribution

Copyright © 2026 Borderless Technology.

This project is open-source software released under the MIT License (see the LICENSE file for full terms). Everyone is free to use, copy, modify, merge, publish, distribute, and adapt this application for clinical, educational, or commercial needs, provided that the copyright and permission notice attributing Borderless Technology is retained in copies or substantial portions of the software.