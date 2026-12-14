# Fang Shang — Academic Portfolio (GitHub Pages)

A responsive, static academic and technical portfolio website.

## 1. Preview locally

Open `index.html` in a browser. No build tools, server, or database are required.

## 2. Personalize before publishing

Edit `assets/js/site-config.js`:

- `email`: your public contact email.
- `github`: your GitHub profile URL.
- `cv`: path to your CV PDF (for example: `assets/Fang_Shang_CV.pdf`).
- `projects.digitalHumanDemo`: Google Drive share link for the digital human demonstration.
- `projects.projectAward`: public award / official announcement link.
- `projects.voiceDemo`: voice-cloning demonstration link.
- `projects.thesis`: thesis PDF or research summary link.
- `projects.monitoringDemo`: public-opinion system operation demonstration link.

The project links are hidden until you add URLs. This avoids publishing broken placeholder links.

### Google Drive video links

1. Upload the video to Google Drive.
2. Set General access to **Anyone with the link** (Viewer), if the material is approved for public sharing.
3. Copy the share link and paste it into the matching field in `site-config.js`.
4. Test the link in a private/incognito browser window.

The website links to Drive; it does not upload or proxy the video. Visitors may be asked to open the file in Drive depending on their browser and Google account settings.

## 3. Add your CV

Place your final PDF at:

`assets/Fang_Shang_CV.pdf`

Or change the `cv` path in `site-config.js`.

## 4. Publish with GitHub Pages

1. Create a new GitHub repository named `YOUR-USERNAME.github.io`.
2. Upload all files and folders from this package to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for deployment and open `https://YOUR-USERNAME.github.io`.

GitHub Pages serves static files. This site uses HTML, CSS, and browser-side JavaScript only; it has no server-side backend.

## 5. Before making the repository public

- Confirm that all videos, screenshots, awards, and documents are approved for public sharing.
- Do not upload company source code, internal documents, client data, API keys, passwords, or confidential information.
- Check that every external link works in a private browser window.
- Add your actual GitHub username and contact email.

## Content notes

Project descriptions are intentionally limited to the contributions currently confirmed:
- Digital human: backend development, ChatGLM2-6B LoRA fine-tuning, DeepSpeed configuration, LangChain + external database memory integration, lip-animation deployment/debugging, and interactive backend functionality.
- Voice cloning: iterative model training and adjustment.
- Master's research: empirical work on test case prioritization and spectrum-based fault localization using Defects4J.
- Public opinion system: independent data-collection operation.

Please review every statement and link before publishing.
