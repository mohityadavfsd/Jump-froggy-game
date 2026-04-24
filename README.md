# Jump Froggy

A static web version of the Jump Froggy game.

## What changed for deployment
- The jump logic is now computed in `frontend/script.js` directly in the browser.
- The app no longer requires a backend server for Netlify deployment.
- `netlify.toml` is included so Netlify publishes the `frontend` folder.

## Publish to GitHub
1. Create a new repository on GitHub.
2. Add the project files and commit them.
3. Push to GitHub:
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```



## Local preview
Open `frontend/index.html` in your browser, or serve the `frontend` folder with a static server.
