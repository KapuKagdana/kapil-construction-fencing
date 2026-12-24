# Kapil Construction & Fencing — website

**Live site:** https://kapilconstruction.com.au/

Static website for Kapil Construction and Fencing (Southern River, Perth). It
includes a homepage, five service pages, seventeen blog posts and guides, eighteen
suburb pages, a fence cost calculator, an about page and a privacy policy.

## Pages

```
index.html                              Homepage
services/index.html                     Services overview
services/<service>/index.html           Five service pages
blog/index.html                         Blog index
blog/<article>/index.html               Seventeen blog posts and guides
areas/index.html                        Service-area overview
areas/<suburb>/index.html               Eighteen suburb pages
tools/fence-calculator/index.html       Interactive cost calculator and colour chart
about/index.html                        About the business
privacy/index.html                      Privacy policy
404.html                                Custom not-found page
feed.xml                                RSS feed for the guides
sitemap.xml                             Search engine sitemap (47 URLs)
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
- `tools/articles.js` — three original guide drafts
- `tools/guides.js` — fourteen additional long-form guides
- `tools/areas.js` — eighteen suburb pages
- `tools/colours.js` — locked Colorbond colour data and swatch grid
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
page titles and descriptions, JSON-LD and sitemap entries.

## Analytics

GA4 Measurement ID: `G-3ENWPW4HBF` (direct tag, no GTM container). The tag loads
on first interaction or after a 6.5-second fallback.

The site sends these events to GA4:

| Event | Trigger |
|---|---|
| `call_click` | Any `tel:` link click |
| `whatsapp_click` | Any WhatsApp link click |
| `email_click` | Any `mailto:` link click |
| `quote_submit` | Quote form submitted |
| `review_click` | Google review link clicked |

Mark the events as key events in GA4 once they are confirmed in Realtime.

Neither the quote form nor the calculator uses a server. The quote form opens
WhatsApp with the details filled in. The calculator estimate buttons open
WhatsApp or email with the estimate prefilled; nothing is stored on the site.
The privacy policy explains the analytics and enquiry handling.

## SEO setup

- Canonical, Open Graph and Twitter metadata on every page.
- One `h1` per page, descriptive titles and meta descriptions.
- JSON-LD: `HomeAndConstructionBusiness`, `Service`, `FAQPage`,
  `BreadcrumbList`, `BlogPosting`, `AboutPage`, `WebPage` and `WebSite`.
- 47 URLs in `sitemap.xml`; submit the sitemap in Google Search Console.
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

- Service area: Southern River and across Perth. The home address is not
  published.
- Phone: 0404 584 062
- Email: k8684057052@icloud.com
- Hours: Monday–Saturday, 6am–5pm; Sunday closed.
- No licensing, ABN or review claims are made on the site. ABN is available on
  request.
