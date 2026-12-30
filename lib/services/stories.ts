/**
 * Long-form copy for each /services/[slug] landing page.
 *
 * Facts come from two sources only, so nothing here is invented:
 *  - the "ITBIZone - Services Pricing Card" PDF (see servicePages in lib/content.ts)
 *  - ITBIZone's previous live site (tools, process, case studies, client names)
 * No testimonials, no statistics that aren't in those sources.
 */

export type Theme = "night" | "paper" | "accent" | "clinic";

export type Item = { title: string; body: string };

export type ServiceStory = {
  slug: string;
  theme: Theme;
  hero: {
    eyebrow: string;
    /** 2 lines. Wrap the accented words in **double asterisks**. */
    lines: [string, string];
    sub: string;
  };
  overview: { label: string; statement: string; body: string };
  problems: { title: string; items: { problem: string; answer: string }[] };
  features: { eyebrow: string; title: string; intro: string; items: (Item & { tag?: string })[] };
  process: { title: string; intro: string; steps: (Item & { when?: string })[] };
  outcomes: { title: string; items: Item[] };
  tools: { title: string; intro: string; items: string[] };
  /** Ids from lib/services/work.ts. Only real projects. */
  work?: { title: string; ids: string[]; alsoFor?: string[] };
  why: { title: string; items: Item[] };
  faqs: { q: string; a: string }[];
  cta: { lines: [string, string]; subject: string };
};

