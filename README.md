# Urgent Dental Care & Smile Centers of America

Professional dental practice website for Dr. Anwar Ahmad, DDS in Warrenton, VA. Built with React, Tailwind CSS v4, and Vite.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
  components/    # Header, Footer, BookingForm, ServiceCard, etc.
  pages/         # Home, Services, Contact
  main.jsx       # App entry with Router & Helmet
public/
  favicon.svg    # Tooth icon favicon
  robots.txt     # Search engine crawling rules
  sitemap.xml    # Sitemap for SEO
vercel.json      # Vercel deployment config with SPA rewrites
```

## Customization

### Swap Google Maps Embed

In `src/components/BookingForm.jsx` and `src/pages/Contact.jsx`, find the `<iframe>` with the Google Maps embed. Replace the `src` URL with your own embed URL from [Google Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started).

### Swap to Jotform

To use Jotform instead of the built-in form, replace the `<BookingForm />` component usage with:

```jsx
<iframe
  title="Appointment Form"
  src="https://form.jotform.com/YOUR_FORM_ID"
  style={{ width: '100%', height: '800px', border: 'none' }}
  loading="lazy"
/>
```

### Update Business Info

All business info (phone, address, hours) is used directly in components. Search for `540` or `Warrenton` to find all instances.

## Deploy to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Vite — click **Deploy**

The included `vercel.json` handles SPA routing and caching headers automatically.

## Tech Stack

- **React 19** — UI framework
- **Vite** — Build tool
- **Tailwind CSS v4** — Utility-first CSS
- **React Router** — Client-side routing
- **React Helmet Async** — SEO meta tags
- **Lucide React** — Icons
