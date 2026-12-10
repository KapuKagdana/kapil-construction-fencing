'use strict';

const fs = require('fs');
const path = require('path');
const { BLOGS } = require('./articles');
const GUIDES = require('./guides');
const AREAS = require('./areas');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://kapilconstruction.com.au';
const PHONE = '0404 584 062';
const TEL = '+61404584062';
const WHATSAPP = 'https://wa.me/61404584062';
const TODAY = '2026-12-10';

const GTM_HEAD = `  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-K4XN73K6');</script>
  <!-- End Google Tag Manager -->`;

const GTM_BODY = `  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K4XN73K6"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->`;

const BUSINESS = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': SITE + '/#business',
  name: 'Kapil Construction and Fencing',
  slogan: 'Fencing and construction, done properly.',
  description: 'Fencing and construction services across Southern River and Perth\'s south-east, including Colorbond fencing and gates, aluminium slat and pool fencing, and outdoor works.',
  url: SITE + '/',
  image: SITE + '/assets/double-gate.jpg',
  logo: SITE + '/assets/logo.png',
  telephone: TEL,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: TEL,
    contactType: 'customer service',
    areaServed: 'Perth south-east',
    availableLanguage: 'English'
  },
  knowsAbout: [
    'Colorbond fencing',
    'Colorbond gates',
    'Side access gates',
    'Pedestrian gates',
    'Double driveway gates',
    'Sliding gates',
    'Gate locks and keypads',
    'Aluminium slat fencing',
    'Pool fencing and pool barriers',
    'Gate automation',
    'Boundary fence repairs',
    'Retaining walls and outdoor construction'
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Southern River',
    addressRegion: 'WA',
    postalCode: '6110',
    addressCountry: 'AU'
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '06:00',
    closes: '17:00'
  }],
  areaServed: ['Southern River', 'Gosnells', 'Canning Vale', 'Harrisdale', 'Piara Waters', 'Armadale', 'Byford', 'Perth south-east'],
  priceRange: '$$'
};

