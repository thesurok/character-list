# Character List — GitHub Pages deployment

This folder contains a single-page site (`index.html`, `script.js`, `style.css`). Follow the steps below to publish it on GitHub Pages.

Quick steps (recommended):

1. Create a repository on GitHub. You can name it e.g. `character-list`.
2. In this local project folder run:

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

3. On GitHub go to: Settings → Pages (or Settings → Code and automation → Pages). Set the source to branch `main` and folder `/ (root)`. Save.

4. Your site will be available at:

```
https://<your-username>.github.io/<repo>/
```

Alternative (create & push with GitHub CLI `gh`):

```bash
gh repo create <your-username>/<repo> --public --source=. --remote=origin --push
gh repo view --web
```

Notes:
- If you prefer the `gh-pages` branch instead of `main`, create and push a `gh-pages` branch and set Pages source to that branch.
- For a custom domain, add a `CNAME` file with your domain and configure DNS.

If you want, I can (A) create the GitHub repo for you using `gh` if it's installed and you're authenticated, or (B) walk through the web UI steps. Tell me which you prefer.
