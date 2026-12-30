# Experiment 10 — Push Project to GitHub

## Checklist
- Keep each experiment in a separate, clearly named folder.
- Include `package.json` and this README.
- Include `.gitignore` and exclude `node_modules` and `.env`.
- Never upload database passwords or private connection strings.

## Git commands
Run these commands from the project root:
```bash
git init
git add .
git commit -m "Add Node.js lab experiments 1 to 10"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Replace the remote URL with your own GitHub repository URL.

If the repository already has a remote:
```bash
git remote -v
git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```