const SERVICES = [
  {
    slug: 'colorbond-fencing',
    name: 'Colorbond fencing',
    short: 'Private, strong boundary fencing with a factory-baked colour finish.',
    title: 'Colorbond Fencing Southern River & Perth | Kapil Construction',
    description: 'Colorbond fencing installed across Southern River and Perth\'s south-east. Boundary, side and front fences, gates and old fence removal. Free measure and quote.',
    eyebrow: 'Boundary & privacy fencing',
    h1: 'Colorbond fencing',
    lead: 'A solid, private fence with a clean finish. We measure, quote and install Colorbond boundary, side and front fences across Southern River and Perth\'s south-east.',
    image: 'assets/project-3.jpg',
    body: `
      <p>Colorbond is a profiled steel fencing system with a factory-baked colour finish. It is one of the most common choices for Perth homes because it gives you a solid boundary, good privacy and a neat, consistent look without the ongoing maintenance of timber.</p>

      <h2>Why Colorbond suits Perth blocks</h2>
      <p>Perth's sun, wind and winter rain are hard on fencing. A Colorbond fence has a coated steel finish that holds its colour well, and it does not rot, split or need oiling like timber. The trade-off is that a solid panel catches wind, so the posts, footings and bracing need to be right for the height and exposure of your block.</p>
      <ul>
        <li><strong>Privacy:</strong> a continuous panel blocks sightlines and takes the edge off street noise.</li>
        <li><strong>Low maintenance:</strong> wash it down occasionally and check the fixings.</li>
        <li><strong>Colour range:</strong> popular Colorbond colours and profiles can be matched to your home.</li>
        <li><strong>Strength:</strong> a properly installed steel fence is a long-term boundary solution.</li>
      </ul>

      <h2>Boundary, side and front fences</h2>
      <p>We install Colorbond fencing for long boundary runs, side access, front boundaries and new builds. If you are replacing an old fence, we can quote removal and disposal as part of the job. If you are sorting out a dividing fence with a neighbour, we can quote the whole run and keep the height and finish consistent.</p>
      <p>Looking for a lighter, more open look? See our <a href="/services/aluminium-slat-fencing/">aluminium slat fencing</a> service. If the fence needs a matching entrance, we build <a href="/services/colorbond-gates/">Colorbond gates</a> for side, pedestrian and driveway access.</p>

      <h2>Colours, heights and gates</h2>
      <p>Colour, height and profile are confirmed at the measure and quote, so the fence suits your home and the way the block sits. We can also build a matching gate for driveway or side access, including a frame prepared for automation if you plan to add it later.</p>

      <h2>Old fence removal and installation</h2>
      <p>A good fence installation starts before the first post goes in. We check access, the fence line, services and the condition of the old fence. On installation day, we set out the run, install the posts and panels, fit the gate and clean up. Removal and disposal can be included in the quote.</p>

      <h2>What affects the quote</h2>
      <ul>
        <li>Total length, height and number of corners</li>
        <li>Access to the fence line and room for panels</li>
        <li>Removal and disposal of the old fence</li>
        <li>Gates, posts and any retaining or concreting</li>
        <li>Colour and profile availability</li>
      </ul>
      <p>We measure on site and give you a clear written quote, so the scope and finish are agreed before work starts.</p>
    `,
    faqs: [
      ['Do you remove the old fence?', 'Yes. Removal and disposal can be included in the quote. We confirm what is being removed and which sections stay before work starts.'],
      ['How long does a Colorbond fence take?', 'Timing depends on the length, access, removal and ground conditions. We give you an expected timeframe in the written quote.'],
      ['Can you match an existing Colorbond colour?', 'In most cases, yes, subject to current colour and profile availability. Bring a sample or tell us the colour name at the quote.'],
      ['Do I need a permit for a boundary fence?', 'Most residential boundary fences do not need a building permit, but height and location rules vary. Check with your local council before ordering, especially for front fences and pool barriers.']
    ]
  },
  {
    slug: 'colorbond-gates',
    name: 'Colorbond gates',
    short: 'Side, pedestrian and driveway gates in Colorbond, with custom infill panels and lockable hardware.',
    title: 'Colorbond Gates Perth | Side, Pedestrian & Driveway Gates',
    description: 'Colorbond side, pedestrian and driveway gates across Perth\'s south-east. Custom infill panels, lockable latches and keypad locks. Free measure and quote.',
    eyebrow: 'Colorbond gates & access',
    h1: 'Colorbond gates',
    lead: 'Side access, pedestrian and driveway gates built to match your Colorbond fence — with custom widths, infill panels, lockable latches and keypad locks.',
    image: 'assets/double-gate.jpg',
    body: `
      <p>A gate is the part of the fence everyone uses every day. It has to match the fence, clear the ground, close securely and keep working after years of Perth sun and rain. We build Colorbond gates for side access, pedestrian entry and driveways across Southern River and Perth's south-east, and we fit the hardware to suit how the gate will be used.</p>

      <h2>Colorbond side gates and pedestrian gates</h2>
      <p>A Colorbond side access gate is the walk-through gate into the side passage of the house. It usually matches the boundary fence in height, profile and colour, so the fence line reads as one continuous run. A pedestrian gate does the same job at a front entry, garden wall or separate courtyard.</p>
      <p>The details that make a side gate work are not glamorous: a stiff frame, hinges that suit the gate weight, a latch that lines up every time and enough clearance over the paving. Side passages are often narrow, so the gate has to open without scraping bins, taps, air-conditioning units or the house wall. We measure the opening and the swing before the gate is built.</p>
      <p>For a gate that gets constant family use, a spring latch or a self-latching latch is convenient. If the gate needs to be secure, a Colorbond gate with a lockable latch or an integrated keyed lock is the next step. The <a href="/blog/colorbond-gate-locks-keypads-perth/">gate locks and keypads guide</a> explains the differences.</p>

      <h2>Double and sliding Colorbond driveway gates</h2>
      <p>A double Colorbond driveway gate gives a wide, consistent entrance and can be built to match the boundary fence. Double swing gates need clearance to open, so the driveway layout, slope and parked cars all matter. For a wide opening, a sliding Colorbond gate in Perth is often easier to live with because it does not swing into the driveway.</p>
      <p>Sliding gates need somewhere to travel. Depending on the site, that can be a ground track or a cantilever system that slides clear of the opening. The posts and frame have to be sized for the gate weight and wind load, and the gate needs to close against a solid stop. If automation is planned now or later, tell us at quote stage so the frame, hinges and posts are built for it. Electrical work for automation is carried out by a qualified electrician where required.</p>

      <h2>Custom Colorbond gates and infill panels</h2>
      <p>Not every opening is a standard size. A custom Colorbond gate and infill panel can solve the awkward gaps that appear between a gate, a wall, a pier and the end of a fence run. The gate is made to the measured opening, and the infill panel is a fixed section built to match the fence profile and colour, so the finished line looks deliberate rather than patched.</p>
      <p>Custom work also covers raked gates on a slope, gates that step with the fence, wider side gates for bins or a trailer, and narrower pedestrian gates for a tight passage. Matching the existing Colorbond colour and profile is usually possible, subject to current availability. Bring a colour name or a sample to the measure if the gate has to match an existing fence.</p>

      <h2>Lockable latches, keyed locks and keypads</h2>
      <p>Gate hardware is a small part of the job that decides how the gate feels every day. The main options are:</p>
      <ul>
        <li><strong>Standard latch:</strong> holds the gate closed but does not lock it. Fine for a garden gate that only needs to stay shut.</li>
        <li><strong>Lockable latch:</strong> a latch with a provision for a padlock. Simple, robust and easy to replace if the padlock is lost.</li>
        <li><strong>Keyed lock:</strong> a lock built into the gate frame or handle, keyed on one or both sides. Neater than a padlock and good for a pedestrian gate.</li>
        <li><strong>Keypad lock:</strong> a code-operated lock for a side gate with a keypad, so family, tenants or regular visitors can get in without carrying a key.</li>
      </ul>
      <p>A Colorbond gate with a lockable latch is the most straightforward secure option. A side gate with a keypad lock is more convenient, but the gate frame needs a suitable stile for the lock body, the hardware needs to be weather-rated, and the gate must be aligned well enough for the latch to throw cleanly. A keypad does not fix a sagging gate or a post that has moved.</p>
      <p>If the gate forms part of a pool barrier, safety comes before convenience. Pool gates must self-close and self-latch, and any lock or keypad must not stop that from happening. Confirm the current pool barrier requirements with your council or a registered certifier before changing the gate hardware.</p>

      <h2>Colorbond side gate installation in Piara Waters</h2>
      <p>We install Colorbond side gates in Piara Waters and the surrounding south-east suburbs. Newer Piara Waters homes often have a narrow side passage, which makes the gate width, swing and hinge side important. A gate that is too wide for the passage, or that binds on the paving, becomes a daily annoyance.</p>
      <p>For families, a lockable latch or keypad on the side gate is a practical way to keep the back yard secure while still letting the household through. If the property has a pool, the side gate and pool gate should be planned together so the barrier is not compromised. Check any estate colour or front fence guidelines before ordering. See our <a href="/areas/piara-waters/">Piara Waters fencing page</a> for local notes.</p>

      <h2>How we install a gate</h2>
      <ol>
        <li>Measure the opening, check the ground and confirm the swing or slide direction.</li>
        <li>Set the gate posts plumb and at the right depth for the gate weight.</li>
        <li>Build the frame to the opening and fit the Colorbond infill to match the fence.</li>
        <li>Hang the gate with the right clearance, then fit the latch, lock or keypad.</li>
        <li>Test the swing, the latch and the security before handover, and clean up the site.</li>
      </ol>

      <h2>Rules to check before you order</h2>
      <p>Front fences and gates can have height and setback rules, and corner blocks often have extra sight-line requirements. Strata and estate guidelines may also control colour and style. Pool gates have their own safety requirements. These rules vary by council and property, so confirm the current requirements before the gate is built. We can point out what needs checking, but we do not provide legal or certifying advice.</p>

      <h2>What affects the quote</h2>
      <ul>
        <li>Opening width and height, and whether the gate is single, double or sliding</li>
        <li>Gate frame, infill profile and colour matching</li>
        <li>Latch, lock or keypad hardware, and whether keys need to be keyed alike</li>
        <li>Posts, footings and any changes to the existing fence</li>
        <li>Automation preparation, power access and safety requirements</li>
        <li>Removal of the old gate and access to the work area</li>
      </ul>
      <p>We measure the opening on site and give you a written quote that sets out the gate, hardware and inclusions. For a planning range before the measure, try the <a href="/tools/fence-calculator/">fence cost calculator</a> or read <a href="/blog/colorbond-fencing-cost-perth/">what affects the cost of a Colorbond fence</a>.</p>
    `,
    faqs: [
      ['Do you make custom-width Colorbond gates?', 'Yes. Gates are made to the measured opening, and custom infill panels can close the gaps between a gate, a wall, a pier and the fence line. Bring the details of any existing fence you need to match.'],
      ['Can I put a keypad lock on a Colorbond side gate?', 'Often, yes, if the gate frame has a suitable stile and the latch hardware is weather-rated. The gate also needs to be aligned so the lock throws cleanly. We confirm the hardware at the quote.'],
      ['What is the difference between a side access gate and a pedestrian gate?', 'They are usually the same kind of walk-through gate. "Side access" describes the gate into the side passage of the house; "pedestrian" describes a gate for people rather than vehicles. Side gates are sometimes wider to clear bins.'],
      ['Can you build a double or sliding Colorbond driveway gate?', 'Yes, subject to the opening width, clearance, gate weight and posts. Sliding gates suit wide driveways where a swing gate would be in the way. Automation can be planned at the same time.'],
      ['Can you match my existing Colorbond colour?', 'In most cases, yes, subject to the current colour and profile range. A colour name or sample from the existing fence makes the match easier to confirm.'],
      ['Do you install gates in Piara Waters?', 'Yes. We install Colorbond side, pedestrian and driveway gates in Piara Waters and across Southern River, Gosnells, Canning Vale, Harrisdale, Armadale and Byford.']
    ]
  },
  {
    slug: 'aluminium-slat-fencing',
    name: 'Aluminium slat fencing',
    short: 'Modern horizontal slats for privacy with airflow and a clean architectural look.',
    title: 'Aluminium Slat Fencing Perth | Modern Privacy Fencing',
    description: 'Aluminium slat fencing for courtyards, front fences and side passages across Perth\'s south-east. Privacy with airflow, powder-coated finishes and matching gates.',
    eyebrow: 'Modern privacy fencing',
    h1: 'Aluminium slat fencing',
    lead: 'Clean horizontal lines, privacy where you need it and airflow where you don\'t want a solid wall. We build aluminium slat fencing and matching gates across Perth\'s south-east.',
    image: 'assets/slat-gate.jpg',
    body: `
      <p>Horizontal slat fencing is built from posts and rails with individual slats running across the fence line. It has become one of the most requested styles for Perth homes because it looks modern, handles the weather and can provide privacy without completely closing off a courtyard or side passage.</p>

      <h2>Privacy with airflow</h2>
      <p>How private a slat fence feels depends on three things: the width of the slats, the gap between them and the angle you are viewing from. A wide slat with a small gap gives much more screening than a narrow slat with a large gap. If privacy is the main goal, tell us up front so the profile is chosen for the job, not just the look.</p>

      <h2>Where aluminium slat fencing works well</h2>
      <ul>
        <li>Courtyards and entertaining areas</li>
        <li>Front fences that should not look heavy</li>
        <li>Side passages and bin or service screens</li>
        <li>Pool surrounds and feature fencing</li>
        <li>Sloping blocks where the fence needs to step or rake</li>
      </ul>

      <h2>Aluminium vs timber slats</h2>
      <p>Timber slat fencing looks warm and natural, but in Perth's sun it needs ongoing oiling or staining and can warp, split or fade. Powder-coated aluminium costs more up front, but it holds its finish, does not rot and needs very little maintenance. For a low-maintenance modern fence, aluminium is usually the better long-term choice.</p>
      <p>We also install <a href="/services/colorbond-fencing/">Colorbond fencing</a> for solid boundary privacy and <a href="/services/pool-fencing/">pool fencing</a> where a compliant safety barrier is required.</p>

      <h2>Matching gates</h2>
      <p>A slat fence looks best with a matching slat gate. Because the fence is light and rigid, it suits swing and sliding gates, including automated driveway gates. If you plan to automate later, mention it at quote stage so the posts and gate frame are built for it. See our <a href="/services/gates-automation/">gates and automation</a> service.</p>

      <h2>What affects the quote</h2>
      <ul>
        <li>Slat profile, spacing and overall height</li>
        <li>Post spacing, footings and how the fence steps on a slope</li>
        <li>Gate width, hinge side and automation preparation</li>
        <li>Access, removal of the old fence and any retaining</li>
        <li>Powder-coat colour and finish</li>
      </ul>
      <p>We measure on site, show you the profile options and quote the whole job in writing.</p>
    `,
    faqs: [
      ['Is slat fencing private enough?', 'It can be. The slat width and gap control how much you can see through. Tell us if privacy is the priority and we will quote a tighter profile.'],
      ['Does aluminium slat fencing rust?', 'Aluminium does not rust like steel, and a quality powder coat protects the finish. Coastal air is still harder on any metal, so wash it down occasionally.'],
      ['Can the fence follow a slope?', 'Yes. Slat fences can step or rake with the ground. The best method depends on the slope and the look you want.'],
      ['Can you automate a slat gate?', 'Yes, if the gate and posts are built for it. We plan the frame and hinges at quote stage so automation can be added during install or later.']
    ]
  },
  {
    slug: 'pool-fencing',
    name: 'Pool fencing',
    short: 'Compliant pool barriers and self-closing, self-latching gates in glass or aluminium.',
    title: 'Pool Fencing Perth | Compliant Barriers & Self-Closing Gates',
    description: 'Pool fencing and gates across Southern River and Perth\'s south-east. Glass, aluminium and powder-coated barriers with self-closing, self-latching gates.',
    eyebrow: 'Pool safety barriers',
    h1: 'Pool fencing',
    lead: 'A pool fence is a safety barrier first and a design feature second. We install glass, aluminium and powder-coated pool fencing with gates that close and latch on their own.',
    image: 'assets/slat-gate.jpg',
    body: `
      <p>A pool fence is not just another boundary fence. In Western Australia, a pool barrier has to meet safety requirements, and the gate is usually the part that matters most. If you have just bought a home with a pool, are installing a new pool or your existing barrier has seen better days, we can measure the area and quote a compliant barrier.</p>

      <p class="note"><strong>Important:</strong> Pool barrier rules are set by local councils and can change. Always confirm the current requirements with your council or a registered certifier before building or altering a barrier. This page is general information, not a compliance certificate.</p>

      <h2>Barrier first, style second</h2>
      <p>It is easy to choose a glass or slat fence and then discover the gate does not self-close. Start with the barrier requirements, then choose the material. Glass gives visibility, aluminium is light and durable, and powder-coated finishes can match the house. The right choice depends on the pool area, the boundary and what the fence has to do.</p>

      <h2>Materials we install</h2>
      <ul>
        <li><strong>Frameless and framed glass</strong> for a clear view and a modern finish.</li>
        <li><strong>Aluminium</strong> in flat-top, tubular or slat styles.</li>
        <li><strong>Powder-coated steel</strong> where a specific colour or look is wanted.</li>
        <li><strong>Matching gates</strong> with self-closing hinges and self-latching hardware.</li>
      </ul>

      <h2>The gate is the weak point</h2>
      <p>Most failed pool inspections come down to the gate. It should swing away from the pool, close and latch on its own from any position, and stay latched. Hinges and latches wear, so test the gate monthly by letting it swing shut from a partly open position. Keep pot plants, furniture, bins and low branches away from the barrier so they cannot become a step.</p>
      <p>If the pool area needs a matching entrance or an automated gate, see our <a href="/services/gates-automation/">gates and automation</a> service. For a lighter architectural barrier around a courtyard or pool, <a href="/services/aluminium-slat-fencing/">aluminium slat fencing</a> may suit.</p>

      <h2>What to check before you quote</h2>
      <ul>
        <li>The pool area and the full barrier line</li>
        <li>Gaps under the fence and between panels</li>
        <li>The gate swing, latch and hinge condition</li>
        <li>Climbable objects nearby</li>
        <li>Whether the house or side gates form part of the barrier</li>
      </ul>

      <h2>Installation and clean-up</h2>
      <p>We measure the barrier, confirm the material and gate layout, then install the fence and gate. If an existing barrier is being replaced, removal and disposal can be included. We leave the area tidy and test the gate before handover.</p>
    `,
    faqs: [
      ['What height does a pool fence need to be?', 'In WA, pool barriers are generally required to be at least 1.2 metres high, but the details vary by council and property. Confirm the current requirements with your council or a registered certifier.'],
      ['Does the gate need to self-close?', 'Yes, a pool gate should close and latch on its own and swing away from the pool. Test it regularly and repair worn hinges or latches.'],
      ['Can you replace just the gate?', 'Often, yes, if the existing fence is sound and the gate matches the barrier. We can assess the fence and quote a replacement gate or the full barrier.'],
      ['Do you install glass pool fencing?', 'Yes, subject to the site and the barrier requirements. We will discuss glass, aluminium and powder-coated options at the quote.']
    ]
  },
  {
    slug: 'gates-automation',
    name: 'Gates & automation',
    short: 'Driveway, side and slat gates built to match your fence, with automation options.',
    title: 'Gates & Automation Perth | Driveway, Side & Slat Gates',
    description: 'Driveway, side and slat gates across Southern River and Perth\'s south-east. Gates built to match your fencing, with automation-ready frames and hardware.',
    eyebrow: 'Gates & access',
    h1: 'Gates & automation',
    lead: 'A gate should match the fence, not fight it. We build driveway, side and slat gates with the right frame and hardware, and can prepare them for automation.',
    image: 'assets/double-gate.jpg',
    body: `
      <p>A driveway or side gate is the part of the fence everyone uses every day. It needs to look right, clear the ground, swing or slide smoothly and stay aligned. We build gates to match the fencing and plan the frame for the way you want to use it.</p>

      <h2>Driveway gates</h2>
      <p>Driveway gates can be swing or sliding, single or double, and built in a style that matches the fence. For wide openings, the frame and posts need to be sized for the gate's weight and wind load, especially if automation is planned. We confirm the opening, hinge side and clearance at the measure.</p>

      <h2>Side and garden gates</h2>
      <p>Side gates need to clear paths, bins and garden beds while still closing securely. We build pedestrian gates in Colorbond, aluminium and slat styles, with latches and hinges suited to everyday use. For Colorbond side, pedestrian and driveway gates, including custom infill panels and lockable hardware, see our <a href="/services/colorbond-gates/">Colorbond gates</a> service.</p>

      <h2>Slat gates</h2>
      <p>A slat gate looks best when it uses the same profile and spacing as the fence. Because slat fencing is light and rigid, it suits swing and sliding gates, including automated driveway gates. See our <a href="/services/aluminium-slat-fencing/">aluminium slat fencing</a> service for the matching fence.</p>

      <h2>Automation</h2>
      <p>Automation can make a wide driveway gate easier to use, but the gate has to be built for it. Tell us at quote stage if you want automation now or later, so the posts, frame, hinges and stops are suitable. Safety sensors and the power supply are part of the planning, and electrical work is carried out by a qualified electrician where required.</p>

      <h2>What affects the quote</h2>
      <ul>
        <li>Opening width, gate weight and swing or slide direction</li>
        <li>Matching fence profile, colour and height</li>
        <li>Posts, footings and any retaining</li>
        <li>Automation, safety sensors and power access</li>
        <li>Removal of the old gate and fencing</li>
      </ul>
      <p>We measure the opening, talk through the options and quote the gate and any automation preparation in writing.</p>
    `,
    faqs: [
      ['Can you automate an existing gate?', 'Sometimes, if the gate and posts are suitable. We assess the frame, hinges, clearance and power access before recommending automation.'],
      ['Do you build gates to match Colorbond fencing?', 'Yes. We build gates in Colorbond and other profiles to match the fence line. See our <a href="/services/colorbond-gates/">Colorbond gates</a> service and <a href="/services/colorbond-fencing/">Colorbond fencing</a> service.'],
      ['How wide can a swing gate be?', 'It depends on the frame, posts, wind load and whether automation is used. Wide openings often suit a sliding gate. We confirm the best option at the measure.'],
      ['Do you handle the electrical work?', 'Automation planning includes the power and safety requirements. Electrical work is carried out by a qualified electrician where required.']
    ]
  },
  {
    slug: 'boundary-fencing-repairs',
    name: 'Boundary fencing & repairs',
    short: 'New boundary runs, replacement panels and repairs for storm damage or leaning fences.',
    title: 'Boundary Fencing & Fence Repairs | Southern River Perth',
    description: 'Boundary fencing, replacement panels and fence repairs across Southern River and Perth\'s south-east. Storm damage, leaning posts and old fence removal.',
    eyebrow: 'Boundary & repairs',
    h1: 'Boundary fencing & repairs',
    lead: 'New boundary runs, damaged panels and fences that have seen better days. We repair, replace and install fencing across Southern River and the south-east.',
    image: 'assets/project-4.jpg',
    body: `
      <p>Perth wind and winter rain can leave a fence leaning, loose or missing panels. A boundary fence also has to work with your neighbour, your block and the existing fence line. We install new boundary runs, replace damaged sections and repair the parts that can be saved.</p>

      <h2>New boundary fencing</h2>
      <p>If you are replacing a boundary fence, we set out the line, confirm heights and finishes, and quote the whole run. If you are sharing the cost with a neighbour, we can quote the full job so both sides see the same scope. Speak to your neighbour early about timing and access.</p>
      <p>For a solid steel boundary, see our <a href="/services/colorbond-fencing/">Colorbond fencing</a> service. For a more open, modern boundary, consider <a href="/services/aluminium-slat-fencing/">aluminium slat fencing</a>.</p>

      <h2>Repairs and replacement panels</h2>
      <p>Not every damaged fence needs a full replacement. We assess the posts, rails, panels and footings, then recommend the most sensible repair. Where possible, we match the existing profile and colour so the repaired section blends in.</p>
      <ul>
        <li>Storm damage and impact damage</li>
        <li>Leaning or loose posts</li>
        <li>Rusted or bent panels</li>
        <li>Broken gates, hinges and latches</li>
        <li>Old fence removal and disposal</li>
      </ul>

      <h2>Boundary lines and approvals</h2>
      <p>Know where the boundary is before work starts. If there is any doubt about the line, check your title plan or speak to a licensed surveyor. Fence height and location rules vary by council, and pool barriers have their own requirements. We can point out what needs checking, but we do not provide legal or surveying advice.</p>

      <h2>What affects the quote</h2>
      <ul>
        <li>Length, height and condition of the existing fence</li>
        <li>Whether posts and footings can be reused</li>
        <li>Access and room to work</li>
        <li>Removal and disposal of old materials</li>
        <li>Matching the existing colour and profile</li>
      </ul>
      <p>We assess the fence on site and give you a clear written quote for the repair or replacement.</p>
    `,
    faqs: [
      ['Can you repair just part of a fence?', 'Often, yes. If the posts and surrounding panels are sound, a section can be replaced. We assess the fence and recommend a repair or replacement based on condition.'],
      ['Do you remove the old fence?', 'Yes, removal and disposal can be included in the quote.'],
      ['Can you match an existing fence colour?', 'We try to match the existing profile and colour where materials are available. If an exact match is not possible, we will explain the closest option.'],
      ['What if the fence is on the boundary with a neighbour?', 'Talk to your neighbour before work starts. We can quote the whole run and keep the scope clear. Boundary line and cost-sharing questions are best confirmed with your title documents or a surveyor.']
    ]
  },
  {
    slug: 'construction-outdoor-works',
    name: 'Construction & outdoor works',
    short: 'Retaining walls, carports, patios and general building projects around the home.',
    title: 'Construction & Outdoor Works | Southern River Perth',
    description: 'Construction and outdoor works across Southern River and Perth\'s south-east. Retaining walls, carports, patios, pergolas and general home projects.',
    eyebrow: 'Construction & outdoor works',
    h1: 'Construction & outdoor works',
    lead: 'Beyond fencing, we take on outdoor construction around the home — retaining walls, carports, patios and general building projects. One team, one point of contact.',
    image: 'assets/project-2.jpg',
    body: `
      <p>Outdoor projects often start with one job and grow into another: a retaining wall changes the ground level, a new patio needs a screen, and a carport needs a fence line resolved first. We take on construction and outdoor works around the home so the scope can be handled by one team.</p>

      <h2>What we take on</h2>
      <ul>
        <li>Retaining walls and level changes</li>
        <li>Carports and covered outdoor areas</li>
        <li>Patios and pergolas</li>
        <li>General building and outdoor projects</li>
        <li>Fencing and gates as part of the same job</li>
      </ul>

      <h2>Plan the whole job</h2>
      <p>It helps to look at the whole site before work starts. Access, drainage, ground levels, services and the finished use of the space all affect the design and the order of work. We talk through the scope, what needs approval and how the work will be sequenced before quoting.</p>

      <h2>Approvals and engineering</h2>
      <p>Some retaining walls, carports and structural work need approvals, engineering or a building permit. Requirements vary by project and council. We will flag what needs checking and can work with your certifier, engineer or designer where required.</p>

      <h2>Fencing and construction together</h2>
      <p>Because we also install fencing and gates, we can plan the outdoor works and the fence line together. A new retaining wall might change the fence height; a new carport might need a screen or gate. See our <a href="/services/boundary-fencing-repairs/">boundary fencing and repairs</a> and <a href="/services/gates-automation/">gates and automation</a> services.</p>

      <h2>What affects the quote</h2>
      <ul>
        <li>Size, scope and access to the work area</li>
        <li>Ground conditions, levels and drainage</li>
        <li>Materials and finishes</li>
        <li>Approvals, engineering or certification</li>
        <li>Removal and disposal of old materials</li>
      </ul>
      <p>We discuss the scope on site and give you a written quote with the inclusions and any items that need to be confirmed.</p>
    `,
    faqs: [
      ['Do you build retaining walls?', 'Yes, subject to the height, site and approval requirements. We will confirm what engineering or permits are needed before quoting.'],
      ['Can you build a carport or patio?', 'We take on outdoor construction projects including carports, patios and pergolas. The scope and approval requirements are confirmed on site.'],
      ['Do you handle fencing as part of the project?', 'Yes. We install fencing and gates, so the outdoor works and fence line can be planned together.'],
      ['Do I need a permit?', 'It depends on the project, height and location. We will flag the likely approval requirements, but you should confirm them with your local council or certifier.']
    ]
  }
];

