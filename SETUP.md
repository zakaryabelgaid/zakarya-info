# Setup Guide — Registration Form → Google Sheets

This landing page submits registration data to a Google Sheet via a Google Apps Script Web App.

## Prerequisites

- A Google account
- Node.js 18+ installed locally

## 1. Install & run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 2. Create the Google Sheet

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet.
2. Rename the first sheet tab to **Inscriptions**.
3. Add these column headers in row 1:

   | Date | Name | Phone | Level | Subject | Email |

## 3. Add the Apps Script

1. In the spreadsheet, go to **Extensions → Apps Script**.
2. Delete any default code and paste:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.name,
    data.phone,
    data.level,
    data.subject,
    data.email,
  ]);
  return ContentService.createTextOutput(
    JSON.stringify({ result: "success" })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

3. Click **Save** (name the project e.g. `CS Tutoring Form Handler`).

## 4. Deploy as Web App

1. Click **Deploy → New deployment**.
2. Select type **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy** and authorize the script when prompted.
5. Copy the **Web app URL** (ends with `/exec`).

## 5. Configure environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_FORM_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
NEXT_PUBLIC_GOOGLE_FORM_URL=https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform
NEXT_PUBLIC_SITE_URL=https://zakarya-info.vercel.app
```

Replace `YOUR_SCRIPT_ID` with your deployed Web App URL.

`NEXT_PUBLIC_GOOGLE_FORM_URL` is optional — it shows a fallback button linking to a Google Form if the Apps Script endpoint is unavailable.

`NEXT_PUBLIC_SITE_URL` is optional — it is used by `sitemap.xml` and `robots.txt` (defaults to `https://zakarya-info.vercel.app`).

Restart the dev server after changing env vars:

```bash
npm run dev
```

## 6. Test the form

1. Fill out the registration form on the landing page.
2. Submit and confirm the success message appears.
3. Check the **Inscriptions** sheet — a new row should appear with timestamp and submitted data.

## 7. Production build

```bash
npm run build
npm start
```

For deployment (Vercel, Netlify, etc.), add the same environment variables in your hosting dashboard.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Form shows error on submit | Verify `NEXT_PUBLIC_FORM_ENDPOINT` is set and the Web App is deployed with **Anyone** access |
| No row in sheet | Re-deploy the script after code changes; create a **New deployment** (not just edit) |
| CORS warnings in console | Expected with `no-cors` mode; submission still works if the sheet receives data |
| Google Form fallback not visible | Set `NEXT_PUBLIC_GOOGLE_FORM_URL` to a valid form URL |

## Contact placeholders

Update social links in `src/components/Footer.tsx` when your Facebook page URL is ready.

---

## 8. Deploy to Vercel (free hosting)

### URL format

Vercel gives you: **`your-project-name.vercel.app`**

Examples (pick one as the **Project Name** during import):

| Project name | Live URL |
|---|---|
| `belgaid-cs` | `belgaid-cs.vercel.app` |
| `zakarya-belgaid` | `zakarya-belgaid.vercel.app` |
| `belgaid-informatique` | `belgaid-informatique.vercel.app` |
| `info-bac-belgaid` | `info-bac-belgaid.vercel.app` |
| `cs-bac-algerie` | `cs-bac-algerie.vercel.app` |

> **Note:** `belgaid.info.vercel.app` is not a valid Vercel pattern. If you want **`belgaid.info`**, buy that domain from a registrar (Namecheap, Google Domains, etc.) and connect it in Vercel → Settings → Domains.

**Recommended:** `belgaid-cs.vercel.app` or `zakarya-belgaid.vercel.app` — short, professional, easy to share with parents on WhatsApp.

### Steps

1. **Push code to GitHub**
   - Create a new repo at [github.com/new](https://github.com/new) (e.g. `belgaid-cs-landing`).
   - In your project folder:

   ```bash
   git add .
   git commit -m "Initial landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/belgaid-cs-landing.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com) → **Add New → Project**.
   - Import your GitHub repo.
   - Set **Project Name** to your chosen name (e.g. `belgaid-cs`).
   - Framework should auto-detect **Next.js**.

3. **Add environment variable** (before clicking Deploy)

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_FORM_ENDPOINT` | `https://script.google.com/macros/s/AKfycbxa-AHhCdq8sFjyAzPnMMRieLiVKbn6mjaa-1Glxt_g2ZjaVme5_QdrnXlh6Cuh7jy9/exec` |

   Optional: `NEXT_PUBLIC_GOOGLE_FORM_URL` if you use a Google Form fallback.

4. Click **Deploy**. Your site will be live in ~1–2 minutes.

5. **Test production:** open your `*.vercel.app` URL, submit the registration form, and confirm a row appears in Google Sheets.

### Custom domain later (optional)

If you buy **`belgaid.info`** or **`zakaryabelgaid.com`**:
- Vercel → Project → **Settings → Domains → Add**.
- Follow DNS instructions from your domain registrar.

### Redeploy after changes

Push to GitHub — Vercel redeploys automatically on every push to `main`.
