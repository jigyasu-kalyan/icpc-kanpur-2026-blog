# ICPC Kanpur Regionals 2026 — BTech in CP

Personal contest flow and regional recap website for **BTech in CP** (Rishihood University, Gandhinagar Centre G86) at the **2026 ICPC Kanpur Multi-Site Regional**.

- **Result:** Rank 1 before freeze → Rank 4 final
- **Score:** 10 solved (`A, B, C, D, F, G, H, I, J, N`) · 0 WA penalties · Score 1000
- **Timing:** Last AC at `03:33:00` · Total time `15:11:29`
- **Team:** Priyanshu bhaiya, Amod bhaiya, and Jigyasu
- **Mentor:** Nakul sir

## Features

- Dark-mode-first editorial layout with persisted theme toggle (`T` shortcut)
- Reading progress bar and sticky desktop table of contents
- Pre-contest morning story and mini wake-up timeline
- Interactive problem status grid (`AC` and freeze `MISS` tiles)
- Filterable, expandable 5-hour contest timeline
- Top-of-the-board scoreboard toggle (`Final Standing` vs `Before Freeze`)
- Drag-and-drop local photo preview cards (Team, Centre G86, Freeze Snapshot)
- Zero-dependency static site with GitHub Pages deployment workflow

## Local Preview

Open `index.html` directly in your browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customizing the Content

- Edit **`scripts/data.js`** to update problem notes, exact solve timestamps, keyboard handoffs, and the E/L post-mortem.
- Edit **`index.html`** to refine narrative prose, takeaways, or replace placeholder dropzones with images committed under `assets/`.

## Pushing to GitHub & Deploying

```bash
git remote add origin https://github.com/<your-username>/icpc-kanpur-2026-blog.git
git push -u origin main
```

In your GitHub repository settings, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. The included workflow deploys automatically on every push to `main`.
