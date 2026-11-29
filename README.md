# For Shanti, With Love ♥
A responsive, static birthday surprise website built with HTML, CSS and vanilla JavaScript. No build tools, backend, or database required.

## Preview locally
Open `index.html` in a browser. For a local server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Personalize before sharing
Open `js/config.js`:
- Edit `letter` and the eight `reasons`.
- Put photos in `assets/images/memories/`, then set the matching `image` paths in `memories`.
- Put an MP3 in `assets/music/`, then set `musicFile`, e.g. `assets/music/our-song.mp3`. Music never autoplays.
- Set `nextMeetingDate` to a real ISO date/time, e.g. `2027-02-14T18:00:00+05:45`. Leave it empty if you have not decided.

## Publish with GitHub Pages
1. Create a GitHub repository named `shanti-birthday`.
2. Upload/push all files and folders in this project to the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. The URL will be `https://YOUR-USERNAME.github.io/shanti-birthday/`.

No secrets or private API keys are used. The website is public if the GitHub repository and Pages site are public, so only add photos you are comfortable sharing via a link.