const ARTICLES = [
  {
    slug: 'colorbond-vs-aluminium-fencing-perth',
    blog: BLOGS[0],
    title: BLOGS[0].title,
    seoTitle: 'Colorbond vs Aluminium Fencing Perth',
    description: 'Compare Colorbond and aluminium fencing for Perth homes: privacy, strength, maintenance, cost and which material suits your block.',
    image: 'assets/double-gate.jpg',
    labels: ['Fencing', 'Perth', 'Colorbond', 'Aluminium'],
    service: 'colorbond-fencing',
    date: '2026-12-09'
  },
  {
    slug: 'pool-fencing-safety-checklist-wa',
    blog: BLOGS[1],
    title: BLOGS[1].title,
    seoTitle: 'Pool Fence Safety Checklist for WA Homes',
    description: 'A practical pool fence safety checklist for WA homeowners, covering gates, gaps, climbable objects and monthly checks.',
    image: 'assets/slat-gate.jpg',
    labels: ['Pool Fencing', 'Safety', 'Perth', 'Fencing'],
    service: 'pool-fencing',
    date: '2026-12-09'
  },
  {
    slug: 'horizontal-slat-fencing-perth',
    blog: BLOGS[2],
    title: BLOGS[2].title,
    seoTitle: 'Horizontal Slat Fencing for Perth Homes',
    description: 'Why horizontal slat fencing is popular in Perth, how spacing affects privacy, and aluminium vs timber.',
    image: 'assets/slat-gate.jpg',
    labels: ['Slat Fencing', 'Privacy', 'Perth', 'Fencing'],
    service: 'aluminium-slat-fencing',
    date: '2026-12-09'
  },
  {
    slug: 'preparing-property-for-new-fence',
    blog: BLOGS[3],
    title: BLOGS[3].title,
    seoTitle: 'Preparing Your Property for a New Fence',
    description: 'A simple checklist to prepare your property for a new fence: boundaries, access, services, pets and old fence removal.',
    image: 'assets/project-2.jpg',
    labels: ['Fencing', 'Home Improvement', 'Perth'],
    service: 'boundary-fencing-repairs',
    date: '2026-12-09'
  }
];

