# EFTI

Eason's Fans Type Indicator. A static entertainment personality quiz for Eason Chan listeners.

## Local Preview

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Open on this computer:

```text
http://localhost:4173/index.html
```

Open on a phone in the same Wi-Fi:

```text
http://<your-lan-ip>:4173/index.html
```

## Deploy With GitHub Pages

This repo includes `.github/workflows/pages.yml`.

After pushing to GitHub:

1. Open the repository on GitHub.
2. Go to `Settings` -> `Pages`.
3. Set `Source` to `GitHub Actions`.
4. Push to `main` or `master`, or manually run the workflow from the `Actions` tab.

The workflow publishes only:

- `index.html`
- `src/`
- `assets/`

The `docs/` folder is not included in the public site artifact.
