# Parabellum ISOS — Inventory &amp; Service Optimization System
### Capstone Frontend Prototype · Parabellum Steel &amp; Iron Works

A complete, responsive, production-style **frontend prototype** for an enterprise
inventory, sales, and **ML demand-forecasting** platform. Built with **HTML5 +
Bootstrap 5 + vanilla JavaScript + custom CSS** — no backend, no database, no
frameworks. Every page is fully designed with realistic sample data, ready for a
capstone defense.

---

## How to run

> **Important:** an internet connection is required the first time you open it,
> because Bootstrap, Bootstrap Icons, Chart.js, and the Poppins font load from a CDN.

1. **Unzip** the folder anywhere.
2. Open **`index.html`** in any modern browser (Chrome, Edge, Firefox) — this opens the public **landing page**.
3. Click **Login** to open the sign-in screen.
4. On `login.html`, demo credentials are **pre-filled** — just click **Sign In**.
   - Username: `admin` · Password: `parabellum`
5. Navigate freely using the sidebar — all pages are linked. **Sign Out** returns you to `login.html`.

No installation, no build step, no server needed.

---

## Pages included

| File | Module |
|------|--------|
| `index.html` | **Landing page** — company intro, features, forecasting highlight, footer |
| `login.html` | Login screen (steel-industry illustration) |
| `dashboard.html` | KPIs, charts, recent activity, quick actions |
| `inventory.html` | Stock list, filters, Stock In/Out, alerts, modals |
| `customers.html` | Customer accounts + details modal |
| `projects.html` | Projects, progress bars, timeline |
| `transactions.html` | Invoices with VAT/discount, printable invoice |
| `commissions.html` | Employee commissions + chart |
| `forecasting.html` | **Machine Learning (MLR) forecasting dashboard** |
| `reports.html` | Report generation + export (PDF/Excel/Print) |
| `settings.html` | Company, users, roles, theme, security, logs |
| `profile.html` | User profile, password change, activity |

---

## Project structure

```
Parabellum-ISOS/
├── index.html                       # Landing page (public entry point)
├── login.html ... profile.html      # 11 app pages
├── css/
│   └── styles.css                   # custom design system (crimson + gold theme)
├── js/
│   ├── data.js                      # sample data + render helpers
│   ├── charts.js                    # Chart.js setup (brand-themed)
│   └── app.js                       # interactivity (sidebar, search, forms, forecast)
└── assets/
    └── img/                         # SVG logo, favicon, login background
```

---

## Key features

- **Color grading** matched to the corporate crimson (`#b11217`) + gold (`#e6a817`) steel theme.
- **Fully responsive** — sidebar collapses to a hamburger menu on tablet/mobile.
- **Data-driven tables** rendered from `js/data.js` (inventory, customers, projects, transactions, commissions, forecasts).
- **Working forecast** — the MLR panel computes a live prediction from your inputs.
- **Real Bootstrap components** — modals, dropdowns, tabs, tooltips, toasts, pagination, progress bars, validated forms.
- **Printable invoices &amp; reports** via the browser print dialog.
- Every module is structured so it is **ready for backend integration**.

---

## Notes for the defense

- The forecasting equation in `app.js` is an **illustrative** Multiple Linear
  Regression (β-coefficients) for the prototype. In production this would call a
  trained model endpoint — the UI is already wired to display its output.
- Sample data uses **Philippine Peso (₱)** and **12% VAT**, appropriate for a
  local steel fabrication business.

&copy; 2026 Parabellum Steel &amp; Iron Works. Prototype for academic/capstone use.
