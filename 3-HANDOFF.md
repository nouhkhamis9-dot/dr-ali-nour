# Dr. Ali Nour site — handoff for future agents

- Repo: `nouhkhamis9-dot/dr-ali-nour` (public; must stay public for the Render connection; contains NO secrets — keep it that way).
- Live: https://dr-ali-nour.onrender.com (customer) and https://dr-ali-nour.onrender.com/admin (admin panel, server-side auth).
- Stack: `server.js` (dependency-free Node) serves `public/` (customer) and `public/admin/` (panel). Data: Supabase project `qnhziaetyoxwyyxdjmmo`; its key, the admin password and the session secret live ONLY in Render env vars on service `srv-dc78pf0m7kps73dkefa0` (Render dashboard, academy account, vault item "Educraft Render").

## How to edit and redeploy
1. No git push access (GitHub sudo-gated). Edit files, then upload via GitHub web UI (Add file > Upload files) into the matching directory. Uploads that replace an existing file land with a numeric prefix (`1-store.js`); the `fix.yml` workflow auto-renames them on every push. No further action needed.
2. Redeploy: auto-deploy is set to "On Commit" in the Render dashboard but in practice does NOT fire on web-upload pushes (verified 2026-12-02). After committing, POST the deploy hook stored in the vault item **"Dr Ali Nour Render deploy hook"** (never paste it in chat or commit it). A deploy takes ~60-90s.
3. After changing any html/css/js: bump the `?v=` version in the asset URLs in ALL html files (both `public/` and `public/admin/`) so browsers drop cached copies. `server.js` already sends `no-cache` for html/css/js; images/fonts cache 24h.

## Notes
- Theme wipe: silk-cloth effect in `store.js` (both copies); palettes scoped in `site.css` under `:root,[data-theme=light]` and `[data-theme=dark]` — keep both in sync.
- Admin password: vault item "Dr Ali Nour admin panel" (site-limited; first fill on onrender.com requires the user's one-time approval link).
- Render free tier: instance sleeps after ~15 min idle (first hit ~50s). The 750 free instance-hours/month are shared with the academy platform on the same Render account — do NOT add uptime pings for this site.
