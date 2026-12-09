# Kapil Construction & Fencing — website

**Live site:** https://kapilconstruction.com.au/

Static website for Kapil Construction and Fencing (Southern River, Perth
south-east). It includes a homepage, six service pages and a fencing blog for
local search.

## Pages

```
index.html                              Homepage
services/index.html                     Services overview
services/<service>/index.html           Six service pages
blog/index.html                         Blog index
blog/<article>/index.html               Four fencing guides
sitemap.xml                             Search engine sitemap
robots.txt                              Crawler rules
404.html                                Custom not-found page
CNAME                                   GitHub Pages custom domain
styles.css                              Layout and design
script.js                               Mobile menu, quote form and analytics
assets/                                 Logo and project photos
```

The service and blog pages are generated from `tools/build.js`. Edit the copy
in `tools/build.js` (services, articles and article metadata) or
`tools/articles.js` (article body content), then rebuild.

## Preview and checks

Requires Node.js.

```powershell
node tools/build.js
node tools/serve.js
```

Open `http://localhost:4173/`. Before publishing, run:

```powershell
node tools/check.js
```

The checker verifies internal links, anchors, images, canonical URLs, unique
page titles and descriptions, JSON-LD, the GTM snippet and sitemap entries.

## Analytics

Google Tag Manager container: `GTM-K4XN73K6`

GA4 Measurement ID: `G-3ENWPW4HBF`

The site pushes these events to the GTM data layer:

| Event | Trigger |
|---|---|
| `call_click` | Any `tel:` link click |
| `whatsapp_click` | Any WhatsApp link click |
| `quote_submit` | Quote form submitted |

Each event needs its own GTM **GA4 Event** tag with a matching **Custom Event**
trigger. The GA4 Event Name must be exactly `call_click`, `whatsapp_click` or
`quote_submit` — not the tag name. Mark the events as key events in GA4 once
they are confirmed in Realtime.

The quote form does not use a server. It opens WhatsApp with the details
filled in.

## Publishing with GitHub Pages

The site is published from the `main` branch, root folder. The custom domain
is set in repo **Settings → Pages** and in the `CNAME` file.

```powershell
git add .
git commit -m "Add service pages and fencing guides"
git push
```

GitHub Pages rebuilds automatically. After the build, check the new URLs:

```
https://kapilconstruction.com.au/services/
https://kapilconstruction.com.au/blog/
```

Submit `https://kapilconstruction.com.au/sitemap.xml` in Google Search Console.
Google re-reads the same sitemap URL automatically after it has been submitted.

## Business details

- Service area: Southern River and Perth’s south-east. The home address is not
  published.
- Phone: 0404 584 062
- Hours: Monday–Saturday, 6am–5pm; Sunday closed.
- No licensing, ABN or review claims are made on the site.