export const stories: ServiceStory[] = [
  /* ───────────────────────── Website development ───────────────────────── */
  {
    slug: "website-development",
    theme: "night",
    hero: {
      eyebrow: "Website development · Bengaluru",
      lines: ["Websites that load fast", "and **win the enquiry.**"],
      sub: "Custom Next.js websites designed around your customers, built in 2 to 8 weeks and ready for Google from the day they launch.",
    },
    overview: {
      label: "Why it matters",
      statement: "Your website is the first meeting most customers have with you. We make it fast, clear and easy to say yes to.",
      body: "Every site starts from your brand and the people you sell to, never a theme. We plan the pages, design each one, write the code by hand in Next.js and give you an admin panel you can actually use.",
    },
    problems: {
      title: "Sound familiar?",
      items: [
        {
          problem: "It looks dated next to your competitors.",
          answer: "A custom design built from your brand, not a theme a thousand others bought.",
        },
        { problem: "It crawls on a phone.", answer: "Next.js, optimised images and mobile-first layouts, checked on real phones." },
        { problem: "People visit, read, then leave.", answer: "Pages that lead to one action: a call, a WhatsApp message or a form." },
        {
          problem: "Every small edit means emailing a developer.",
          answer: "Growth and Premium include an admin panel and blog you edit yourself.",
        },
      ],
    },
    features: {
      eyebrow: "What you get",
      title: "Built in layers, finished as one.",
      intro: "Scroll to watch a site come together. Each layer is part of a package, and you choose how far to go.",
      items: [
        {
          tag: "Structure",
          title: "Pages planned around real questions",
          body: "Up to 5, 12 or 20 pages, mapped to what customers ask before they buy.",
        },
        {
          tag: "Design",
          title: "Custom design, your brand",
          body: "From calm and clean to advanced animation, with 2 or 3 rounds of revisions.",
        },
        {
          tag: "Build",
          title: "Hand-written Next.js",
          body: "No page builder. SSL, speed optimisation and basic SEO come with every package.",
        },
        {
          tag: "Leads",
          title: "Every visit can become an enquiry",
          body: "Contact form and WhatsApp button on every plan; lead forms with email alerts from Growth.",
        },
        {
          tag: "Commerce",
          title: "A store or a customer portal",
          body: "Premium adds an online store for up to 100 products with payments, or a portal with login and booking.",
        },
        {
          tag: "Integrations",
          title: "Connected to how you work",
          body: "CRM, booking and other tools wired in: 1 on Growth, up to 3 on Premium.",
        },
      ],
    },
    process: {
      title: "From first call to live site.",
      intro: "Delivery takes 2, 4 or 8 weeks, counted from the day we have all your content.",
      steps: [
        {
          when: "Week 1",
          title: "Discovery and plan",
          body: "A short call, a sitemap and a written quotation, priced item by item. 50% to start.",
        },
        {
          when: "Design",
          title: "Design you approve",
          body: "Key pages designed first. You review, we revise, and nothing is coded until you sign off. 30% on approval.",
        },
        {
          when: "Build",
          title: "Build and test",
          body: "We build in Next.js, connect forms and integrations, and test on phones, tablets and desktops.",
        },
        {
          when: "Launch",
          title: "Launch",
          body: "Google Analytics and Search Console set up, final 20% before launch, and the site goes live.",
        },
        {
          when: "After",
          title: "Support",
          body: "Free fixes for 30, 60 or 90 days, then a maintenance plan from ₹2,500 a month if you want one.",
        },
      ],
    },
    outcomes: {
      title: "What changes after launch.",
      items: [
        { title: "Easier to find", body: "Clean structure, metadata and Search Console from day one, so Google can read every page." },
        { title: "Trusted at first glance", body: "A site that looks as established as the business behind it." },
        { title: "No lead left unread", body: "Forms and WhatsApp route straight to you, with email alerts on Growth and Premium." },
        { title: "Fully yours", body: "You own the design and code once the final payment is made." },
      ],
    },
    tools: {
      title: "Built with",
      intro: "The stack we have shipped client sites on.",
      items: [
        "Next.js",
        "React",
        "Node.js",
        "Tailwind CSS",
        "Supabase",
        "MongoDB",
        "WordPress",
        "Shopify",
        "Razorpay",
        "AWS",
        "Google Analytics",
        "Search Console",
      ],
    },
    work: {
      title: "Recent builds.",
      ids: ["opencredit", "right-assets-management"],
      alsoFor: ["Bhoomika Seva Foundation", "Krushiyuga", "Namma Krushiyuga Foundation"],
    },
    why: {
      title: "Why build with ITBIZone.",
      items: [
        { title: "One team, design to code", body: "The same team designs and builds your site, so what you approve is what goes live." },
        { title: "Priced item by item", body: "A written quotation that holds for 30 days. No vague day rates." },
        { title: "Built to be marketed", body: "We also run SEO and ads, so the site is set up for both from the start." },
        { title: "Support in writing", body: "30 to 90 days of free fixes, with clear reply times after that." },
      ],
    },
    faqs: [
      {
        q: "How long does a website take?",
        a: "2 weeks for Starter, 4 for Growth and 8 for Premium, counted from when we have all your content: text, photos and logins. Your quotation includes a dated timeline.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We review what you have, keep what works and rebuild the rest. If your URLs change, we redirect the old ones so you don't lose search traffic.",
      },
      {
        q: "Will I be able to edit the site myself?",
        a: "On Growth and Premium you get an admin panel and blog, so you can change text, images and posts without us. On Starter, changes go through us or a maintenance plan.",
      },
      {
        q: "Are domain and hosting included?",
        a: "No. Domain, hosting and email are paid separately, in your name, so you always own them. We'll tell you what to buy and set it up with you.",
      },
      {
        q: "Do you guarantee Google rankings?",
        a: "No one honestly can. Every site ships with basic SEO, Analytics and Search Console. Ongoing SEO is a separate monthly service.",
      },
      { q: "Who owns the website?", a: "You do. The design and code are yours once the final payment is made." },
    ],
    cta: { lines: ["Ready for a website that", "works as hard as you do?"], subject: "Website project enquiry" },
  },

  /* ───────────────────────── Social media management ───────────────────────── */
  {
    slug: "social-media-management",
    theme: "paper",
    hero: {
      eyebrow: "Social media management",
      lines: ["Your pages, active", "**every single week.**"],
      sub: "We plan, design, post and reply on Instagram, Facebook, LinkedIn and Google, so your brand keeps showing up without taking your time.",
    },
    overview: {
      label: "The approach",
      statement: "Posting when you remember isn’t a strategy. A calendar you approve, made and posted for you, is.",
      body: "Every month starts with a plan built around your offers and seasons. We design the posts, edit reels from your footage, write the captions and publish on schedule. You approve once; we handle the rest.",
    },
    problems: {
      title: "Sound familiar?",
      items: [
        {
          problem: "Weeks go by without a single post.",
          answer: "14 to 28 pieces a month, planned and scheduled before the month begins.",
        },
        { problem: "Every post looks like a different brand.", answer: "One visual style across posts, carousels, reels and stories." },
        { problem: "Comments and DMs sit unanswered.", answer: "Replies once or twice each working day on Growth and Premium." },
        { problem: "You can’t tell what’s working.", answer: "A monthly report, with review calls on Growth and Premium." },
      ],
    },
    features: {
      eyebrow: "What a month looks like",
      title: "A month, handled.",
      intro: "Scroll through a Growth month: 20 pieces of content and 8 stories, from plan to report.",
      items: [
        {
          tag: "Plan",
          title: "A calendar you approve",
          body: "Topics, formats and dates for the month, with reel scripts from Growth and campaign ideas on Premium.",
        },
        {
          tag: "Create",
          title: "Designed in your style",
          body: "Static posts, carousels of up to 6 slides, reels of up to 45 seconds and stories.",
        },
        {
          tag: "Publish",
          title: "Posted on schedule",
          body: "Captions and hashtags written for you, published on Instagram and Facebook plus LinkedIn or your Google profile.",
        },
        { tag: "Engage", title: "Conversations answered", body: "Comment and message replies each working day, so no customer waits." },
        {
          tag: "Advertise",
          title: "Ads under the same roof",
          body: "Premium includes Meta ads management: 2 campaigns, up to ₹50,000 of spend.",
        },
        {
          tag: "Review",
          title: "A report you can read",
          body: "What went out, what landed and what changes next month, with competitor reviews quarterly or monthly.",
        },
      ],
    },
    process: {
      title: "How we run your pages.",
      intro: "A 3-month minimum gives the plan time to work. After that, 15 days’ notice.",
      steps: [
        {
          when: "Start",
          title: "Audit and setup",
          body: "We review your profiles, competitors and audience, then set up or clean up your accounts.",
        },
        {
          when: "Monthly",
          title: "The calendar",
          body: "You get next month’s plan in advance. Send footage, photos and offers 5 working days before it starts.",
        },
        {
          when: "Monthly",
          title: "Create and approve",
          body: "We design and edit. Every piece gets 2 or 3 revision rounds before it’s final.",
        },
        { when: "Daily", title: "Publish and reply", body: "Posts go out on schedule, and we look after comments and messages." },
        {
          when: "Month end",
          title: "Report and adjust",
          body: "A report, and a call on Growth and Premium. Next month’s plan builds on what worked.",
        },
      ],
    },
    outcomes: {
      title: "What you get back.",
      items: [
        { title: "A page that looks open for business", body: "Regular posting tells customers you’re active before they ever call." },
        { title: "One recognisable brand", body: "A consistent look across every format and platform." },
        { title: "Your time", body: "Planning, design, posting and replies come off your list." },
        { title: "Decisions, not guesses", body: "Monthly numbers show which posts bring enquiries, so the next month gets sharper." },
      ],
    },
    tools: {
      title: "Where we work",
      intro: "Platforms we manage and the tools we make the content with.",
      items: [
        "Instagram",
        "Facebook",
        "LinkedIn",
        "Google Business Profile",
        "Meta Ads Manager",
        "WhatsApp Business",
        "Google Analytics",
        "Figma",
        "Photoshop",
        "Illustrator",
        "After Effects",
      ],
    },
    why: {
      title: "Why ITBIZone for social.",
      items: [
        { title: "Nothing posts without your yes", body: "You approve the calendar before anything goes live." },
        { title: "Designers, not template fillers", body: "Posts are designed for your brand, not dropped into a stock template." },
        { title: "Honest promises", body: "We commit to the work and the reporting. We don’t sell followers or guaranteed sales." },
        { title: "Ads and website in-house", body: "When a post should become an ad or a landing page, the same team does it." },
      ],
    },
    faqs: [
      {
        q: "Which platforms do you manage?",
        a: "Instagram and Facebook on every plan. Growth adds LinkedIn or your Google profile, and Premium covers all four. Another platform can be added for ₹4,000 a month.",
      },
      {
        q: "Do I need to provide photos and videos?",
        a: "Reels are edited from footage you provide, and we design posts from your photos and brand assets. If you need fresh material, a half-day shoot in Bengaluru costs ₹8,000.",
      },
      {
        q: "Do I approve posts before they go live?",
        a: "Yes. You approve the monthly calendar first, and each piece gets 2 or 3 revision rounds.",
      },
      {
        q: "Do you run paid ads too?",
        a: "Premium includes Meta ads management for 2 campaigns and up to ₹50,000 of spend. On other plans it’s an add-on at ₹10,000 a month. Ad spend is paid by you directly to Meta.",
      },
      { q: "Is there a minimum term?", a: "3 months, then 15 days’ notice. Payment is monthly, in advance." },
      {
        q: "Can you guarantee followers or sales?",
        a: "No, and be wary of anyone who does. We guarantee the work, the schedule and an honest report.",
      },
    ],
    cta: { lines: ["Let’s plan your", "next month of posts."], subject: "Social media management enquiry" },
  },

  /* ───────────────────────── Social media creatives ───────────────────────── */
  {
    slug: "social-media-creatives",
    theme: "accent",
    hero: {
      eyebrow: "Social media creatives",
      lines: ["Every post looks like", "**one confident brand.**"],
      sub: "Custom posts, carousels and animated creatives in your brand style, delivered ready to post. First drafts in 2 to 3 working days.",
    },
    overview: {
      label: "The idea",
      statement: "You keep the posting. We make sure every post looks like it came from the same, confident brand.",
      body: "Send your logo, photos and offers. We turn them into a month of creatives sized for Instagram, Facebook and LinkedIn, with story versions and festival posts. From Growth, we write the text and captions too.",
    },
    problems: {
      title: "Sound familiar?",
      items: [
        {
          problem: "Posts made in a rush look rushed.",
          answer: "First drafts in 2 or 3 working days, so nothing is designed the night before.",
        },
        { problem: "Your feed doesn’t feel like one brand.", answer: "One style across every format, built from your logo and colours." },
        { problem: "Resizing for stories eats your afternoon.", answer: "Story-size versions are included on Growth and Premium." },
        {
          problem: "You know what to say, not how to say it.",
          answer: "From Growth, we write the text on the creatives, the captions and the hashtags.",
        },
      ],
    },
    features: {
      eyebrow: "Formats",
      title: "One idea, every format.",
      intro: "Every creative is designed for the place it will be seen. Here is one idea, reshaped for each.",
      items: [
        { tag: "1:1", title: "Static posts", body: "10, 14 or 18 a month, designed for the feed." },
        { tag: "4:5", title: "Carousels", body: "Up to 6 slides to teach, compare or tell a story: 2, 4 or 8 a month." },
        { tag: "9:16", title: "Story versions", body: "10 or 18 story-size versions a month on Growth and Premium." },
        { tag: "Motion", title: "Animated posts", body: "Up to 15 seconds of motion: 2 a month on Growth, 4 on Premium." },
        { tag: "Festive", title: "Festival posts", body: "Up to 2, 3 or 5 a month, counted within your total." },
      ],
    },
    process: {
      title: "From brief to ready-to-post.",
      intro: "Send your logo, photos and offers before the month starts, and the rest runs on a schedule.",
      steps: [
        { when: "Before the month", title: "Brief", body: "Your offers, dates and any photos. We keep your brand kit on file." },
        { when: "Plan", title: "Calendar", body: "A topic list on Starter, a full calendar on Growth, and campaign ideas on Premium." },
        { when: "2–3 days", title: "First drafts", body: "Designs arrive in 3 working days on Starter, 2 on Growth and Premium." },
        {
          when: "Refine",
          title: "Revisions",
          body: "2 rounds per creative, 3 on Premium. A new concept after approval counts as a new creative.",
        },
        {
          when: "Deliver",
          title: "Ready-to-post files",
          body: "JPG, PNG or MP4, sized for every platform. Source files included on Premium.",
        },
      ],
    },
    outcomes: {
      title: "What it does for you.",
      items: [
        { title: "A feed people recognise", body: "Consistency is what makes a scroll stop on your name." },
        { title: "No more night-before posts", body: "The month is designed before it starts." },
        { title: "Marketing that moves faster", body: "Offers and announcements go out the day you need them." },
        { title: "Designs you own", body: "Final designs are yours once paid for." },
      ],
    },
    tools: {
      title: "Made with",
      intro: "The design tools behind every creative.",
      items: [
        "Figma",
        "Illustrator",
        "Photoshop",
        "After Effects",
        "InDesign",
        "Affinity",
        "Blender",
        "Canva templates",
        "JPG",
        "PNG",
        "MP4",
      ],
    },
    why: {
      title: "Why ITBIZone for creatives.",
      items: [
        {
          title: "Designers who also run campaigns",
          body: "We manage social accounts too, so every design is made for how people actually scroll.",
        },
        { title: "Predictable turnaround", body: "Drafts in 2 or 3 working days. 24-hour delivery is available when it matters." },
        { title: "Scope you can read", body: "What’s included, what’s extra and the price of each, written down before you start." },
        { title: "Your brand kit, on file", body: "Logo, colours and fonts kept on file, so month three looks like month one." },
      ],
    },
    faqs: [
      {
        q: "How is this different from social media management?",
        a: "Creatives is design only: you get ready-to-post files and you do the posting. Management adds the calendar, posting, replies and reporting.",
      },
      {
        q: "What files do I receive?",
        a: "Final JPG, PNG or MP4 files, sized for Instagram, Facebook and LinkedIn. Editable source files are included on Premium, or ₹3,000 a month on other plans.",
      },
      {
        q: "How fast are first drafts?",
        a: "3 working days on Starter and 2 on Growth and Premium. Need it within 24 hours? That’s 25% extra on that creative.",
      },
      { q: "How many revisions do I get?", a: "2 rounds per creative, 3 on Premium. Extra rounds are ₹300 per creative." },
      {
        q: "Do you write the text and captions?",
        a: "On Growth and Premium, yes: the text on the creatives, the captions and the hashtags. On Starter you provide the text.",
      },
      { q: "Is there a minimum term?", a: "3 months, then 15 days’ notice. Unused creatives don’t carry over to the next month." },
    ],
    cta: { lines: ["Let’s design your", "next month of posts."], subject: "Social media creatives enquiry" },
  },

  /* ───────────────────────── Digital marketing ───────────────────────── */
  {
    slug: "digital-marketing",
    theme: "night",
    hero: {
      eyebrow: "Digital marketing · SEO, Google Ads, Meta ads",
      lines: ["Be found first.", "**Be chosen next.**"],
      sub: "SEO, Google Ads and Meta ads, set up with conversion tracking so you can see exactly what each rupee brings in.",
    },
    overview: {
      label: "The approach",
      statement: "Most ad budgets are spent on guesses. We measure first, then spend where the enquiries come from.",
      body: "We fix your website’s SEO basics, set up conversion tracking and only then launch campaigns on Google and Meta. Ads are optimised every week and reported every month, with a clear line from spend to leads.",
    },
    problems: {
      title: "Sound familiar?",
      items: [
        {
          problem: "Competitors show up on Google. You don’t.",
          answer: "Local SEO, keyword-led blog articles and regular Google profile posts.",
        },
        {
          problem: "Ads run, but nobody knows what they return.",
          answer: "Conversion tracking on every account before a rupee is scaled.",
        },
        {
          problem: "Clicks land on a page that doesn’t convert.",
          answer: "An SEO audit with website fixes, and landing pages when you need them.",
        },
        { problem: "Your agency owns your ad accounts.", answer: "You own the accounts and the data, always. We’re added as managers." },
      ],
    },
    features: {
      eyebrow: "How it fits together",
      title: "From search to sale, tracked.",
      intro: "Four stages, one measured path. Scroll to follow a customer from the first search to a recorded lead.",
      items: [
        {
          tag: "Found",
          title: "Search engine optimisation",
          body: "10 to 50 keywords, an SEO audit with website fixes, blog articles and Google profile posts.",
        },
        { tag: "Clicked", title: "Google Ads and Meta ads", body: "Up to 2, 4 or 8 active campaigns, with ad creatives made in-house." },
        {
          tag: "Remembered",
          title: "Retargeting and follow-up",
          body: "Premium adds retargeting, plus email or WhatsApp campaigns for people who didn’t buy yet.",
        },
        {
          tag: "Counted",
          title: "Tracking and reporting",
          body: "Conversion tracking, weekly optimisation and monthly or fortnightly reports with calls.",
        },
      ],
    },
    process: {
      title: "Measured from week one.",
      intro: "Paid ads start returning data within days. SEO builds over months, which is why we advise giving it 6.",
      steps: [
        {
          when: "Week 1",
          title: "Audit and baseline",
          body: "Your site, accounts, competitors and current numbers, so we know where we started.",
        },
        { when: "Week 1–2", title: "Tracking first", body: "Conversion tracking set up and tested before campaigns scale." },
        { when: "Launch", title: "Campaigns and content", body: "Ads go live; SEO fixes, articles and Google profile posts begin." },
        { when: "Weekly", title: "Optimise", body: "Budgets, keywords and creatives adjusted every week based on what converts." },
        { when: "Monthly", title: "Report and scale", body: "A plain report and a review call. Money moves to what works." },
      ],
    },
    outcomes: {
      title: "What you can expect.",
      items: [
        { title: "Visible where buyers search", body: "On Google search, Maps and the social feeds your customers use." },
        { title: "Spend you can justify", body: "Every campaign tied to tracked enquiries, not impressions." },
        { title: "Leads, not just traffic", body: "Landing pages and follow-up that turn clicks into conversations." },
        { title: "Growth that compounds", body: "SEO content keeps working long after the month it was written." },
      ],
    },
    tools: {
      title: "The toolkit",
      intro: "Platforms we run campaigns on and the tools we measure with.",
      items: [
        "Google Ads",
        "Meta Ads Manager",
        "Google Analytics",
        "Search Console",
        "Google Tag Manager",
        "Google Business Profile",
        "Ahrefs",
        "Mailchimp",
        "WhatsApp Business",
      ],
    },
    why: {
      title: "Why ITBIZone for marketing.",
      items: [
        { title: "Your accounts, your data", body: "Ad accounts are created in your name. If we part ways, everything stays with you." },
        {
          title: "Ad spend goes straight to the platforms",
          body: "You pay Google and Meta directly, so you always see exactly what was spent.",
        },
        { title: "Hands on, every week", body: "Weekly optimisation on every plan, not a monthly glance." },
        { title: "Web team in-house", body: "If your website is what’s blocking conversions, the same team can fix it." },
      ],
    },
    faqs: [
      {
        q: "How soon will I see results?",
        a: "Paid ads start bringing data within days, and you can judge them fairly after about a month. SEO usually takes three to six months to show, which is why we advise 6 months.",
      },
      {
        q: "How much should I spend on ads?",
        a: "We suggest at least ₹25,000 a month. You pay Google and Meta directly, and they add 18% GST to the spend.",
      },
      { q: "Who owns the ad accounts?", a: "You do. Accounts and data are in your name; we’re added as managers." },
      {
        q: "What’s in the reports?",
        a: "Enquiries and leads by channel, cost per lead, conversion rate and keyword ranking movement, explained in plain language.",
      },
      {
        q: "Do you guarantee rankings or leads?",
        a: "No. We guarantee the work, the tracking and honest reporting. Anyone promising guaranteed rankings is guessing.",
      },
      { q: "Is there a minimum term?", a: "3 months, then 15 days’ notice. Payment is monthly, in advance." },
    ],
    cta: { lines: ["Let’s turn your budget", "into booked enquiries."], subject: "Digital marketing enquiry" },
  },

  /* ───────────────────────── Website maintenance ───────────────────────── */
  {
    slug: "website-maintenance",
    theme: "clinic",
    hero: {
      eyebrow: "Website maintenance",
      lines: ["Your website,", "**quietly looked after.**"],
      sub: "Updates, backups, security checks and monthly hours for changes, from ₹2,500 a month. For sites we built, and sites we didn’t.",
    },
    overview: {
      label: "Why it matters",
      statement: "A website isn’t finished at launch. Software ages, forms break and content goes stale, usually when you’re busiest.",
      body: "We keep your site updated, backed up and checked, fix bugs as they appear and set aside hours each month for the changes you need. You get a report, not a surprise.",
    },
    problems: {
      title: "Sound familiar?",
      items: [
        { problem: "An update broke the site.", answer: "Scheduled updates, with daily or weekly backups to roll back to." },
        {
          problem: "The contact form stopped working, and nobody noticed.",
          answer: "Monthly speed and form checks on Standard and Premium.",
        },
        { problem: "Small edits take weeks.", answer: "1, 4 or 10 hours of changes a month, with replies in 2 days down to 4 hours." },
        { problem: "The security warning showed up before you did.", answer: "Uptime, SSL and security checks on every plan." },
      ],
    },
    features: {
      eyebrow: "The care schedule",
      title: "What happens, and how often.",
      intro: "Pick a plan to see a month of care. Every mark on the dial is a job done for you.",
      items: [
        { tag: "Updates", title: "Software updates", body: "Monthly on Basic, fortnightly on Standard and weekly on Premium." },
        { tag: "Backups", title: "Backups", body: "Weekly on Basic, daily on Standard and Premium." },
        { tag: "Checks", title: "Uptime, SSL and security", body: "Watched on every plan, with bug fixes included." },
        { tag: "Forms", title: "Speed and form checks", body: "Monthly on Standard and Premium, so leads never silently stop." },
        { tag: "Orders", title: "Payment and order checks", body: "On Premium, for stores and portals that take money." },
        { tag: "Changes", title: "Hours for changes", body: "1, 4 or 10 hours a month for content and design updates." },
      ],
    },
    process: {
      title: "How care starts.",
      intro: "Sites we built start straight away. Sites built by someone else get a one-time audit first.",
      steps: [
        {
          when: "Day 1",
          title: "Audit",
          body: "For sites built elsewhere: a ₹5,000 one-time audit so we know exactly what we’re looking after.",
        },
        { when: "Week 1", title: "Onboard", body: "Access, a first full backup and the checks switched on." },
        { when: "Ongoing", title: "Routine care", body: "Updates, backups and checks run on your plan’s schedule." },
        {
          when: "On request",
          title: "Changes",
          body: "Send what you need. Replies within 2 working days, 1 working day or 4 working hours.",
        },
        { when: "Monthly", title: "Report", body: "What we did and what we found, with a call on Premium." },
      ],
    },
    outcomes: {
      title: "What it buys you.",
      items: [
        { title: "Fewer emergencies", body: "Problems are caught by a check, not by a customer." },
        { title: "Changes in hours, not weeks", body: "Time is already set aside for you every month." },
        { title: "A safety net", body: "Recent backups mean a bad day is a quick restore." },
        { title: "Confidence to market", body: "Run ads and campaigns knowing the site will hold up." },
      ],
    },
    tools: {
      title: "Sites we look after",
      intro: "Platforms and tools we maintain and monitor.",
      items: ["Next.js", "React", "WordPress", "Shopify", "Supabase", "MongoDB", "Node.js", "AWS", "Search Console", "Google Analytics"],
    },
    why: {
      title: "Why ITBIZone for maintenance.",
      items: [
        { title: "Builders, not just babysitters", body: "We build websites too, so fixes are done properly, not patched over." },
        { title: "Reply times in writing", body: "2 working days, 1 working day or 4 working hours, depending on your plan." },
        { title: "Two months free yearly", body: "Pay for the year and you pay for ten months." },
        { title: "Any site, after an audit", body: "Built by us or someone else, we’ll look after it." },
      ],
    },
    faqs: [
      {
        q: "Do you maintain websites you didn’t build?",
        a: "Yes. We start with a one-time ₹5,000 audit, so we know what we’re looking after before we take responsibility for it.",
      },
      {
        q: "What counts as a change?",
        a: "Content and design updates: new text, images, a new section, a small layout change. Bigger projects are quoted separately or billed at ₹1,000 an hour.",
      },
      { q: "Do unused hours roll over?", a: "No. Each month’s hours are for that month." },
      { q: "How quickly do you reply?", a: "Within 2 working days on Basic, 1 working day on Standard and 4 working hours on Premium." },
      { q: "Is there a discount for paying yearly?", a: "Yes, two months free: ₹25,000, ₹60,000 or ₹1,40,000 a year, plus GST." },
      { q: "What if I need more than my plan’s hours?", a: "Extra work is ₹1,000 an hour, agreed with you before we start." },
    ],
    cta: { lines: ["Hand over the upkeep.", "Keep the peace of mind."], subject: "Website maintenance enquiry" },
  },

  /* ───────────────────────── All-in-one ───────────────────────── */
  {
    slug: "all-in-one",
    theme: "night",
    hero: {
      eyebrow: "All-in-one packages",
      lines: ["Four vendors became", "**one team. One report.**"],
      sub: "Social media, SEO, Google and Meta ads and website care, managed together for one monthly fee from ₹35,000.",
    },
    overview: {
      label: "The idea",
      statement: "When your social media, ads, SEO and website sit with different people, nobody owns the result.",
      body: "All-in-one puts every channel on one plan. The posts push the offers the ads run, the ads land on pages we look after, and one report shows what worked across all of it.",
    },
    problems: {
      title: "Sound familiar?",
      items: [
        { problem: "Four agencies, four invoices.", answer: "One monthly fee that costs less than buying the same work separately." },
        { problem: "Channels that don’t talk to each other.", answer: "One calendar where posts, ads and SEO push the same message." },
        { problem: "Reports that blame someone else.", answer: "One report across every channel, with calls on every plan above Starter." },
        { problem: "A website nobody looks after.", answer: "Updates, security, backups and hours for changes, included." },
      ],
    },
    features: {
      eyebrow: "Why together",
      title: "Four vendors in, one team out.",
      intro: "Scroll to merge them. Then pick a package to see what you save every month.",
      items: [
        {
          tag: "Social",
          title: "Social media",
          body: "Posts, carousels, reels and stories, designed, captioned and posted, with replies from Growth.",
        },
        { tag: "SEO", title: "Search", body: "10 to 50 keywords, blog articles and Google profile posts." },
        {
          tag: "Ads",
          title: "Google and Meta ads",
          body: "Managed spend of up to ₹50,000, ₹1,00,000 or ₹2,00,000, with retargeting on Premium.",
        },
        { tag: "Website", title: "Website care", body: "Updates, security and backups, plus 1, 4 or 10 hours of changes." },
      ],
    },
    process: {
      title: "How one team runs it.",
      intro: "A 6-month minimum, because channels working together take a little time to compound.",
      steps: [
        {
          when: "Week 1",
          title: "Audit everything",
          body: "Profiles, website, ad accounts and competitors, reviewed together for the first time.",
        },
        { when: "Week 2", title: "One plan", body: "A single calendar for posts, campaigns, content and site updates." },
        { when: "Monthly", title: "Make and publish", body: "Content designed and posted, articles written, site kept current." },
        { when: "Weekly", title: "Optimise", body: "Ads tuned every week; what works on one channel feeds the others." },
        { when: "Monthly", title: "One report", body: "Every channel in one report, with calls: 2 a month on Growth, weekly on Premium." },
      ],
    },
    outcomes: {
      title: "What it adds up to.",
      items: [
        { title: "One message everywhere", body: "Customers see the same offer on Instagram, in search and on your site." },
        { title: "Lower total cost", body: "Up to ₹64,000 a month less than the same services bought separately." },
        { title: "Faster decisions", body: "One team means one conversation when something needs to change." },
        { title: "Clear accountability", body: "When one team owns every channel, there’s nobody else to blame." },
      ],
    },
    tools: {
      title: "Everything we use",
      intro: "One team, one toolkit, across every channel.",
      items: [
        "Instagram",
        "Facebook",
        "LinkedIn",
        "Google Ads",
        "Meta Ads Manager",
        "Google Analytics",
        "Search Console",
        "Google Business Profile",
        "Next.js",
        "WordPress",
        "Figma",
        "WhatsApp Business",
      ],
    },
    work: { title: "Websites we built.", ids: ["opencredit", "right-assets-management"] },
    why: {
      title: "Why all-in-one with ITBIZone.",
      items: [
        { title: "Less than the parts", body: "Save ₹12,500, ₹41,000 or ₹64,000 a month against buying each service separately." },
        { title: "10% off a new website", body: "All-in-one clients get any website package for 10% less." },
        { title: "One point of contact", body: "One team, one calendar, one report." },
        { title: "Everything stays yours", body: "Accounts, content, design and code are yours once paid for." },
      ],
    },
    faqs: [
      {
        q: "What’s the minimum term?",
        a: "6 months, then 30 days’ notice. Leaving before 6 months means repaying the website discount, if you took one.",
      },
      {
        q: "Is ad spend included?",
        a: "No. The package covers managing the ads; you pay Google and Meta directly for the spend, plus the GST they add.",
      },
      { q: "I already have a website. Can you look after it?", a: "Yes. We check it first with a one-time audit, which costs ₹5,000." },
      {
        q: "What if I need more in a busy month?",
        a: "Extra posts, reels, articles, keywords and pages are charged at the add-on prices listed under each service.",
      },
      {
        q: "Do I need to provide footage for reels?",
        a: "Yes, reels are made from footage you provide. A half-day shoot in Bengaluru is ₹8,000 if you need one.",
      },
      {
        q: "How do I get the website discount?",
        a: "Take any all-in-one package and any website package costs 10% less, paid 50% to start, 30% on design approval and 20% before launch.",
      },
    ],
    cta: { lines: ["One team for", "everything digital."], subject: "All-in-one package enquiry" },
  },
];

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
