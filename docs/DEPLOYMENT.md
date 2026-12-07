# Deployment guide (owner)

The site is plain files inside the `site` folder. GitHub Actions publishes that folder to GitHub Pages every time you push to `main`.

## First-time setup

1. **GitHub website:** go to https://github.com/new. Repository name: `todo-app`. Choose **Public** (free GitHub Pages needs public). Leave "Add a README" **off**. Click **Create repository**.
2. **GitHub Desktop:** File > Clone repository > pick `todo-app` > Clone.
3. **Windows File Explorer:** open the cloned folder. Click **View > Show > Hidden items** so the `.github` folder is visible.
4. Extract the ZIP **into** that folder so you see `site`, `docs`, `.github`, `README.md` directly inside it (not inside another folder). If Windows asks to replace files, choose Replace.
5. **GitHub Desktop:** you should see about 20 changed files. In Summary type `Add Doable to-do app`. Click **Commit to main**, then **Push origin**.
6. **GitHub website:** open the repo > **Settings > Pages > Build and deployment > Source: GitHub Actions**.
7. Open the **Actions** tab. Wait for "Deploy to GitHub Pages". A green tick means live; open the run and click the link under `deploy`. A red cross means open the run and read the red message. If it failed before step 6 was done, click **Re-run all jobs**.
8. Your site: `https://babatundeawo.github.io/todo-app/`

## Install on a phone

- **Android Chrome:** open the link, add a task, tap **Install** on the card (or menu > Install app).
- **iPhone Safari:** tap Share > **Add to Home Screen**.
- **Offline test:** turn on airplane mode and reopen the app. Your tasks should still show.

## Everyday updates

Edit a file in `site`, then in GitHub Desktop write a short message, **Commit to main**, **Push origin**. Check the Actions tab for the green tick.

## If something looks wrong

- Blank page or 404: Pages source is not set to GitHub Actions (step 6).
- Old version showing: close the app fully and reopen; tap **Refresh** on the update message.
- `.github` missing after extract: show hidden items (step 3) and extract again.
- Roll back: GitHub website > Pull requests / Commits > open the bad commit > **Revert**.