// Merge the long-form guides into the article list.
GUIDES.forEach((guide) => {
  ARTICLES.push({
    slug: guide.slug,
    blog: { content: guide.content },
    title: guide.title,
    seoTitle: guide.seoTitle,
    description: guide.description,
    image: guide.image,
    labels: guide.labels,
    service: guide.service,
    date: guide.date || TODAY,
    faqs: guide.faqs || []
  });
});

ARTICLES.sort((a, b) => (b.date || TODAY).localeCompare(a.date || TODAY));

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readingTime(html) {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 200));
}

function formatDate(iso) {
  const date = new Date(iso + 'T00:00:00+08:00');
  return date.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Perth' });
}

function articleHtml(article) {
  const service = SERVICES.find((item) => item.slug === article.service);
  if (!service) return article.blog.content;

  return article.blog.content.replace(
    /<a href="https:\/\/kapilconstruction\.com\.au\/">kapilconstruction\.com\.au<\/a>/g,
    `<a href="/services/${service.slug}/">${esc(service.name)}</a> service page`
  );
}

function webp(imagePath) {
  return imagePath ? imagePath.replace(/\.(jpe?g|png)$/i, '.webp') : imagePath;
}

function head({ title, description, urlPath, image, schema, type = 'website', published, modified }) {
  const url = SITE + urlPath;
  const imageUrl = SITE + '/' + (image || 'assets/double-gate.jpg');
  const heroUrl = SITE + '/' + webp(image || 'assets/double-gate.jpg');
  const modifiedDate = modified || published || TODAY;
  const articleMeta = type === 'article' && published
    ? `  <meta property="article:published_time" content="${published}T09:00:00+08:00">
  <meta property="article:modified_time" content="${modifiedDate}T09:00:00+08:00">
`
    : '';
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
${GTM_HEAD}
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="Kapil Construction and Fencing">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#171b1e">
  <link rel="canonical" href="${url}">
  <link rel="alternate" type="application/rss+xml" title="Kapil Construction &amp; Fencing guides" href="${SITE}/feed.xml">
  <link rel="preload" as="image" href="${heroUrl}" fetchpriority="high">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="${type}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Kapil Construction &amp; Fencing">
  <meta property="og:locale" content="en_AU">
  <meta property="og:image" content="${imageUrl}">
${articleMeta}  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/logo.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
${GTM_BODY}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header()}
  <main id="main">
