'use strict';

const { colourRangeSection } = require('./colours');

const COLOUR_RANGE_SECTION = colourRangeSection();

// Additional long-form guides. These are merged with the original BLOGS
// entries in tools/build.js.
module.exports = [
  {
    slug: 'colorbond-fencing-cost-perth',
    title: 'Colorbond Fencing Cost in Perth: What Affects the Price',
    seoTitle: 'Colorbond Fencing Cost Perth',
    description: 'What goes into a Colorbond fencing quote in Perth, why per-metre prices vary, and how to compare quotes on the same specification.',
    image: 'assets/project-3.jpg',
    imageAlt: 'Cream Colorbond fence around a newly built home in Perth',
    labels: ['Colorbond', 'Cost Guide', 'Perth', 'Fencing'],
    service: 'colorbond-fencing',
    date: '2026-12-09',
    content: `
<p>“How much per metre?” is the first question most homeowners ask about Colorbond fencing, and it is the hardest one to answer honestly without seeing the block. Two fences with the same length can have very different prices once access, removal, ground conditions, gates and the old fence are taken into account.</p>

<p>This guide explains what is actually inside a Colorbond quote and what makes the number move. It is not a price list. The useful number is the one you get after a site measure, on a written quote that uses a clear specification.</p>

<h2>Why there is no single Perth-wide price</h2>
<p>A per-metre rate only means something when two quotes describe the same job. One quote might include removal and disposal, concrete footings, a gate and GST. Another might price the panels only, with posts and removal as extras. Comparing those two numbers tells you nothing useful.</p>

<p>Colorbond fencing is also affected by the shape of the block. A straight 30-metre run with drive-through access is a different job from a 30-metre run down a narrow side passage with a shed, a retaining wall and an old fence full of concrete footings.</p>

<h2>What a proper Colorbond quote should include</h2>
<ul>
  <li><strong>Posts, rails and panels</strong> in the agreed height, profile and colour.</li>
  <li><strong>Concrete footings</strong> sized for the fence height and ground conditions.</li>
  <li><strong>A gate</strong> if one is needed, including hinges, latch and any frame preparation.</li>
  <li><strong>Removal and disposal</strong> of the old fence, if that is part of the scope.</li>
  <li><strong>Labour, site set-out and clean-up.</strong></li>
  <li><strong>GST</strong> and any exclusions stated clearly.</li>
</ul>
<p>Ask for the quote to say what is included and what is not. A quote that is silent on removal, footings or gates is not a cheaper quote until those items are priced in.</p>

<h2>What moves the price up or down</h2>
<table>
  <thead>
    <tr><th>Factor</th><th>Why it matters</th></tr>
  </thead>
  <tbody>
    <tr><td>Total length and height</td><td>More panels, posts and rails, and more labour. Taller fences also catch more wind and need stronger footings.</td></tr>
    <tr><td>Access</td><td>Narrow side passages, steps, sheds and locked gates slow the work down and can change how materials are handled.</td></tr>
    <tr><td>Old fence removal</td><td>Timber, steel, concrete footings and green waste all take time and tip fees to remove.</td></tr>
    <tr><td>Ground conditions</td><td>Rock, roots, buried concrete and unstable soil can add digging time or require different footings.</td></tr>
    <tr><td>Corners, steps and slopes</td><td>Each corner, step or rake needs extra cutting and setting out. Sloping blocks are slower than flat runs.</td></tr>
    <tr><td>Gates</td><td>A wide driveway gate needs a stronger frame and posts than a pedestrian gate.</td></tr>
    <tr><td>Colour and profile</td><td>Some colours and profiles cost more or have different availability. Estate guidelines can also limit the choice.</td></tr>
    <tr><td>Retaining and drainage</td><td>If the fence line needs a retaining wall or drainage work, that is a separate scope and should be quoted separately.</td></tr>
  </tbody>
</table>

<h2>How to compare fencing quotes properly</h2>
<ol>
  <li><strong>Check the specification.</strong> Height, colour, profile, post spacing and gate size should match across quotes.</li>
  <li><strong>Check what is excluded.</strong> Removal, disposal, retaining, permits and painting are common exclusions.</li>
  <li><strong>Ask who is doing the work.</strong> Is the person quoting the same person installing, or is the job subcontracted?</li>
  <li><strong>Ask about warranty and defects.</strong> Get the warranty terms in writing, including what happens if a post moves or a panel is damaged.</li>
  <li><strong>Do not choose on price alone.</strong> The cheapest quote often leaves out removal, uses fewer posts or cuts corners on footings. Those shortcuts show up later.</li>
</ol>

<h2>What to have ready for the measure</h2>
<ul>
  <li>The approximate fence length, or the property plan if you have one.</li>
  <li>Any boundary survey or pegs, especially if the fence line is unclear.</li>
  <li>Photos of the old fence, access and any problem areas.</li>
  <li>A rough idea of where the gates will sit and which way they need to open.</li>
  <li>Any estate or council guidelines you have received.</li>
</ul>

<h2>The bottom line</h2>
<p>A fair Colorbond price is the price for the whole job, measured on site, with the scope written down. If you want a number you can compare, ask every fencer to quote the same height, colour, gate and removal scope. See our <a href="/services/colorbond-fencing/">Colorbond fencing service</a> for what we install, or read <a href="/blog/colorbond-vs-aluminium-fencing-perth/">Colorbond vs aluminium fencing</a> before you choose a material.</p>
    `,
    faqs: [
      ['How much does Colorbond fencing cost per metre in Perth?', 'There is no reliable single rate. The price depends on height, access, removal, ground conditions, gates and the specification. We measure on site and quote the whole job in writing.'],
      ['Is Colorbond cheaper than aluminium?', 'For a standard boundary run, Colorbond is often the more economical way to get solid privacy. Decorative aluminium and slat systems usually cost more per metre. Compare quotes on the same height and scope.'],
      ['Does the quote include removing the old fence?', 'Only if it is listed. Removal and disposal can be included, but it should be stated clearly in the quote.'],
      ['How long does a Colorbond fence last?', 'A properly installed Colorbond fence is a long-term fence. Lifespan depends on the finish, coastal exposure, footings, maintenance and how well the fence was installed.']
    ]
  },
  {
    slug: 'fence-height-rules-wa',
    title: 'Fence Height Rules in WA: Front, Side and Corner Blocks',
    seoTitle: 'Fence Height Rules WA: Front, Side & Corner',
    description: 'How high can a fence be in WA? A practical guide to boundary, front and corner block height rules, retaining walls and approvals.',
    image: 'assets/project-4.jpg',
    imageAlt: 'Cream Colorbond boundary fence beside a newly built Perth home',
    labels: ['Fencing', 'Rules', 'WA', 'Boundary'],
    service: 'boundary-fencing-repairs',
    date: '2026-12-09',
    content: `
<p>Fence height is one of the most common reasons a fencing project gets held up. The rules are not the same for every block, and the number that applies to a side boundary may not apply to a front fence, a corner block or a fence above a retaining wall.</p>

<p>This is general information for WA homeowners, not legal or planning advice. Always confirm the current requirements with your local council or a registered certifier before you order materials or start work.</p>

<h2>Two sets of rules can apply</h2>
<ol>
  <li><strong>Council planning and building rules.</strong> These cover fence height, location, corner sightlines and sometimes materials.</li>
  <li><strong>Estate or developer guidelines.</strong> Newer estates often have design covenants that set fence heights, colours and materials.</li>
</ol>
<p>A fence can meet one set of rules and still fail another. Check both before you commit.</p>

<h2>Side and rear boundary fences</h2>
<p>Many WA councils use <strong>1.8 metres</strong> as a common threshold for side and rear boundary fences, but this is not universal. Some areas have different limits, and a taller fence may need approval. The way height is measured can also matter, especially where the ground slopes or a retaining wall changes the level.</p>
<p>If you are replacing an existing fence at the same height, do not assume it is automatically compliant. Older fences are sometimes taller than what is currently allowed.</p>

<h2>How high can a front fence be in WA?</h2>
<p>There is no single front fence height that applies across Western Australia. Many councils set a lower limit for front boundaries than for side and rear fences, and some assess the design, setback and sightlines as well as the height. A solid front fence that looks fine on a plan can create a visibility problem at a corner.</p>
<p>Corner blocks and busy roads often have extra sightline requirements. Confirm the requirements for your address before choosing a height and material.</p>

<h2>Retaining walls and sloping ground</h2>
<p>Height is usually measured from the ground level at the base of the fence. On a sloping block, that can mean the fence looks much taller from the low side. A retaining wall can also change the effective height and may need its own approval or engineering.</p>
<p>If the fence line needs retaining, get the retaining scope quoted separately. Do not assume the fence posts can double as a retaining structure.</p>

<h2>Neighbours and height disputes</h2>
<p>If you share a boundary, talk to your neighbour before changing the height or style. A taller fence can affect their light, views, drainage or the way their side of the property feels. In some cases, a planning approval or neighbour consultation is required. Keep the conversation and any agreement in writing.</p>
<p>See our guide to <a href="/blog/dividing-fence-neighbour-guide-wa/">dividing fences and neighbours in WA</a> for a practical process.</p>

<h2>Before you order</h2>
<ul>
  <li>Check your council's current fence rules for your address.</li>
  <li>Check estate or developer design guidelines.</li>
  <li>Confirm the boundary line and ground levels.</li>
  <li>Check any retaining wall or drainage requirements.</li>
  <li>Put the agreed height and style in the written quote.</li>
</ul>
<p>We measure the fence line and flag the things that need checking, but the approval responsibility stays with the property owner. If you are ready to price the job, see our <a href="/services/colorbond-fencing/">Colorbond fencing</a> and <a href="/services/boundary-fencing-repairs/">boundary fencing and repairs</a> services.</p>
    `,
    faqs: [
      ['How high can a front fence be in WA?', 'There is no single height across WA. Many councils set a lower limit for front boundaries than for side and rear fences, and corner blocks often have extra sightline rules. Check your council’s current requirements for the address before ordering.'],
      ['Is 1.8m the maximum fence height in WA?', 'Many councils use 1.8m as a common threshold for side and rear fences, but it is not universal. Front fences, corner blocks and estates can have different rules. Confirm with your council.'],
      ['When does a front fence need approval?', 'Usually when it exceeds the council’s height, setback or sightline rules, or when the property is in a heritage or special area. Confirm the current requirements with your council before ordering.'],
      ['Does a retaining wall count towards fence height?', 'It can affect the effective height and may need separate approval or engineering. Get the retaining and fencing scopes checked together.'],
      ['Who is responsible for checking fence rules?', 'The property owner should confirm the current requirements with their council or certifier. A fencer can flag likely issues but does not issue approvals.']
    ]
  },
  {
    slug: 'dividing-fence-neighbour-guide-wa',
    title: 'Dividing Fences and Neighbours in WA: What the Act Means',
    seoTitle: 'Dividing Fences Act 1961 WA | What to Know',
    description: 'What the Dividing Fences Act 1961 means for WA neighbours: boundary checks, quotes, cost sharing and common disputes.',
    image: 'assets/project-2.jpg',
    imageAlt: 'Cream Colorbond fence enclosing the side yard of a new brick home',
    labels: ['Boundary Fencing', 'Neighbours', 'WA', 'Fencing'],
    service: 'boundary-fencing-repairs',
    date: '2026-12-09',
    content: `
<p>A boundary fence is shared by two properties, so it is rarely just a fencing decision. It is a conversation about the boundary line, the existing fence, the height and style, access, timing and cost. Getting the process right at the start is much easier than fixing a dispute afterwards.</p>

<p>This guide is general information, not legal advice. Western Australia has a <strong>Dividing Fences Act 1961</strong>, and the current process and cost-sharing rules should be confirmed with the relevant authority or a lawyer if there is a disagreement.</p>

<h2>What does the Dividing Fences Act 1961 cover?</h2>
<p>The Act sets out the framework for dividing fences between adjoining properties in Western Australia, including responsibility for the fence and how costs can be shared. Council planning rules and any private agreement can also affect what is built, so check all of them before ordering.</p>

<h2>1. Confirm the boundary line first</h2>
<p>Do not order a fence until you know where the boundary actually is. If there is any doubt, check your title plan or engage a licensed surveyor. A fence built in the wrong place can be expensive to move, even if it looks straight.</p>
<p>Boundary pegs are sometimes missing or buried. If the fence line is unclear, sort it out before the installer arrives.</p>

<h2>2. Talk to your neighbour early</h2>
<p>Let your neighbour know what you are planning before you get quotes. Cover the fence line, height, material, colour, removal of the old fence, access and timing. Ask whether they have any concerns about plants, drainage, sheds or services near the boundary.</p>
<p>A short conversation at the start is better than a surprise when a crew arrives. If the conversation is difficult, put your proposal in writing and keep a copy.</p>

<h2>3. Agree on the specification</h2>
<p>“A new Colorbond fence” is not a specification. The quote should state the height, colour, profile, post spacing, gate size and what happens to the old fence. If the fence is on a slope, confirm whether it will step or rake. If one side needs retaining, that should be a separate scope.</p>
<p>Both neighbours should understand what is being built and who is paying for what before work starts.</p>

<h2>4. Get written quotes</h2>
<p>Ask for a written quote that separates the fence, gate, removal and any extras. If the cost is being shared, a clear quote makes the split easier to discuss. Keep the quote and any messages about the agreed scope.</p>

<h2>5. Understand cost sharing is not automatic</h2>
<p>The Dividing Fences Act sets out a process for dividing fences, but it does not mean every neighbour automatically pays half of every fencing job. The contribution can depend on the type of fence, the condition of the existing fence, the purpose of the work and whether the proposed fence is a reasonable dividing fence.</p>
<p>If there is a disagreement about cost, get advice rather than trying to resolve it by installing first and arguing later.</p>

<h2>6. Check council and estate rules</h2>
<p>Height, front fence rules, corner sightlines and estate design guidelines can all affect what is allowed. A fence that suits one block may not be permitted on another. Check before ordering materials, especially for front fences and corner blocks.</p>
<p>See our <a href="/blog/fence-height-rules-wa/">fence height rules guide</a> for more detail.</p>

<h2>7. Protect the boundary and services</h2>
<p>Before digging, check for underground services. Water, gas, electrical conduits, sewer, irrigation and drainage can all be close to the fence line. Use the free Before You Dig service and check your property plan. If a service is in the way, tell the installer before the day.</p>
<p>Move plants, bins, trailers and anything else blocking access. If the only access is through the house or a narrow passage, mention it at quote stage.</p>

<h2>8. Record the finished job</h2>
<p>Take photos of the finished fence, the gate and the boundary line. Keep the quote, invoice, warranty and any neighbour agreement. If a post moves, a panel is damaged or a gate needs adjustment, you will have the paperwork ready.</p>

<h2>What if the neighbour will not agree?</h2>
<p>If you cannot reach an agreement, get advice on your rights and the correct process under the Dividing Fences Act. Do not rely on a verbal assumption that the neighbour will pay later. A fencing contractor can quote and install the work, but cannot decide a legal cost-sharing dispute.</p>

<p>We install new boundary fences, replacement panels and gates across Southern River and Perth. See our <a href="/services/boundary-fencing-repairs/">boundary fencing and repairs</a> service, or read <a href="/blog/colorbond-fencing-cost-perth/">what affects the cost of a Colorbond fence</a> before you compare quotes.</p>
    `,
    faqs: [
      ['Does my neighbour have to pay half of a new fence?', 'Not automatically. Cost sharing depends on the circumstances and the Dividing Fences Act process. Get advice if you cannot agree.'],
      ['Can I replace a fence without talking to my neighbour?', 'You should talk to them first. The fence is on a shared boundary, and access, height, drainage and cost can all affect them.'],
      ['What if the fence is not on the boundary?', 'Confirm the boundary with your title plan or a licensed surveyor before work starts. Moving a fence later is expensive.'],
      ['Who removes the old fence?', 'Removal and disposal can be included in the fencing quote. Make sure the scope is written down and both neighbours understand what is happening.']
    ]
  },
  {
    slug: 'colorbond-colour-guide-perth',
    title: 'Choosing a Colorbond Colour for Your Perth Home',
    seoTitle: 'Colorbond Colour Guide Perth',
    description: 'How to choose a Colorbond fence colour for a Perth home, including light versus dark colours, heat, dust, estate guidelines and resale.',
    image: 'assets/double-gate.jpg',
    imageAlt: 'Dark grey Colorbond double driveway gate and matching fence at a Perth home',
    labels: ['Colorbond', 'Colours', 'Design', 'Perth'],
    service: 'colorbond-fencing',
    date: '2026-12-09',
    content: `
<p>Colour is the part of a fence you notice every day. It can make a boundary recede, tie a new build together or make a small courtyard feel closed in. It is also one of the easiest decisions to get wrong if you choose from a phone screen instead of a sample in the actual light.</p>

<p>This guide covers the practical side of choosing a Colorbond colour for a Perth home. Check the current Colorbond range and your estate guidelines before ordering, because colours and availability can change.</p>

${COLOUR_RANGE_SECTION}

<h2>Start with the house, not the fence</h2>
<p>The fence should relate to the roof, gutters, render, brick and paving. It does not have to match exactly, but it should look deliberate. A common approach is to use the roof or gutter colour as the starting point and choose a fence colour one step lighter or darker.</p>
<p>If the house already has a strong colour, a neutral fence usually works better than a second strong colour. If the house is mostly white or light render, a darker fence can ground the property and define the boundary.</p>

<h2>Light colours</h2>
<p>Light and warm neutrals such as Surfmist, Domain, Paperbark, Evening Haze, Shale Grey, Harvest and Dune are popular for coastal and contemporary homes. They reflect more heat, make a small yard feel bigger and are less likely to show every dust mark. They can also look softer against garden beds and lawns. See the <a href="/blog/ellenbrook-colorbond-fence-stairs-domain/">Ellenbrook Domain fence</a> for a recent example.</p>
<p>The trade-off is that a very light fence can show dirt near the bottom and may look dirty faster in a dusty or sandy area. A mid-tone can be more forgiving.</p>

<h2>Mid-tone colours</h2>
<p>Mid-tones such as Riversand, Pale Eucalypt, Wilderness, Jasper, Basalt, Wallaby, Windspray and Woodland Grey sit between light and dark. They are a practical choice for Perth because they hide dust reasonably well, work with many roof colours and do not dominate the garden. They also suit both traditional and modern homes.</p>

<h2>Dark colours</h2>
<p>Deep, rich colours such as Ironstone, Monument, Cottage Green, Deep Ocean and Manor Red create a strong, modern boundary. They look sharp against light render and green gardens, and they can make a fence feel like a design feature rather than a utility line.</p>
<p>Dark colours absorb more heat, can show dust and scratches more readily, and may fade more noticeably over time. If you choose a dark fence, wash it down occasionally and check the finish for damage. Check estate guidelines too — some developments restrict dark colours.</p>

<h2>Heat, glare and Perth sun</h2>
<p>A fence in full afternoon sun gets hot. Lighter colours generally stay cooler to the touch, which matters if children or pets are near the fence. Dark colours can also make a narrow side passage feel hotter and more enclosed.</p>
<p>Colour is not the only factor — airflow, shade and the amount of paving around the fence all affect how hot a space feels.</p>

<h2>Estate and council guidelines</h2>
<p>Newer estates often have design guidelines that specify approved fence colours, heights and materials. Some councils also have requirements for front fences or heritage areas. Check the guidelines before you order, especially if you are in a new development or on a corner block.</p>

<h2>Toppers, height and the top line</h2>
<p>The top of the fence is part of the colour decision. A standard Colorbond panel gives a clean, solid line. A slat or decorative topper adds detail and can lift the effective height without making the whole fence look heavier. On a light fence, a matching topper keeps the line soft; on a dark fence, a lighter topper adds contrast.</p>
<p>A topper is not just a decorative extra. It adds surface area to the fence, so the posts, frame and fixings still have to suit the height and wind load. Check the height rules and estate guidelines before adding one, because a topper can change the effective height of the fence.</p>

<div class="prose-gallery">
  <figure>
    <img src="/assets/colorbond-decorative-topper.webp" alt="Cream Colorbond fence with a decorative perforated aluminium topper above a brick paved side passage" loading="lazy" width="1600" height="1200">
    <figcaption>A cream Colorbond fence with a decorative topper, viewed along the side passage.</figcaption>
  </figure>
  <figure>
    <img src="/assets/colorbond-laser-cut-topper.webp" alt="Close-up of a laser-cut decorative topper above a cream Colorbond fence" loading="lazy" width="1600" height="1200">
    <figcaption>The laser-cut detail in the topper, with the Colorbond panel below.</figcaption>
  </figure>
</div>

<h2>How to test a colour</h2>
<ul>
  <li>Get a physical sample, not just a screen image.</li>
  <li>Look at it in morning, midday and late afternoon light.</li>
  <li>Hold it against the roof, gutter, brick and paving.</li>
  <li>Check how it looks next to the neighbouring fence and garden.</li>
  <li>Ask for the colour name and code in the written quote.</li>
</ul>

<h2>Resale and long-term appeal</h2>
<p>Neutral colours are usually the safest choice for resale because they suit more buyers and landscaping styles. A strong colour can look great, but it narrows the range of people who will love it. If you plan to sell in the next few years, choose a colour that works with the house rather than a trend.</p>

<p>We install Colorbond fencing in the colour and profile agreed at the quote. See our <a href="/services/colorbond-fencing/">Colorbond fencing service</a>, or compare materials in <a href="/blog/colorbond-vs-aluminium-fencing-perth/">Colorbond vs aluminium fencing</a>.</p>
    `,
    faqs: [
      ['What is the most popular Colorbond fence colour?', 'Neutral mid-tones and dark charcoal tones are common in Perth. The best colour depends on the house, roof, garden and estate guidelines.'],
      ['Do dark Colorbond fences fade?', 'All painted finishes can change over time with sun and weather. Dark colours can show the change more. Check the current warranty and care instructions.'],
      ['Can I match my fence to my roof?', 'You can, but an exact match is not essential. Many homes look better with the fence one shade lighter or darker than the roof.'],
      ['Do I need approval for a fence colour?', 'Some estates and heritage areas have colour requirements. Check your developer guidelines and council requirements before ordering.'],
      ['Is it Colorbond or Colourbond?', 'COLORBOND® steel is the BlueScope brand name. “Colourbond” is a common spelling people use in search and conversation, and it refers to the same steel fencing. Ask for Colorbond by name when you request a quote or colour sample.']
    ]
  },
  {
    slug: 'sloping-block-fencing-perth',
    title: 'Fencing a Sloping Block in Perth: Options and What to Expect',
    seoTitle: 'Fencing a Sloping Block Perth',
    description: 'How fencing works on a sloping block in Perth, including stepped versus raked fences, retaining walls, drainage and access.',
    image: 'assets/project-4.jpg',
    imageAlt: 'Cream Colorbond boundary fence beside a newly built Perth home',
    labels: ['Fencing', 'Sloping Blocks', 'Perth', 'Boundary'],
    service: 'boundary-fencing-repairs',
    date: '2026-12-09',
    content: `
<p>A sloping block changes the way a fence is built. The fence still has to be straight, secure and consistent, but the panels, posts and gate need to deal with a change in ground level. Done well, a stepped or raked fence looks intentional. Done badly, it looks like a fence that is fighting the hill.</p>

<p>This guide explains the main options for fencing a sloping block in Perth and the things to check before you get a quote.</p>

<h2>Stepped fences</h2>
<p>A stepped fence is built in level sections, with each section dropping or rising at a post. It is the most common approach for Colorbond boundary fencing on a slope. The panels stay square and the fence line follows the ground in a series of steps.</p>
<p>Stepping can look neat, but the size of the step matters. Large steps can leave gaps at the bottom or make the fence look uneven. The installer should set out the steps so the fence looks balanced from both sides.</p>
<p>See how this works in practice in our <a href="/blog/colorbond-fence-bayswater-monument-trimdek/">Bayswater Monument Trimdek project</a>, where stepped panels and multiple plinth heights follow a sloping side passage. The <a href="/blog/ellenbrook-colorbond-fence-stairs-domain/">Ellenbrook Domain fence</a> shows the same stepped approach beside a stairway.</p>

<h2>Raked or sloped fences</h2>
<p>A raked fence follows the slope continuously, with the top and bottom of the panels running parallel to the ground. It can look smoother than a stepped fence on a gentle slope, but it needs more careful cutting and framing. Aluminium slat fencing can also be raked or stepped.</p>
<p>Raking is not always the best option for a steep block. At some point, the angle becomes impractical and stepping is the better solution.</p>

<h2>Retaining walls</h2>
<p>If the ground level changes sharply, a retaining wall may be needed before the fence. The retaining wall holds the soil, and the fence sits above or behind it. Do not assume the fence posts can do the retaining work — they are not designed for it.</p>
<p>Retaining walls may need engineering or approval depending on height and location. Get the retaining scope quoted and checked separately from the fence.</p>

<h2>Drainage and water flow</h2>
<p>A fence can change how water moves across a block. If the fence line blocks a natural flow path, water can collect against the fence or run into a neighbour's property. Check the drainage before work starts, especially on a sloping block.</p>
<p>Weep holes, ag drains and garden levels may need to be adjusted. This is easier to plan before the fence is built than to fix afterwards.</p>

<h2>Access and material handling</h2>
<p>Sloping blocks are often harder to access. A wheelbarrow full of concrete is difficult to move up a steep path, and long panels are awkward on stairs or narrow side passages. Access can affect the time and cost of the job.</p>
<p>Tell the installer about steps, retaining walls, gates, sheds and anything else in the way. Photos at quote stage help.</p>

<h2>What affects the quote</h2>
<ul>
  <li>The steepness and length of the slope</li>
  <li>Whether the fence is stepped, raked or a combination</li>
  <li>Retaining, drainage and ground conditions</li>
  <li>Access and room to move materials</li>
  <li>Gate positions and clearance</li>
</ul>

<p>We measure the slope, talk through the options and quote the fence and any retaining separately. See our <a href="/services/boundary-fencing-repairs/">boundary fencing and repairs</a> service or read <a href="/blog/fence-height-rules-wa/">fence height rules in WA</a> before you order.</p>
    `,
    faqs: [
      ['Can Colorbond fencing go on a slope?', 'Yes. It can be stepped or raked, depending on the slope and the look you want. The installer sets out the posts to suit the ground.'],
      ['Do I need a retaining wall for a fence?', 'Only if the ground level needs to be held. A fence post is not a retaining wall. Get the retaining scope checked separately.'],
      ['How is fence height measured on a slope?', 'Height is generally measured from ground level at the base of the fence, but the effective height can look different from the low side. Check the rules for your block.'],
      ['Does a sloping block cost more to fence?', 'It can, because stepping, raking, access and retaining take more time. A site measure is the only way to know for your block.']
    ]
  },
  {
    slug: 'fence-installation-day-guide',
    title: 'Fence Installation Day: What to Expect',
    seoTitle: 'Fence Installation Day Guide',
    description: 'A practical guide to fence installation day in Perth: how to prepare, what happens on site, how long it takes and what to check at handover.',
    image: 'assets/gate.jpg',
    imageAlt: 'Cream Colorbond side gate with a black latch in a narrow side passage',
    labels: ['Fencing', 'Installation', 'Checklist', 'Perth'],
    service: 'boundary-fencing-repairs',
    date: '2026-12-09',
    content: `
<p>Most of a fencing project is decided before installation day: the measure, the quote, the colour, the gate and the scope. Installation day is where it all comes together. A little preparation makes the day smoother and helps you get the finish you expected.</p>

<h2>Before the crew arrives</h2>
<ul>
  <li><strong>Clear access.</strong> Move bins, trailers, garden furniture, toys and anything blocking the side passage or fence line.</li>
  <li><strong>Move vehicles.</strong> Leave room for a ute or trailer to park and unload.</li>
  <li><strong>Secure pets.</strong> Keep dogs and cats inside or away from the work area.</li>
  <li><strong>Protect plants.</strong> Move pots and flag garden beds that need to be worked around.</li>
  <li><strong>Check services.</strong> Tell the installer about water, gas, electrical, sewer or irrigation lines near the fence line.</li>
  <li><strong>Confirm the boundary.</strong> If there are pegs or a survey, have it available.</li>
</ul>

<h2>What happens first</h2>
<p>The crew will set out the fence line and confirm the height, corners, gate positions and access. If the old fence is being removed, that usually happens before the new posts go in. Materials are checked against the agreed colour and profile.</p>
<p>If something does not match the quote, raise it before the work starts. It is much easier to fix a colour or gate issue before the panels are installed.</p>

<h2>Posts, footings and panels</h2>
<p>Posts are set in concrete and checked for line, height and plumb. The concrete needs time to cure before the fence is loaded, so the crew may set posts and return later, or work in stages. Panels, rails and the gate are then fitted and adjusted.</p>
<p>Weather can affect the schedule. Concrete and painting do not like heavy rain, and strong wind makes panel handling harder. A good installer plans around the forecast rather than rushing.</p>

<h2>How long does it take?</h2>
<p>A straight residential fence can be a one-day job in good conditions. Removal, sloping ground, narrow access, gates, retaining and long runs add time. The written quote should give you an expected timeframe, and the crew should tell you if the schedule changes.</p>

<h2>At handover</h2>
<ul>
  <li>Walk the fence line and check the height, colour and finish.</li>
  <li>Open and close the gate. Check the latch, hinges and clearance.</li>
  <li>Look for gaps at the bottom, especially on a slope.</li>
  <li>Check that the site is clean and old materials are removed.</li>
  <li>Ask for care instructions and warranty information.</li>
  <li>Keep the quote, invoice and any photos.</li>
</ul>

<h2>After installation</h2>
<p>Keep heavy loads and vehicles away from new posts until the concrete has cured. Wash the fence occasionally, check the fixings and test the gate. If something moves or a latch stops working, contact the installer before trying to fix it yourself.</p>
<p>Test the gate monthly, keep the latch clear of sand and garden waste, and check the hinges for wear. A gate that drags or misses the latch should be adjusted before the hardware wears further.</p>

<p>We measure, quote and install fencing across Southern River and Perth. See our <a href="/services/boundary-fencing-repairs/">boundary fencing and repairs</a> service, or read <a href="/blog/preparing-property-for-new-fence/">how to prepare your property for a new fence</a>.</p>
    `,
    faqs: [
      ['Do I need to be home on installation day?', 'Not necessarily, but someone should be available to confirm access, services and the scope. If you cannot be there, leave clear instructions and a contact number.'],
      ['How long does fence installation take?', 'A straightforward residential run can be one day. Removal, slopes, gates, retaining and access can add time. The quote should set out the expected timeframe.'],
      ['Can the fence be installed in the rain?', 'Light rain may not stop work, but heavy rain can affect footings and finishes. The installer should plan around the weather and tell you if the schedule changes.'],
      ['What should I check when the job is finished?', 'Check the line, height, colour, gate operation, gaps, clean-up and any agreed extras. Keep the quote, invoice and warranty.']
    ]
  },
  {
    slug: 'best-fence-for-privacy-perth',
    title: 'Best Fence for Privacy in Perth: Colorbond, Slat or Timber?',
    seoTitle: 'Best Privacy Fence Perth',
    description: 'Compare Colorbond, aluminium slat and timber fencing for privacy in Perth, including noise, airflow, maintenance and cost.',
    image: 'assets/slat-gate.jpg',
    imageAlt: 'Cream horizontal slat gate installed in a narrow side passage',
    labels: ['Privacy', 'Fencing', 'Perth', 'Comparison'],
    service: 'colorbond-fencing',
    date: '2026-12-09',
    content: `
<p>Privacy is the main reason most people replace a boundary fence. But “private” can mean different things: blocking a neighbour's view, screening a busy road, hiding a bin area or making a courtyard feel enclosed. The best fence depends on which problem you are solving.</p>

<h2>Privacy is not just height</h2>
<p>A taller fence helps, but height alone does not guarantee privacy. Gaps between panels, the angle of a second-storey window, the slope of the block and the distance between the fence and the house all affect how much you can see. A 1.8-metre fence close to a living room window can feel more private than a 2.1-metre fence far away.</p>
<p>Check the rules before increasing height. See <a href="/blog/fence-height-rules-wa/">fence height rules in WA</a>.</p>

<h2>Colorbond: the solid privacy option</h2>
<p>A Colorbond fence is a continuous steel panel, so it blocks sightlines and takes the edge off street noise. It is the most straightforward way to get solid privacy along a boundary. It also handles Perth weather well and needs very little maintenance.</p>
<p>The trade-off is that a solid fence blocks airflow and can make a narrow side passage hot. It also catches wind, so the posts and footings need to be right. See our <a href="/services/colorbond-fencing/">Colorbond fencing service</a>.</p>

<h2>Aluminium slat: privacy with airflow</h2>
<p>Aluminium slat fencing can be very private if the slats are wide and the gaps are small. It looks modern and lets some air through, which suits courtyards and entertaining areas. The privacy level depends on the profile and spacing, so ask for a sample or a photo of the actual profile.</p>
<p>A wide slat with a small gap gives much more screening than a narrow slat with a large gap. If privacy is the priority, say so at quote stage. See our <a href="/services/aluminium-slat-fencing/">aluminium slat fencing service</a>.</p>

<h2>Timber: good privacy, more maintenance</h2>
<p>Timber fencing can provide solid privacy and a natural look. In Perth's sun, it needs oiling or staining and can warp, split or fade. It is a good option if you like the look and are prepared to maintain it. For a low-maintenance fence, Colorbond or aluminium is usually the better long-term choice.</p>

<h2>Comparison</h2>
<table>
  <thead>
    <tr><th>Fence</th><th>Privacy</th><th>Airflow</th><th>Maintenance</th><th>Best for</th></tr>
  </thead>
  <tbody>
    <tr><td>Colorbond</td><td>High</td><td>Low</td><td>Low</td><td>Boundary privacy and noise</td></tr>
    <tr><td>Aluminium slat</td><td>Medium to high</td><td>Medium</td><td>Low</td><td>Courtyards, front fences and modern homes</td></tr>
    <tr><td>Timber</td><td>High</td><td>Low</td><td>Medium to high</td><td>Natural look with maintenance</td></tr>
  </tbody>
</table>

<h2>Other ways to improve privacy</h2>
<ul>
  <li>Plant screening trees or hedges in front of the fence.</li>
  <li>Use a pergola, shade sail or outdoor screen to block a specific view.</li>
  <li>Add a gate or side screen to close a gap.</li>
  <li>Check where the overlooking actually comes from before spending money on height.</li>
</ul>

<p>If you are not sure which option suits your block, we can measure and talk through the privacy trade-offs. See our <a href="/services/">fencing and construction services</a>, or compare <a href="/blog/colorbond-vs-aluminium-fencing-perth/">Colorbond and aluminium</a> in more detail.</p>
    `,
    faqs: [
      ['What is the most private fence?', 'A solid Colorbond or timber fence gives the most visual privacy. A tightly spaced aluminium slat fence can also be very private.'],
      ['Does a Colorbond fence reduce noise?', 'It can take the edge off street noise, but it is not soundproof. Noise reduction depends on the fence height, density and the source of the noise.'],
      ['Can I make my fence taller for privacy?', 'Possibly, but height rules vary by council, location and estate. Check before changing the height.'],
      ['Is slat fencing private enough?', 'It depends on the slat width and gap. A wide slat with a small gap gives much more privacy than a narrow slat with a large gap.']
    ]
  },
  {
    slug: 'fencing-a-new-build-perth',
    title: 'Fencing a New Build in Perth: Timing and Checklist',
    seoTitle: 'Fencing a New Build Perth',
    description: 'A checklist for fencing a new build in Perth, including timing, boundary pegs, developer guidelines, services, retaining and access.',
    image: 'assets/project-2.jpg',
    imageAlt: 'Cream Colorbond fence enclosing the side yard of a new brick home',
    labels: ['New Builds', 'Fencing', 'Perth', 'Checklist'],
    service: 'boundary-fencing-repairs',
    date: '2026-12-09',
    content: `
<p>Fencing a new build is different from replacing an old fence. The block may still be active, the levels may not be final, and the developer or builder may have rules about when and how the fence can go in. Plan the fence early so it does not hold up the move-in date.</p>

<h2>When should you book the fence?</h2>
<p>Talk to a fencer once the slab is down and the site levels are known, or earlier if you want to understand the options. The fence itself usually goes in after the builder has finished the external works, but the quote and colour can be organised much earlier.</p>
<p>If the block has retaining, paving or a driveway still to come, plan the fence around those levels. The fence should meet the finished ground, not the temporary site level.</p>

<h2>Get the boundary pegs and levels</h2>
<p>New blocks can have missing or buried pegs. If the boundary is unclear, engage a licensed surveyor before the fence is set out. The fence line should follow the true boundary, not the edge of the driveway or the temporary fence.</p>
<p>Final ground levels matter too. If the builder is still changing levels, wait until they are settled. A fence set to the wrong level can end up with gaps or retaining problems.</p>

<h2>Check the developer and estate guidelines</h2>
<p>New estates often have design guidelines covering fence height, colour, material, front fence style and corner blocks. Some also require approval before construction. Get the current guidelines and pass them to your fencer so the quote matches the rules.</p>
<p>If the estate has a preferred colour palette, choose the fence colour early. It is easier to match the house and roof before the build is finished.</p>

<h2>Check services and easements</h2>
<p>New estates have services running through the block, sometimes close to the boundary. Check the property plan and use Before You Dig before digging. Easements may restrict where posts or retaining walls can go.</p>
<p>If a service is in the way, the fence may need to be adjusted or the service relocated by the relevant authority.</p>

<h2>Retaining and drainage</h2>
<p>New blocks are often cut and filled, so the ground level at the boundary may not match the neighbour's. A retaining wall may be needed to hold the difference. Retaining and fencing are separate scopes, and retaining may need engineering or approval.</p>
<p>Plan drainage at the same time. Water should not be trapped against the fence or directed onto a neighbour's property.</p>

<h2>Access and temporary fencing</h2>
<p>Building sites are busy. Confirm when the builder will remove the temporary fence, where materials can be delivered and whether the driveway or side access will be available. If the fence is going in before the driveway, the crew may need a different access plan.</p>

<h2>New build fencing checklist</h2>
<ul>
  <li>Confirm the boundary pegs or arrange a survey.</li>
  <li>Get the estate design guidelines and any approval forms.</li>
  <li>Confirm final ground levels with the builder.</li>
  <li>Check services and easements.</li>
  <li>Decide on fence height, colour, material and gates.</li>
  <li>Confirm how the fence will meet the finished ground levels.</li>
  <li>Book the fence after external works but before landscaping.</li>
  <li>Keep the quote, approvals and warranty.</li>
</ul>

<p>We install boundary, side and front fencing for new builds across Southern River and Perth. See our <a href="/services/boundary-fencing-repairs/">boundary fencing and repairs</a> service or read <a href="/blog/preparing-property-for-new-fence/">how to prepare your property for a new fence</a>.</p>
    `,
    faqs: [
      ['When should I order fencing for a new build?', 'Get a quote early, then book the install after the builder has finished external works and the levels are settled.'],
      ['Do I need to use the builder’s fencer?', 'Not usually, but check your building contract and estate guidelines. Some estates require approved colours or styles.'],
      ['What if the boundary pegs are missing?', 'Engage a licensed surveyor to confirm the boundary before the fence is set out. Do not guess from the driveway or temporary fence.'],
      ['Can I install fencing before the landscaping is finished?', 'Plan the fence around the final levels and paving. The fence should meet the finished ground, and the gate needs to clear the finished surface.']
    ]
  },
  {
    slug: 'colorbond-gate-locks-keypads-perth',
    title: 'Colorbond Gate Locks and Keypads: A Perth Homeowner’s Guide',
    seoTitle: 'Colorbond Gate Locks & Keypads Perth',
    description: 'Lockable latches, keyed locks and keypad access for Colorbond side gates in Perth, and what to check before fitting hardware to a side or driveway gate.',
    image: 'assets/gate.jpg',
    imageAlt: 'Cream Colorbond side gate with a black latch in a narrow side passage',
    labels: ['Gates', 'Security', 'Perth', 'Hardware'],
    service: 'colorbond-gates',
    date: '2026-12-10',
    content: `
<p>The lock is a small piece of hardware that decides how a gate feels every day. Get it right and the gate closes with one hand, stays secure and lets the right people through. Get it wrong and the latch misses, the key sticks, or the keypad gives up in the weather.</p>

<p>This guide covers the common options for a Colorbond gate in Perth: a lockable latch, a keyed lock and a keypad lock. It also explains what suits a side access gate, a pedestrian gate and a double driveway gate, and what to check before the hardware is ordered.</p>

<h2>Start with how the gate is used</h2>
<p>Hardware should follow the job, not the other way around. A side gate used by the family every day has different needs from a gate that is opened once a week, and a wide driveway gate puts more load on its hinges and lock.</p>
<ul>
  <li><strong>Everyday side access:</strong> easy opening, secure closing and a lock that does not fight the latch.</li>
  <li><strong>Front pedestrian gate:</strong> a neat keyed lock or keypad, with a solid frame and hinges.</li>
  <li><strong>Double driveway gate:</strong> one leaf often stays fixed with a drop bolt while the other carries the latch or lock.</li>
  <li><strong>Sliding gate:</strong> the lock or latch engages in the closed position, and the gate must be aligned so it does not load the lock.</li>
  <li><strong>Rental property:</strong> a keypad can avoid key handovers, but the code needs to be changed when tenants change.</li>
</ul>

<h2>Lockable latch: the simple, robust choice</h2>
<p>A Colorbond gate with a lockable latch is the most straightforward secure option. The latch holds the gate closed, and the lockable version has a provision for a padlock. A common example is a D-latch or a pad bolt with a hasp that accepts a padlock.</p>
<p>The advantages are real: there is no battery, no code to remember and no lock body to fit inside the gate frame. If the padlock is lost, it can be cut off and replaced. The trade-off is that you need to carry a key, and a padlock sitting in the weather will eventually need lubricating or replacing.</p>
<p>A lockable latch works best on a side gate that is used regularly but does not need keyless access. Use a padlock that suits exterior use, keep the latch aligned, and avoid hanging a heavy lock on a small latch that was not designed for it.</p>

<h2>Keyed locks: neater than a padlock</h2>
<p>A keyed lock is built into the gate frame or handle rather than hanging on the outside. It can be keyed on one side or both, depending on the lock and how the gate is used. A Colorbond pedestrian gate with a keyed lock looks cleaner than a padlock and is harder to tamper with.</p>
<p>The catch is the frame. A lock body needs enough room in the gate stile, and the latch or deadbolt has to line up with a strike on the post. On a narrow or lightweight gate, there may not be room for the lock you want. This is worth confirming at quote stage, before the gate is built.</p>
<p>Keyed locks also raise a key-management question. If several people need access, a keypad may be more practical. If one household key is enough, a keyed lock is simple and reliable.</p>

<h2>Keypad locks: convenience with conditions</h2>
<p>A side gate with a keypad lock is convenient for a family, a cleaner, a gardener or a tenant. There is no key to hide under a pot, and the code can be changed when access needs to change. Keypads range from mechanical push-button locks to electronic units with a keypad and a backup key.</p>
<p>Mechanical keypads do not need batteries, but the code is set in the lock and changing it may be less convenient. Electronic keypads need batteries or power, and the batteries will eventually need replacing. Choose a unit rated for exterior use, mount it where it has some shelter from direct rain, and keep the backup key accessible.</p>
<p>The gate still has to be right. A keypad lock needs a suitable stile, a latch that lines up and a gate that does not sag. If the gate drags on the paving or the post has moved, a new keypad will not fix it. Fix the alignment first, then fit the hardware.</p>
<p>Keypads are a convenience, not a substitute for a solid gate. Gate height, sheet infill, hinge security and a frame that cannot be easily lifted out of its hinges all matter. A lock only controls the latch; it does not make a flimsy gate secure.</p>

<h2>What suits a Colorbond gate frame</h2>
<p>Colorbond gate infill is a profiled steel sheet, and the hardware should be fixed into the gate frame, not just the sheet. A lock body, latch and hinges all need solid steel behind them. On a double Colorbond driveway gate, the two leaves meet at a central drop bolt or latch, and the fixed leaf needs a way to stay put when the gate is closed.</p>
<p>For a sliding Colorbond gate, the lock or latch engages when the gate is closed. The track or cantilever carries the weight, so the lock should not be used to pull the gate into alignment. Keep the track clear and check the rollers or carriage so the gate keeps closing in the same position.</p>

<h2>Driveway gates: plan the whole opening</h2>
<p>A double driveway gate needs more than a lock on one leaf. The fixed leaf usually needs a drop bolt or a pair of gate stops so it cannot be pushed open, and the moving leaf needs a latch or lock that lines up with the post. If the two leaves meet in the middle, a cane bolt or centre drop bolt keeps the closed gate rigid.</p>
<p>On a wide or heavy gate, the lock should not be the only thing holding the gate in line. The hinges, posts and stops carry the weight, and the lock simply secures the opening. If the gate has dropped or the posts have moved, fix that first so the lock is not forced to compensate.</p>

<h2>Installation and alignment matter more than the lock</h2>
<p>A gate that latches properly is a gate that was installed properly. The posts need to be plumb, the hinges need to suit the gate weight, and the gate needs enough clearance to swing without dragging. The latch and strike then line up without force.</p>
<p>Perth weather is hard on hardware. Dust, UV and winter rain all take a toll. A simple monthly check is enough for most homes:</p>
<ul>
  <li>Open and close the gate slowly and listen for scraping or a change in the swing.</li>
  <li>Check that the latch engages fully without lifting or pushing the gate.</li>
  <li>Look at the hinges for wear, loose screws or movement in the post.</li>
  <li>Clear leaves and sand from a sliding track, and check the rollers or cantilever.</li>
  <li>Replace keypad batteries before they fail, and keep a backup key accessible.</li>
  <li>Lubricate moving parts with a product suited to exterior hardware.</li>
</ul>
<p>If the gate has dropped, fix the hinge or post rather than adjusting the lock. A lock that is forced to compensate for a sagging gate will wear out quickly.</p>

<h2>What to ask at quote stage</h2>
<p>Tell us how the gate will be used and who needs access. The quote can then include the right gate frame, latch, lock or keypad. Useful details include:</p>
<ul>
  <li>The opening width and height, and whether the gate is single, double or sliding.</li>
  <li>Whether you want a lockable latch, a keyed lock or a keypad.</li>
  <li>Whether several people need access, or keys should be keyed alike.</li>
  <li>Any estate or strata rules about gate style and colour.</li>
</ul>
<p>We install <a href="/services/colorbond-gates/">Colorbond side, pedestrian and driveway gates</a> across Southern River and Perth, including <a href="/areas/piara-waters/">Piara Waters</a>. For a gate and hardware quote, call 0404 584 062 or send a few details through the <a href="/#contact">quote form</a>.</p>
    `,
    faqs: [
      ['Can I add a keypad lock to an existing Colorbond gate?', 'Often, yes, if the gate frame has a suitable stile and the existing latch can be aligned with the new hardware. We assess the gate, frame and clearance before recommending a unit.'],
      ['Is a lockable latch secure enough for a side gate?', 'It can be, provided the gate and frame are solid and the padlock is suitable for exterior use. A keyed lock or keypad is neater and more convenient, but it is not automatically more secure.'],
      ['Can I fit a keypad to a double driveway gate?', 'Often, yes. One leaf can carry the keypad lock while the fixed leaf uses a drop bolt or gate stops. The frame, stiles and latch alignment need to suit the hardware, so confirm the details at the quote.'],
      ['What maintenance does gate hardware need?', 'Check the swing and latch monthly, keep hinges and moving parts lubricated, clear a sliding track, tighten loose fixings and replace keypad batteries before they fail.'],
      ['Do you install gates and locks in Piara Waters?', 'Yes. We install Colorbond side, pedestrian and driveway gates in Piara Waters and nearby suburbs, with lockable latches, keyed locks and keypad options discussed at the quote.']
    ]
  },
  {
    slug: 'colorbond-fence-bayswater-monument-trimdek',
    title: 'Bayswater Colorbond Fence: Monument Trimdek, Step-Downs and Plinths',
    seoTitle: 'Colorbond Fence Bayswater | Trimdek Project',
    description: 'A Bayswater fence project in Monument Colorbond Trimdek, with stepped panels and multiple plinths to follow a sloping side passage.',
    image: 'assets/colorbond-fence-bayswater.jpg',
    imageAlt: 'Monument Colorbond Trimdek fence stepped down a sloping side passage in Bayswater',
    suburb: 'Bayswater',
    colour: 'Monument',
    labels: ['Colorbond', 'Project', 'Bayswater', 'Perth'],
    service: 'colorbond-fencing',
    date: '2026-12-10',
    content: `
<p>Some fences are decided by the colour. This one was decided by the ground. The side passage at this Bayswater home falls along its length, the paving is established, and the fence line runs tight to the house. A standard straight run would have left gaps under the sheets or a fence that looked like it was sliding downhill.</p>

<p>The finished job uses Monument Colorbond Trimdek sheets, set in stepped panels, with multiple plinth heights built to suit the ground conditions. This post walks through what was done and why those details matter on a sloping block.</p>

<h2>Project details</h2>
<table>
  <thead>
    <tr><th>Detail</th><th>Specification</th></tr>
  </thead>
  <tbody>
    <tr><td>Location</td><td>Bayswater, Perth</td></tr>
    <tr><td>Fence</td><td>Colorbond Trimdek, vertical sheets</td></tr>
    <tr><td>Colour</td><td>Monument</td></tr>
    <tr><td>Ground</td><td>Sloping brick-paved side passage</td></tr>
    <tr><td>Detail</td><td>Stepped panels with multiple plinth heights</td></tr>
    <tr><td>Completed</td><td>December 2026</td></tr>
  </tbody>
</table>

<h2>Why the side passage needed a different approach</h2>
<p>A fence on flat ground is mostly about length and height. On a slope, every panel has its own ground level. The bottom of the fence has to meet the paving without burying the sheets or leaving a gap that collects rubbish and lets pets through. The top of the fence also has to look deliberate from the house, the street and the neighbouring side.</p>

<p>The side passage here is narrow, paved in brick and used for everyday access. That combination rules out a simple run of standard panels. The fence needed to follow the fall without turning into a staircase of random heights, and it had to be built without damaging the paving or blocking the passage.</p>

<h2>Monument: a dark, practical colour</h2>
<p>Monument is one of the most popular Colorbond colours for a reason. The dark charcoal sits well against brick, render, grey roofs and greenery, and it gives a fence a crisp, finished edge. On this home it ties the new fence to the roof and the darker tones around the side passage.</p>

<p>Dark colours are also practical in a busy passage. They show less road grime and general dust than a light fence, although they can show water marks and fingerprints. A occasional wash down with a hose and a soft brush keeps the finish even. Check the current colour range and availability with the supplier before ordering, especially if the fence has to match an existing Colorbond item.</p>

<h2>Trimdek sheets: a finer rib than a standard fence</h2>
<p>Trimdek is a Colorbond wall cladding profile with narrow, deeper ribs. Compared with a standard corrugated fence sheet, it gives a sharper vertical line and more shadow along the fence. The ribs add stiffness to the sheet, which suits a tall side fence that has to look straight from a close viewing distance.</p>

<p>The profile only works if it has a proper frame behind it. The sheets are fixed to top, bottom and mid rails, and the fixings need to engage the frame rather than just the sheet. On a narrow passage, the frame also has to be set accurately because any variation in the post line is visible at close range.</p>

<h2>Step-downs: keeping the top of the fence level</h2>
<p>There are two common ways to handle a slope. A raked fence follows the ground continuously, with the top and bottom of the panels running parallel to the slope. A stepped fence is built in level sections, with the posts dropping at each step. This job uses steps.</p>

<p>Each panel is set level, the posts step down the passage, and the sheets stay vertical. The result is a series of clean horizontal panel tops instead of one long diagonal. Stepping takes more setting out and more frame work, but it gives a neater result on a fall like this, and it makes the bottom detail easier to control because every panel gets its own plinth height.</p>

<p>Step size matters. Small, regular steps look intentional. Large or uneven steps can make the fence look like it is chasing the ground. The steps here were set out from the actual paving levels along the run, not from a single measurement at the front.</p>

<h2>Plinths: meeting the ground without gaps</h2>
<p>The plinth is the solid base section below each panel. On this job the plinth height changes along the run, so the bottom of the fence meets the brick paving cleanly. That is the multiple-plinth part of the build: one height would have worked at one end and left a gap or buried the sheet at the other.</p>

<p>Plinths do more than close a gap. They keep the bottom of the Colorbond sheet out of the soil and garden mulch, which helps the finish last, and they give the fence a solid visual base instead of a floating sheet edge. On older brick paving, levels can move over time, so the plinth heights need to be set from what is actually there.</p>

<p>If the ground falls sharply, a plinth is not a substitute for a retaining wall. Retaining holds soil; a fence plinth closes the base of the fence. If the level change needs to be held, that is a separate scope and should be checked before the fence is built.</p>

<h2>Working in a narrow side passage</h2>
<p>Access is the part of a fencing job that never shows in the finished photo. Sheets, posts, rails and tools had to be carried through a narrow passage beside the house. The paving was protected, cuts were kept on site, and the work area was cleaned at the end of the job.</p>

<p>The fence line also runs close to the house, so the posts and frames needed accurate set-out. A small error in the post line is easy to see when you are standing a metre away. The finished run had to clear the paving, line up with the house and keep the passage usable.</p>

<figure class="article-video">
  <video controls playsinline preload="metadata" poster="/assets/colorbond-fence-bayswater-poster.webp" width="464" height="832">
    <source src="/assets/colorbond-fence-bayswater.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
  <figcaption>A short walkthrough of the finished fence and stepped plinth line.</figcaption>
</figure>

<h2>What the finished fence shows</h2>
<p>The close-up views show the two details that make the job work: the fine Trimdek ribs above, and the solid plinth below meeting the paving. The wider view shows how the panels step down the passage while the top of each panel stays level.</p>

<div class="prose-gallery">
  <figure>
    <img src="/assets/colorbond-side-gate-perth.webp" alt="Monument Colorbond Trimdek fence with a solid plinth beside brick paving in Bayswater" loading="lazy" width="1600" height="900">
    <figcaption>The Trimdek ribs above the solid plinth, with the paving falling along the passage.</figcaption>
  </figure>
  <figure>
    <img src="/assets/colorbond-side-gate-perth-2.webp" alt="Stepped Monument Colorbond fence following a sloping side passage in Bayswater" loading="lazy" width="1600" height="900">
    <figcaption>Each panel steps down with the ground, and the plinth height changes to suit.</figcaption>
  </figure>
</div>

<figure class="prose-figure prose-figure--portrait">
  <img src="/assets/colorbond-fence-bayswater-2.webp" alt="Monument Colorbond Trimdek fence viewed along a Bayswater side passage" loading="lazy" width="1200" height="1600">
  <figcaption>Looking along the finished run, with the panels stepping down the slope.</figcaption>
</figure>

<h2>Maintenance for a Colorbond fence in Perth</h2>
<p>A Colorbond fence does not need painting or oiling, but it is not maintenance-free. Perth sun, dust and winter rain all leave their mark. A simple routine keeps the finish and the frame in good condition:</p>
<ul>
  <li>Wash the fence down once or twice a year with water and a soft brush. Avoid abrasive pads and harsh cleaners.</li>
  <li>Check the fixings and rails after strong wind, and tighten anything that has worked loose.</li>
  <li>Keep soil, mulch and garden waste below the plinth, not banked against the sheets.</li>
  <li>Trim plants and vines so they do not hold moisture against the fence.</li>
  <li>Touch up scratches with a matching touch-up paint if the coating is damaged.</li>
</ul>

<h2>What a similar project costs</h2>
<p>A stepped fence on a sloping passage is not priced like a straight run. The main cost drivers are the length and height, the number of steps, the plinth heights, access, removal of the old fence and the colour and profile. Narrow side access and older paving can add time, and any retaining or drainage work is quoted separately.</p>

<p>For a planning range, try the <a href="/tools/fence-calculator/">fence cost calculator</a>. For a proper number, we measure the slope and the ground conditions on site and put the scope in writing. The <a href="/blog/colorbond-fencing-cost-perth/">Colorbond fencing cost guide</a> explains what should be included in a quote.</p>

<h2>Thinking about a fence on a sloping block?</h2>
<p>Send a few photos of the fence line, the slope and the access before the measure. Photos make it easier to talk through whether a stepped or raked fence suits the block, and whether the base needs plinths or a retaining wall. See our <a href="/services/colorbond-fencing/">Colorbond fencing service</a> or read the <a href="/blog/sloping-block-fencing-perth/">guide to fencing a sloping block in Perth</a>.</p>

<p>We built this fence in <a href="/areas/bayswater/">Bayswater</a> and work across Perth, with most projects in Southern River and the surrounding suburbs. Travel and access are confirmed at quote stage. Call 0404 584 062 or send the details through the <a href="/#contact">quote form</a>.</p>
    `,
    faqs: [
      ['What is a stepped Colorbond fence?', 'A stepped fence is built in level panels, with the posts dropping or rising at each step instead of the whole fence following the slope on an angle. It suits sloping blocks and keeps the panel tops level.'],
      ['What is a fence plinth?', 'A plinth is the solid base section below a fence panel. It closes the gap between the bottom of the fence and the ground, and the height can change along a sloping run so the fence meets the paving cleanly.'],
      ['Why use Trimdek sheets for a fence?', 'Trimdek has a finer, deeper rib than a standard corrugated fence sheet, which gives a sharper vertical look. It still needs a proper frame and fixings to perform as a fence.'],
      ['Is Monument a good Colorbond fence colour?', 'Monument is a popular dark charcoal that suits brick, render and grey roofs. It hides grime well but can show dust and water marks, so an occasional wash down helps.'],
      ['Do you build fences in Bayswater?', 'We built this Bayswater project and can quote nearby jobs. Our regular service area is Southern River and across Perth, and travel is confirmed at quote stage.'],
      ['How much does a stepped fence on a slope cost?', 'It depends on the length, height, number of steps, plinth heights, access, removal and the fence specification. There is no reliable flat per-metre rate for a sloping block; a site measure is the only way to price it properly.']
    ]
  },
  {
    slug: 'ellenbrook-colorbond-fence-stairs-domain',
    title: 'Ellenbrook Colorbond Fence on Stairs: Domain with Multiple Step-Ups',
    seoTitle: 'Colorbond Fence on Stairs Ellenbrook | Domain',
    description: 'See how a Colorbond Domain fence was stepped up a stairway in Ellenbrook, with multiple step-ups, clean fixings and a tidy finish.',
    image: 'assets/ellenbrook-domain-fence-stairs-1.jpg',
    imageAlt: 'Colorbond Domain fence stepping up beside a stairway in Ellenbrook',
    suburb: 'Ellenbrook',
    colour: 'Domain',
    labels: ['Colorbond', 'Domain', 'Ellenbrook', 'Fence on Stairs', 'Step-Ups', 'Perth'],
    service: 'colorbond-fencing',
    date: '2026-12-13',
    content: `
<p>Some fences are a straight run from one corner to the next. This one had to climb. The fence line at this Ellenbrook property follows a paved courtyard, a garden bed and a set of concrete steps, so a single level panel run would have left gaps at the bottom or buried the sheets at the top.</p>

<p>The finished fence is Colorbond in Domain, built in stepped panels with multiple step-ups beside the stairs. This post shows how the levels were handled, why Domain suits the site and what to check if your own fence line has to follow a stairway.</p>

<h2>What was built</h2>
<table>
  <thead>
    <tr><th>Detail</th><th>Specification</th></tr>
  </thead>
  <tbody>
    <tr><td>Location</td><td>Ellenbrook, Perth</td></tr>
    <tr><td>Fence</td><td>Colorbond panels</td></tr>
    <tr><td>Colour</td><td>Domain</td></tr>
    <tr><td>Ground</td><td>Paved courtyard, garden bed and stepped levels</td></tr>
    <tr><td>Detail</td><td>Multiple step-ups beside the stairway</td></tr>
    <tr><td>Finish</td><td>Aligned posts, clean bottom edge and tidy garden beds</td></tr>
  </tbody>
</table>

<h2>Why a stairway changes the fence</h2>
<p>On flat ground, the fence is set out from one level. The posts, panels and bottom edge all follow the same line. A stairway removes that luxury. Every step changes the height of the ground beside the fence, and the fence has to meet each level without looking patched together.</p>

<p>There are two common ways to do it. A raked fence follows the slope continuously, with the top and bottom of the panels running at an angle. A stepped fence uses level panels and drops or rises in sections. This job uses steps, which keeps the panel tops horizontal and the sheets vertical as the fence climbs beside the stairs.</p>

<h2>Setting out the step-ups</h2>
<p>The step-ups were set from the actual stair and paving levels, not from a single measurement at one end. Each panel needed its own height and its own bottom detail so the fence met the ground cleanly. The posts were kept in line, and the sheets stayed vertical through each change in level.</p>

<p>That setting-out work is what makes a stepped fence look deliberate. Small, regular steps read as part of the design. Uneven steps look like the fence is chasing the ground. The photos below show the change in level at the stairs and the way the panels step with it.</p>

<h2>Domain: a light, warm neutral</h2>
<p>Domain is one of the lighter Colorbond colours, a warm neutral that sits comfortably against brick, paving and green gardens. On this property it keeps the courtyard bright and lets the garden and the concrete steps do the visual work. A darker fence would have made the same space feel heavier.</p>

<p>Light colours do show dust and water marks more than dark ones, so a quick wash down once or twice a year is worthwhile. Check the current Colorbond range and availability before ordering, especially if the new fence has to match an existing colour. The <a href="/blog/colorbond-colour-guide-perth/">Colorbond colour guide</a> compares the light, mid-tone and dark options.</p>

<h2>Working around paving, gardens and stairs</h2>
<p>The fence line runs beside established garden beds and a paved courtyard, with the stairs rising at one end. That meant protecting the paving, keeping the work area clear and setting posts without disturbing the garden beds or the steps. The finished job shows a clean line at the bottom of the panels, with soil and mulch kept clear of the sheets.</p>

<p>Access and levels are checked at the measure. Photos of the stairway, the paving and the garden beds help before the quote, because they show where the fence has to step and where the work area needs protection.</p>

<h2>What the finished fence shows</h2>
<p>The wide view shows the run along the courtyard and the fence climbing beside the stairs. The closer views show the step-ups, the alignment of the posts and the clean line where the panels meet the ground.</p>

<div class="prose-gallery">
  <figure>
    <img src="/assets/ellenbrook-domain-fence-stairs-2-800.webp" srcset="/assets/ellenbrook-domain-fence-stairs-2-480.webp 480w, /assets/ellenbrook-domain-fence-stairs-2-800.webp 800w, /assets/ellenbrook-domain-fence-stairs-2-1200.webp 1200w, /assets/ellenbrook-domain-fence-stairs-2.webp 1600w" sizes="(max-width: 760px) calc(100vw - 2.5rem), 360px" width="1600" height="1200" alt="Colorbond Domain fence running along a paved courtyard in Ellenbrook" loading="lazy" decoding="async">
    <figcaption>The finished run along the paved courtyard, with the fence stepping up beside the stairs.</figcaption>
  </figure>
  <figure>
    <img src="/assets/ellenbrook-domain-fence-stairs-4-800.webp" srcset="/assets/ellenbrook-domain-fence-stairs-4-480.webp 480w, /assets/ellenbrook-domain-fence-stairs-4-800.webp 800w, /assets/ellenbrook-domain-fence-stairs-4-1200.webp 1200w, /assets/ellenbrook-domain-fence-stairs-4.webp 1600w" sizes="(max-width: 760px) calc(100vw - 2.5rem), 360px" width="1600" height="1200" alt="Colorbond Domain panels stepping up beside concrete stairs in Ellenbrook" loading="lazy" decoding="async">
    <figcaption>The step-ups beside the concrete stairs, with each panel set to its own level.</figcaption>
  </figure>
</div>

<figure class="prose-figure prose-figure--portrait">
  <img src="/assets/ellenbrook-domain-fence-stairs-3-800.webp" srcset="/assets/ellenbrook-domain-fence-stairs-3-480.webp 480w, /assets/ellenbrook-domain-fence-stairs-3-800.webp 800w, /assets/ellenbrook-domain-fence-stairs-3.webp 1200w" sizes="(max-width: 760px) calc(100vw - 2.5rem), 460px" width="1200" height="1600" alt="Colorbond Domain fence meeting a garden bed beside steps in Ellenbrook" loading="lazy" decoding="async">
  <figcaption>The bottom edge meets the garden bed cleanly, with the paving and plants left tidy.</figcaption>
</figure>

<h2>Maintenance for a Colorbond fence</h2>
<p>A Colorbond fence does not need painting or oiling, but it is not maintenance-free. Perth sun, dust and winter rain all leave their mark. A simple routine keeps the finish and the frame in good condition:</p>
<ul>
  <li>Wash the fence down once or twice a year with water and a soft brush. Avoid abrasive pads and harsh cleaners.</li>
  <li>Check the fixings and rails after strong wind, and tighten anything that has worked loose.</li>
  <li>Keep soil, mulch and garden waste below the bottom edge, not banked against the sheets.</li>
  <li>Trim plants and vines so they do not hold moisture against the fence.</li>
  <li>Touch up scratches with a matching touch-up paint if the coating is damaged.</li>
</ul>

<h2>What a similar fence costs</h2>
<p>A standard Colorbond fence starts from <strong>$90 per metre</strong>, depending on height, access, removal, ground conditions and gates. A stepped run adds setting-out and frame work, so it is not priced like a straight run. The number of step-ups, the bottom detail, the paving and the access all affect the time.</p>

<p>For a planning range, try the <a href="/tools/fence-calculator/">fence cost calculator</a>. For a real quote, the fence line and the levels need to be measured on site. The <a href="/blog/colorbond-fencing-cost-perth/">Colorbond fencing cost guide</a> explains what should be included in a written quote.</p>

<h2>Fencing a stepped block in Ellenbrook?</h2>
<p>Send a few photos of the fence line, the stairs and the access before the measure. Photos make it easier to work out whether a stepped or raked fence suits the block and where the posts can go. See the <a href="/services/colorbond-fencing/">Colorbond fencing service</a>, the <a href="/blog/sloping-block-fencing-perth/">guide to fencing a sloping block in Perth</a> and the <a href="/blog/colorbond-colour-guide-perth/">Colorbond colour guide</a>.</p>

<p>We built this fence in Ellenbrook and work across Perth, with most work in Southern River and the surrounding suburbs. Travel and access are confirmed at quote stage. Call <strong>0404 584 062</strong> or send the details through the <a href="/#contact">quote form</a>.</p>
    `,
    faqs: [
      ['Can you build a Colorbond fence on stairs?', 'Yes. A fence beside a stairway is set out in stepped panels, with each panel set to its own level. The posts and bottom edge are worked out from the actual stair and paving levels so the fence meets the ground cleanly.'],
      ['What is a stepped Colorbond fence?', 'A stepped fence is built in level panels, with the posts rising or dropping at each step instead of the whole fence following the slope on an angle. It keeps the panel tops horizontal and the sheets vertical on a sloping block.'],
      ['Why not build a raked fence instead?', 'A raked fence follows the slope continuously, with the panel tops running at an angle. It can suit a long, even slope. A stepped fence is often neater beside stairs or where the ground changes in distinct levels, because every panel has a level top and its own bottom detail.'],
      ['Is Domain a good Colorbond fence colour?', 'Domain is a light, warm neutral that suits cream brick, paving and green gardens. It keeps a courtyard bright, but light colours can show dust and water marks, so an occasional wash down helps.'],
      ['Do you install Colorbond fences in Ellenbrook?', 'Yes. We built this Ellenbrook fence and can quote nearby jobs. Our regular work is around Southern River and across Perth, with travel and access confirmed at quote stage.'],
      ['How much does a stepped fence on a stairway cost?', 'It depends on the length, height, number of step-ups, bottom detail, access, removal and the fence specification. A standard Colorbond fence starts from $90 per metre, but a stepped run takes extra setting-out and frame work, so the site measure is the only way to price it properly.']
    ]
  },
  {
    slug: 'colorbond-vs-timber-fencing-perth',
    title: 'Colorbond vs Timber Fencing in Perth: Which Is Better?',
    seoTitle: 'Colorbond vs Timber Fencing Perth',
    description: 'Compare Colorbond and timber fencing in Perth: upfront cost, lifespan, maintenance, privacy, wind, termites, resale and which suits a boundary.',
    image: 'assets/colorbond-boundary-fence-canning-vale.jpg',
    imageAlt: 'Dark grey Colorbond boundary fence along a narrow side passage in Canning Vale',
    labels: ['Colorbond', 'Timber', 'Comparison', 'Perth'],
    service: 'colorbond-fencing',
    date: '2026-12-11',
    content: `
<p>Colorbond and timber are two of the most common fencing choices for Perth homes, and the right one depends on what you want the fence to do. Both can give you a solid boundary. They differ in how they age, how much maintenance they need and how they look against the house.</p>

<p>This guide compares the practical differences for a Perth block. It is not a substitute for a site measure, because height, access, removal, ground conditions and gates can change the job more than the material itself.</p>

<h2>The short answer</h2>
<ul>
  <li><strong>Choose Colorbond</strong> if you want a solid, low-maintenance boundary with consistent colour and a long service life.</li>
  <li><strong>Choose timber</strong> if you want a natural look, a traditional style, or a fence that can be built and repaired with familiar materials.</li>
  <li><strong>Compare both</strong> if the upfront price is the main driver. The cheaper quote is not always the cheaper fence once posts, removal and maintenance are included.</li>
</ul>

<h2>Upfront cost</h2>
<p>A standard Colorbond fence starts from <strong>$90 per metre</strong>, depending on height, access, removal, ground conditions and gates. Timber pricing varies widely with the species, height, post spacing and treatment. Ask for both quotes on the same height, length and scope so the numbers are comparable.</p>
<p>The lowest upfront number can leave out removal, footings, gate hardware or disposal. Check what is included before comparing the totals.</p>

<h2>Lifespan and how they age</h2>
<p>Colorbond is steel with a factory-applied coating. Its service life depends on the coating, the installation, coastal exposure and how well the fence is looked after. A fence with sound posts, correct fixings and reasonable care will normally outlast a timber fence that is left untreated.</p>
<p>Timber life depends on the species, the treatment, whether it is in ground contact and how often it is maintained. Treated pine and hardwood behave differently, and Perth's sun can dry and split exposed timber. A timber fence can last a long time, but it needs more attention along the way.</p>

<h2>Maintenance</h2>
<p>Colorbond does not need painting or oiling. Wash it down once or twice a year, check the fixings after strong wind and keep soil and mulch away from the bottom of the sheets.</p>
<p>Timber needs more regular work. Oiling or staining protects the surface and slows moisture movement. Boards can warp, split or loosen, and posts can rot at ground level. If termites are active in the area, timber needs to be checked and kept away from soil contact.</p>

<h2>Privacy and noise</h2>
<p>Both materials can create a solid privacy fence. A standard Colorbond panel is a continuous sheet, so it gives a consistent visual barrier. Timber can be built as a solid lap fence or as an open slat or lattice screen, depending on the look you want.</p>
<p>Neither material is a soundproof wall. A solid fence can take the edge off traffic and neighbour noise, but the result depends on height, gaps, the surface behind it and the source of the sound.</p>

<h2>Wind, footings and installation</h2>
<p>Perth's summer gusts and winter storms test the installation more than the material brochure. A Colorbond fence has a large solid surface, so the posts, footings and bracing have to be right. Timber can catch wind too, and a long run can rack or lean if the posts are undersized or the ground is soft.</p>
<p>Ask how the posts will be set, how deep the footings will be and how the fence will handle corners, slopes and gates. The best material will still perform badly on poor footings.</p>

<h2>Termites, fire and insurance</h2>
<p>Timber can be attacked by termites, especially where it touches soil or sits in a damp area. Colorbond is not a food source for termites. Steel does not ignite like timber, but heat and direct flame can damage the coating, and any fence can be affected by a fire nearby. Check your insurance and bushfire requirements for the specific property rather than relying on a general rule.</p>

<h2>Looks, colour and resale</h2>
<p>Colorbond gives you a factory colour that runs consistently across panels, gates and infill. Neutral colours suit most Perth homes and are usually the safer choice for resale. Timber gives a natural texture and can suit older homes, garden settings and heritage-style streets.</p>
<p>Think about the roof, gutters, brick, render and paving. A fence that relates to the house looks deliberate; a fence chosen only from a colour chart can look out of place.</p>

<h2>Which one suits your block?</h2>
<p>For a long boundary where privacy, low maintenance and a clean line matter, Colorbond is usually the practical choice. For a shorter run, a garden setting or a home where timber is part of the character, timber can be the better fit. On a sloping block, both materials can step or rake, but the framing and set-out need more thought.</p>
<p>Plenty of Perth properties use both: Colorbond on the boundary and timber or aluminium features closer to the house. You do not have to use one material everywhere.</p>

<h2>What to ask before you choose</h2>
<ul>
  <li>What height, profile and colour are included?</li>
  <li>How are the posts fixed, and how deep are the footings?</li>
  <li>Is removal and disposal of the old fence included?</li>
  <li>Are gates, infill panels and hardware included?</li>
  <li>How will the fence handle the slope, corners and access?</li>
  <li>What maintenance does the material need, and what warranty applies?</li>
</ul>
<p>See our <a href="/services/colorbond-fencing/">Colorbond fencing service</a> for what we install, or read the <a href="/blog/colorbond-fencing-cost-perth/">Colorbond cost guide</a> before you compare quotes.</p>

<p>We measure on site and quote Colorbond fencing across Southern River and Perth. Call <strong>0404 584 062</strong> or send the details through the <a href="/#contact">quote form</a>.</p>
    `,
    faqs: [
      ['Is Colorbond cheaper than timber fencing?', 'Not always. A standard Colorbond run has a predictable per-metre range, while timber varies with species, height and treatment. Compare both quotes on the same length, height, removal and gate scope.'],
      ['How long does a Colorbond fence last?', 'It depends on the coating, installation, coastal exposure and care. Correct posts, footings and fixings matter as much as the material. Ask about the current product warranty and the workmanship terms in the quote.'],
      ['Does a timber fence need painting?', 'Timber usually needs oiling or staining to protect it from sun and moisture. The interval depends on the species, exposure and finish. A timber fence also needs checks for loose boards, rot and termites.'],
      ['Which fence is better for privacy?', 'Both can be private if they are built as a solid screen. A standard Colorbond panel gives a continuous barrier; timber can be solid or open depending on the design. Height, gaps and the site layout also affect privacy.']
    ]
  },
  {
    slug: 'colorbond-boundary-fence-canning-vale',
    title: 'Canning Vale Colorbond Boundary Fence: A Clean Side-Access Run',
    seoTitle: 'Colorbond Boundary Fence Canning Vale',
    description: 'A recent Colorbond boundary fence in Canning Vale, with notes on narrow side access, panel handling, stepped levels and a clean finish.',
    image: 'assets/colorbond-boundary-fence-canning-vale.jpg',
    imageAlt: 'Dark grey Colorbond boundary fence along a narrow side passage in Canning Vale',
    labels: ['Colorbond', 'Canning Vale', 'Project', 'Fencing'],
    service: 'colorbond-fencing',
    date: '2026-12-11',
    content: `
<p>This Canning Vale boundary run sits along a narrow side passage, where access is often the hardest part of the job. The finished fence is a dark grey Colorbond run with a straight top line, set against the existing paving and the neighbouring fence.</p>

<figure class="prose-figure prose-figure--portrait">
  <img src="/assets/colorbond-boundary-fence-canning-vale.webp" alt="Dark grey Colorbond boundary fence along a narrow side passage in Canning Vale" loading="lazy" width="1368" height="1824">
  <figcaption>The finished boundary run along the side passage in Canning Vale.</figcaption>
</figure>

<h2>Working in a narrow side passage</h2>
<p>Canning Vale has a lot of standard-width side access, and many homes have a shed, air-conditioner, tap or garden bed along the fence line. A full-height panel is awkward to carry through a tight passage, and the installer needs room to dig, set posts and fix the sheets without damaging the house or the paving.</p>
<p>The access is checked at the measure. Photos of the passage help, especially if there are steps, a narrow gate, a retaining wall or a low roof line. The job is planned around what is actually there, not just the fence length.</p>

<h2>Setting out the boundary run</h2>
<p>The fence line is set out to the existing boundary, with the post positions checked before the holes are dug. On a side passage, a small error in the post line is easy to see because the fence is viewed from close range. The top of the run also needs to stay consistent with the house and the neighbouring fence.</p>
<p>Posts are set in concrete, and the panels and rails are fixed after the posts are stable. The bottom of the fence is kept clear of soil and garden mulch so the sheets can drain and the finish is not buried.</p>

<h2>Colour and finish</h2>
<p>This run uses a dark grey Colorbond finish. The exact colour is confirmed against the existing fence, the house or the estate guideline at quote stage. Dark colours look sharp against brick and paving, but they can show dust and water marks, so an occasional wash down helps.</p>
<p>If the fence has to match an existing Colorbond colour, bring a colour name or a sample to the measure. Availability can change, and a close match is not always the same as an exact match.</p>

<h2>What affects the price</h2>
<p>A standard Colorbond fence starts from <strong>$90 per metre</strong>, depending on height, access, removal, ground conditions and gates. A narrow side passage, old concrete footings or a sloping line can add time. Removal and disposal of the old fence should be stated clearly in the quote.</p>
<p>For a planning range, try the <a href="/tools/fence-calculator/">fence cost calculator</a>. For a real number, the fence line and access need to be measured on site.</p>

<h2>Gates and side access</h2>
<p>If the side passage needs a gate, the opening is measured at the same time as the fence. The gate can be built to match the fence colour and profile, with a lockable latch or keypad where it helps. See the <a href="/services/colorbond-gates/">Colorbond gates service</a> for the hardware options, or our <a href="/services/colorbond-fencing/">Colorbond fencing service</a> for heights, colours and removal.</p>
<p>For local access, front fences and slat fencing, see <a href="/areas/canning-vale/">Colorbond fencing in Canning Vale</a>. We also work in <a href="/areas/southern-river/">Southern River</a> and <a href="/areas/gosnells/">Gosnells</a>.</p>

<p>Need a boundary fence quoted in Canning Vale? Call <strong>0404 584 062</strong> or send the details through the <a href="/#contact">quote form</a>.</p>
    `,
    faqs: [
      ['Do you install Colorbond fences in Canning Vale?', 'Yes. We install Colorbond boundary fences, gates and repairs in Canning Vale and nearby suburbs. The fence line and access are measured on site before the quote.'],
      ['Can you get panels through a narrow side passage?', 'Usually, yes. The panel handling and post positions are planned around the access. Tell us about steps, sheds, taps or tight corners at the quote.'],
      ['Can you match an existing Colorbond colour?', 'In most cases, yes, subject to the current colour and profile range. A colour name or sample from the existing fence makes the match easier to confirm.'],
      ['Is removal of the old fence included?', 'Removal and disposal can be included in the quote. The scope is confirmed before work starts so the old fence and any concrete footings are dealt with properly.']
    ]
  },
  {
    slug: 'colorbond-backyard-fence-southern-river',
    title: 'Southern River Backyard Colorbond Fence: A Neat Boundary Replacement',
    seoTitle: 'Colorbond Fence Southern River Project',
    description: 'A recent Southern River backyard Colorbond fence, with notes on boundary replacement, paving and working around established gardens.',
    image: 'assets/colorbond-fence-southern-river.jpg',
    imageAlt: 'Dark grey Colorbond backyard boundary fence above brick paving in Southern River',
    labels: ['Colorbond', 'Southern River', 'Project', 'Fencing'],
    service: 'colorbond-fencing',
    date: '2026-12-11',
    content: `
<p>This Southern River backyard boundary was finished in dark grey Colorbond, running across the rear of the block and returning down the side. The fence sits above brick paving, with established trees and gardens on the neighbouring side.</p>

<figure class="prose-figure">
  <img src="/assets/colorbond-fence-southern-river.webp" alt="Dark grey Colorbond backyard boundary fence above brick paving in Southern River" loading="lazy" width="1600" height="1200">
  <figcaption>The completed backyard boundary run in Southern River.</figcaption>
</figure>

<h2>Replacing a backyard boundary</h2>
<p>A backyard fence has to do more than mark the boundary. It provides privacy, keeps pets in and gives the yard a finished edge. When the old fence is at the end of its life, the replacement needs to deal with the existing posts, the ground levels and whatever is growing along the line.</p>
<p>This run was set out along the rear boundary and down the side return. The panel tops stay level, and the bottom of the fence meets the paving without burying the sheets. The exact height and colour are confirmed at the measure.</p>

<h2>Working around paving and gardens</h2>
<p>Established gardens and paved areas make a backyard replacement slower than a clear block. Posts still need proper footings, but the digging has to work around paving, roots, irrigation and any services near the line. Plants may need to be tied back or temporarily moved, and the work area is cleaned at the end of the job.</p>
<p>If the ground slopes or the paving falls away from the house, the fence line and plinth heights need to be set from the actual levels. A straight fence on a sloping yard can otherwise leave a gap at one end or bury the panels at the other.</p>

<h2>Colour and privacy</h2>
<p>A dark grey Colorbond fence gives a solid privacy screen and a strong contrast against brick paving and green gardens. It suits both older and newer Southern River homes. Check the estate guidelines if the fence faces a street or park, and confirm the colour against the house and roof.</p>
<p>For a lighter look, a mid-tone or light neutral can make a small yard feel larger. The <a href="/blog/colorbond-colour-guide-perth/">Colorbond colour guide</a> covers the trade-offs.</p>

<h2>What affects the price</h2>
<p>A standard Colorbond fence starts from <strong>$90 per metre</strong>, depending on height, access, removal, ground conditions and gates. Paving, established gardens and narrow side access can add time. Removal and disposal of the old fence should be included in the written scope if you want it handled.</p>
<p>See the <a href="/blog/colorbond-fencing-cost-perth/">Colorbond fencing cost guide</a> for what a quote should cover, or try the <a href="/tools/fence-calculator/">fence cost calculator</a> for a planning range.</p>

<h2>More Southern River fencing</h2>
<p>The <a href="/areas/southern-river/">Colorbond fencing in Southern River</a> page covers local soil, estate guidelines and Colorbond gates. See our <a href="/services/colorbond-fencing/">Colorbond fencing service</a> for heights, colours and removal, or the <a href="/services/colorbond-gates/">gate service</a> for side and driveway gates. We also work in <a href="/areas/canning-vale/">Canning Vale</a> and <a href="/areas/gosnells/">Gosnells</a>.</p>

<p>Need a backyard fence quoted in Southern River? Call <strong>0404 584 062</strong> or send the details through the <a href="/#contact">quote form</a>.</p>
    `,
    faqs: [
      ['Do you install Colorbond fences in Southern River?', 'Yes. We install Colorbond boundary fences, gates and repairs in Southern River and nearby suburbs. The fence line, access and levels are measured on site before the quote.'],
      ['Can you fence around established gardens and paving?', 'Yes, with care. Posts still need proper footings, but the work can be planned around paving, roots and plants. Tell us about anything that needs protecting at the quote.'],
      ['How much does a Colorbond fence cost in Southern River?', 'A standard fence starts from $90 per metre, depending on height, access, removal, ground conditions and gates. The written quote confirms the price for your block.'],
      ['Do you remove the old fence?', 'Removal and disposal can be included in the quote. The scope is confirmed before work starts so the old fence and any concrete footings are dealt with properly.']
    ]
  }
];
