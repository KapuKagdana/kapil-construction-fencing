# Kapil Construction & Fencing — website

**Live site:** https://kapilconstruction.com.au/

A static one-page website for Kapil Construction and Fencing
(Southern River, Perth south-east).

## Files

```
index.html      Page content, metadata and GTM container
styles.css      Layout and design
script.js       Mobile menu, quote form, analytics events
sitemap.xml     Search engine sitemap
robots.txt      Crawler rules
404.html        Custom not-found page
CNAME           GitHub Pages custom domain
assets/         Logo and project photos
```

No build step or dependencies. Open `index.html` in a browser to preview.

## Analytics

Google Tag Manager container: `GTM-K4XN73K6`

GA4 Measurement ID: `G-3ENWPW4HBF`

The site pushes these events to the GTM data layer:

| Event | Trigger |
|---|---|
| `call_click` | Any `tel:` link click |
| `whatsapp_click` | Any WhatsApp link click |
| `quote_submit` | Quote form submitted |

To collect them in GA4, create matching GA4 Event tags in GTM, then mark
the events as key events in GA4.

## Publishing with GitHub Pages

The site is published from the `main` branch, root folder. The custom domain
is set in repo **Settings → Pages** and in the `CNAME` file.

After editing:

```powershell
& "C:\Program Files\Git\cmd\git.exe" add .
& "C:\Program Files\Git\cmd\git.exe" commit -m "Update website"
& "C:\Program Files\Git\cmd\git.exe" push
```

GitHub Pages rebuilds automatically.

## Editing

- Phone number appears in `index.html` (search `0404 584 062`) and in `script.js` (search `61404584062`).
- The quote form does not use a server. It opens WhatsApp with the details filled in.
- Update `sitemap.xml` when new pages are added.
- Analytics events are defined in `script.js` in the `track()` calls.

## Content

Business details and service copy are based on the existing Kapil Fencing
marketing material. No licensing, ABN or review claims are made on the page.