`;
}

function header() {
  return `<header class="site-header" id="top">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="Kapil Construction and Fencing home">
        <img src="/assets/logo.png" alt="" width="52" height="52">
        <span class="brand-text">
          <strong>Kapil</strong>
          <span>Construction &amp; Fencing</span>
        </span>
      </a>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
        <span class="visually-hidden">Menu</span>
      </button>

      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <a href="/services/">Services</a>
        <a href="/areas/">Areas</a>
        <a href="/blog/">Blog</a>
        <a href="/about/">About</a>
        <a href="/#contact">Contact</a>
        <a class="btn btn-small btn-accent" href="tel:${TEL}">${PHONE}</a>
      </nav>
    </div>
  </header>`;
}

function footer() {
  return `  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <img src="/assets/logo.png" alt="" width="44" height="44" loading="lazy">
        <div>
          <strong>Kapil Construction &amp; Fencing</strong>
          <span>Southern River, WA · Mon–Sat 6am–5pm</span>
        </div>
      </div>
      <nav aria-label="Footer">
        <a href="/services/">Services</a>
        <a href="/areas/">Areas</a>
        <a href="/blog/">Blog</a>
        <a href="/tools/fence-calculator/">Fence calculator</a>
        <a href="/about/">About</a>
        <a href="/#contact">Contact</a>
        <a href="/privacy/">Privacy</a>
      </nav>
      <p class="footer-copy">&copy; 2026 Kapil Construction and Fencing. All rights reserved.</p>
    </div>
  </footer>

  <a class="mobile-call" href="tel:${TEL}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2Z"/></svg>
    Call for a free quote
  </a>

  <script src="/script.js"></script>
</body>
</html>`;
}

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    ${items.map((item, index) => {
      const isLast = index === items.length - 1;
      const link = isLast
        ? `<span aria-current="page">${esc(item.name)}</span>`
        : `<a href="${item.path}">${esc(item.name)}</a>`;
      return (index ? '<span aria-hidden="true">/</span>' : '') + link;
    }).join('\n    ')}
  </nav>`;
}

function pageHero({ eyebrow, h1, lead, image, crumbs }) {
  return `<section class="page-hero" style="--page-hero-image:url('/${webp(image)}')">
      <div class="container">
        ${breadcrumbs(crumbs)}
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h1>${esc(h1)}</h1>
        <p class="page-lead">${esc(lead)}</p>
        <div class="hero-actions">
          <a class="btn btn-accent" href="/#contact">Get a free quote</a>
          <a class="btn btn-ghost" href="tel:${TEL}">Call ${PHONE}</a>
        </div>
      </div>
    </section>`;
}

function faqList(faqs) {
  if (!faqs || !faqs.length) return '';
  return `<div class="faq">
        <h2>Frequently asked questions</h2>
        ${faqs.map(([question, answer]) => `<details>
          <summary>${esc(question)}</summary>
          <p>${answer}</p>
        </details>`).join('\n        ')}
      </div>`;
}

