export type ProjectCategory =
  | 'SaaS Products'
  | 'AI/ML Engineering'
  | 'Computer Vision'
  | 'NLP & Generative AI'
  | 'Web Development';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  image: string;
  techStack: string[];
  liveUrl?: string;
  codeUrl?: string;
  status?: string;
  featuredHome?: boolean;
  caseStudy: {
    role: string;
    context: string;
    challenge: string;
    approach: string[];
    features: string[];
    results: string[];
  };
}

export const projects: Project[] = [
  {
    slug: 'warsharun',
    title: 'WarshaRun',
    tagline: 'Auto workshop management SaaS for job cards, estimates, approvals, payments and WhatsApp customer updates.',
    summary:
      'A complete workshop operating system I am building for auto repair businesses: vehicle intake, digital job cards, itemised estimates, customer approval by link or WhatsApp reply, technician workflow, counter payments, invoices and role-based access for owners, managers, counter staff and mechanics — in English, Arabic and Urdu.',
    category: 'SaaS Products',
    image: '/projects/warsharun.jpg',
    techStack: ['Node.js', 'PostgreSQL', 'Role-Based Access', 'WhatsApp Integration', 'QR Tracking', 'Multilingual EN/AR/UR'],
    status: 'In Development · Testing',
    featuredHome: true,
    caseStudy: {
      role: 'Founder and full-stack product developer',
      context:
        'Most small and mid-size auto workshops still run on paper job cards, phone calls and memory. Estimates get lost, customers keep calling to ask if the car is ready, approvals are verbal, and the owner has no clear view of money, pending jobs or staff work. WarshaRun is being built to replace that with one organised system a workshop team can actually operate from the counter and from a phone.',
      challenge:
        'A workshop is not a simple shop. One car can have inspection findings, approved work, extra work discovered later, parts and labour lines, partial payments and a customer who must approve price changes before work continues. The system has to keep that whole story clear for the owner, the mechanic and the customer at the same time, without becoming messy or slow at a busy counter.',
      approach: [
        'Designed the product around the real workshop journey: vehicle check-in, inspection, estimate, customer approval, work in progress, quality check, ready, payment and pickup.',
        'Built proper role-based access with simple presets and editable permissions, so owners, managers, counter staff, mechanics and viewers each see only what their job needs.',
        'Made WhatsApp the customer channel: professional estimate, status, ready, payment and review messages with a tracking link, QR code and approve/decline by reply.',
        'Tested the system as an owner, a counter operator and a mechanic, fixing small workflow errors before any workshop is pitched.',
      ],
      features: [
        'Digital job cards with vehicle, customer and service history',
        'Itemised estimates with parts, labour, tax and discount lines',
        'Customer approval by secure link, QR code or WhatsApp reply',
        'Extra-work requests with revised totals and re-approval',
        'Counter screen for payments, balances due, ready vehicles and shift closing',
        'Professional invoice PDFs and payment receipts',
        'Role-based access for owner, manager, counter, mechanic and viewer',
        'English, Arabic and Urdu interface and customer messages',
        'Customer car-tracking page with live job status',
        'Super-admin panel for subscriptions and workshop management',
      ],
      results: [
        'Complete product built and running in a testing environment with demo workshop data across all user roles.',
        'End-to-end scenario testing covers intake to pickup, partial approval, extra work, payments and refunds.',
        'Currently in alpha refinement: mobile responsiveness, WhatsApp delivery and real-workshop testing come before public launch.',
      ],
    },
  },
  {
    slug: 'dine3d',
    title: 'Dine3D',
    tagline: 'Restaurant operating system: POS, kitchen screens, QR ordering, 3D menus, inventory and analytics in one platform.',
    summary:
      'My restaurant SaaS product at dine3d.app. One connected system for dine-in, takeaway and delivery orders, an offline-capable till, kitchen display screens, table QR ordering with interactive 3D dishes, recipe-linked inventory, staff roles and sales reporting — built and used in a real restaurant operation.',
    category: 'SaaS Products',
    image: '/projects/dine3d.jpg',
    techStack: ['Next.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'Socket.IO', 'Electron Till App'],
    liveUrl: 'https://dine3d.app',
    status: 'Live Product',
    featuredHome: true,
    caseStudy: {
      role: 'Founder and full-stack product developer',
      context:
        'Restaurants usually stitch together separate tools for billing, kitchen tickets, guest menus, stock and reports, and every gap between those tools becomes a mistake during service: a missed round, a wrong bill, stock that does not match sales. Dine3D was built as one operating system for the whole restaurant, from the guest scanning a table QR code to the owner checking food cost at night.',
      challenge:
        'Restaurant software has to work at speed, under pressure, with staff of different skill levels, and it cannot stop when the internet does. Cashier flows must make the wrong tap hard and the right tap obvious, kitchen and counter must stay in sync in real time, and inventory must deduct by recipe without anyone counting stock by hand after every order.',
      approach: [
        'Built the full stack myself: Next.js frontend, Express API, PostgreSQL with Prisma, Redis and Socket.IO for real-time kitchen and order updates.',
        'Designed error-proof cashier flows: shift and operator state, table and round tracking, separated send-to-kitchen and payment actions, and recovery paths for mistakes.',
        'Added an offline-capable Windows till application so selling continues through an internet outage and syncs when the connection returns.',
        'Hardened the product from real restaurant feedback: role-based permissions, discount limits with manager approval, delivery and rider cash reconciliation, and multi-till operation.',
      ],
      features: [
        'POS for dine-in, takeaway and delivery with table management',
        'Offline till that keeps selling and syncs after reconnecting',
        'Kitchen display screens with live ticket flow',
        'Table QR ordering with interactive 3D dish previews',
        'Recipe-linked inventory with automatic stock deduction',
        'Staff roles and permissions for owner, manager, cashier, waiter, chef and rider',
        'Discount controls, split bills, refunds and shift closing',
        'Delivery dispatch and rider cash settlement',
        'Sales, food-cost and performance analytics',
        'Multi-branch workspaces with branch-level access',
      ],
      results: [
        'Live product running a real restaurant operation for months, refined from day-to-day service feedback.',
        'Complete order loop verified end to end: QR order to POS to kitchen screen to payment to inventory deduction.',
        'Ongoing hardening programme: payments, demo content and pitch-readiness checks before wider marketing.',
      ],
    },
  },
  {
    slug: 'tool-mixo',
    title: 'Tool Mixo',
    tagline: 'Free online tools platform: 109 PDF, image and everyday tools in eight languages, no account needed.',
    summary:
      'My own tools platform at toolmixo.online. Background removal, image compression, PDF merge and split, QR codes, converters and calculators, each as a fast focused page in eight languages, with a guides section and a sitemap of over a thousand URLs built for search.',
    category: 'SaaS Products',
    image: '/projects/tool-mixo.jpg',
    techStack: ['Next.js', 'Multilingual SEO', 'Image Processing', 'PDF Tools', 'Programmatic Pages'],
    liveUrl: 'https://toolmixo.online',
    status: 'Live Product',
    featuredHome: true,
    caseStudy: {
      role: 'Founder, developer and SEO lead',
      context:
        'People search Google with one small job: remove a background, compress an image, merge two PDFs. Tool Mixo exists to finish that job fast, free and without forcing an account, in the visitor\'s own language. It is also my live laboratory for SEO: every ranking lesson is tested on my own product first.',
      challenge:
        'A tools site lives or dies on search visibility and speed. Each tool needs its own indexable page in every language with correct hreflang, heavy processing must stay fast on a phone connection, and content must answer real searches instead of repeating keywords.',
      approach: [
        'Built one Next.js system where every tool is a fast, focused page with clear instructions and instant results.',
        'Multiplied it properly: eight languages with localised routes, hreflang and a sitemap of over a thousand URLs.',
        'Chose browser or server processing per tool, so light jobs never upload and heavy jobs like background removal stay optimised.',
        'Run a research-first daily guides programme: competitor teardown, keyword data, human-written articles and a QA gate before publishing.',
      ],
      features: [
        '109 free tools with no signup or account',
        'Eight languages with localised routes and hreflang',
        'Background removal and image processing tools',
        'PDF merge, split and JPG-to-PDF tools',
        'QR code, converter and calculator tools',
        'Guides section written around real search questions',
        'Search Console monitoring and indexing management',
      ],
      results: [
        'Live platform with over a thousand indexed-target URLs across eight languages.',
        'Daily publishing and SEO system running with research notes and quality checks for every article.',
        'Growing search impressions from niche tools rather than competing head-on with giant tool sites.',
      ],
    },
  },
  {
    slug: 'sparekart-live',
    title: 'SpareKart.live',
    tagline: 'Pakistan\'s multi-vendor auto parts marketplace with vehicle fitment search and verified sellers.',
    summary:
      'A live automotive marketplace connecting car owners with verified spare-parts sellers across Pakistan. Customers find parts by vehicle brand, model and year, compare seller prices and stock, and order with cash on delivery, bank transfer, Easypaisa or JazzCash.',
    category: 'Web Development',
    image: '/projects/sparekart.jpg',
    techStack: ['Multi-Vendor E-commerce', 'Fitment Search', 'Seller Dashboard', 'Payments COD/Easypaisa/JazzCash'],
    liveUrl: 'https://www.sparekart.live/',
    status: 'Live Marketplace',
    featuredHome: true,
    caseStudy: {
      role: 'Full-stack web developer',
      context:
        'Buying car spare parts online in Pakistan is risky: part numbers differ between model years, sellers are unverified, and buyers cannot tell whether a part will actually fit their car. SpareKart was built to make that purchase safe: verified sellers, clear compatibility and local payment methods people already trust.',
      challenge:
        'A marketplace has two customers at once. Buyers need fitment confidence, transparent prices and stock status. Sellers need an easy way to list parts and manage orders. The catalogue also has to stay organised across engines, brakes, electrical, lighting, suspension, interior and body parts without becoming a confusing list.',
      approach: [
        'Built a vehicle finder first: brand, model and year filtering so customers see parts that fit their exact car.',
        'Structured the marketplace around verified seller profiles with ratings, pricing, discounts and stock status on every listing.',
        'Added local checkout reality: cash on delivery across Pakistan, bank transfer, Easypaisa and JazzCash, with free-shipping thresholds.',
        'Organised discovery through categories, trending parts, new arrivals, top sellers and authentic brand sections.',
      ],
      features: [
        'Multi-vendor marketplace with verified seller stores',
        'Vehicle finder by brand, model and year',
        'Categorised parts: engine, brakes, electrical, lighting, suspension, interior, body',
        'Search with part and category suggestions',
        'Seller ratings, reviews and top-seller sections',
        'Cart, checkout and order management',
        'COD, bank transfer, Easypaisa and JazzCash payments',
        'Become-a-seller onboarding flow',
      ],
      results: [
        'Live marketplace serving buyers and sellers across Pakistan with local payments and delivery.',
        'Fitment-first shopping experience that reduces wrong-part purchases.',
        'Seller ecosystem with city-based stores from Karachi, Lahore, Islamabad, Multan and more.',
      ],
    },
  },
  {
    slug: 'novalix',
    title: 'Novalix',
    tagline: 'My software house website: web development, e-commerce and AI automation for businesses in the Gulf and beyond.',
    summary:
      'The company site for Novalix at novalix.tech, built to win clients: English and Arabic pages for Sharjah, the UAE and Saudi Arabia, service and pricing pages, daily SEO insights, a multilingual chatbot and case studies of shipped products and client websites.',
    category: 'Web Development',
    image: '/projects/novalix.jpg',
    techStack: ['Next.js', 'Arabic/English i18n', 'Local SEO', 'AI Chatbot', 'Content System'],
    liveUrl: 'https://novalix.tech',
    status: 'Live · Software House',
    featuredHome: true,
    caseStudy: {
      role: 'Founder and lead developer',
      context:
        'Novalix is my software house. Its website has one job: turn a business owner searching in Dubai, Sharjah or Riyadh into an enquiry. That means the site itself has to prove the standard we sell: fast, professional, bilingual where the market needs it, and visibly alive with fresh content.',
      challenge:
        'Competing with established agencies means the site cannot look like a template. It needs software-house level design, Arabic and English versions with honest remote-team framing, local SEO pages per market, and a content engine that publishes useful articles every day without sounding machine-written.',
      approach: [
        'Built a bold Next.js site with real imagery, smooth motion and one disciplined accent colour.',
        'Created market pages for Sharjah and Saudi Arabia in English and Arabic with local pricing context and FAQ schema.',
        'Built a daily insights system: keyword research, competitor teardown, humanised writing and a QA gate before every post goes live.',
        'Added a professional multilingual chatbot that is updated with every site change, plus WhatsApp enquiry routing.',
      ],
      features: [
        'English and Arabic market pages for UAE and Saudi Arabia',
        'Service, pricing and case-study pages with clear packages',
        'Daily SEO insights blog with research-first workflow',
        'Multilingual AI chatbot with site knowledge',
        'Selected work showcase of products and client sites',
        'WhatsApp-first enquiry flow for Gulf clients',
      ],
      results: [
        'Live company platform used daily for client outreach across the UAE, Saudi Arabia, Belgium and Australia.',
        'Search presence growing through market pages and daily publishing.',
        'Portfolio proof built from real shipped products: Dine3D, Tool Mixo, NameRankly and client websites.',
      ],
    },
  },
  {
    slug: 'namerankly',
    title: 'NameRankly',
    tagline: 'US baby-name data platform: popularity rankings from official Social Security records, 1880 to 2025.',
    summary:
      'A data product at namerankly.com turning US Social Security Administration birth records into 630 fast pages: a popularity chart for every top name, top-50 rankings for all 50 states, fastest-rising and vintage-comeback lists, a name finder and a two-name comparison tool.',
    category: 'Web Development',
    image: '/projects/namerankly.jpg',
    techStack: ['Next.js Static Site', 'Programmatic SEO', 'SSA Data', 'Cloudflare Edge', 'Structured Data'],
    liveUrl: 'https://namerankly.com',
    status: 'Live Product',
    featuredHome: true,
    caseStudy: {
      role: 'Founder and developer',
      context:
        'Most baby-name sites recycle opinion lists. Parents actually search for numbers: how popular is this name, is it rising or fading, how does it rank in my state? NameRankly answers with the real record: every figure traces back to official SSA birth data from 1880 to the latest release.',
      challenge:
        'A data site needs hundreds of indexable pages that load instantly, each with correct metadata and structured data, generated from one dataset without a database slowing anything down. It also has to earn search traffic in a niche owned by large established sites, so page quality and keyword targeting decide everything.',
      approach: [
        'Built one static Next.js system over the SSA dataset: names, states and trend lists generated at build time.',
        'Designed an editorial data look: bold typography, charts first, one accent colour, no template clutter.',
        'Mapped keywords from real search suggestions and competitor pages, then retitled finder, compare, list and state pages to match intent.',
        'Shipped with full technical SEO: sitemap, schema, security headers, IndexNow submission and Search Console monitoring.',
      ],
      features: [
        '630 pages generated from official SSA birth records',
        'Name popularity charts spanning 1880 to 2025',
        'Top-50 boy and girl rankings for every US state',
        'Fastest-rising and vintage-comeback trend lists',
        'Baby name finder outside the top 100',
        'Two-name popularity comparison tool',
        'Username generators for gaming and social profiles',
      ],
      results: [
        'Live since December 2026 with thousands of search impressions in its first days.',
        'Hundreds of pages earning impressions, led by name and username-generator searches.',
        'Running a measured 21-day growth test with clear indexing, impression and click targets.',
      ],
    },
  },
  {
    slug: 'climate-care-australia',
    title: 'Climate Care Australia',
    tagline: 'Victorian home energy upgrades website with rebates guidance, savings calculator and local SEO for 49 service areas.',
    summary:
      'A client website for an Australian energy-upgrades business: solar, battery, heat pump and air-conditioning services, Victorian rebate explanations, an interactive savings estimator, service-area pages and a quote flow built to turn local searches into enquiries.',
    category: 'Web Development',
    image: '/projects/climate-care-australia.jpg',
    techStack: ['Next.js', 'Local SEO', 'Savings Calculator', 'Service-Area Pages', 'Cloudflare Pages'],
    liveUrl: 'https://climate-care-australia.pages.dev',
    status: 'Live Client Website',
    featuredHome: true,
    caseStudy: {
      role: 'Lead web developer',
      context:
        'Homeowners in Victoria searching for solar, batteries or heat pumps need two answers fast: what will it cost after rebates, and who serves my suburb? This site was built to answer both on the first screen and then guide the visitor to a quote request.',
      challenge:
        'Energy upgrades are a trust and numbers purchase. Rebate rules are confusing, savings claims are everywhere, and local competitors crowd every suburb search. The site needed credible estimates, clear eligibility guidance and deep local pages without becoming a wall of text.',
      approach: [
        'Built service pages for solar, battery, heat pump, air conditioning and electrification with cost guides and eligibility checklists.',
        'Created an interactive savings estimator showing annual, monthly and ten-year savings with rebate lines per service.',
        'Generated local SEO coverage across 49 Victorian service areas with an animated regional routes map.',
        'Kept one clear conversion path: claim estimate, short quote form, no duplicate competing calls to action.',
      ],
      features: [
        'Six detailed service pages with cost and rebate guidance',
        'Interactive savings and rebate estimator',
        '49 service-area pages for local search coverage',
        'Animated Victoria service-region map',
        'Quote request flow with compact mobile form',
        'Fast static delivery on Cloudflare Pages',
      ],
      results: [
        'Live client website with complete service, rebate and local-area coverage.',
        'Estimator and quote flow verified on mobile and desktop.',
        'Ready for custom domain, analytics and Search Console once client details are confirmed.',
      ],
    },
  },
  {
    slug: 'hr-associates',
    title: 'HR Associates',
    tagline: 'Premium Lahore tax consultancy website built for local search: filer registration, returns, NTN and business setup.',
    summary:
      'A 12-page website for a Johar Town, Lahore tax consultancy. Service pages for income tax filing, filer registration, NTN, sales tax and company registration, written for Lahore searches and wired to WhatsApp so visitors become clients.',
    category: 'Web Development',
    image: '/projects/hr-associates.jpg',
    techStack: ['Local SEO', 'Service Pages', 'WhatsApp Leads', 'Fast Static Site', 'Schema'],
    liveUrl: 'https://hr-associates.pages.dev',
    status: 'Live Client Website',
    featuredHome: true,
    caseStudy: {
      role: 'Web developer and local SEO',
      context:
        'People in Lahore search for a tax consultant when a deadline or a notice forces the issue. They need to trust the firm in seconds and reach it in one tap. HR Associates needed a premium presence that ranks for those searches and converts them through WhatsApp.',
      challenge:
        'Tax services are easy to list and hard to differentiate. The site had to explain filer benefits, return filing and registrations in plain language, look established enough for business clients, and stay fast and flawless on mobile, where most local searches happen.',
      approach: [
        'Built 12 pages: home, about, contact and eight focused service pages, each targeting a real Lahore search.',
        'Wrote benefit-first copy: become a filer, stop paying higher non-filer rates, reconciled wealth statements.',
        'Wired every page to WhatsApp with the office location, phone and social proof visible.',
        'Verified every page live, including sitemap, robots and mobile layout details.',
      ],
      features: [
        'Eight tax service pages for Lahore local SEO',
        'WhatsApp-first contact on every page',
        'Premium navy and green professional design',
        'FAQs answering common filer and NTN questions',
        'Fast static pages with structured data',
      ],
      results: [
        'Live website with all pages verified and mobile-polished.',
        'Clear path from Google search to WhatsApp enquiry.',
        'Ready for custom domain and Google Business Profile alignment.',
      ],
    },
  },
  {
    slug: 'royal-essence',
    title: 'Royal Essence',
    tagline: 'Luxury fragrance e-commerce storefront with scent-note storytelling, gift sets and mobile-first checkout.',
    summary:
      'A Shopify store for a Pakistani artisan perfume brand. Rich imagery, top-heart-base scent breakdowns, customer reviews and gift-set presentation designed to sell a product customers cannot smell through a screen.',
    category: 'Web Development',
    image: '/projects/royal-essence.jpg',
    techStack: ['Shopify', 'E-commerce', 'Luxury Branding', 'Mobile Checkout'],
    liveUrl: 'https://royalessence.pk/',
    status: 'Live Store',
    caseStudy: {
      role: 'E-commerce web developer',
      context:
        'Luxury fragrance online lives on imagination: the customer must feel the scent and the brand before paying. Royal Essence needed a storefront that carries that prestige while keeping buying simple on a phone.',
      challenge:
        'Perfume pages must communicate notes, longevity and occasion without overwhelming the buyer, and the design must feel premium at every step from collection to checkout.',
      approach: [
        'Designed elegant product pages with scent pyramids: top, heart and base notes.',
        'Presented gift sets and bestsellers with rich imagery and review proof.',
        'Optimised the mobile journey: quick product scanning, clear pricing, smooth checkout.',
      ],
      features: [
        'Luxury fragrance brand presentation',
        'Scent-note breakdowns on product pages',
        'Gift set and collection merchandising',
        'Customer reviews and ratings',
        'Mobile-optimised Shopify checkout',
      ],
      results: [
        'Live storefront selling premium perfumes and gift sets online.',
        'Brand perception lifted through consistent luxury presentation.',
      ],
    },
  },
  {
    slug: 'sirha-decor',
    title: 'Sirha Decor',
    tagline: 'Personalized home decor store with photo upload, custom text and live product preview.',
    summary:
      'A Shopify store for personalized wooden gifts, photo prints and laser-engraved wall art. Customers upload a photo, add their text and preview the finished piece before ordering, all from a mobile-first storefront.',
    category: 'Web Development',
    image: '/projects/sirha-decor.jpg',
    techStack: ['Shopify', 'Product Customizer', 'Photo Upload', 'Mobile-First Theme'],
    liveUrl: 'https://sirhadecor.com/',
    status: 'Live Store',
    caseStudy: {
      role: 'E-commerce web developer',
      context:
        'Personalized decor is bought emotionally and customised carefully. If uploading a photo or adding names feels risky, the order never happens. Sirha Decor needed customisation that feels guided and safe.',
      challenge:
        'Custom fields, photo uploads and previews must work flawlessly on small screens, and customers need confidence that the finished engraved piece will match what they designed.',
      approach: [
        'Integrated product customizer blocks for photo upload and custom text.',
        'Added live preview so buyers see their personalization before checkout.',
        'Built a mobile-first theme with quick cart and WhatsApp support for custom-order questions.',
      ],
      features: [
        'Photo upload and custom text fields',
        'Live personalized product preview',
        'Mobile-first Shopify theme',
        'Quick cart drawer and order tracking',
        'WhatsApp customer support integration',
      ],
      results: [
        'Live store taking personalized decor orders with fewer support questions.',
        'Customisation flow that works end to end on mobile.',
      ],
    },
  },
  {
    slug: 'your-money-calc',
    title: 'Your Money Calc',
    tagline: 'Finance calculators hub: mortgage, loan, compound interest, retirement, salary and savings tools.',
    summary:
      'A complete finance hub built and ready to launch: 27 pages with eight verified calculators, long-tail answer pages and guides, designed for search traffic in personal-finance questions people ask every month.',
    category: 'Web Development',
    image: '/projects/your-money-calc.jpg',
    techStack: ['Next.js', 'Finance Calculators', 'Programmatic SEO', 'Verified Maths'],
    status: 'Built · Launch Pending',
    caseStudy: {
      role: 'Founder and developer',
      context:
        'Personal-finance searches are evergreen: mortgage payments, loan costs, retirement targets, take-home salary. Your Money Calc was built as a focused hub answering those questions with instant calculators instead of articles that bury the number.',
      challenge:
        'Finance tools must be mathematically exact and instantly understandable. A wrong monthly payment destroys trust, and each calculator needs its own search-targeted page with explanations a first-time borrower can follow.',
      approach: [
        'Built eight calculators with tested formulas: mortgage, loan, compound interest, retirement, salary, credit-card payoff, refinance and savings.',
        'Verified the maths with automated tests, including known mortgage payment examples.',
        'Created long-tail pages and guides around real calculator searches, with sitemap and SEO structure ready.',
      ],
      features: [
        'Eight finance calculators with verified formulas',
        '27 pages including guides and long-tail answers',
        'Clear result breakdowns, not just a single number',
        'SEO structure ready for launch',
      ],
      results: [
        'Complete hub built, tested and ready to go live on its domain.',
        'Calculator maths verified 22 of 22 automated tests.',
      ],
    },
  },
  {
    slug: 'ai-vision-assistant-app',
    title: 'AI Vision Assistant App',
    tagline: 'Assistive computer vision with voice commands and audio feedback.',
    summary:
      'Final year project with mobile and Raspberry Pi modes for camera-based environment understanding, object detection, face detection, speech input, and spoken output.',
    category: 'Computer Vision',
    image:
      'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Computer Vision', 'OpenCV', 'Speech I/O', 'Raspberry Pi', 'Mobile AI'],
    status: 'Final Year Project',
    featuredHome: true,
    caseStudy: {
      role: 'AI/ML Engineer and full workflow developer',
      context:
        'The project focuses on assistive technology for people who need hands-free visual awareness from a mobile device or Raspberry Pi camera setup.',
      challenge:
        'The system needed to combine camera input, visual recognition, voice commands, and clear audio feedback in a practical end-to-end flow.',
      approach: [
        'Designed separate mobile and Raspberry Pi interaction modes for flexible usage.',
        'Implemented camera capture, preprocessing, visual detection, and response generation as one AI workflow.',
        'Connected voice commands with spoken output so the app can be used without constant screen interaction.',
      ],
      features: [
        'Object detection for environment understanding',
        'Face detection for nearby-person awareness',
        'Speech input and audio response workflow',
        'Mobile and Raspberry Pi operating modes',
      ],
      results: [
        'Created a complete assistive vision prototype from input capture to spoken feedback.',
        'Demonstrated practical computer vision integration across hardware and mobile contexts.',
      ],
    },
  },
  {
    slug: 'v-prep-ai-interview-platform',
    title: 'V Prep',
    tagline: 'AI interview preparation platform using LangChain and structured feedback.',
    summary:
      'Generates interview questions, contextual follow-ups, practice sessions, and STAR-method feedback for behavioral interview preparation.',
    category: 'NLP & Generative AI',
    image:
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['LangChain', 'NLP', 'Generative AI', 'Prompt Engineering', 'STAR Method'],
    status: 'AI Product',
    featuredHome: true,
    caseStudy: {
      role: 'AI application developer',
      context:
        'V Prep helps candidates practice interviews with dynamic AI questions and structured response coaching.',
      challenge:
        'The main challenge was creating a conversational flow that feels adaptive while still guiding users toward clear, professional answers.',
      approach: [
        'Built LangChain-powered workflows for dynamic question generation and follow-up prompts.',
        'Designed response evaluation patterns around the STAR method for behavioral answers.',
        'Used NLP-oriented prompt design to keep feedback specific, useful, and easy to act on.',
      ],
      features: [
        'Interview question generation',
        'Contextual follow-up questions',
        'Practice sessions by topic or answer type',
        'STAR-method answer structuring',
      ],
      results: [
        'Delivered a focused AI practice flow for interview readiness.',
        'Improved user preparation by turning open-ended answers into structured responses.',
      ],
    },
  },
  {
    slug: 'cs-qau-chatbot',
    title: 'CS QAU Chatbot',
    tagline: 'RAG chatbot for department document question answering.',
    summary:
      'Retrieval-augmented chatbot using embeddings, vector search, semantic retrieval, and conversational response generation for CS department documents.',
    category: 'NLP & Generative AI',
    image:
      'https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['RAG', 'Vector Database', 'Embeddings', 'Semantic Search', 'LangChain'],
    status: 'RAG System',
        caseStudy: {
      role: 'RAG workflow developer',
      context:
        'The chatbot improves access to department information by answering questions from stored documents instead of relying only on general model knowledge.',
      challenge:
        'The system needed to retrieve the right document context and generate answers that stay grounded in the available information.',
      approach: [
        'Prepared department documents for embedding and retrieval.',
        'Implemented semantic search using vector representations of document chunks.',
        'Connected retrieved context with conversational answer generation for user-friendly responses.',
      ],
      features: [
        'Document ingestion and chunking',
        'Embedding-based semantic retrieval',
        'Context-aware answer generation',
        'Department-focused conversational interface',
      ],
      results: [
        'Reduced friction for finding department-related information.',
        'Created a reusable RAG pattern for document question answering.',
      ],
    },
  },
  {
    slug: 'pixify-image-restoration',
    title: 'Pixify',
    tagline: 'Image enhancement and restoration for damaged or low-quality photos.',
    summary:
      'Computer vision project that applies preprocessing, enhancement, noise reduction, and restoration workflows to improve photo clarity.',
    category: 'Computer Vision',
    image:
      'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Computer Vision', 'Image Processing', 'OpenCV', 'Restoration'],
    status: 'Vision System',
        caseStudy: {
      role: 'Computer vision developer',
      context:
        'Pixify targets old, torn, damaged, and low-quality photos that need automated enhancement before personal or professional reuse.',
      challenge:
        'Restoration workflows must handle different image conditions without over-processing the image or losing important details.',
      approach: [
        'Created preprocessing stages for image cleanup and quality normalization.',
        'Applied enhancement and noise-reduction techniques to improve visible clarity.',
        'Structured the workflow so restoration steps can be tuned for different photo conditions.',
      ],
      features: [
        'Photo preprocessing',
        'Noise reduction',
        'Detail enhancement',
        'Image clarity improvement workflow',
      ],
      results: [
        'Built a practical restoration workflow for damaged and low-quality images.',
        'Improved readiness of images for display, archiving, and further editing.',
      ],
    },
  },
  {
    slug: 'deepfake-detection-faceforensics',
    title: 'Deepfake Detection using FaceForensics++',
    tagline: 'Deep learning pipeline for manipulated media classification.',
    summary:
      'Deepfake detection project using the FaceForensics++ dataset with preprocessing, feature analysis, model training, and visual authenticity evaluation.',
    category: 'Computer Vision',
    image:
      'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Deep Learning', 'Computer Vision', 'Classification', 'FaceForensics++'],
    status: 'Research Project',
    caseStudy: {
      role: 'Deep learning developer',
      context:
        'The project explores how visual classification can support authenticity checks for manipulated media.',
      challenge:
        'Deepfake detection needs careful preprocessing and evaluation because visual manipulations can be subtle and dataset-sensitive.',
      approach: [
        'Prepared manipulated and authentic media samples from the FaceForensics++ dataset.',
        'Performed preprocessing and feature analysis before model training.',
        'Evaluated classification performance to understand model behavior on authenticity detection.',
      ],
      features: [
        'Dataset preprocessing pipeline',
        'Visual feature analysis',
        'Deep learning classification workflow',
        'Authenticity evaluation process',
      ],
      results: [
        'Created an end-to-end manipulated media detection pipeline.',
        'Strengthened practical understanding of visual classification and evaluation.',
      ],
    },
  },
  {
    slug: 'disease-predictor',
    title: 'Disease Predictor',
    tagline: 'Machine learning prediction from structured health-related features.',
    summary:
      'Cloud-based machine learning system that predicts likely diseases from symptom and health-related inputs using supervised learning models.',
    category: 'AI/ML Engineering',
    codeUrl: 'https://github.com/asjadyousaf05/Disease_Predictor_ML_Project',
    liveUrl: 'https://diseasepredictormlproject-gd2sfquwaeamoxsuc4gpwn.streamlit.app/',
    image:
      'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Classification'],
    status: 'Live Demo',
        caseStudy: {
      role: 'Machine learning developer',
      context:
        'The system turns structured health-related features into prediction results through a simple deployed interface.',
      challenge:
        'The work required clean feature preparation, model evaluation, and an approachable interface for non-technical users.',
      approach: [
        'Prepared and cleaned structured input features for supervised learning.',
        'Trained and evaluated classification models for disease prediction.',
        'Deployed the model through a Streamlit interface for quick testing and demonstration.',
      ],
      features: [
        'Symptom and feature input flow',
        'Supervised classification model',
        'Prediction result display',
        'Hosted Streamlit demo',
      ],
      results: [
        'Delivered a functional deployed ML project with source code and live demo.',
        'Practiced the complete path from preprocessing to model evaluation and deployment.',
      ],
    },
  },
  {
    slug: 'opinion-miner',
    title: 'Opinion Miner',
    tagline: 'Sentiment analysis system for opinion mining and text classification.',
    summary:
      'NLP project for classifying user opinions with preprocessing, text representation, model training, and sentiment prediction.',
    category: 'NLP & Generative AI',
    image:
      'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['NLP', 'Sentiment Analysis', 'Text Classification', 'Python', 'Scikit-learn'],
    status: 'NLP Project',
    caseStudy: {
      role: 'NLP developer',
      context:
        'Opinion Miner analyzes text data to identify sentiment and support opinion-based classification workflows.',
      challenge:
        'Text classification depends heavily on preprocessing quality, feature representation, and evaluation discipline.',
      approach: [
        'Prepared raw text through cleaning and normalization steps.',
        'Converted text into model-ready features for classification.',
        'Trained and evaluated sentiment models for opinion mining tasks.',
      ],
      features: [
        'Text preprocessing',
        'Sentiment classification',
        'Opinion mining workflow',
        'Model evaluation',
      ],
      results: [
        'Built a practical NLP pipeline for sentiment analysis.',
        'Strengthened text preprocessing and classification skills.',
      ],
    },
  },
  {
    slug: 'ai-recipe-bot',
    title: 'AI Recipe Bot',
    tagline: 'Conversational recipe assistant based on user input.',
    summary:
      'Intent-aware recipe assistant that suggests meals and instructions from user-provided ingredients and preferences.',
    category: 'NLP & Generative AI',
    codeUrl: 'https://github.com/asjadyousaf05/Recipes-ChatBot',
    liveUrl: 'https://intent-recipe-chatbot.streamlit.app/',
    image:
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Python', 'NLP', 'TF-IDF', 'Streamlit', 'Chatbot'],
    status: 'Live Demo',
    caseStudy: {
      role: 'Conversational AI developer',
      context:
        'The bot helps users turn available ingredients into recipe ideas through a simple conversational experience.',
      challenge:
        'The assistant needed to map flexible natural language input to useful recipe suggestions and clear next steps.',
      approach: [
        'Built intent-aware text handling for recipe-related requests.',
        'Used NLP matching techniques to connect ingredients with meal suggestions.',
        'Created a Streamlit experience for quick conversation and testing.',
      ],
      features: [
        'Ingredient-based recipe suggestions',
        'Conversational input flow',
        'Step-by-step cooking guidance',
        'Hosted demo interface',
      ],
      results: [
        'Delivered an accessible conversational AI project with a working demo.',
        'Practiced NLP matching and response generation in a user-facing app.',
      ],
    },
  },
  {
    slug: 'ai-plagiarism-checker',
    title: 'AI Plagiarism Checker',
    tagline: 'NLP and text similarity system for plagiarism detection.',
    summary:
      'Analyzes submitted text against reference content and returns explainable similarity scoring for plagiarism checking.',
    category: 'NLP & Generative AI',
    codeUrl: 'https://github.com/asjadyousaf05/Plagiarism-Checker',
    image:
      'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Python', 'NLP', 'Text Similarity', 'Scikit-learn'],
    status: 'NLP Tool',
    caseStudy: {
      role: 'NLP developer',
      context:
        'The checker supports document originality review by comparing text similarity across sources.',
      challenge:
        'The system needed a clear comparison flow and understandable similarity output rather than a black-box score.',
      approach: [
        'Prepared text cleaning and normalization steps for reliable comparison.',
        'Applied text similarity techniques for matching submitted content against references.',
        'Focused on explainable output that helps users understand the detected similarity.',
      ],
      features: [
        'Text preprocessing',
        'Similarity scoring',
        'Reference comparison',
        'Explainable plagiarism result flow',
      ],
      results: [
        'Built a practical NLP similarity project for plagiarism checking.',
        'Improved hands-on experience with text comparison and evaluation.',
      ],
    },
  },
  {
    slug: 'machine-learning-practice-portfolio',
    title: 'Machine Learning Practice Portfolio',
    tagline: '15 ML projects across classification, regression, preprocessing, and evaluation.',
    summary:
      'A structured collection of machine learning projects covering supervised learning workflows, feature engineering, training, and evaluation.',
    category: 'AI/ML Engineering',
    codeUrl: 'https://github.com/asjadyousaf05/Machine-Learning-Projects',
    image:
      'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Model Evaluation'],
    status: 'Portfolio Collection',
    caseStudy: {
      role: 'Machine learning practitioner',
      context:
        'The portfolio records repeated practice across core ML workflows and problem types.',
      challenge:
        'Building ML fluency requires consistent practice across different datasets, features, models, and evaluation methods.',
      approach: [
        'Completed projects across classification, regression, preprocessing, and model evaluation.',
        'Practiced feature engineering and model selection across varied problem settings.',
        'Organized projects as a learning portfolio with reusable notebooks and examples.',
      ],
      features: [
        'Classification practice',
        'Regression practice',
        'Data preprocessing workflows',
        'Training and evaluation examples',
      ],
      results: [
        'Built a broad ML foundation across common supervised learning tasks.',
        'Created a public GitHub portfolio of applied ML work.',
      ],
    },
  },
  {
    slug: 'movie-recommender-system',
    title: 'Movie Recommender System',
    tagline: 'Recommendation engine for personalized movie discovery.',
    summary:
      'Recommendation system using collaborative and content-based filtering techniques to improve personalization and engagement.',
    category: 'AI/ML Engineering',
    codeUrl:
      'https://github.com/asjadyousaf05/Machine-Learning-Projects/tree/main/Day%2014-%20Movie%20Reccomendation%20System',
    image:
      'https://images.pexels.com/photos/1200450/pexels-photo-1200450.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Recommendation'],
    status: 'ML Project',
    caseStudy: {
      role: 'Machine learning developer',
      context:
        'The recommender suggests relevant movies by analyzing similarity and user/content signals.',
      challenge:
        'The system needed to produce useful recommendations from sparse and varied movie data.',
      approach: [
        'Prepared movie data for similarity and recommendation workflows.',
        'Explored content-based and collaborative filtering strategies.',
        'Evaluated recommendation output for relevance and practical usefulness.',
      ],
      features: [
        'Movie similarity matching',
        'Content-based recommendation',
        'Collaborative filtering practice',
        'Recommendation output ranking',
      ],
      results: [
        'Built a working recommendation engine concept.',
        'Gained practical experience with personalization workflows.',
      ],
    },
  },
  {
    slug: 'disaster-tweets-detector',
    title: 'Disaster Tweets Detector',
    tagline: 'NLP classification for emergency-related social posts.',
    summary:
      'Real-time NLP pipeline that classifies emergency-related tweets for faster public-alert and response workflows.',
    category: 'NLP & Generative AI',
    codeUrl: 'https://github.com/asjadyousaf05/Machine-Learning-Projects',
    image:
      'https://images.pexels.com/photos/73833/hurricane-earth-satellite-tracking-73833.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Python', 'TensorFlow', 'NLP', 'Text Classification'],
    status: 'NLP Project',
    caseStudy: {
      role: 'NLP model developer',
      context:
        'The project classifies short social posts as disaster-related or not disaster-related.',
      challenge:
        'Social text is noisy, short, and context-dependent, so the pipeline needs careful preprocessing and validation.',
      approach: [
        'Cleaned and prepared tweet text for model training.',
        'Trained classification models to distinguish emergency-related messages.',
        'Evaluated model performance on text classification behavior.',
      ],
      features: [
        'Tweet preprocessing',
        'Emergency text classification',
        'Model training and evaluation',
        'Public-alert workflow concept',
      ],
      results: [
        'Built a useful NLP classification project around real-world emergency text.',
        'Practiced model evaluation on short-form text data.',
      ],
    },
  },
  {
    slug: 'ebn-al-arab',
    title: 'Ebn Al Arab',
    tagline: 'Industrial website for a Jeddah porta cabin and modular buildings company in Saudi Arabia.',
    summary:
      'Live website presenting porta cabins, modular offices, staff accommodation and steel fabrication to contractors across Saudi Arabia, with galleries, specifications and WhatsApp quotation enquiries.',
    category: 'Web Development',
    liveUrl: 'https://ebnalarab.com',
    image:
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['React', 'Node.js', 'Responsive UI', 'Business Website'],
    status: 'Live Project',
    featuredHome: true,
    caseStudy: {
      role: 'Full-stack web developer',
      context:
        'A business-facing web presence designed to present services clearly and support customer trust.',
      challenge:
        'The website needed a polished layout, responsive behavior, and content hierarchy that makes the business easy to understand.',
      approach: [
        'Built responsive pages with a professional visual system.',
        'Structured content around service clarity and visitor conversion.',
        'Focused on reliable performance and smooth page behavior across devices.',
      ],
      features: [
        'Responsive business pages',
        'Service presentation structure',
        'Professional brand UI',
        'Lead-friendly content flow',
      ],
      results: [
        'Delivered a live business website with polished customer-facing presentation.',
        'Improved online credibility through clear layout and responsive design.',
      ],
    },
  },
  {
    slug: 'albark-ls',
    title: 'Albark LS',
    tagline: 'Modern web platform built for clarity, trust, and conversion.',
    summary:
      'Responsive website with smooth interactions, mobile-first layouts, and a clear trust-building presentation.',
    category: 'Web Development',
    liveUrl: 'https://albarkls.com',
    image:
      'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['React', 'JavaScript', 'UI/UX', 'Responsive Layout'],
    status: 'Live Project',
    caseStudy: {
      role: 'Frontend web developer',
      context:
        'Albark LS required a modern website experience that communicates trust and keeps information easy to scan.',
      challenge:
        'The experience needed to feel professional on desktop and mobile while keeping the user journey direct.',
      approach: [
        'Created mobile-first responsive sections and polished interactions.',
        'Organized content around clarity, trust, and conversion intent.',
        'Refined spacing, typography, and visual hierarchy for a modern web presence.',
      ],
      features: [
        'Mobile-first layout',
        'Smooth UI interactions',
        'Clear business content structure',
        'Trust-focused visual presentation',
      ],
      results: [
        'Delivered a live, modern business platform.',
        'Created a cleaner path from first impression to contact intent.',
      ],
    },
  },
  {
    slug: 'porta-cabins-online',
    title: 'Porta Cabins Online',
    tagline: 'Catalog and inquiry-ready website for product visibility.',
    summary:
      'Catalog-style website designed for product discovery, clear content hierarchy, and lead capture intent.',
    category: 'Web Development',
    liveUrl: 'https://portacabins.online',
    image:
      'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['MERN', 'REST API', 'SEO-Friendly', 'Catalog UI'],
    status: 'Live Project',
    caseStudy: {
      role: 'Full-stack web developer',
      context:
        'The platform presents portable cabin products and encourages visitors to move from browsing to inquiry.',
      challenge:
        'The website needed product visibility, clear categorization, and an inquiry-oriented structure without becoming cluttered.',
      approach: [
        'Built a catalog-focused information architecture.',
        'Structured product content for quick scanning and search-friendly pages.',
        'Designed page flows around product interest and customer inquiry.',
      ],
      features: [
        'Product catalog presentation',
        'Inquiry-ready content flow',
        'Responsive pages',
        'SEO-friendly structure',
      ],
      results: [
        'Delivered a live catalog website for business lead generation.',
        'Improved product visibility through organized page structure.',
      ],
    },
  },
  {
    slug: 'rapid-kitchen',
    title: 'Rapid Kitchen',
    tagline: 'Premium service website with structured menus and polished animations.',
    summary:
      'Sleek service website with modern visual language, structured content, and polished interactions for a premium customer journey.',
    category: 'Web Development',
    liveUrl: 'https://rapidkitchen.com',
    image:
      'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['React', 'CSS', 'Performance', 'Service Website'],
    status: 'Live Project',
    caseStudy: {
      role: 'Frontend web developer',
      context:
        'Rapid Kitchen needed a refined website experience for presenting services and guiding customer interest.',
      challenge:
        'The design needed to feel premium while staying fast, clear, and easy to navigate.',
      approach: [
        'Created structured service and menu sections.',
        'Used polished visual details and transitions to support a premium feel.',
        'Kept responsive behavior and performance central to the build.',
      ],
      features: [
        'Structured service pages',
        'Modern visual system',
        'Responsive layout',
        'Performance-conscious UI',
      ],
      results: [
        'Delivered a live service website with stronger customer presentation.',
        'Balanced premium visuals with practical usability.',
      ],
    },
  },
  {
    slug: 'kitchub-store',
    title: 'Kitchub.store',
    tagline: 'Kitchen product store with e-commerce-style product presentation.',
    summary:
      'Web development project for kitchen products, combining product listing structure, responsive layouts, and customer-ready UI.',
    category: 'Web Development',
    liveUrl: 'https://kitchub.store',
    image:
      'https://images.pexels.com/photos/6958135/pexels-photo-6958135.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['E-commerce', 'Product UI', 'Responsive Design', 'JavaScript'],
    status: 'Web Project',
    caseStudy: {
      role: 'Web developer',
      context:
        'Kitchub.store presents kitchen products through a customer-facing store experience.',
      challenge:
        'The project needed clean product organization and a browsing experience that remains simple on smaller screens.',
      approach: [
        'Structured product areas for clear browsing and discovery.',
        'Built responsive sections that support product visuals and key details.',
        'Kept the interface practical for commerce-oriented user behavior.',
      ],
      features: [
        'Product listing presentation',
        'Store-style responsive UI',
        'Category-focused browsing',
        'Customer-ready product details',
      ],
      results: [
        'Built an e-commerce-style store project for kitchen products.',
        'Strengthened practical UI work around product presentation.',
      ],
    },
  },
  {
    slug: 'tamkeenzone',
    title: 'Tamkeenzone.pk',
    tagline: 'Business website with structured content and professional interface.',
    summary:
      'Professional web project focused on business content organization, responsive page flow, and polished visual presentation.',
    category: 'Web Development',
    liveUrl: 'https://tamkeenzone.pk',
    image:
      'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    techStack: ['Business Website', 'Responsive UI', 'JavaScript', 'Content Architecture'],
    status: 'Web Project',
    caseStudy: {
      role: 'Web developer',
      context:
        'Tamkeenzone.pk required a professional web presence with organized information and a credible interface.',
      challenge:
        'The site needed to present business information clearly while maintaining a polished user experience.',
      approach: [
        'Organized content into clear, scannable sections.',
        'Created responsive layouts for mobile and desktop visitors.',
        'Focused on a professional tone through spacing, hierarchy, and visual consistency.',
      ],
      features: [
        'Business information layout',
        'Responsive page structure',
        'Professional visual presentation',
        'Clear user navigation',
      ],
      results: [
        'Delivered a professional business website project.',
        'Improved presentation quality through better content hierarchy.',
      ],
    },
  },
];

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'SaaS Products',
  'AI/ML Engineering',
  'Computer Vision',
  'NLP & Generative AI',
  'Web Development',
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getFeaturedProjects = () => projects.filter((project) => project.featuredHome);
