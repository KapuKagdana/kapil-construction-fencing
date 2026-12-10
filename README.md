# Kapil Construction & Fencing — website

**Live site:** https://kapilconstruction.com.au/

Static website for Kapil Construction and Fencing (Southern River, Perth
south-east). It includes a homepage, seven service pages, thirteen fencing guides,
seven suburb pages, a fence cost calculator, an about page and a privacy policy.

## Pages

```
index.html                              Homepage
services/index.html                     Services overview
services/<service>/index.html           Seven service pages
blog/index.html                         Blog index
blog/<article>/index.html               Thirteen fencing guides
areas/index.html                        Service-area overview
areas/<suburb>/index.html               Seven suburb pages
tools/fence-calculator/index.html       Interactive cost calculator
about/index.html                        About the business
privacy/index.html                      Privacy policy
404.html                                Custom not-found page
feed.xml                                RSS feed for the guides
sitemap.xml                             Search engine sitemap (34 URLs)
robots.txt                              Crawler rules
llms.txt                                Summary for AI search tools
<indexnow-key>.txt                      IndexNow verification key
CNAME                                   GitHub Pages custom domain
assets/                                 Logo, JPG originals and WebP photos
styles.css                              Layout and design
script.js                               Mobile menu, quote form and analytics
```

The service, guide and suburb pages are generated. Edit the copy in `tools/`
and rebuild; do not edit the generated HTML directly.

- `tools/build.js` — page templates, service copy, calculator and sitemap
- `tools/articles.js` — the original four guide drafts
- `tools/guides.js` - nine additional long-form guides
- `tools/areas.js` — seven suburb pages
- `tools/images.js` — generates WebP versions of the project photos
- `tools/check.js` — link, schema, canonical and sitemap checker

## Preview and checks

Requires Node.js.

```powershell
npm install
npm run images
npm run build
npm run serve
```

Open `http://localhost:4173/`. Before publishing, run:

```powershell
npm run check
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
filled in. The privacy policy explains the analytics and enquiry handling.

## SEO setup

- Canonical, Open Graph and Twitter metadata on every page.
- One `h1` per page, descriptive titles and meta descriptions.
- JSON-LD: `HomeAndConstructionBusiness`, `Service`, `FAQPage`,
  `BreadcrumbList`, `BlogPosting`, `AboutPage`, `WebPage` and `WebSite`.
- 34 URLs in `sitemap.xml`; submit the sitemap in Google Search Console.
- `feed.xml` for RSS readers and syndication.
- `llms.txt` for AI search and answer engines.
- WebP project photos with JPG originals kept for social sharing.
- No home address is published. The business is described as mobile/service-area.

### IndexNow

An IndexNow key file is in the repository root. After publishing, submit the
sitemap URLs to IndexNow (Bing and other participating engines):

```powershell
$key = (Get-Content a5254c925488922fca50769d0f543472.txt -Raw).Trim()
$urls = @(
  "https://kapilconstruction.com.au/",
  "https://kapilconstruction.com.au/services/",
  "https://kapilconstruction.com.au/areas/",
  "https://kapilconstruction.com.au/blog/",
  "https://kapilconstruction.com.au/tools/fence-calculator/"
)
$body = @{ host = "kapilconstruction.com.au"; key = $key; keyLocation = "https://kapilconstruction.com.au/$key.txt"; urlList = $urls } | ConvertTo-Json
Invoke-RestMethod -Uri "https://api.indexnow.org/indexnow" -Method Post -ContentType "application/json" -Body $body
```

For a full submission, read the URLs from `sitemap.xml` instead of the short
list above.

## Publishing with GitHub Pages

The site is published from the `main` branch, root folder. The custom domain
is set in repo **Settings → Pages** and in the `CNAME` file.

```powershell
git add .
git commit -m "Add service areas, guides and calculator"
git push
```

GitHub Pages rebuilds automatically. After the build, check the new URLs:

```
https://kapilconstruction.com.au/services/
https://kapilconstruction.com.au/areas/
https://kapilconstruction.com.au/blog/
https://kapilconstruction.com.au/tools/fence-calculator/
```

Submit `https://kapilconstruction.com.au/sitemap.xml` in Google Search Console.
Google re-reads the same sitemap URL automatically after it has been submitted.

## Backlinks and local citations

The off-site checklist and copy blocks are in:

```
..\Kapil Construction and Fencing\marketing\backlink-kit.md
..\Kapil Construction and Fencing\marketing\backlink-tracker.csv
```

Start with Google Business Profile, Bing Places, Apple Business Connect,
Facebook and Instagram. Use the exact business name, phone and website URL
everywhere. Do not publish the home address.

## Business details

- Service area: Southern River and Perth’s south-east. The home address is not
  published.
- Phone: 0404 584 062
- Email: k864057052@icloud.com
- Hours: Monday–Saturday, 6am–5pm; Sunday closed.
- No licensing, ABN or review claims are made on the site. ABN is available on
  request.