function sidebar({ currentService, currentArticle, currentArea }) {
  const related = ARTICLES
    .filter((article) => article.slug !== (currentArticle && currentArticle.slug))
    .sort((a, b) => Number(b.service === currentService) - Number(a.service === currentService))
    .slice(0, 3);
  const nearby = currentArea
    ? (currentArea.nearby || []).map((slug) => AREAS.find((area) => area.slug === slug)).filter(Boolean)
    : [];
  return `<aside class="sidebar">
        <div class="sidebar-card sidebar-quote">
          <p class="eyebrow">Free measure &amp; quote</p>
          <h2>Talk to a local fencer</h2>
          <p>Tell us what you need and we'll arrange a measure on site.</p>
          <a class="btn btn-accent btn-block" href="/#contact">Request a quote</a>
          <a class="sidebar-phone" href="tel:${TEL}">${PHONE}</a>
          <a class="sidebar-whatsapp" href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp us a photo</a>
        </div>
        <div class="sidebar-card">
          <h3>Services</h3>
          <ul class="sidebar-list">
            ${SERVICES.map((service) => `<li${currentService === service.slug ? ' class="is-current"' : ''}><a href="/services/${service.slug}/">${esc(service.name)}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="sidebar-card">
          <h3>Plan your project</h3>
          <ul class="sidebar-list">
            <li><a href="/tools/fence-calculator/">Fence cost calculator</a></li>
            <li><a href="/areas/">Service areas</a></li>
          </ul>
        </div>
        ${nearby.length ? `<div class="sidebar-card">
          <h3>Nearby areas</h3>
          <ul class="sidebar-list">
            ${nearby.map((area) => `<li><a href="/areas/${area.slug}/">Fencing in ${esc(area.name)}</a></li>`).join('\n            ')}
          </ul>
        </div>` : ''}
        <div class="sidebar-card">
          <h3>Fencing guides</h3>
          <ul class="sidebar-list">
            ${related.map((article) => `<li><a href="/blog/${article.slug}/">${esc(article.title)}</a></li>`).join('\n            ')}
          </ul>
        </div>
      </aside>`;
}

function ctaBand() {
  return `<section class="cta-band">
      <div class="container cta-band-inner">
        <div>
          <p class="eyebrow">Free measure &amp; quote</p>
          <h2>Ready to get it done properly?</h2>
          <p>Call, message or send a few details. We'll arrange a time to measure and quote.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-accent" href="/#contact">Request a quote</a>
          <a class="btn btn-ghost" href="tel:${TEL}">Call ${PHONE}</a>
        </div>
      </div>
    </section>`;
}

function areaChips(excludeSlug) {
  return `<section class="area-strip">
      <div class="container area-strip-inner">
        <div>
          <p class="eyebrow">Local service area</p>
          <h2>Fencing across Perth&rsquo;s south-east</h2>
        </div>
        <ul class="area-chips">
          ${AREAS.filter((area) => area.slug !== excludeSlug).map((area) => `<li><a href="/areas/${area.slug}/">${esc(area.name)}</a></li>`).join('\n          ')}
          <li><a href="/areas/">All areas</a></li>
        </ul>
      </div>
    </section>`;
}

function schema(graph) {
  return { '@context': 'https://schema.org', '@graph': [BUSINESS].concat(graph) };
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path ? SITE + item.path : undefined
    }))
  };
}

function faqSchema(faqs) {
  if (!faqs || !faqs.length) return null;

  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer.replace(/<[^>]+>/g, '')
      }
    }))
  };
}

function servicePage(service) {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: service.name, path: `/services/${service.slug}/` }
  ];
  const pageSchema = [
    {
      '@type': 'Service',
      name: service.name,
      serviceType: service.name,
      description: service.description,
      url: SITE + `/services/${service.slug}/`,
      image: SITE + '/' + service.image,
      provider: { '@id': SITE + '/#business' },
      areaServed: ['Southern River', 'Gosnells', 'Canning Vale', 'Harrisdale', 'Piara Waters', 'Armadale', 'Byford', 'Perth south-east']
    },
    breadcrumbSchema(crumbs),
    faqSchema(service.faqs)
  ].filter(Boolean);
  const html = head({
    title: service.title,
    description: service.description,
    urlPath: `/services/${service.slug}/`,
    image: service.image,
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: service.eyebrow,
    h1: service.h1,
    lead: service.lead,
    image: service.image,
    crumbs
  }) + `
    <section class="page-section">
      <div class="container content-layout">
        <article class="prose">
          ${service.body}
          ${faqList(service.faqs)}
        </article>
        ${sidebar({ currentService: service.slug })}
      </div>
    </section>
    ${areaChips()}
    ${ctaBand()}
  </main>
` + footer();
  return html;
}

function articlePage(article) {
  const published = article.date || TODAY;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: article.title, path: `/blog/${article.slug}/` }
  ];
  const pageSchema = [
    {
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      datePublished: published + 'T09:00:00+08:00',
      dateModified: TODAY + 'T09:00:00+08:00',
      author: { '@type': 'Organization', name: 'Kapil Construction and Fencing', url: SITE + '/' },
      publisher: {
        '@type': 'Organization',
        name: 'Kapil Construction and Fencing',
        logo: { '@type': 'ImageObject', url: SITE + '/assets/logo.png' }
      },
      mainEntityOfPage: SITE + `/blog/${article.slug}/`,
      image: SITE + '/' + article.image,
      articleSection: article.labels[0],
      keywords: article.labels.join(', '),
      inLanguage: 'en-AU'
    },
    breadcrumbSchema(crumbs),
    faqSchema(article.faqs)
  ].filter(Boolean);
  const html = head({
    title: article.seoTitle + ' | Kapil Fencing',
    description: article.description,
    urlPath: `/blog/${article.slug}/`,
    image: article.image,
    schema: schema(pageSchema),
    type: 'article',
    published,
    modified: TODAY
  }) + pageHero({
    eyebrow: 'Fencing guide',
    h1: article.title,
    lead: article.description,
    image: article.image,
    crumbs
  }) + `
    <section class="page-section">
      <div class="container content-layout">
        <article class="prose article-body">
          <p class="article-meta">Published ${formatDate(published)} · ${readingTime(article.blog.content)} min read · By Kapil Construction and Fencing</p>
          ${articleHtml(article)}
          ${faqList(article.faqs)}
          <div class="article-cta">
            <h2>Need a fence or gate quoted?</h2>
            <p>We measure on site and give you a clear written quote across Southern River and Perth's south-east.</p>
            <a class="btn btn-accent" href="/#contact">Get a free quote</a>
          </div>
        </article>
        ${sidebar({ currentArticle: article })}
      </div>
    </section>
    ${areaChips()}
    ${ctaBand()}
  </main>
` + footer();
  return html;
}

function servicesIndex() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' }
  ];
  const pageSchema = [
    {
      '@type': 'CollectionPage',
      name: 'Fencing and construction services',
      description: 'Fencing, gates and outdoor construction services across Southern River and Perth\'s south-east.',
      url: SITE + '/services/'
    },
    breadcrumbSchema(crumbs)
  ];
  return head({
    title: 'Fencing & Construction Services | Southern River Perth',
    description: 'Colorbond, aluminium slat and pool fencing, gates, boundary repairs and outdoor construction across Southern River and Perth\'s south-east.',
    urlPath: '/services/',
    image: 'assets/project-3.jpg',
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: 'What we do',
    h1: 'Fencing & construction services',
    lead: 'One local team for fencing, gates and outdoor construction. We measure on site, quote clearly and install across Southern River and Perth\'s south-east.',
    image: 'assets/project-3.jpg',
    crumbs
  }) + `
    <section class="page-section">
      <div class="container">
        <div class="service-links">
          ${SERVICES.map((service) => `<article class="service-link-card">
            <span class="card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 21V7l4-3v17M12 21V7l4-3v17M2 21h20M4 11h4M12 11h4"/></svg>
            </span>
            <h2><a href="/services/${service.slug}/">${esc(service.name)}</a></h2>
            <p>${esc(service.short)}</p>
            <a class="text-link" href="/services/${service.slug}/">View service</a>
          </article>`).join('\n          ')}
        </div>
        <p class="section-more">
          <a class="text-link" href="/areas/">See all service areas</a>
          &nbsp;·&nbsp;
          <a class="text-link" href="/tools/fence-calculator/">Estimate a fence cost</a>
        </p>
      </div>
    </section>
    ${ctaBand()}
  </main>
` + footer();
}

function blogIndex() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' }
  ];
  const pageSchema = [
    {
      '@type': 'CollectionPage',
      name: 'Fencing guides for Perth homeowners',
      description: 'Practical fencing guides for Perth homeowners from Kapil Construction and Fencing.',
      url: SITE + '/blog/'
    },
    breadcrumbSchema(crumbs)
  ];
  return head({
    title: 'Fencing Guides for Perth Homeowners | Kapil Fencing',
    description: 'Practical guides on Colorbond, aluminium slat and pool fencing, fence preparation and choosing the right fence for a Perth home.',
    urlPath: '/blog/',
    image: 'assets/slat-gate.jpg',
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: 'Fencing guides',
    h1: 'Fencing guides for Perth homeowners',
    lead: 'Straight answers on materials, pool safety, boundary fences and getting your property ready for a new fence.',
    image: 'assets/slat-gate.jpg',
    crumbs
  }) + `
    <section class="page-section">
      <div class="container">
        <div class="blog-grid">
          ${ARTICLES.map((article) => `<article class="post-card">
            <a href="/blog/${article.slug}/" class="post-image"><img src="/${webp(article.image)}" alt="${esc(article.title)}" loading="lazy"></a>
            <div class="post-content">
              <p class="post-meta">${formatDate(article.date || TODAY)} · ${readingTime(article.blog.content)} min read</p>
              <h2><a href="/blog/${article.slug}/">${esc(article.title)}</a></h2>
              <p>${esc(article.description)}</p>
              <a class="text-link" href="/blog/${article.slug}/">Read guide</a>
            </div>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>
    ${ctaBand()}
  </main>
` + footer();
}

function areasIndex() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/areas/' }
  ];
  const pageSchema = [
    {
      '@type': 'CollectionPage',
      name: 'Fencing service areas',
      description: 'Fencing, gates and outdoor works across Southern River and Perth\'s south-east.',
      url: SITE + '/areas/'
    },
    breadcrumbSchema(crumbs)
  ];
  return head({
    title: 'Fencing Service Areas | Southern River & Perth South-East',
    description: 'Fencing service areas across Southern River, Gosnells, Canning Vale, Harrisdale, Piara Waters, Armadale and Byford. Local quotes and installs.',
    urlPath: '/areas/',
    image: 'assets/project-4.jpg',
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: 'Where we work',
    h1: 'Fencing service areas',
    lead: 'We install fencing, gates and outdoor works across Southern River and Perth\'s south-east. Find your suburb below.',
    image: 'assets/project-4.jpg',
    crumbs
  }) + `
    <section class="page-section">
      <div class="container">
        <div class="service-links">
          ${AREAS.map((area) => `<article class="service-link-card">
            <span class="card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>
            </span>
            <h2><a href="/areas/${area.slug}/">${esc(area.name)}</a></h2>
            <p>${esc(area.lead)}</p>
            <p class="area-meta">${esc(area.lga)} · ${esc(area.postcode)}</p>
            <a class="text-link" href="/areas/${area.slug}/">Fencing in ${esc(area.name)}</a>
          </article>`).join('\n          ')}
        </div>
        <p class="section-more">Not sure if we cover your suburb? <a class="text-link" href="/#contact">Send us your suburb</a> and we will confirm.</p>
      </div>
    </section>
    ${ctaBand()}
  </main>
` + footer();
}

function areaPage(area) {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/areas/' },
    { name: area.name, path: `/areas/${area.slug}/` }
  ];
  const pageSchema = [
    {
      '@type': 'Service',
      name: `Fencing and gates in ${area.name}`,
      serviceType: 'Fencing, gates and outdoor works',
      description: area.description,
      url: SITE + `/areas/${area.slug}/`,
      image: SITE + '/' + area.image,
      provider: { '@id': SITE + '/#business' },
      areaServed: [
        { '@type': 'Place', name: `${area.name}, WA ${area.postcode}` },
        'Perth south-east'
      ],
      inLanguage: 'en-AU'
    },
    breadcrumbSchema(crumbs),
    faqSchema(area.faqs)
  ].filter(Boolean);
  return head({
    title: area.title,
    description: area.description,
    urlPath: `/areas/${area.slug}/`,
    image: area.image,
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: `Service area · ${area.lga}`,
    h1: `Fencing in ${area.name}`,
    lead: area.lead,
    image: area.image,
    crumbs
  }) + `
    <section class="page-section">
      <div class="container content-layout">
        <article class="prose">
          ${area.body}
          ${faqList(area.faqs)}
        </article>
        ${sidebar({ currentArea: area })}
      </div>
    </section>
    ${ctaBand()}
  </main>
` + footer();
}

function calculatorPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Fence calculator', path: '/tools/fence-calculator/' }
  ];
  const faqs = [
    ['How accurate is the fence cost calculator?', 'It gives a broad ballpark for planning only. The final price depends on the site measure, access, removal, ground conditions, gates and the exact specification.'],
    ['What is not included in the estimate?', 'Retaining walls, permits, engineering, electrical work for automation, asbestos removal and any repairs to services are not included. These are quoted separately when needed.'],
    ['Why is aluminium slat fencing more than Colorbond?', 'Slat fencing uses more individual components and takes longer to set out and assemble. It is usually chosen for the look and airflow rather than the lowest cost per metre.'],
    ['Do you charge for a site measure?', 'No. We measure on site and give you a written quote with the scope and inclusions, with no obligation.']
  ];
  const pageSchema = [
    {
      '@type': 'WebPage',
      name: 'Fence cost calculator Perth',
      description: 'A ballpark fencing cost calculator for Colorbond, aluminium slat and pool fencing in Perth.',
      url: SITE + '/tools/fence-calculator/',
      inLanguage: 'en-AU',
      isPartOf: { '@id': SITE + '/#website' }
    },
    breadcrumbSchema(crumbs),
    faqSchema(faqs)
  ];
  return head({
    title: 'Fence Cost Calculator Perth | Ballpark Fencing Prices',
    description: 'Estimate a ballpark cost for Colorbond, aluminium slat or pool fencing in Perth. Enter the length, gates and removal for an indicative range.',
    urlPath: '/tools/fence-calculator/',
    image: 'assets/project-3.jpg',
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: 'Planning tool',
    h1: 'Fence cost calculator',
    lead: 'Get a ballpark range for your fence before the site measure. Adjust the length, material and extras to see how the numbers move.',
    image: 'assets/project-3.jpg',
    crumbs
  }) + `
    <section class="page-section">
      <div class="container content-layout">
        <article class="prose">
          <p class="note"><strong>This is a planning guide, not a quote.</strong> Fencing prices depend on the site measure, access, removal, ground conditions, gates and the exact specification. We confirm the real number on site.</p>

          <form class="calculator" id="fence-calculator">
            <div class="calculator-grid">
              <div class="field">
                <label for="calc-material">Fence type</label>
                <select id="calc-material" name="material">
                  <option value="colorbond">Colorbond boundary fence</option>
                  <option value="aluminium">Aluminium slat fence</option>
                  <option value="pool-glass">Glass pool fence</option>
                  <option value="pool-aluminium">Aluminium pool fence</option>
                </select>
              </div>
              <div class="field">
                <label for="calc-length">Fence length (metres)</label>
                <input type="number" id="calc-length" name="length" min="1" max="500" step="1" value="20" required>
              </div>
              <div class="field">
                <label for="calc-gates">Number of gates</label>
                <input type="number" id="calc-gates" name="gates" min="0" max="10" step="1" value="0">
              </div>
              <div class="field field-check">
                <label><input type="checkbox" id="calc-removal" name="removal"> Remove and dispose of the old fence</label>
              </div>
              <div class="field field-check">
                <label><input type="checkbox" id="calc-access" name="access"> Difficult access, slope or extra site work</label>
              </div>
            </div>
            <button class="btn btn-accent" type="submit">Estimate ballpark cost</button>
            <p class="form-note">Indicative Perth south-east pricing, reviewed December 2026. Includes GST. Excludes retaining, permits, engineering and electrical work.</p>
          </form>

          <div class="calculator-result" id="calculator-result" role="status" aria-live="polite">
            <p class="eyebrow">Indicative range</p>
            <p class="calculator-total" id="calculator-total">$0 – $0</p>
            <ul class="calculator-breakdown" id="calculator-breakdown"></ul>
            <p class="form-note">Every site is different. Book a free measure for a fixed written quote.</p>
            <a class="btn btn-accent" href="/#contact">Get a fixed quote</a>
          </div>

          <h2>What the calculator includes</h2>
          <ul>
            <li>Supply and install of the selected fence type at a standard residential height.</li>
            <li>Concrete footings, posts, rails and panels or slats.</li>
            <li>Standard pedestrian or driveway gate allowance, if selected.</li>
            <li>Removal and disposal allowance, if selected.</li>
            <li>A planning allowance for difficult access or slope, if selected.</li>
          </ul>

          <h2>What it does not include</h2>
          <p>Retaining walls, engineering, permits, asbestos removal, electrical work for automation, repairs to underground services, landscaping and painting are not included. These are priced separately when they apply.</p>

          <h2>How to use the range</h2>
          <p>Use the range to compare materials and decide whether a project is worth pursuing, not to choose an installer on price alone. A cheap quote that leaves out removal, footings or gates is not comparable with a complete quote. Read <a href="/blog/colorbond-fencing-cost-perth/">what affects the cost of a Colorbond fence</a> for a fuller explanation.</p>
          ${faqList(faqs)}
        </article>
        ${sidebar({})}
      </div>
    </section>
    ${areaChips()}
    ${ctaBand()}
    <script>
      (function () {
        var rates = {
          colorbond: [95, 140],
          aluminium: [150, 240],
          'pool-glass': [300, 480],
          'pool-aluminium': [160, 260]
        };
        var form = document.getElementById('fence-calculator');
        var result = document.getElementById('calculator-result');
        var total = document.getElementById('calculator-total');
        var breakdown = document.getElementById('calculator-breakdown');
        if (!form || !result || !total || !breakdown) return;
        var money = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 });
        function round(value) { return Math.round(value / 50) * 50; }
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          var material = document.getElementById('calc-material').value;
          var length = Math.max(1, Number(document.getElementById('calc-length').value) || 0);
          var gates = Math.max(0, Math.min(10, Number(document.getElementById('calc-gates').value) || 0));
          var removal = document.getElementById('calc-removal').checked;
          var access = document.getElementById('calc-access').checked;
          var rate = rates[material];
          var low = length * rate[0];
          var high = length * rate[1];
          var lines = [length + ' m of fencing at ' + money.format(rate[0]) + '–' + money.format(rate[1]) + ' per metre'];
          if (gates) {
            low += gates * 650;
            high += gates * 1500;
            lines.push(gates + ' gate' + (gates === 1 ? '' : 's') + ' at ' + money.format(650) + '–' + money.format(1500) + ' each');
          }
          if (removal) {
            low += length * 20;
            high += length * 40;
            lines.push('Old fence removal at ' + money.format(20) + '–' + money.format(40) + ' per metre');
          }
          if (access) {
            low *= 1.1;
            high *= 1.1;
            lines.push('10% planning allowance for access, slope or extra site work');
          }
          total.textContent = money.format(round(low)) + ' – ' + money.format(round(high));
          breakdown.innerHTML = lines.map(function (line) { return '<li>' + line + '</li>'; }).join('');
          result.classList.add('is-visible');
        });
      })();
    </script>
  </main>
` + footer();
}

function aboutPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' }
  ];
  const pageSchema = [
    {
      '@type': 'AboutPage',
      name: 'About Kapil Construction and Fencing',
      description: 'A local fencing and construction business working across Southern River and Perth\'s south-east.',
      url: SITE + '/about/',
      inLanguage: 'en-AU',
      about: { '@id': SITE + '/#business' }
    },
    breadcrumbSchema(crumbs)
  ];
  return head({
    title: 'About Kapil Construction & Fencing | Southern River',
    description: 'Meet the local team behind Kapil Construction and Fencing. Colorbond, slat and pool fencing, gates and outdoor works across Perth\'s south-east.',
    urlPath: '/about/',
    image: 'assets/gate.jpg',
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: 'Local & independent',
    h1: 'About Kapil Construction & Fencing',
    lead: 'A local, independent fencing and construction business working across Southern River and Perth\'s south-east.',
    image: 'assets/gate.jpg',
    crumbs
  }) + `
    <section class="page-section">
      <div class="container content-layout">
        <article class="prose">
          <p>Kapil Construction and Fencing is a local business based in Southern River. We install fencing, gates and outdoor construction for homeowners, new builds and property owners across Perth's south-east.</p>

          <h2>One team from measure to handover</h2>
          <p>We keep the process simple. You call or message, we arrange a time to look at the site, and we give you a written quote that sets out the scope. The same team handles the installation and the clean-up, so you are not passed between a salesperson and a subcontractor.</p>
          <p>If something on site does not match the quote, we raise it before the work starts. If a fence can be repaired instead of replaced, we will say so.</p>

          <h2>What we do</h2>
          <ul>
            <li><a href="/services/colorbond-fencing/">Colorbond boundary, side and front fencing</a></li>
            <li><a href="/services/colorbond-gates/">Colorbond side, pedestrian and driveway gates</a></li>
            <li><a href="/services/aluminium-slat-fencing/">Aluminium slat fencing and screens</a></li>
            <li><a href="/services/pool-fencing/">Pool fencing and self-closing gates</a></li>
            <li><a href="/services/gates-automation/">Driveway, side and slat gates</a></li>
            <li><a href="/services/boundary-fencing-repairs/">Boundary fencing and repairs</a></li>
            <li><a href="/services/construction-outdoor-works/">Retaining walls and outdoor works</a></li>
          </ul>

          <h2>Where we work</h2>
          <p>We work across <a href="/areas/southern-river/">Southern River</a>, <a href="/areas/gosnells/">Gosnells</a>, <a href="/areas/canning-vale/">Canning Vale</a>, <a href="/areas/harrisdale/">Harrisdale</a>, <a href="/areas/piara-waters/">Piara Waters</a>, <a href="/areas/armadale/">Armadale</a> and <a href="/areas/byford/">Byford</a>, plus nearby suburbs. See all <a href="/areas/">service areas</a>.</p>

          <h2>Business details</h2>
          <ul>
            <li><strong>Phone:</strong> <a href="tel:${TEL}">${PHONE}</a></li>
            <li><strong>Hours:</strong> Monday–Saturday, 6am–5pm. Sunday closed.</li>
            <li><strong>Service area:</strong> Southern River and Perth's south-east. We come to you; there is no shopfront.</li>
            <li><strong>Quotes:</strong> Free on-site measure and written quote.</li>
            <li><strong>ABN:</strong> Available on request.</li>
          </ul>
          <p>For a quote, call <a href="tel:${TEL}">${PHONE}</a>, message us on WhatsApp, or use the <a href="/#contact">quote form</a>.</p>
        </article>
        ${sidebar({})}
      </div>
    </section>
    ${areaChips()}
    ${ctaBand()}
  </main>
` + footer();
}

function privacyPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy', path: '/privacy/' }
  ];
  const pageSchema = [
    {
      '@type': 'WebPage',
      name: 'Privacy policy',
      description: 'How Kapil Construction and Fencing handles website analytics and enquiry information.',
      url: SITE + '/privacy/',
      inLanguage: 'en-AU',
      isPartOf: { '@id': SITE + '/#website' },
      dateModified: TODAY
    },
    breadcrumbSchema(crumbs)
  ];
  return head({
    title: 'Privacy Policy | Kapil Construction & Fencing',
    description: 'How Kapil Construction and Fencing handles website analytics, cookies and enquiry information. No personal information is sold.',
    urlPath: '/privacy/',
    image: 'assets/double-gate.jpg',
    schema: schema(pageSchema)
  }) + pageHero({
    eyebrow: 'Privacy',
    h1: 'Privacy policy',
    lead: 'How we handle information when you use this website or send an enquiry.',
    image: 'assets/double-gate.jpg',
    crumbs
  }) + `
    <section class="page-section">
      <div class="container content-layout">
        <article class="prose">
          <p class="article-meta">Last updated ${formatDate(TODAY)}</p>

          <h2>Who we are</h2>
          <p>Kapil Construction and Fencing is a fencing and construction business based in Southern River, Western Australia. You can contact us on <a href="tel:${TEL}">${PHONE}</a>.</p>

          <h2>Information you send us</h2>
          <p>If you call, message or send a quote request, we receive the details you choose to provide, such as your name, phone number, suburb and a description of the work. We use that information to respond to your enquiry and prepare a quote.</p>
          <p>The quote form on this website does not send data to a server we control. It opens WhatsApp with a prefilled message, and you decide whether to send it. WhatsApp's own privacy terms apply to that message.</p>

          <h2>Website analytics</h2>
          <p>We use Google Tag Manager and Google Analytics 4 to understand how visitors use the site. Analytics may collect information such as the pages viewed, approximate location, device and browser type, and interactions such as calls or WhatsApp link clicks. We use this to improve the site and measure which pages are useful.</p>
          <p>Google's use of data is governed by Google's privacy policy. You can opt out of Google Analytics with the browser add-on Google provides, or by blocking analytics in your browser settings.</p>

          <h2>Cookies</h2>
          <p>Google Analytics and Google Tag Manager may use cookies or similar storage. The site does not set advertising cookies of its own. You can clear or block cookies in your browser; some site features may still work normally.</p>

          <h2>Hosting and technical logs</h2>
          <p>The site is hosted on GitHub Pages. GitHub may process standard technical information, such as IP addresses and request logs, to operate and secure the service.</p>

          <h2>Sharing</h2>
          <p>We do not sell personal information. We may share information with service providers who help us operate the business or website, or where required by law.</p>

          <h2>Storage and access</h2>
          <p>We keep enquiry information only for as long as needed to respond and manage the job. You can ask us about the information we hold about you by calling <a href="tel:${TEL}">${PHONE}</a>.</p>

          <h2>Changes</h2>
          <p>We may update this policy when our practices or the website change. The updated date at the top of this page shows the latest version.</p>
        </article>
        ${sidebar({})}
      </div>
    </section>
    ${ctaBand()}
  </main>
` + footer();
}

function feedXml() {
  const items = ARTICLES.map((article) => {
    const date = article.date || TODAY;
    const pubDate = new Date(date + 'T09:00:00+08:00').toUTCString();
    return `    <item>
      <title>${esc(article.title)}</title>
      <link>${SITE}/blog/${article.slug}/</link>
      <guid isPermaLink="true">${SITE}/blog/${article.slug}/</guid>
      <description>${esc(article.description)}</description>
      <category>${esc(article.labels[0])}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Kapil Construction &amp; Fencing guides</title>
    <link>${SITE}/blog/</link>
    <description>Practical fencing guides for Perth homeowners from Kapil Construction and Fencing.</description>
    <language>en-AU</language>
    <lastBuildDate>${new Date(TODAY + 'T09:00:00+08:00').toUTCString()}</lastBuildDate>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

function llmsTxt() {
  const services = SERVICES.map((service) => `- [${service.name}](${SITE}/services/${service.slug}/): ${service.short}`).join('\n');
  const areas = AREAS.map((area) => `- [Fencing in ${area.name}](${SITE}/areas/${area.slug}/): ${area.lga}, postcode ${area.postcode}.`).join('\n');
  const articles = ARTICLES.map((article) => `- [${article.title}](${SITE}/blog/${article.slug}/): ${article.description}`).join('\n');
  return `# Kapil Construction and Fencing

> Fencing and construction business serving Southern River and Perth's south-east, Western Australia. Colorbond, aluminium slat and pool fencing, gates, boundary repairs and outdoor works. Free on-site measure and written quote. Phone 0404 584 062. Monday to Saturday, 6am to 5pm. Sunday closed. The business is mobile and does not publish a street address.

## Services

${services}

## Service areas

${areas}

## Guides

${articles}

## Key pages

- [Home](${SITE}/): Business overview, gallery, quote form and contact details.
- [Fence cost calculator](${SITE}/tools/fence-calculator/): Ballpark fencing cost ranges for Perth.
- [About](${SITE}/about/): How the business works and what it does.
- [Privacy policy](${SITE}/privacy/): Analytics and enquiry privacy information.

## Contact

- Phone: 0404 584 062
- WhatsApp: https://wa.me/61404584062
- Website: ${SITE}/
`;
}

function sitemap() {
  const urls = [
    { loc: '/', priority: '1.0', changefreq: 'monthly' },
    { loc: '/services/', priority: '0.9', changefreq: 'monthly' },
    ...SERVICES.map((service) => ({ loc: `/services/${service.slug}/`, priority: '0.8', changefreq: 'monthly' })),
    { loc: '/areas/', priority: '0.8', changefreq: 'monthly' },
    ...AREAS.map((area) => ({ loc: `/areas/${area.slug}/`, priority: '0.7', changefreq: 'monthly' })),
    { loc: '/blog/', priority: '0.8', changefreq: 'weekly' },
    ...ARTICLES.map((article) => ({ loc: `/blog/${article.slug}/`, priority: '0.6', changefreq: 'monthly' })),
    { loc: '/tools/fence-calculator/', priority: '0.7', changefreq: 'monthly' },
    { loc: '/about/', priority: '0.5', changefreq: 'yearly' },
    { loc: '/privacy/', priority: '0.2', changefreq: 'yearly' }
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((item) => `  <url>
    <loc>${SITE}${item.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
}

function writePage(relativePath, html) {
  const target = path.join(ROOT, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, 'utf8');
  console.log('Wrote', relativePath);
}

SERVICES.forEach((service) => writePage(`services/${service.slug}/index.html`, servicePage(service)));
writePage('services/index.html', servicesIndex());
ARTICLES.forEach((article) => writePage(`blog/${article.slug}/index.html`, articlePage(article)));
writePage('blog/index.html', blogIndex());
AREAS.forEach((area) => writePage(`areas/${area.slug}/index.html`, areaPage(area)));
writePage('areas/index.html', areasIndex());
writePage('tools/fence-calculator/index.html', calculatorPage());
writePage('about/index.html', aboutPage());
writePage('privacy/index.html', privacyPage());
writePage('sitemap.xml', sitemap());
writePage('feed.xml', feedXml());
writePage('llms.txt', llmsTxt());
console.log('Done. Pages:', 4 + SERVICES.length + ARTICLES.length + AREAS.length + 3);
