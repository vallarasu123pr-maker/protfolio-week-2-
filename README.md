# VALLARASU S — SkillMe Week 2 Portfolio

## Run the portfolio
1. Extract this ZIP.
2. Open this folder in VS Code (the folder that contains `index.html`).
3. Open `index.html` in Chrome/Edge, or use VS Code Live Server.

No npm install or build step is required.

## Week 2 features
- Mobile-first responsive CSS and media queries.
- Mobile hamburger navigation using vanilla JavaScript and DOM events.
- Navigation closes after selecting a link, pressing Escape, clicking outside, or changing to desktop width.
- Project cards are rendered from a JavaScript array.
- Category filters: All, Web Development, Machine Learning, and IoT & AI.

## Files
- `index.html` — page structure
- `style.css` — original colour theme and responsive styles
- `script.js` — menu behaviour, project array, dynamic rendering and filters
- `images/profile.jpg` — portfolio profile image

## Push to the requested GitHub repository
Target repository:
https://github.com/vallarasu123pr-maker/protfolio-week-2-

**Important Git-folder note:** This source ZIP intentionally does not reuse the old Week 1 `.git` metadata. In the earlier Week 1 ZIP, `.git` was one folder above the website files and its `origin` pointed to `my-portfolio.git`. The Week 2 helper below creates/uses a proper clone of the exact new repository, so it avoids both the missing-`.git` and wrong-remote problems. Do not run `git push` directly from the extracted source folder.

**Recommended:** Double-click `PUSH_TO_GITHUB.bat`. It will:
1. Check whether Windows can resolve `github.com`.
2. Clone the exact repository into a sibling folder named `protfolio-week-2-github`.
3. Copy this portfolio into that clone.
4. Commit the Week 2 files and push the `main` branch.

If the repository clone already exists, the script reuses it. It does not force-push.

### If you prefer manual commands
First clone the target repository, then copy the portfolio files into the cloned folder:
```powershell
git clone https://github.com/vallarasu123pr-maker/protfolio-week-2-.git
cd protfolio-week-2-
```
Copy `index.html`, `style.css`, `script.js`, `.gitignore`, `README.md`, and the `images` folder into the cloned folder. Then run:
```powershell
git add .
git commit -m "SkillMe Week 2 - Responsive Portfolio"
git push -u origin main
```

## Important: the DNS error from the screenshot
`Could not resolve host: github.com` is a Windows network/DNS problem, not an HTML/CSS/JavaScript error. Run these commands in PowerShell:
```powershell
ipconfig /flushdns
nslookup github.com
```
If `nslookup` still cannot find `github.com`, try another internet connection (for example, a mobile hotspot), check VPN/proxy settings, or ask the network administrator. Run the push script again after DNS works.

If GitHub asks you to sign in, complete the browser/Git Credential Manager sign-in. Do not use your GitHub account password as a Git password.
