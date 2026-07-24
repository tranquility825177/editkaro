# Editkaro.in — Website

A responsive website for **Editkaro.in**, a social media marketing and video editing agency. Built with plain HTML, CSS and JavaScript — no framework or build step required.

## Design direction

- **Theme:** cream (`#F7F2E7`) and white, with near-black ink text and a single "REC red" accent (`#D6432E`) used for CTAs, active states and the timeline motif.
- **Navigation:** a fixed **left sidebar**, styled like a video editing timeline — each page is a "chapter" (`00:00 Home`, `00:24 Portfolio`, `00:48 About`, `01:12 Contact`) instead of a generic top nav.
- **Signature detail:** a scroll-progress "scrubber" rail at the top of the main content, echoing a video timeline, so the site itself feels edited.
- **Motion:** scroll-triggered reveals, eased hovers, a marquee, and a pulsing REC dot — all respect `prefers-reduced-motion`.
- **Typography:** Fraunces (display serif), Work Sans (body), IBM Plex Mono (timecodes/labels).

## Pages

| Page | File | Notes |
|---|---|---|
| Home | `index.html` | Hero, services, stats, email collector |
| Portfolio | `portfolio.html` | 9 filterable categories: Short Form, Long Form, Gaming Videos, Football Edits, eCommerce Ads, Documentary Style, Color Grading, Anime Videos, Ads |
| About Us | `about.html` | Mission, vision, placeholder team grid (random names, initials avatars) |
| Contact | `contact.html` | Contact form (name, email, phone, message) |

## Project structure

```
editkaro/
├── index.html
├── portfolio.html
├── about.html
├── contact.html
├── css/style.css
├── js/main.js          # sidebar toggle, scroll reveal, scrubber
├── js/portfolio.js      # category filtering
├── js/forms.js          # email + contact form handling
├── google-apps-script/Code.gs
├── robots.txt
└── sitemap.xml
```

## Google Sheets integration (email collector + contact form)

Both forms POST to a Google Apps Script Web App that appends a row to a Google Sheet — no backend server needed.

1. Create a Google Sheet with two tabs: `Newsletter` (Timestamp, Email) and `Contact` (Timestamp, Name, Email, Phone, Message).
2. Open **Extensions → Apps Script**, paste in `google-apps-script/Code.gs`.
3. **Deploy → New deployment → Web app**, execute as *Me*, access *Anyone*.
4. Copy the deployment URL into `js/forms.js`:
   ```js
   const SHEETS_CONFIG = {
     EMAIL_ENDPOINT:   'YOUR_DEPLOYMENT_URL',
     CONTACT_ENDPOINT: 'YOUR_DEPLOYMENT_URL',
   };
   ```

Until those URLs are filled in, both forms run in **demo mode**: they validate input and show a success message, but don't persist anywhere — so the site can be reviewed immediately with no setup.

## SEO & performance

- Semantic HTML, descriptive `<title>`/meta description per page, Open Graph tags on the home page.
- `sitemap.xml` and `robots.txt` included.
- No external JS frameworks; only two Google Fonts requests and no images to fetch (thumbnails/avatars are CSS gradients + typography, so there's nothing to compress or lazy-load).
- Single shared stylesheet, deferred, minimal script split by responsibility.

## Responsiveness

Breakpoints at 1080px (grids collapse to 2 columns) and 760px (sidebar becomes an off-canvas drawer behind a toggle button, single-column layout).

## Challenges & how they were handled

- **Left sidebar nav on mobile:** a full-height fixed sidebar doesn't work below ~760px, so it becomes a slide-in drawer triggered by a toggle button, closing automatically on link tap.
- **Portfolio filtering without a backend:** implemented entirely client-side with `data-category` attributes and a small JS filter, so no database is required for a static deliverable.
- **Form persistence without a server:** solved with a Google Apps Script Web App, keeping the whole stack static and free to host.
- **Avoiding stock/generic imagery:** thumbnails and avatars are CSS gradients with letter watermarks and initials rather than filler photography, keeping the "Our Team" placeholders honest about being placeholders.

## Deployment

Any static host works since there's no build step:

- **Netlify:** drag the `editkaro/` folder into Netlify's deploy UI, or connect the GitHub repo and set publish directory to `/`.
- **Vercel:** `vercel deploy` from inside the folder, framework preset "Other".
- **GitHub Pages:** push to a repo, then enable Pages on the `main` branch, root folder.
