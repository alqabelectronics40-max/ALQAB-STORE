# ALQAB MOBILE — Store & Admin Web App

Complete GitHub-ready package for **ALQAB MOBILE** with **6 separate files**:

1. `index.html` — Customer storefront (Neumorphic Light, Dark & B&W themes, liquid wipe transition, Web Audio sounds, cart, checkout, order history, reviews).
2. `admin.html` — Admin dashboard (Email & password login, live product add/edit/delete, customer order confirmation, direct WhatsApp message button with customer phone number, store settings).
3. `config.js` — Shared configuration & localStorage data layer connecting `index.html` and `admin.html`.
4. `manifest.json` — PWA app manifest so customers and admin can install it on mobile home screens.
5. `logo.svg` — Official ALQAB MOBILE vector logo / app icon.
6. `README.md` — This setup & GitHub Pages deployment guide.

## Default Admin Login
- **Email:** `admin@alqabmobile.com`
- **Password:** `admin123`

You can change the **Email**, **Password**, **WhatsApp number**, **JazzCash**, **EasyPaisa**, and **Bank details** directly inside **admin.html → Settings** (or by editing `config.js`).

## How to Launch on GitHub Pages
1. Create a new repository on GitHub (e.g. `alqab-mobile-store`).
2. Upload all 6 files (`index.html`, `admin.html`, `config.js`, `manifest.json`, `logo.svg`, `README.md`).
3. Go to **Settings → Pages → Source: main branch / root → Save**.
4. Your store will be live at `https://yourusername.github.io/alqab-mobile-store/` and your admin panel at `.../admin.html`.
