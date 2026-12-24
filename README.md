# Gray Matter

A clean neuroscience study guide and open-source 3D human brain atlas aligned with the **2019 Irvine Brain Bee** standards (*Brain Facts*, 8th Edition, Society for Neuroscience).

**Created by Yohan Chang.**

## Features

- **18 Complete Chapters** organized across all 6 syllabus sections from *Brain Basics* to *Neuroscience in Society*, written in clear, approachable language
- **Open-Source 3D Human Brain Atlas** built from FreeSurfer's `fsaverage` subject (`aseg` segmentation and pial surfaces, 25 selectable structures with measured volumes, X-ray cortex slider, hemisphere separation, and orthogonal cutaway planes)
- **Clickable Glossary & Passage Marks** — tap underlined scientific terms for plain-English definitions, and highlight passages in any chapter (saved locally)
- **Chapter Quizzes & Mock Competition Exam** with explanations and score tracking
- **Flashcards** with flip view, keyboard shortcuts, and per-card confidence tracking
- **Personal Notes Uploader** supporting `.txt`, `.md`, `.csv`, `.json`, direct entry, search, and JSON backup export/import
- **Installable Phone App (PWA)** — works offline after first visit on iOS and Android
- **Customizable Home Page** stored strictly in `localStorage` — no accounts, logins, or external databases required

## Deploying to Vercel via GitHub

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. SPA routing is pre-configured via `vercel.json`.

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Sources & Attribution

- **Syllabus:** Society for Neuroscience *Brain Facts* (8th Edition, 2018), 2019 UC Irvine Regional Brain Bee standard.
- **3D Model:** Derived from FreeSurfer's `fsaverage` subject (`aseg` segmentation and pial surfaces). Fischl et al., *Neuron* 2002; Fischl et al., *Human Brain Mapping* 1999.
- **Anatomical Plates:** Multipolar neuron diagram by Blausen Medical (CC BY 3.0); lateral and sagittal brain illustrations from *Gray's Anatomy* (public domain), via Wikimedia Commons.
- **Reference Documentation:** OpenStax *Anatomy & Physiology 2e*, NIH/NINDS Brain Basics, and Society for Neuroscience.
