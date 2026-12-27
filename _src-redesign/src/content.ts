export const WA_NUM = 'https://wa.me/447534458327?text='
export const wa = (msg: string) => WA_NUM + encodeURIComponent(msg)
export const MAIL = 'mailto:hello@thetenderdesk.co.uk'
export const B = import.meta.env.BASE_URL

export type Visual = 'site' | 'bid' | 'ads' | 'chat' | 'gbp' | 'seo' | 'care' | 'reel'

export type Service = {
  slug: string
  nav: string
  name: string
  eyebrow: string
  title: string
  lede: string
  price: { big?: string; label: string; note: string; headline?: string; short?: string; text?: string; title?: string }
  visual: Visual
  listTitle: string
  list: [string, string][]
  extraTitle?: string
  extra?: string[]
  extraIntro?: string
  steps: [string, string][]
  stepsTitle: string
  faqs: [string, string][]
  cta: { title: string; text: string; label: string; msg: string }
  summary: string
}

export const services: Service[] = [
  {
    slug: 'customers', nav: 'More calls', name: 'Get more calls', eyebrow: 'Get more calls',
    title: 'More people ringing you for work.',
    lede: 'When someone nearby searches for your trade, we make sure your phone is the one that rings. We set up and run the Google ads, and the calls come straight to you.',
    price: { headline: 'Weekly', label: 'Ads included', note: 'One weekly price, ads included.', text: 'We pay Google for the ads and run everything for you. You pay us one set price at the start of each week. No Google account, no card on Google, nothing to set up yourself.' },
    visual: 'ads',
    listTitle: 'What you get',
    list: [
      ['Google ads for your trade', 'We set up and look after the ads, so you show up when people nearby search for what you do.'],
      ['Calls straight to you', 'People tap your ad and ring your phone. No middleman and no shared leads.'],
      ['Your own page', 'Every ad sends people to a page with your name, your work and your number.'],
      ['Ads paid for', 'We pay Google for the ads out of your weekly price. No surprise bills from Google.'],
      ['Plain updates', 'You hear how many calls came in and what they cost, in normal words.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Tell us your trade and the jobs you want more of.'],
      ['Agree the price', 'We agree one weekly price. Then we get the ads live.'],
      ['We set it up', 'We build the ads and your page. You see it all before it goes live.'],
      ['Your phone rings', 'People searching for your trade ring you direct.'],
    ],
    faqs: [
      ['How do I pay?', 'A set weekly price, agreed before we start and paid each week. It covers the Google ads and us running them.'],
      ['Are the calls shared with other firms?', 'No. The ads are yours and the calls come straight to your phone. We never sell the same enquiry to anyone else.'],
      ['Do I need a Google account?', 'No. We run the ads and pay Google ourselves. You just answer the phone.'],
      ['Can I stop?', 'Yes. There is no contract. Just do not pay for the next week.'],
    ],
    cta: { title: 'Get the phone ringing.', text: 'Tell us your trade and the jobs you want more of. We reply the same working day.', label: 'Get more calls', msg: "Hi, I'd like more calls for my business." },
    summary: 'Google ads for your trade, with calls straight to your phone.',
  },
  {
    slug: 'google-business', nav: 'Google listing', name: 'Google listing fix', eyebrow: 'Google listing fix',
    title: 'Show up properly on Google Maps.',
    lede: 'For most trades the Google listing gets more views than the website. When someone looks you up, it should look right, say what you do and show your reviews. We set it up or fix it for you.',
    price: { headline: 'One off', label: 'One off', note: 'No monthly fee.', text: 'We set up or fix your Google listing, give you a QR card that takes happy customers to your review page, and a short text you can send to past customers asking for a review.' },
    visual: 'gbp',
    listTitle: 'What you get',
    list: [
      ['Set up or claimed', 'Your listing created or claimed and verified in your name.'],
      ['Filled in properly', 'Your services, photos, hours and contact details set up right.'],
      ['Review QR card', 'A card for the van or the counter that takes happy customers straight to your review page.'],
      ['Review text', 'A short message to send past customers asking for a review.'],
      ['Linked to your website', 'So people can see the rest of your work.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Send us your business name.'],
      ['Agree the job', 'We agree what you need, then we get to work.'],
      ['We sort it', 'Listing set up or fixed, usually within a few days.'],
      ['Reviews come in', 'Hand out the QR card and send the review text to past customers.'],
    ],
    faqs: [
      ['How do I pay?', 'A one off price, agreed before we start. No monthly fee.'],
      ['Who owns the listing?', 'You do. It is set up in your name.'],
      ['Will you write reviews for me?', 'Never. Fake reviews are banned by Google and against the law. We help you ask your real customers.'],
      ['Do I need a website too?', 'No, but it works best linked to one, and we can build it.'],
    ],
    cta: { title: 'Sort my Google listing.', text: 'Send us your business name. We reply the same working day.', label: 'Sort my listing', msg: "Hi, I'd like my Google listing sorted." },
    summary: 'Your Google listing set up or fixed so you show up properly on Maps.',
  },
  {
    slug: 'websites', nav: 'Websites', name: 'Websites', eyebrow: 'Websites',
    title: 'A proper website for your trade.',
    lede: 'A clean website that works on a phone, shows off your work and makes it easy to ring you. Built for you from scratch, not a template.',
    price: { headline: 'One off', label: 'One off', note: '', text: 'Your website built and live, with hosting included. No contract.' },
    visual: 'site',
    listTitle: 'What you get',
    list: [
      ['Made for you', 'A look built around your business, not a template.'],
      ['Works on a phone', 'Most customers find you on a phone, so we build for that first.'],
      ['Easy to call you', 'Your number and a WhatsApp button on every page.'],
      ['Set up for Google', 'Titles, speed and Google Search Console sorted from day one.'],
      ['Hosting included', 'Fast, secure hosting and small text changes looked after.'],
      ['Yours to own', 'Your domain and your content. No lock in.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'A few lines about what you do and some photos of your work is plenty.'],
      ['Agree the job', 'We agree what you need, then we start building.'],
      ['Check it on your phone', 'We send you a link. Tell us any changes.'],
      ['Live', 'We connect your domain and put it live, usually within two working days of your OK.'],
    ],
    faqs: [
      ['How do I pay?', 'One price for the site and hosting, then a small yearly fee to keep it running.'],
      ['Do I need to send anything?', 'A few photos of your work and your contact details. We can pull the rest from your Google listing or a quick chat.'],
      ['Can I use my own domain?', 'Yes. We connect one you already own, or help you buy one in your name.'],
      ['What if I want to leave?', 'No contract. If you stop paying the yearly fee the site comes down, and we can hand over the files if you ask.'],
    ],
    cta: { title: 'Get a proper website.', text: 'Send us your business name and what you do. We reply the same working day.', label: 'Get a website', msg: "Hi, I'd like a website for my business." },
    summary: 'A proper website for your trade that works on a phone.',
  },
  {
    slug: 'seo', nav: 'Google SEO', name: 'Google SEO', eyebrow: 'Google SEO',
    title: 'Higher up Google for your trade.',
    lede: 'When someone searches for your trade, your website should be on the first page. We set your site up so Google, and AI apps like ChatGPT, understand exactly what you do and recommend you.',
    price: { headline: 'Ask us', label: 'Priced to your site', note: 'A fixed price agreed before we start.', text: 'Every site is different, so we take a quick look first and give you a clear price. Basic Google setup is already included with every website we build.' },
    visual: 'seo',
    listTitle: 'What you get',
    list: [
      ['A check of your site', 'We see how Google reads your site today and what is holding it back.'],
      ['One page per job', 'A clear page for each service you offer, so you show up for each one.'],
      ['Behind the scenes fixes', 'Speed, titles and the hidden details Google reads, all sorted.'],
      ['Found by AI apps', 'Set up so ChatGPT and Gemini can recommend you too.'],
      ['Google Search Console', 'Set up and your site sent to Google properly.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Send us your website.'],
      ['Agree the price', 'We take a quick look and give you a clear price.'],
      ['We fix it', 'Pages, speed and the behind the scenes setup sorted.'],
      ['You climb', 'Google takes a few months, and we tell you how it is going.'],
    ],
    faqs: [
      ['How do I pay?', 'We give you a fixed price after a quick look at your site, agreed before we start.'],
      ['How long does it take?', 'Google takes time. Expect movement over a few months, not days. If you need calls this week, our Google ads are the faster route.'],
      ['Does it work on my current site?', 'Usually, yes. If your site makes it hard, we tell you straight before you spend anything.'],
    ],
    cta: { title: 'Get found on Google.', text: 'Send us your website. We reply the same working day.', label: 'Get found', msg: "Hi, I'd like help showing up on Google." },
    summary: 'Your website set up to climb Google and be recommended by AI apps.',
  },
  {
    slug: 'motion', nav: 'Reels', name: 'Reels and video ads', eyebrow: 'Reels and video ads',
    title: 'Videos that stop the scroll.',
    lede: 'Short videos and video ads for Instagram, Facebook and TikTok, made for your business. No filming needed from you.',
    price: { headline: 'Ask us', label: 'Priced per video', note: 'A fixed price agreed before we start.' },
    visual: 'reel',
    listTitle: 'What you get',
    list: [
      ['Reels and TikToks', 'Short videos made for the feed, with a clear ask at the end.'],
      ['Video ads', 'Cut to the right size for Instagram, Facebook, TikTok and YouTube.'],
      ['We write it', 'The idea and the words, done with you.'],
      ['Ready to post', 'Delivered in every size you need, with a caption.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Tell us what you want more of: calls, bookings or a launch.'],
      ['Agree the price', 'We send the idea and a fixed price.'],
      ['We make it', 'You get a first cut to watch on your phone.'],
      ['Ready to post', 'Your changes made, then sent over in every size.'],
    ],
    faqs: [
      ['How do I pay?', 'A fixed price per video or per batch, agreed before we start.'],
      ['Do I need to film anything?', 'No. If you have photos or clips of your work we can use them too.'],
      ['Who owns the videos?', 'You do. Post them wherever you like.'],
    ],
    cta: { title: 'Get a video made.', text: 'Tell us what you do and where you post. We reply the same working day.', label: 'Ask about a video', msg: "Hi, I'd like to ask about a video for my business." },
    summary: 'Reels and video ads for Instagram, Facebook and TikTok.',
  },
  {
    slug: 'tenders', nav: 'Tenders', name: 'Tender writing', eyebrow: 'Tender writing',
    title: 'We write the bid. You win the work.',
    lede: 'Councils, housing associations, schools and the NHS hire trades every week. Plenty of small firms could do the work but never bid, because the paperwork looks like a second job. We do the paperwork.',
    price: { headline: 'Ask us', label: 'Priced per bid', note: 'A fixed price agreed before we start.' },
    visual: 'bid',
    listTitle: 'What you get',
    list: [
      ['Contracts that fit', 'We look out for public contracts that suit a firm your size.'],
      ['A straight answer first', 'We read it and tell you honestly if it is worth bidding before you spend anything.'],
      ['The whole bid written', 'Every question answered from what you tell us about how you work.'],
      ['Everything checked', 'Every form and document checked before it goes in.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Send the tender', 'Forward the notice. No tender yet? Tell us what you do.'],
      ['Agree the price', 'We tell you if it is worth bidding and give you a fixed price.'],
      ['We write it', 'A short call with you, then every answer drafted.'],
      ['Submitted', 'Checked with you and sent in before the deadline.'],
    ],
    faqs: [
      ['How do I pay?', 'A fixed price per bid, agreed before we start.'],
      ['Who is it for?', 'Small firms bidding for council, housing, school and NHS work, first tender or tenth.'],
      ['What if it is not worth bidding?', 'We tell you straight, before you pay for anything.'],
    ],
    cta: { title: 'Got a tender? Send it over.', text: 'Forward the notice and we tell you straight if it is worth bidding.', label: 'Send us a tender', msg: "Hi, I have a tender I'd like help with." },
    summary: 'We find contracts that fit and write the bid for you.',
  },
  {
    slug: 'google-ads', nav: 'Google Ads', name: 'Google Ads only', eyebrow: 'Google Ads only',
    title: 'Already have a website? We run the ads.',
    lede: 'If your website is fine and you just need the calls, we set up and run your Google ads and send people straight to it.',
    price: { headline: 'Weekly', label: 'Ads included', note: 'One weekly price, ads included.', text: 'We pay Google for the ads and run them for you. You pay us one set price at the start of each week.' },
    visual: 'ads',
    listTitle: 'What you get',
    list: [
      ['The right searches', 'Ads that show for what your customers actually type.'],
      ['No wasted money', 'We stop your ads showing for searches that never turn into work.'],
      ['Every call counted', 'You see which calls came from the ads.'],
      ['Looked after every week', 'We cut what does not work and push what does.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Send us your website and your trade.'],
      ['Agree the price', 'We agree one weekly price. Then we get the ads live.'],
      ['We set it up', 'Ads built and checked with you before they go live.'],
      ['Your phone rings', 'People searching for your trade ring you direct.'],
    ],
    faqs: [
      ['How do I pay?', 'A set weekly price, agreed before we start and paid each week. It covers the Google ads and us running them.'],
      ['How much does it cost?', 'It depends on your trade and how busy you want to be. We give you one weekly price before we start, with the ads included.'],
      ['Do I need a Google account?', 'No. We run the ads and pay Google ourselves. You just answer the phone.'],
    ],
    cta: { title: 'Get the phone ringing.', text: 'Send us your website and your trade. We reply the same working day.', label: 'Ask about ads', msg: "Hi, I'd like you to run Google ads for my business." },
    summary: 'Google ads run for you, sending people to the website you already have.',
  },
  {
    slug: 'ai', nav: 'AI', name: 'AI receptionist', eyebrow: 'AI receptionist',
    title: 'Never miss a customer again.',
    lede: 'When you are on a job or asleep, an AI receptionist answers your customers on WhatsApp and your website, asks the right questions and books the job in.',
    price: { headline: 'Monthly', label: 'Our fee', note: 'A set monthly fee, agreed before we start.' },
    visual: 'chat',
    listTitle: 'What you get',
    list: [
      ['Knows your business', 'Your services, prices and common questions.'],
      ['Answers straight away', 'On WhatsApp and your website, day and night.'],
      ['Asks the right questions', 'So you only get the jobs worth having.'],
      ['Books the job', 'Puts it in your diary and sends you the details.'],
      ['Hands over to you', 'Passes anything it is not sure about to you.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Tell us your trade and how customers usually contact you.'],
      ['Agree the price', 'We agree the monthly fee. Then we set it up.'],
      ['We set it up', 'Loaded with your services and prices, and tested with you.'],
      ['Live', 'Answering customers while you work or sleep.'],
    ],
    faqs: [
      ['How do I pay?', 'A set monthly fee, agreed before we start and paid monthly.'],
      ['Will it say the wrong thing?', 'It only answers from what you approve, and passes anything else to you.'],
      ['How long does setup take?', 'Usually about a week, including testing.'],
    ],
    cta: { title: 'Let it answer for you.', text: 'Tell us your trade. We reply the same working day.', label: 'Ask about it', msg: "Hi, I'd like to ask about the AI receptionist." },
    summary: 'Answers your customers and books jobs, day and night.',
  },
  {
    slug: 'design', nav: 'Design', name: 'Logos, cards and brand design', eyebrow: 'Logos, cards and brand design',
    title: 'Look sharp everywhere you show up.',
    lede: 'Your logo redrawn crisp, business cards ready for the printer, digital contact cards with a QR code, and team photos that match. Everything your business needs to look the part, made to fit together.',
    price: { headline: 'Ask us', label: 'Priced per job', note: 'A fixed price agreed before we start.' },
    visual: 'site',
    listTitle: 'What you get',
    list: [
      ['Logo cleanup and redraw', 'A blurry or pixelated logo redrawn as a sharp file that looks right at any size, from a phone icon to a shop sign.'],
      ['Brand files', 'Your logo in every format you need: print, web, light and dark versions, plus your colours and fonts in one place.'],
      ['Business cards', 'Designed for you and your team, sent as print ready files any printer can use.'],
      ['QR contact cards', 'A QR code on every card that saves your name, number and email straight into a phone. Digital versions to share on WhatsApp too.'],
      ['Team photos', 'Staff photos edited to match: backgrounds removed or replaced, framed and colour matched so the whole team looks consistent.'],
      ['Social media graphics', 'Posts, story templates and profile images in your brand, ready to post.'],
      ['Email signatures and screens', 'Matching email signatures for the team, plus screensavers and lock screens with your logo for office screens and phones.'],
    ],
    extraTitle: 'Good for',
    extra: ['New businesses', 'Rebrands', 'Growing teams', 'Offices and showrooms', 'Estate agents', 'Shops and salons', 'Events and launches'],
    stepsTitle: 'How it works',
    steps: [
      ['Message us', 'Send your logo, even a photo of it, and tell us what you need.'],
      ['Agree the price', 'We agree what is included and a fixed price before we start.'],
      ['We design it', 'You see everything on your phone first and tell us any changes.'],
      ['Files sent', 'Final files sent over, ready to print, post and use.'],
    ],
    faqs: [
      ['How do I pay?', 'A fixed price per job, agreed before we start.'],
      ['My logo is only a low quality image. Is that enough?', 'Yes. We redraw it from whatever you have, even a screenshot or a photo of your sign.'],
      ['Can you do cards for the whole team?', 'Yes. Every person gets their own card and QR code with their details, all in the same design.'],
      ['Do you print the cards?', 'We send print ready files that any printer or online print shop can use, so you choose where to print.'],
      ['Who owns the files?', 'You do. Everything is yours to use wherever you like.'],
    ],
    cta: { title: 'Make your business look the part.', text: 'Send us your logo and tell us what you need. We reply the same working day.', label: 'Ask about design', msg: "Hi, I'd like to ask about logo and brand design." },
    summary: 'Logo redraws, business cards, QR contact cards, team photos and brand files.',
  },
  {
    slug: "enquiry-forms", nav: "Forms", name: "Enquiry and quote forms", eyebrow: "Enquiry and quote forms",
    title: "Let people ask for a price in one minute.",
    lede: "Not everyone wants to ring. We put a short form on your website that asks the things you need to know to price the job, and it lands in your email. This is a new service for us.",
    price: { headline: 'Ask us', label: 'Fixed price', note: "A fixed price agreed before we start." },
    visual: 'site',
    listTitle: "What you get",
    list: [["The right questions", "What the job is, where it is, how soon, and photos if you want them."], ["Works on a phone", "Big fields, quick to fill in with a thumb."], ["Straight to your email", "Every enquiry arrives laid out the same way."], ["Fits your website", "Added to the site you already have where it allows it."]],
    stepsTitle: 'How it works',
    steps: [["Send us your website", "Tell us what you need to know before you can price a job."], ["Agree the price", "One fixed price before we start."], ["We build it", "You try it first."], ["Live", "Enquiries land in your inbox."]],
    faqs: [["Do I need a new website?", "Usually not. We check yours first and tell you straight."], ["How do I pay?", "A fixed price, agreed before we start."]],
    cta: { title: "Make it easy to ask.", text: "Send us your website. We reply the same working day.", label: "Ask about forms", msg: "Hi, I'd like an enquiry form on my website." },
    summary: "A short form on your website that sends you proper enquiries.",
  },
  {
    slug: "booking", nav: "Booking", name: "Online booking", eyebrow: "Online booking",
    title: "Let customers book while you work.",
    lede: "People often look for a time in the evening. Online booking lets them pick one from your website, so you are not ringing back and forth. This is a new service for us.",
    price: { headline: 'Ask us', label: 'Fixed price', note: "A fixed price agreed before we start." },
    visual: 'chat',
    listTitle: "What you get",
    list: [["Your hours and services", "Only the times and jobs you want to offer."], ["You stay in charge", "Every request reaches you and you can move or turn down a time."], ["Confirmation sent", "The customer knows it went through."], ["Works on a phone", "Booked in a few taps."]],
    stepsTitle: 'How it works',
    steps: [["Send us your website", "Tell us your services and when you work."], ["Agree the price", "One fixed price before we start. Any booking tool fee is told to you up front."], ["We set it up", "You test it first."], ["Live", "Customers can book from your website."]],
    faqs: [["Will it double book me?", "It only offers the times you allow, and you can block any out."], ["How do I pay?", "A fixed price, agreed before we start."]],
    cta: { title: "Put booking on your website.", text: "Send us your website and trade. We reply the same working day.", label: "Ask about booking", msg: "Hi, I'd like online booking on my website." },
    summary: "Online booking added to your website.",
  },
  {
    slug: "quote-desk", nav: "Quote desk", name: "Quoting from drawings", eyebrow: "Quoting from drawings",
    title: "From a drawing to a draft quote.",
    lede: "For engineering and manufacturing firms. A customer sends a drawing, the details are pulled out and a draft quote is laid out for you to check. This is a new service and we are taking on pilot firms.",
    price: { headline: 'Ask us', label: 'Fixed price', note: "Pilot terms agreed before we start." },
    visual: 'bid',
    listTitle: "What the pilot covers",
    list: [["Reads the drawing", "Material, sizes and quantities pulled into one place."], ["Flags what is missing", "So you can ask before you price."], ["Draft for you to check", "Your prices, your decision. Nothing goes out without you."], ["Built round how you quote", "We start from your own examples."]],
    stepsTitle: 'How it works',
    steps: [["Send examples", "A few past drawings you are happy to share."], ["We build a sample", "You see it on your own parts."], ["You test it", "Tell us what it gets wrong."], ["Decide", "Carry on or stop. No contract."]],
    faqs: [["Is this proven?", "It is new. That is why it starts as a pilot, with you checking every quote."], ["Who sees my drawings?", "They are used only to build and run your pilot."]],
    cta: { title: "Try it on one of your drawings.", text: "Message or email us and we reply the same working day.", label: "Ask about the pilot", msg: "Hi, I'd like to ask about the quoting pilot." },
    summary: "New pilot: draft quotes from your customers' drawings.",
  },
  {
    slug: 'care', nav: 'Website care', name: 'Website care', eyebrow: 'Website care',
    title: 'Your website looked after.',
    lede: 'Hosting, updates, backups and small changes handled for you, so your site stays fast and safe while you get on with the work.',
    price: { headline: 'Yearly', label: 'A year, for websites we build', note: 'Other sites priced after a quick look.' },
    visual: 'care',
    listTitle: 'What you get',
    list: [
      ['Fast hosting', 'Quick, secure hosting included.'],
      ['Updates and backups', 'Everything kept up to date and backed up.'],
      ['Small changes', 'New prices or photos: just send them over.'],
      ['Monthly check', 'We make sure it is up, fast and working.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Pay yearly', 'One yearly fee.'],
      ['Send changes', 'WhatsApp us whatever you want updating.'],
      ['We check it', 'Speed and uptime checked every month.'],
      ['Backed up', 'Your site copied and stored safely.'],
    ],
    faqs: [
      ['How do I pay?', 'One yearly fee, for websites we build. Other sites are priced after a quick look.'],
      ['How do I ask for a change?', 'Just send it over on WhatsApp or email.'],
      ['What if I want to leave?', 'No contract. We can hand over the files if you ask.'],
    ],
    cta: { title: 'Keep your site looked after.', text: 'Tell us about your site. We reply the same working day.', label: 'Ask about care', msg: "Hi, I'd like to ask about website care." },
    summary: 'Hosting, updates and small changes handled every month.',
  },
]

export const homeFaqs: [string, string][] = [
  ['How do I pay?', 'Message us on WhatsApp and we give you a clear price for your job. Getting more calls is one weekly price, with the Google ads included.'],
  ['Do I have to sign a contract?', 'No. Pay for what you want, when you want it. Stop any time.'],
  ['Are the calls shared with other firms?', 'No. The ads are yours and the calls come straight to your phone. We never sell the same enquiry to anyone else.'],
  ['I am not good with computers. Is that a problem?', 'Not at all. We do all of it and keep you posted on WhatsApp in plain words.'],
  ['How quickly can you start?', 'Usually within a few days of you paying.'],
]
