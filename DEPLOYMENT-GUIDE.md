# How to Run & Host Robomec Automation Anywhere

Your website is configured as a **100% static, portable export** (`output: "export"`).
Everything needed to run it lives inside `c:\ASH\out\` (and packaged as `c:\ASH\robomec-website-static.zip`).

---

## 1. Publish Live on the Internet (FREE — Easiest Options)

### Option A: Netlify Drop (Fastest — No Git or Coding Needed!)
1. Go to **https://app.netlify.com/drop**
2. Drag and drop the **`c:\ASH\out`** folder (or `robomec-website-static.zip`) directly into the browser window.
3. In ~15 seconds, Netlify gives you a **live `https://....netlify.app` URL** that works on any phone, laptop, or country!
4. Optional: Connect your custom domain (e.g., `robomecautomation.com`) in **Site settings → Domain management**.

### Option B: Cloudflare Pages (Recommended — Free Global CDN, Matches Your Current Domain)
1. Log in to **https://dash.cloudflare.com** → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name your project (e.g., `robomec-automation`).
3. Upload the **`c:\ASH\out`** folder (or `robomec-website-static.zip`).
4. Click **Deploy site** → live worldwide with free HTTPS.

### Option C: Vercel (Best with GitHub)
1. Push this repository (`c:\ASH`) to GitHub.
2. Go to **https://vercel.com/new**, import the repository, and click **Deploy**.
   - Auto-detected as Next.js static export (`out/`).

### Option D: Any Shared Hosting / cPanel / Apache / Nginx / AWS S3
1. Extract **`c:\ASH\robomec-website-static.zip`**.
2. Upload all contents directly into your host's `public_html/` (or S3 bucket root).
3. No Node.js server required on the host!

---

## 2. Run Locally on Any PC (Even Offline!)

- **On Windows:** Double-click **`START-WEBSITE.bat`** — it opens `http://localhost:3000` automatically using the zero-dependency built-in Node server (`server.mjs`). No internet or `npm install` needed once `out/` is present!
- **After editing content/code:** Double-click **`BUILD-PORTABLE.bat`** (or run `npm run build`) to refresh `out/`.

---

## 3. Sharing From a USB Drive / Another Laptop

Just copy these 3 items onto any computer that has Node.js:
- `out/` folder
- `server.mjs`
- `START-WEBSITE.bat`

Double-click `START-WEBSITE.bat` and the entire website (including the hero video & all 49 images) runs instantly!
