/* Single source of truth for all 66 hub links. Raw HTML in index.html carries the same links for crawlers; this file powers the JS count check. */
const SITES = [
  {
    "name": "SP Periodic Table",
    "url": "https://spiamahmed69.github.io/sp-periodic-table/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Flashcards",
    "url": "https://spiamahmed69.github.io/sp-flashcards/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Physics Lab",
    "url": "https://spiamahmed69.github.io/sp-physics-lab/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP MindMap",
    "url": "https://spiamahmed69.github.io/sp-mindmap/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Seat Planner",
    "url": "https://spiamahmed69.github.io/sp-seat-planner/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Vocabulary Builder",
    "url": "https://spiamahmed69.github.io/sp-vocabulary-builder/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Lab Report",
    "url": "https://spiamahmed69.github.io/sp-lab-report/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Citation Maker",
    "url": "https://spiamahmed69.github.io/sp-citation-maker/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP QR Studio",
    "url": "https://spiamahmed69.github.io/sp-qr-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Image Compressor",
    "url": "https://spiamahmed69.github.io/sp-image-compressor/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Password Studio",
    "url": "https://spiamahmed69.github.io/sp-password-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Text Studio",
    "url": "https://spiamahmed69.github.io/sp-text-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Color Studio",
    "url": "https://spiamahmed69.github.io/sp-color-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Photo Collage",
    "url": "https://spiamahmed69.github.io/sp-photo-collage/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Business Card",
    "url": "https://spiamahmed69.github.io/sp-business-card/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Screenshot Studio",
    "url": "https://spiamahmed69.github.io/sp-screenshot-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Audio Studio",
    "url": "https://spiamahmed69.github.io/sp-audio-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Barcode Generator",
    "url": "https://spiamahmed69.github.io/sp-barcode-generator/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Invoice Maker",
    "url": "https://spiamahmed69.github.io/sp-invoice-maker/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Stock Manager",
    "url": "https://spiamahmed69.github.io/sp-stock-manager/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Expense Manager",
    "url": "https://spiamahmed69.github.io/sp-expense-manager/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Project Board",
    "url": "https://spiamahmed69.github.io/sp-project-board/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Quotation Maker",
    "url": "https://spiamahmed69.github.io/sp-quotation-maker/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Employee Desk",
    "url": "https://spiamahmed69.github.io/sp-employee-desk/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP JSON Studio",
    "url": "https://spiamahmed69.github.io/sp-json-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Regex Tester",
    "url": "https://spiamahmed69.github.io/sp-regex-tester/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Code Playground",
    "url": "https://spiamahmed69.github.io/sp-code-playground/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Responsive Preview",
    "url": "https://spiamahmed69.github.io/sp-responsive-preview/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Website Mockup",
    "url": "https://spiamahmed69.github.io/sp-website-mockup/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP SVG Studio",
    "url": "https://spiamahmed69.github.io/sp-svg-studio/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": true,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Siam Ahmed Projects",
    "url": "https://spiamahmed69.github.io/sp-siam-ahmed-projects/",
    "group": "projects",
    "group_label": "SP Siam Ahmed Projects",
    "verified": false,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP NEWS",
    "url": "https://sp-news-opal.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-news-opal.vercel.app"
  },
  {
    "name": "Katiadi Government College",
    "url": "https://katiadi-government-college.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "katiadi-government-college.vercel.app"
  },
  {
    "name": "SP Exam",
    "url": "https://sp-exam-sage.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-exam-sage.vercel.app"
  },
  {
    "name": "SP Calculator",
    "url": "https://sp-calculator-ten.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-calculator-ten.vercel.app"
  },
  {
    "name": "SP Marketplace",
    "url": "https://sp-marketplace-ochre.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-marketplace-ochre.vercel.app"
  },
  {
    "name": "SP Books",
    "url": "https://sp-books.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-books.vercel.app"
  },
  {
    "name": "SP Academy",
    "url": "https://sp-academy-rouge.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-academy-rouge.vercel.app"
  },
  {
    "name": "বাংলা এডুকেশন",
    "url": "https://bangla-education.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "bangla-education.vercel.app"
  },
  {
    "name": "SP MEDIA",
    "url": "https://sp-media-chi.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "sp-media-chi.vercel.app"
  },
  {
    "name": "শীতলক্ষ্যা টিভি",
    "url": "https://shitalakhya-tv.vercel.app",
    "group": "main",
    "group_label": "Main Websites",
    "verified": false,
    "domain": "shitalakhya-tv.vercel.app"
  },
  {
    "name": "SP TopUp",
    "url": "https://sp-topup.vercel.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-topup.vercel.app"
  },
  {
    "name": "RRR TopUp",
    "url": "https://rrr-topup.vercel.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "rrr-topup.vercel.app"
  },
  {
    "name": "UPM TopUp",
    "url": "https://upmtopup.vercel.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "upmtopup.vercel.app"
  },
  {
    "name": "Real TopUp",
    "url": "https://real-topup-five.vercel.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "real-topup-five.vercel.app"
  },
  {
    "name": "MMMTopup",
    "url": "https://mmdemo-1.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "mmdemo-1.netlify.app"
  },
  {
    "name": "SP TopUp SEO",
    "url": "https://sp-topup-bd.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-topup-bd.netlify.app"
  },
  {
    "name": "SP Lichu",
    "url": "https://sp-lichu.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-lichu.netlify.app"
  },
  {
    "name": "SP Wear Shop",
    "url": "https://sp-wear-shop.vercel.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-wear-shop.vercel.app"
  },
  {
    "name": "SP Hoodie",
    "url": "https://sp-hoodie-shop.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-hoodie-shop.netlify.app"
  },
  {
    "name": "SP Mega Shop",
    "url": "https://sp-mega-shop.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-mega-shop.netlify.app"
  },
  {
    "name": "SP Food",
    "url": "https://sp-food-shop.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-food-shop.netlify.app"
  },
  {
    "name": "SP Bazar",
    "url": "https://sp-bazar.netlify.app",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "sp-bazar.netlify.app"
  },
  {
    "name": "আমার বাজার",
    "url": "https://spproject.great-site.net/amar-bazar/",
    "group": "shops",
    "group_label": "Shops & TopUp",
    "verified": false,
    "domain": "spproject.great-site.net"
  },
  {
    "name": "SP Weather",
    "url": "https://sp-weather-live.vercel.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-weather-live.vercel.app"
  },
  {
    "name": "SP Calendar",
    "url": "https://sp-calendar.netlify.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-calendar.netlify.app"
  },
  {
    "name": "SP Intelligence",
    "url": "https://sp-intelligence-five.vercel.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-intelligence-five.vercel.app"
  },
  {
    "name": "SP Finance",
    "url": "https://sp-finance-bd.netlify.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-finance-bd.netlify.app"
  },
  {
    "name": "SP Notes",
    "url": "https://sp-notes-bd.netlify.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-notes-bd.netlify.app"
  },
  {
    "name": "SP Jobs",
    "url": "https://sp-jobs-bd.netlify.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-jobs-bd.netlify.app"
  },
  {
    "name": "SP Tools",
    "url": "https://sp-tools-bd.netlify.app",
    "group": "tools",
    "group_label": "Tools & More",
    "verified": false,
    "domain": "sp-tools-bd.netlify.app"
  },
  {
    "name": "SIAM.DEV",
    "url": "https://spiamahmed69.github.io/siam.dev/",
    "group": "portfolio",
    "group_label": "Portfolio & Agency",
    "verified": false,
    "domain": "spiamahmed69.github.io"
  },
  {
    "name": "SP Siam Ahmed",
    "url": "https://sp-siam-ahmed.netlify.app",
    "group": "portfolio",
    "group_label": "Portfolio & Agency",
    "verified": false,
    "domain": "sp-siam-ahmed.netlify.app"
  },
  {
    "name": "MD SIAM Official",
    "url": "https://md-siam-official.netlify.app",
    "group": "portfolio",
    "group_label": "Portfolio & Agency",
    "verified": false,
    "domain": "md-siam-official.netlify.app"
  },
  {
    "name": "Nlith",
    "url": "https://nlith.netlify.app",
    "group": "portfolio",
    "group_label": "Portfolio & Agency",
    "verified": false,
    "domain": "nlith.netlify.app"
  },
  {
    "name": "Nlith Agency",
    "url": "https://nlith-agency.netlify.app",
    "group": "portfolio",
    "group_label": "Portfolio & Agency",
    "verified": false,
    "domain": "nlith-agency.netlify.app"
  }
];
