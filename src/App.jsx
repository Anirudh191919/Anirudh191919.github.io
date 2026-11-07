import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Mail, 
  FileText, 
  ChevronRight, 
  ChevronDown, 
  ExternalLink, 
  Briefcase, 
  Award, 
  Send, 
  Copy, 
  Check, 
  Code,
  Layers,
  Terminal,
  Settings,
  Menu,
  X,
  Phone,
  MapPin,
  Calendar,
  Image as ImageIcon,
  User,
  Heart,
  BadgeCheck,
  Trophy,
  Activity,
  ZoomIn,
  Sparkles,
  TrendingUp,
  Target,
  BarChart3
} from 'lucide-react';

// Custom inline SVG icons for brands (Github & Linkedin)
const Github = ({ size = 24, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="2" r="2" />
  </svg>
);

const ANIRUDH_DATA = {
  name: "Anirudh Patel",
  title: "Commercially Minded Marketer | Performance & Growth Marketing",
  subtitle: "PGPM Candidate @ Great Lakes | Ex-HDFC Credila (Highest Performer)",
  about: "Commercially minded marketer with strong business acumen and a data-led approach to identifying opportunities and driving measurable growth across revenue, customer acquisition, and market expansion.",
  phone: "+91 62635 58264",
  email: "anirudh.ft271016@greatlakes.edu.in",
  linkedin: "https://www.linkedin.com/in/anirudh-patel-474996215",
  resumeUrl: "/resume.pdf",
  profilePic: "/assets/images/profile.jpg",
  education: [
    {
      degree: "MBA (PGPM)",
      institution: "Great Lakes Institute of Management, Chennai",
      period: "2026 - 2027",
      grade: "3.48 / 4.0 CGPA",
      details: "Focusing on Performance Marketing, Growth Strategy, and Commercial Analytics. Placement Committee Coordinator & Karma Yoga Project Lead."
    },
    {
      degree: "BBA (Commerce)",
      institution: "Dr APJ Abdul Kalam University, Indore",
      period: "2019 - 2022",
      grade: "65.58%",
      details: "Built foundational business administration principles, marketing research, and financial management."
    },
    {
      degree: "12th Standard (Arts)",
      institution: "The Emerald Heights International School, Indore",
      period: "2019",
      grade: "95.8%",
      details: "Academic top tier. Awarded 100% Sports Scholarship from EHIS and captained varsity Football team at national level."
    },
    {
      degree: "10th Standard",
      institution: "Vidhya Sagar School, Indore",
      period: "2017",
      grade: "76.0%",
      details: "Secondary school education."
    }
  ],
  experience: [
    {
      id: "exp-credila",
      role: "Sales Executive",
      company: "HDFC Credila Financial Services Limited",
      period: "Jun 2024 – Apr 2025",
      location: "Indore, India",
      description: "Managed an end-to-end portfolio of ₹ 50 Cr, driving funnel conversion from lead qualification to final closing to generate ₹ 30 Cr in top-line disbursement and ₹ 7.5 Cr in Net Lifetime Revenue.",
      bullets: [
        "Managed an end-to-end portfolio of ₹ 50 Cr, driving funnel conversion from lead qualification to final closing to generate ₹ 30 Cr in top-line disbursement and ₹ 7.5 Cr in Net Lifetime Revenue.",
        "Led a digital process optimisation initiative to build a real-time Excel tracking dashboard, resolving stakeholder gaps and driving a 100% surge in inbound leads.",
        "Engineered standardised client briefing SOPs and templates adopted office-wide, driving organisational process adoption and building sales enablement toolkits, achieving 300% of target within 11 months.",
        "Analysed customer profiles and requirements to develop tailored solutions, resolving documentation bottlenecks and sustaining a 45%–55% lead-to-deal sanction ratio."
      ],
      tags: ["₹50Cr Portfolio", "Funnel Conversion", "Digital Process Optimisation", "Sales Enablement SOPs"],
      award: "Highest Performer HDFC Credila (2025)"
    },
    {
      id: "exp-teleperformance",
      role: "Customer Care Executive",
      company: "Teleperformance",
      period: "Mar 2022 – Sep 2023",
      location: "Indore, India",
      description: "Advised Flipkart’s 40+ premium Diamond sellers on Ads and promotion strategy for Big Billion Days and festive sales, sustaining 90% Seller SSAT and curbing seller churn.",
      bullets: [
        "Advised Flipkart’s 40+ premium Diamond sellers (Avg ₹1–2Cr monthly sales) on Ads and promotion strategy for Big Billion Days and festive sales, sustaining 90% Seller SSAT and curbing seller churn."
      ],
      tags: ["Flipkart Diamond Sellers", "Ads & Promotion Strategy", "Big Billion Days", "90% Seller SSAT"]
    }
  ],
  projects: [
    {
      category: "PERFORMANCE MARKETING & DIGITAL GROWTH",
      title: "Herbs & Hopes 2026",
      subtitle: "Revenue Scale-Up & Digital Growth Strategy",
      description: "Formulated a 2x revenue scale-up strategy by analyzing sales data and identifying ads/promotions as drivers of ~70% of sales. Developed full-funnel media plans across Google & Meta Ads alongside SEO/SEM keyword strategy and landing-page redesign.",
      bullets: [
        "Analysed sales data using statistical models, identifying ads and promotions as drivers of ~70% of sales to guide the 2x revenue plan.",
        "Developed a full-funnel media plan across Google Ads and Meta Ads, with pin-code-level targeting and retargeting strategies.",
        "Designed SEO/SEM keyword strategy, landing-page redesign and campaign calendar to improve search ranking and conversions."
      ],
      tags: ["Google & Meta Ads", "Full-Funnel Media Plan", "SEO/SEM Strategy", "Statistical Modelling"],
      link: "https://anirudh191919.github.io/herbsnhopes-campaign/",
      linkText: "View Live Campaign"
    },
    {
      category: "GO-TO-MARKET & MARKET ENTRY",
      title: "3DU Internship 2026",
      subtitle: "Market Entry & Go-to-Market Strategy",
      description: "Conducted secondary research across a 36.6 lakh-student market in 15 cities and primary research via expert interviews and netnography. Analyzed survey data in Jamovi, coded qualitative themes in Taguette to define 3 target personas, and presented a 3-tier GTM roadmap to founders.",
      bullets: [
        "Conducted secondary research (36.6 lakh-student market, 15 cities, 7 competitors) and primary research via expert interviews and netnography.",
        "Analysed survey data in Jamovi and coded interviews into themes in Taguette, defining 3 target personas and channel conversion benchmarks.",
        "Formulated and presented an actionable 3-tier GTM strategy directly to company founders."
      ],
      tags: ["GTM Roadmap", "Primary Research", "Jamovi & Taguette", "3 Target Personas"]
    },
    {
      category: "MARKET RESEARCH & RETAIL CHANNEL",
      title: "PepsiCo Internship 2026",
      subtitle: "Market Research & Channel Strategy",
      description: "Audited 25 retail stores and 28 SKUs on pricing, assortment, SKU availability, and shelf visibility to uncover distribution and merchandising gaps, delivering actionable channel insights for retail growth.",
      bullets: [
        "Audited 25 stores & 28 SKUs on pricing, assortment and shelf visibility.",
        "Identified distribution and merchandising bottlenecks across FMCG channel touchpoints.",
        "Delivered actionable channel and in-store visibility insights for retail strategy."
      ],
      tags: ["Retail Store Audit", "28 SKUs Visibility", "Distribution Gaps", "Channel Strategy"]
    },
    {
      category: "AGENTIC AI / AUTOMATION",
      title: "MBA Email & Task Agent",
      subtitle: "Intelligent Email Filtering & Task Automation",
      description: "Built an AI agent that monitors MBA college and competition-related emails, filters important and actionable messages, extracts deadlines and required actions, and automatically creates relevant tasks with deadlines in Google Tasks.",
      bullets: [
        "Engineered automated workflow monitoring high-volume MBA correspondence.",
        "Implemented LLM-based parsing to extract action items, submission links, and hard deadlines.",
        "Direct bidirectional synchronization with Google Tasks API for zero task slippage."
      ],
      tags: ["Email Automation", "AI Agent", "Task Management", "API Integration"]
    }
  ],
  skills: [
    "Performance Marketing (SEO / SEM / Google & Meta Ads)",
    "Campaign Planning & Market Research",
    "Customer Acquisition & Funnel Conversion",
    "Marketing Analytics, Statistical Modeling & Generative AI",
    "Full-Funnel Media Planning & Channel Strategy",
    "Market Entry & Go-to-Market (GTM) Strategy",
    "Marketing Tools: GA4, Search Console, Keyword Planner, Google Trends, Canva, Jamovi, Taguette",
    "Analytics & Tech Tools: Tableau, Power BI, Advanced Excel, SQL, Python, Antigravity AI, Odoo ERP"
  ],
  certifications: [
    { title: "Google Analytics Certification", year: "2026", issuer: "Google" },
    { title: "Google Ads Search Certification", year: "2026", issuer: "Google" },
    { title: "Social Media Marketing Certification", year: "2026", issuer: "HubSpot Academy" },
    { title: "Customer-centricity and Interpersonal Skills", year: "2026", issuer: "Wadhwani Foundation" },
    { title: "Campaign Manager 360 Certification", year: "2026", issuer: "Google" },
    { title: "Odoo Functional Certification", year: "2026", issuer: "Odoo S.A." }
  ],
  certificates: [
    {
      id: "cert-ga",
      title: "Google Analytics Certification (2026)",
      issuer: "Google",
      badge: "Google Certified • GA4",
      date: "Sep 2026 – Sep 2027",
      category: "Marketing & Analytics",
      credentialId: "194471824",
      image: "/assets/images/Certificates/GA Certificate.png",
      description: "Demonstrates comprehensive proficiency in Google Analytics 4 (GA4), web analytics tracking, audience segmentation, event measurement, and conversion reporting."
    },
    {
      id: "cert-google-ads",
      title: "Google Ads Search Certification (2026)",
      issuer: "Google",
      badge: "Google Certified • Search Ads",
      date: "Nov 2026 – Nov 2027",
      category: "Marketing & Analytics",
      credentialId: "199453365",
      image: "/assets/images/Certificates/Google ads Certificate.png",
      description: "Validates mastery in building, optimizing, and managing search advertising campaigns, keyword bidding strategies, automated bidding, and search ad performance."
    },
    {
      id: "cert-hubspot",
      title: "Social Media Marketing Certification",
      issuer: "HubSpot Academy",
      badge: "HubSpot Certified • Inbound",
      date: "Sep 2026 – Oct 2028",
      category: "Marketing & Analytics",
      credentialId: "896a32517d4249959827dbcc06d69078",
      image: "/assets/images/Certificates/Social media certificate Hubspot.png",
      description: "Certified in inbound social media strategy, social monitoring, content creation, audience engagement, social policy creation, and demonstrating social ROI."
    },
    {
      id: "cert-pepsico",
      title: "PepsiCo Micro Internship Certificate",
      issuer: "PepsiCo",
      badge: "Corporate Live Project",
      date: "2026",
      category: "Internships & Live Projects",
      image: "/assets/images/Certificates/PepsiCo.png",
      description: "Awarded for outstanding participation and dedication to the retail market research and channel strategy micro-internship auditing 25 stores and 28 SKUs."
    },
    {
      id: "cert-iim-ranchi",
      title: "Inkling 2026 - National Case Competition",
      issuer: "IIM Ranchi & Dot",
      badge: "IIM Ranchi • National Finalist",
      date: "2026",
      category: "Competitions",
      image: "/assets/images/Certificates/case com IIM ranchi Certificate.png",
      description: "Certificate of participation as Team 3 Dots representing Great Lakes Institute of Management, Chennai in Inkling 2026 National Case Competition."
    },
    {
      id: "cert-odoo",
      title: "Odoo Functional Certification",
      issuer: "Odoo S.A.",
      badge: "Odoo S.A. • ERP Functional",
      date: "Aug 2026",
      category: "Corporate & Strategy",
      credentialId: "0001192774",
      image: "/assets/images/Certificates/Odoo Certification.png",
      description: "Official Functional Certification in Odoo ERP architecture, workflows, sales, supply chain, and business operations management."
    },
    {
      id: "cert-finlatics-ib",
      title: "Investment Banking Experience Program",
      issuer: "Finlatics (Fincrux)",
      badge: "Finlatics • IB Analyst",
      date: "Jun 2026 – Jul 2026",
      category: "Corporate & Strategy",
      credentialId: "IBEP-98091088ddd40f2b",
      image: "/assets/images/Certificates/Finlatics Investment Banking.png",
      description: "Hands-on experience program analyzing financial models, company valuations, equity research, and capital markets advisory."
    },
    {
      id: "cert-finlatics-fm",
      title: "Financial Market Experience Program",
      issuer: "Finlatics (Fincrux)",
      badge: "Finlatics • Equity Markets",
      date: "May 2026 – Jul 2026",
      category: "Corporate & Strategy",
      credentialId: "FM-98091000b5c4e157",
      image: "/assets/images/Certificates/Finlatics Equity Markets.png",
      description: "Completed comprehensive practical training in financial markets, technical analysis, equity trading, and macroeconomic indicator tracking."
    },
    {
      id: "cert-customer-centricity",
      title: "Customer Centricity Microcertificate",
      issuer: "Wadhwani Foundation",
      badge: "Wadhwani Foundation",
      date: "Jul 2026",
      category: "Corporate & Strategy",
      image: "/assets/images/Certificates/Customer centricity Certificate.png",
      description: "Specialized certification in customer-first journey mapping, stakeholder empathy, consumer satisfaction metrics, and customer retention."
    },
    {
      id: "cert-interpersonal",
      title: "Interpersonal Skills Certification",
      issuer: "Wadhwani Foundation",
      badge: "Wadhwani Foundation",
      date: "Jul 2026",
      category: "Corporate & Strategy",
      image: "/assets/images/Certificates/Interpersonal Skills Certificate.png",
      description: "Microcertificate verifying core skills in business communication, cross-functional stakeholder negotiations, and organizational leadership."
    }
  ],
  achievements: [
    {
      title: "Highest Performer HDFC Credila",
      detail: "Awarded Highest Performer at HDFC Credila Financial Services (2025).",
      category: "work"
    },
    {
      title: "Consulting Case Competition Finalist",
      detail: "Selected as finalist in the Consulting Case Competition at Great Lakes Chennai (GLIM C | 2026).",
      category: "college"
    },
    {
      title: "Rest In Pitch Finalist",
      detail: "Finalist in the 'Rest In Pitch' case competition event at Great Lakes Chennai (GLIM C | 2026).",
      category: "college"
    },
    {
      title: "Hyrox 1st runner-up",
      detail: "Secured 1st runner-up place at the Hyrox fitness challenge held at GLIM Chennai (GLIM C | 2026).",
      category: "sports"
    },
    {
      title: "INDIA U-18 Asian School Championship Football Trial",
      detail: "Selected to represent India at the U-18 Asian School Championship Football selection camp (2019).",
      category: "sports"
    },
    {
      title: "100% Sports Scholarship from EHIS",
      detail: "Recipient of 100% Sports Scholarship for outstanding athletic merit from EHIS (2019).",
      category: "sports"
    }
  ],
  responsibilities: [
    {
      role: "Placement Committee Coordinator",
      organization: "Great Lakes Institute of Management, Chennai",
      year: "2026",
      details: "Designed training evaluation tests, organised workshops and events, conducted skill-gap diagnostics and curated targeted learning paths to improve peers' performance."
    },
    {
      role: "Project Lead Karma Yoga",
      organization: "Great Lakes Institute of Management, Chennai",
      year: "2026",
      details: "Leading socio-economic research, village immersion, and community development under the GLIM experiential leadership program."
    },
    {
      role: "Football Team Captain (National, State & District)",
      organization: "The Emerald Heights International School",
      year: "2020",
      details: "Captained the football team at national, state, and district levels, managing tournament strategies, squad training, and performance management."
    }
  ],
  footballCuttings: [
    {
      id: "cut-1",
      title: "अनिरुद्ध की हैट्रिक से इंदौर के एमरल्ड ने दिल्ली के मान स्कूल को हराया",
      badge: "Naidunia Press • Hat-Trick",
      caption: "Indore's Emerald Heights defeated Man School Delhi 5-1 in All India IPSC Football, powered by a stellar hat-trick from Anirudh Patel.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.28 AM.jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-2",
      title: "अनिरुद्ध व दिलीप बने जीत के हीरो",
      badge: "Dabang Duniya • 3-3 Goals",
      caption: "Anirudh Patel and Dilip Singh scored 3 goals each in Emerald Heights' dominant 6-0 victory over Sanskar Valley Bhopal in IPSC Football.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.28 AM (1).jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-3",
      title: "एमरल्ड हाइट्स और एमएनपीएस हरियाणा अभा आईपीएससी फुटबॉल के फाइनल में",
      badge: "City Sports • Semifinal Victory",
      caption: "Emerald Heights International School and MNPS Haryana entered the final of All India IPSC Football after defeating Mayo College Ajmer 2-1.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.28 AM (2).jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-4",
      title: "मेजबान एमरल्ड हाइट्स सेमीफाइनल में",
      badge: "IPSC Tournament • Semifinals",
      caption: "Host Emerald Heights clinched a semifinal spot in All India IPSC Football Tournament alongside Modern School Delhi and Mayo College Ajmer.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM.jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-5",
      title: "मॉडर्न स्कूल, मेयो कॉलेज व एमएनएसएएस अंतिम चार में",
      badge: "Dabang Duniya • Quarterfinal",
      caption: "National IPSC tournament coverage detailing quarterfinal victories as top school teams advanced into the final four.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM (1).jpeg",
      category: "National Trials"
    },
    {
      id: "cut-6",
      title: "फुटबॉल में मेजबान स्कूल ने बनाई जीत की हैट्रिक",
      badge: "Indore City • Victory Streak",
      caption: "Emerald Heights crowned Overall Champions in Climbing while completing a 3-match win streak in All India IPSC Football.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM (2).jpeg",
      category: "Captaincy"
    },
    {
      id: "cut-7",
      title: "फुटबॉल गोल्ड विजेता",
      badge: "Gold Champions • IPSC U-19",
      caption: "Emerald Heights Football Team posing with championship gold medals after winning the All India IPSC U-19 Football Final 2-0.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM (3).jpeg",
      category: "Scholarships & Awards"
    },
    {
      id: "cut-8",
      title: "अनिरुद्ध ने एमरल्ड को दिलाई सक्सेस",
      badge: "Patrika Sports • Match Winner",
      caption: "Decisive match press report praising Anirudh's clinical playmaking, headers, and offensive leadership in driving team success.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.30 AM.jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-9",
      title: "क्रिकेट खेलते-खेलते फुटबॉल का जुनून",
      badge: "Player Spotlight • SGFI State Player",
      caption: "Feature story on Anirudh Singh Patel—transitioning from cricket to scoring 2 goals in Patrika School Olympics final & SGFI state selection.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.30 AM (1).jpeg",
      category: "Scholarships & Awards"
    },
    {
      id: "cut-10",
      title: "मेजबान एमरल्ड हाइट्स अंतिम चार में",
      badge: "Patrika Indore • 21/09/2018",
      caption: "Patrika news report celebrating Emerald Heights' triumph over Rajkumar College Rajkot to enter the All India IPSC semi-finals.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.30 AM (2).jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-11",
      title: "एमरल्ड स्पोर्ट्स एकेडमी की जीत में अनिरुद्ध ने जमाई हैट्रिक",
      badge: "City Sports • Sonkar Memorial Hat-Trick",
      caption: "Anirudh Patel starred with a magnificent hat-trick to propel Emerald Sports Academy to a 3-0 victory over Ekta Club Gothida.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.31 AM.jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-12",
      title: "दिव्यांश और अनिरुद्ध के मैदानी गोल से एमरल्ड हाइट्स फाइनल में",
      badge: "Subroto Cup • Field Goals",
      caption: "Subroto Cup Football feature highlighting decisive field goals by Anirudh Patel and Divyansh to power Emerald Heights into the grand final.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.31 AM (1).jpeg",
      category: "Match Reports"
    },
    {
      id: "cut-13",
      title: "Emerald Heights Wins IPSC U-19 Football Tourney",
      badge: "National Daily • English Coverage",
      caption: "National English daily reporting Emerald Heights' victory over MNPS Haryana to win the All India IPSC U-19 Football Championship.",
      image: "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.31 AM (2).jpeg",
      category: "National Trials"
    }
  ],
  extraCurriculars: [
    "Football (Former National Player)",
    "Investor & Trader",
    "Esports gaming"
  ],
  languages: [
    { name: "English", level: "Advanced" },
    { name: "Hindi", level: "Native / Bilingual" }
  ],
  photos: {
    root: [
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.21 AM.jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.23 AM (1).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.23 AM (2).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.23 AM.jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.24 AM (1).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.24 AM (2).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.24 AM.jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.25 AM (1).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.25 AM (2).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.25 AM.jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.26 AM.jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.27 AM (1).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.27 AM (2).jpeg",
      "/assets/images/WhatsApp Image 2026-08-19 at 2.41.27 AM.jpeg"
    ],
    college: [
      "/assets/images/College/WhatsApp Image 2026-08-19 at 2.37.07 AM.jpeg",
      "/assets/images/College/WhatsApp Image 2026-08-19 at 2.40.05 AM.jpeg",
      "/assets/images/College/WhatsApp Image 2026-08-19 at 2.40.07 AM (1).jpeg",
      "/assets/images/College/WhatsApp Image 2026-08-19 at 2.41.16 AM.jpeg"
    ],
    school: [
      "/assets/images/School/WhatsApp Image 2026-08-19 at 2.41.17 AM.jpeg"
    ],
    sports: [
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.04 AM (1).jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.04 AM.jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.05 AM (1).jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.06 AM (1).jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.06 AM (2).jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.06 AM.jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.40.07 AM.jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.41.16 AM (1).jpeg",
      "/assets/images/Sports/WhatsApp Image 2026-08-19 at 2.41.17 AM (1).jpeg"
    ],
    football: [
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.28 AM (1).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.28 AM (2).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.28 AM.jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM (1).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM (2).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM (3).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.29 AM.jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.30 AM (1).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.30 AM (2).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.30 AM.jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.31 AM (1).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.31 AM (2).jpeg",
      "/assets/images/Achievement football/WhatsApp Image 2026-08-19 at 2.41.31 AM.jpeg"
    ],
    karmaYoga: [
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.37.08 AM (1).jpeg",
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.37.08 AM (2).jpeg",
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.37.08 AM.jpeg",
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.37.09 AM (1).jpeg",
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.37.09 AM.jpeg",
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.40.03 AM (1).jpeg",
      "/assets/images/karma yoga/WhatsApp Image 2026-08-19 at 2.40.03 AM.jpeg"
    ]
  }
};

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [activePhotoTab, setActivePhotoTab] = useState('college');
  
  // Interactive Journey Milestones Expanding
  const [expandedMilestone, setExpandedMilestone] = useState('glim');
  
  // Lightbox modal state
  const [lightboxImg, setLightboxImg] = useState(null);
  const [selectedCuttingTab, setSelectedCuttingTab] = useState('All Highlights');
  const [selectedCertTab, setSelectedCertTab] = useState('All Credentials');
  
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['projects', 'about', 'credentials', 'journey', 'sports-spotlight', 'photos', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            return;
          }
        }
      }
      setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(ANIRUDH_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) {
      setFormStatus('error');
      return;
    }
    setFormStatus('submitting');

    try {
      const response = await fetch("https://formspree.io/f/xaewlagw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          message: formMessage
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormName('');
        setFormEmail('');
        setFormMessage('');
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error("Formspree submission error:", error);
      setFormStatus('error');
    }
  };

  // Get all photos flat-mapped or categorized
  const getCategorizedPhotos = () => {
    switch(activePhotoTab) {
      case 'college':
        return ANIRUDH_DATA.photos.college.map(url => ({ url, category: 'College & BBA' }));
      case 'school':
        return ANIRUDH_DATA.photos.school.map(url => ({ url, category: 'School Days' }));
      case 'sports':
        return [
          ...ANIRUDH_DATA.photos.sports.map(url => ({ url, category: 'Sports & Training' })),
          ...ANIRUDH_DATA.photos.football.map(url => ({ url, category: 'Football Achievement' }))
        ];
      case 'karma':
        return ANIRUDH_DATA.photos.karmaYoga.map(url => ({ url, category: 'Karma Yoga Leadership' }));
      case 'all':
      default:
        return [
          ...ANIRUDH_DATA.photos.college.map(url => ({ url, category: 'College' })),
          ...ANIRUDH_DATA.photos.karmaYoga.map(url => ({ url, category: 'Karma Yoga' })),
          ...ANIRUDH_DATA.photos.sports.map(url => ({ url, category: 'Sports' })),
          ...ANIRUDH_DATA.photos.football.map(url => ({ url, category: 'Football' })),
          ...ANIRUDH_DATA.photos.school.map(url => ({ url, category: 'School' }))
        ];
    }
  };

  const currentPhotos = getCategorizedPhotos();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 font-sans transition-colors duration-300">
      
      {/* Lightbox / Fullscreen Image Viewer Modal */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setLightboxImg(null)}
        >
          <button 
            className="absolute top-4 right-4 bg-zinc-900/80 text-white hover:text-emerald-400 p-2.5 rounded-full border border-zinc-700 transition"
            onClick={() => setLightboxImg(null)}
          >
            <X size={24} />
          </button>
          <div className="relative max-w-5xl max-h-[90vh] flex flex-col items-center justify-center p-2" onClick={e => e.stopPropagation()}>
            <img 
              src={lightboxImg.url || lightboxImg} 
              alt={lightboxImg.title || lightboxImg.category || "Highlight"} 
              className="max-w-full max-h-[72vh] rounded-lg object-contain shadow-2xl border border-zinc-800"
            />
            <div className="w-full mt-3 bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 text-white text-center max-w-2xl shadow-xl">
              <span className="text-xs uppercase tracking-widest font-black text-emerald-400 block mb-1">
                {lightboxImg.category || lightboxImg.badge || "Verified Credential & Highlight"}
              </span>
              <h4 className="font-bold text-base text-zinc-100 mb-1">
                {lightboxImg.title || "Achievement & Media Coverage"}
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                {lightboxImg.caption || lightboxImg.description || "Anirudh Patel - Official Media Coverage, Performance Milestones & Certified Credentials"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
            {ANIRUDH_DATA.name}
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {[
              { id: 'projects', label: 'Projects' },
              { id: 'about', label: 'Marketing Strengths' },
              { id: 'credentials', label: 'Certifications' },
              { id: 'journey', label: 'My Journey' },
              { id: 'sports-spotlight', label: 'Sports Leadership' },
              { id: 'photos', label: 'Photo Gallery' },
              { id: 'achievements', label: 'Achievements' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`capitalize transition-colors hover:text-emerald-500 dark:hover:text-emerald-400 ${
                  activeSection === item.id 
                    ? 'text-emerald-600 dark:text-emerald-400 font-bold' 
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200 shadow-sm"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-2 transition-colors duration-300">
            {[
              { id: 'projects', label: 'Projects' },
              { id: 'about', label: 'Marketing Strengths' },
              { id: 'credentials', label: 'Certifications' },
              { id: 'journey', label: 'My Journey' },
              { id: 'sports-spotlight', label: 'Sports Leadership' },
              { id: 'photos', label: 'Photo Gallery' },
              { id: 'achievements', label: 'Achievements' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-emerald-500' 
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section - Repositioned for Marketing Leadership */}
      <section id="hero" className="max-w-5xl mx-auto px-4 pt-8 pb-8 md:pt-14 md:pb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 text-center md:text-left order-2 md:order-1">
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start mb-3">
            <span className="inline-block px-3 py-1 text-xs font-bold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full uppercase tracking-wider">
              Marketing & Growth Strategist
            </span>
            <span className="inline-block px-2.5 py-1 text-xs font-bold bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-full">
              PGPM @ Great Lakes
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3">
            Hi, I'm <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">{ANIRUDH_DATA.name}</span>
          </h1>
          <p className="text-lg md:text-xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">
            {ANIRUDH_DATA.title}
          </p>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mb-4 font-medium">
            {ANIRUDH_DATA.subtitle}
          </p>
          <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-300 mb-6 max-w-xl leading-relaxed">
            {ANIRUDH_DATA.about}
          </p>

          {/* Social and Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 mb-6">
            <a
              href={ANIRUDH_DATA.resumeUrl}
              download="Anirudh_Patel_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-5 py-2.5 font-semibold transition-all duration-200 shadow-sm text-sm"
            >
              <FileText size={16} />
              Download Resume (PDF)
            </a>
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 rounded-lg px-5 py-2.5 font-semibold transition-all duration-200 shadow-sm text-sm"
            >
              <TrendingUp size={16} className="text-emerald-500" />
              Explore Marketing Projects
            </a>
          </div>

          <div className="flex justify-center md:justify-start items-center gap-6">
            <a href={ANIRUDH_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-colors flex items-center gap-1.5 text-xs md:text-sm font-semibold" aria-label="LinkedIn">
              <Linkedin size={18} />
              LinkedIn Profile
            </a>
            <a href={`mailto:${ANIRUDH_DATA.email}`} className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-colors flex items-center gap-1.5 text-xs md:text-sm font-semibold" aria-label="Email">
              <Mail size={18} />
              {ANIRUDH_DATA.email.split('@')[0]}
            </a>
          </div>
        </div>

        {/* Profile Picture Card */}
        <div className="md:col-span-5 order-1 md:order-2 flex justify-center">
          <div className="relative group w-64 h-64 md:w-72 md:h-72">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-2xl rotate-3 scale-102 blur-sm group-hover:rotate-6 transition-all duration-300" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl">
              <img 
                src={ANIRUDH_DATA.profilePic} 
                alt={ANIRUDH_DATA.name} 
                className="w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Projects Section - DIRECTLY ON FRONT PAGE WITHOUT SCROLLING */}
      <section id="projects" className="max-w-5xl mx-auto px-4 pt-8 pb-14 md:pt-12 md:pb-18">
        <div className="text-center md:text-left mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <span className="px-3 py-1 text-xs font-bold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                <Target size={14} /> Core Portfolio Focus
              </span>
              <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Live Case Studies & Strategies
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2 justify-center md:justify-start">
              <Code className="text-emerald-500" size={28} />
              Marketing & Growth Projects
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl leading-relaxed">
              Hands-on go-to-market strategies, performance marketing campaigns, retail channel audits, and agentic AI systems.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <a 
              href="https://anirudh191919.github.io/herbsnhopes-campaign/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition"
            >
              <span>Featured: Herbs & Hopes Live Campaign</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ANIRUDH_DATA.projects.map((proj, idx) => (
            <div 
              key={idx}
              className="flex flex-col justify-between p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-emerald-500/50 shadow-sm transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                    {proj.category || "Campaign / Strategy"}
                  </span>
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors p-0.5"
                      title={proj.linkText || "View Live Campaign"}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white leading-tight mb-1">
                  {proj.link ? (
                    <a 
                      href={proj.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                    >
                      {proj.title}
                    </a>
                  ) : (
                    proj.title
                  )}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold mb-3 leading-none">
                  {proj.subtitle}
                </p>
                <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed mb-3 font-medium">
                  {proj.description}
                </p>

                {proj.bullets && proj.bullets.length > 0 && (
                  <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 mb-4 leading-relaxed list-disc pl-4">
                    {proj.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}

                {proj.link && (
                  <div className="mb-4 pt-1">
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/80 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-black transition-all duration-200 group/link shadow-xs"
                    >
                      <span>{proj.linkText || "View Live Campaign"}</span>
                      <ExternalLink size={13} className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-100 dark:border-zinc-900">
                {proj.tags.map(t => (
                  <span key={t} className="px-2.5 py-1 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Marketing Strengths & Core Profile */}
      <section id="about" className="max-w-5xl mx-auto px-4 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
              Marketing Strengths
            </h2>
            <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              <p>
                {ANIRUDH_DATA.about}
              </p>
              <p>
                Professional experience spanning <strong>29 months</strong>, including managing an end-to-end portfolio of <strong>₹50 Cr</strong> at HDFC Credila (driving ₹30 Cr disbursements & 300% of target) and advising Flipkart’s <strong>40+ premier Diamond sellers</strong> on high-impact Ads and promotions strategy during Big Billion Days.
              </p>
            </div>

            {/* Metrics highlight strip */}
            <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 block">₹30 Cr</span>
                <span className="text-[10px] uppercase font-bold text-zinc-400">Disbursements Achieved</span>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 block">300%</span>
                <span className="text-[10px] uppercase font-bold text-zinc-400">Annual Target Hit</span>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 block">40+</span>
                <span className="text-[10px] uppercase font-bold text-zinc-400">Diamond Sellers Advised</span>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 block">90%</span>
                <span className="text-[10px] uppercase font-bold text-zinc-400">Seller SSAT Maintained</span>
              </div>
            </div>

            {/* Languages & Extra-Curriculars */}
            <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Languages Known</h4>
                <div className="flex flex-wrap gap-2">
                  {ANIRUDH_DATA.languages.map((lang, idx) => (
                    <span key={idx} className="px-2.5 py-1 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium">
                      <strong>{lang.name}</strong> • {lang.level}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Extra-Curriculars</h4>
                <div className="flex flex-wrap gap-2">
                  {ANIRUDH_DATA.extraCurriculars.map((item, idx) => (
                    <span key={idx} className="px-2.5 py-1 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
                Key Skills & Marketing Competencies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ANIRUDH_DATA.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] shadow-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                      ✓
                    </span>
                    <span className="text-xs md:text-sm font-semibold text-zinc-800 dark:text-zinc-200">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Certifications Badges */}
            <div>
              <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
                <BadgeCheck className="text-emerald-500" size={22} />
                Accredited Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {ANIRUDH_DATA.certifications.map((cert, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] shadow-sm flex flex-col justify-between hover:border-emerald-500/40 transition-colors">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 inline-block">
                          {cert.year}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-medium">{cert.issuer}</span>
                      </div>
                      <h4 className="text-xs font-bold text-zinc-900 dark:text-white leading-snug">
                        {cert.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Verified Credentials Showcase Section - ALL 10 CERTIFICATES DISPLAYED INTERACTIVELY */}
      <section id="credentials" className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <div className="text-center md:text-left mb-8">
          <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
            <span className="px-3 py-1 text-xs font-bold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full uppercase tracking-wider flex items-center gap-1.5">
              <BadgeCheck size={14} /> Verified Accreditations
            </span>
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Industry & Academic Endorsements
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2 justify-center md:justify-start">
            <Award className="text-emerald-500" size={28} />
            Professional Certifications & Credentials
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Official credentials in performance marketing, analytics, ERP, corporate live projects, and national competition milestones. Click any certificate to inspect in high-resolution.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 justify-center md:justify-start">
          {['All Credentials', 'Marketing & Analytics', 'Internships & Live Projects', 'Corporate & Strategy', 'Competitions'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedCertTab(tab)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all duration-200 ${
                selectedCertTab === tab
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-emerald-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(selectedCertTab === 'All Credentials'
            ? ANIRUDH_DATA.certificates
            : ANIRUDH_DATA.certificates.filter(c => c.category === selectedCertTab)
          ).map((cert) => (
            <div
              key={cert.id}
              onClick={() => setLightboxImg({ url: cert.image, category: cert.badge, caption: cert.description, title: cert.title })}
              className="group relative flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500/80 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900/60 border-b border-zinc-100 dark:border-zinc-850 flex items-center justify-center p-3">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 shadow-xs rounded"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <span className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn size={16} /> View Certificate
                  </span>
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur-md text-emerald-400 text-[10px] font-black uppercase tracking-wider rounded-md border border-emerald-500/40">
                  {cert.badge}
                </span>
              </div>

              <div className="p-4 bg-white dark:bg-[#0c0c0f] flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5">
                    <span>{cert.issuer}</span>
                    <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-[10px]">{cert.date}</span>
                  </div>
                  <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white mb-1.5 group-hover:text-emerald-500 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal line-clamp-2">
                    {cert.description}
                  </p>
                </div>
                {cert.credentialId && (
                  <div className="mt-3 pt-2.5 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-between text-[10px] text-zinc-400">
                    <span>ID: {cert.credentialId}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <Check size={12} /> Verified
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Interactive Timeline Journey */}
      <section id="journey" className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-center flex items-center justify-center gap-2">
          <Briefcase className="text-emerald-500" size={24} />
          My Journey So Far
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center mb-12">
          Click on any milestone to view expanded details, verified deliverables, and associated gallery photos.
        </p>

        {/* Interactive Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Vertical Milestone Buttons */}
          <div className="md:col-span-5 space-y-4">
            
            {/* 1. GLIM PGPM */}
            <button 
              onClick={() => setExpandedMilestone('glim')}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-300 text-sm shadow-sm flex flex-col justify-between ${
                expandedMilestone === 'glim' 
                  ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10' 
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-extrabold text-zinc-900 dark:text-white">Great Lakes (PGPM)</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">2026 - 2027</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">Chennai, India • Marketing & Analytics Candidate (3.48 CGPA)</p>
            </button>

            {/* 2. Credila Work */}
            <button 
              onClick={() => setExpandedMilestone('credila')}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-300 text-sm shadow-sm flex flex-col justify-between ${
                expandedMilestone === 'credila' 
                  ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10' 
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-extrabold text-zinc-900 dark:text-white">HDFC Credila Financial Services</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">2024 - 2025</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">Sales Executive • ₹50Cr Portfolio • Highest Performer (300% Target)</p>
            </button>

            {/* 3. Teleperformance */}
            <button 
              onClick={() => setExpandedMilestone('teleperformance')}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-300 text-sm shadow-sm flex flex-col justify-between ${
                expandedMilestone === 'teleperformance' 
                  ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10' 
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-extrabold text-zinc-900 dark:text-white">Teleperformance</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">2022 - 2023</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">Customer Care Executive • Flipkart Diamond Sellers (90% SSAT)</p>
            </button>

            {/* 4. Undergrad BBA */}
            <button 
              onClick={() => setExpandedMilestone('bba')}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-300 text-sm shadow-sm flex flex-col justify-between ${
                expandedMilestone === 'bba' 
                  ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10' 
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-extrabold text-zinc-900 dark:text-white">Dr. APJ Abdul Kalam University</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">2019 - 2022</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">BBA Graduate • Commerce & Business • Indore, India</p>
            </button>

            {/* 5. Schooling & Football Captain */}
            <button 
              onClick={() => setExpandedMilestone('school')}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-300 text-sm shadow-sm flex flex-col justify-between ${
                expandedMilestone === 'school' 
                  ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10' 
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-extrabold text-zinc-900 dark:text-white">Emerald Heights & Vidhya Sagar</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">2017 - 2019</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">12th Arts (95.8%) • 100% Sports Scholarship • India U-18 Camp</p>
            </button>

          </div>

          {/* Interactive Dynamic Detail Panel */}
          <div className="md:col-span-7 bg-white dark:bg-[#0c0c0f] p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-md min-h-[420px] transition-all duration-300">
            
            {/* GLIM Detail Panel */}
            {expandedMilestone === 'glim' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white">Great Lakes Institute of Management</h3>
                  <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500">BATCH OF 2026-27</span>
                </div>
                <div className="flex gap-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin size={14} /> Chennai</span>
                  <span className="flex items-center gap-1"><Award size={14} /> CGPA: 3.48 / 4.0</span>
                </div>
                <p className="text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed">
                  Focusing on Performance Marketing, Growth Strategy, and Advanced Commercial Analytics. Extensively engaged in student governance and live experiential business consultancies.
                </p>
                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Key Positions & Competitions:</h4>
                  <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-550 dark:text-zinc-400">
                    <li><strong>Placement Committee Coordinator</strong> (2026) - Designed training evaluation tests, organised workshops and events, conducted skill-gap diagnostics and curated targeted learning paths.</li>
                    <li><strong>Project Lead Karma Yoga</strong> (2026) - Supervised socio-economic research, village immersion, and community development.</li>
                    <li><strong>Consulting Case Competition Finalist</strong> (GLIM C | 2026) - Strategic consulting and business problem-solving.</li>
                    <li><strong>Rest In Pitch Finalist</strong> (GLIM C | 2026) - Live business pitching and market strategy.</li>
                    <li><strong>Hyrox 1st runner-up</strong> (GLIM C | 2026) - Fitness and endurance challenge.</li>
                  </ul>
                </div>
                {/* Associated Photos Strip */}
                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2.5">College & Sports Photos (Click to view):</h4>
                  <div className="flex gap-2.5 overflow-x-auto pb-2">
                    {ANIRUDH_DATA.photos.college.map((url, idx) => (
                      <img 
                        key={`college-${idx}`}
                        src={url} 
                        alt="College" 
                        onClick={() => setLightboxImg({ url, category: 'College & BBA' })}
                        className="w-16 h-16 object-cover rounded-md cursor-pointer hover:opacity-80 border border-zinc-200 dark:border-zinc-800 transition"
                      />
                    ))}
                    {ANIRUDH_DATA.photos.sports.map((url, idx) => (
                      <img 
                        key={`sports-${idx}`}
                        src={url} 
                        alt="Sports" 
                        onClick={() => setLightboxImg({ url, category: 'Sports & Athletics' })}
                        className="w-16 h-16 object-cover rounded-md cursor-pointer hover:opacity-80 border border-zinc-200 dark:border-zinc-800 transition"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Credila Detail Panel */}
            {expandedMilestone === 'credila' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white">HDFC Credila Financial Services</h3>
                  <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500">JUN 2024 - APR 2025</span>
                </div>
                <div className="flex gap-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin size={14} /> Indore, India</span>
                  <span className="flex items-center gap-1"><Award size={14} className="text-emerald-500" /> Highest Performer Award (2025)</span>
                </div>
                <p className="text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed font-bold">
                  Sales Executive | Experience: 11 Months
                </p>
                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Key Achievements & Roles:</h4>
                  <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-550 dark:text-zinc-400">
                    <li>Managed an end-to-end portfolio of <strong>₹50 Cr</strong>, driving funnel conversion from lead qualification to final closing to generate <strong>₹30 Cr in top-line disbursement</strong> and ₹7.5 Cr in Net Lifetime Revenue.</li>
                    <li>Led a digital process optimisation initiative to build a <strong>real-time Excel tracking dashboard</strong>, resolving stakeholder gaps and driving a <strong>100% surge in inbound leads</strong>.</li>
                    <li>Engineered standardised client briefing SOPs and templates adopted office-wide, driving sales enablement toolkits and achieving <strong>300% of target within 11 months</strong>.</li>
                    <li>Analysed customer profiles and requirements to develop tailored solutions, resolving documentation bottlenecks and sustaining a <strong>45%–55%</strong> lead-to-deal sanction ratio.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Teleperformance Detail Panel */}
            {expandedMilestone === 'teleperformance' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white">Teleperformance</h3>
                  <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500">MAR 2022 - SEP 2023</span>
                </div>
                <div className="flex gap-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin size={14} /> Indore, India</span>
                  <span className="flex items-center gap-1"><User size={14} /> Customer Care Executive</span>
                </div>
                <p className="text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed">
                  Assigned to retention and account growth of premier e-commerce Diamond seller portfolios for Flipkart.
                </p>
                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Roles & Metrics:</h4>
                  <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-550 dark:text-zinc-400">
                    <li>Advised Flipkart’s <strong>40+ premium Diamond sellers</strong> (Avg ₹1–2Cr monthly sales) on <strong>Ads and promotion strategy</strong> for Big Billion Days and festive sales.</li>
                    <li>Sustained <strong>90% Seller SSAT</strong> across high-value accounts and curbed merchant competitor migration.</li>
                    <li>Addressed merchant operational escalations and resolved advertising and transaction bottlenecks to safeguard account health.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* BBA Detail Panel */}
            {expandedMilestone === 'bba' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white">Dr. APJ Abdul Kalam University</h3>
                  <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500">2019 - 2022</span>
                </div>
                <div className="flex gap-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin size={14} /> Indore, India</span>
                  <span className="flex items-center gap-1"><Award size={14} /> Score: 65.58%</span>
                </div>
                <p className="text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed">
                  Completed Bachelor of Business Administration (Commerce), laying the groundwork for strategic management, commercial accounting, and consumer marketing psychology.
                </p>
              </div>
            )}

            {/* School Detail Panel */}
            {expandedMilestone === 'school' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white">Emerald Heights & Vidhya Sagar</h3>
                  <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500">2017 - 2019</span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin size={14} /> Indore, India</span>
                  <span className="flex items-center gap-1"><Award size={14} /> 12th (Arts): 95.8%</span>
                  <span className="flex items-center gap-1"><Award size={14} /> 10th: 76%</span>
                </div>
                <p className="text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed">
                  Academic top tier. Secured a 100% Sports Scholarship from EHIS and captained the varsity Football team while balancing rigorous academic curricula.
                </p>
                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Athletic Highlights:</h4>
                  <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-550 dark:text-zinc-400">
                    <li>Represented India in the <strong>U-18 Asian School Championship Football selection camp</strong> (2019).</li>
                    <li>Secured <strong>100% Sports Scholarship from EHIS</strong> due to outstanding athletic merit (2019).</li>
                    <li>Led the school football team to victories as captain at national, state, and district levels (2020).</li>
                  </ul>
                </div>
                {/* Associated Photos Strip */}
                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2.5">School & Football Photos (Click to view):</h4>
                  <div className="flex gap-2.5 overflow-x-auto pb-2">
                    {ANIRUDH_DATA.photos.school.map((url, idx) => (
                      <img 
                        key={`school-${idx}`}
                        src={url} 
                        alt="School" 
                        onClick={() => setLightboxImg({ url, category: 'School Days' })}
                        className="w-16 h-16 object-cover rounded-md cursor-pointer hover:opacity-80 border border-zinc-200 dark:border-zinc-800 transition"
                      />
                    ))}
                    {ANIRUDH_DATA.photos.football.map((url, idx) => (
                      <img 
                        key={`football-${idx}`}
                        src={url} 
                        alt="Football" 
                        onClick={() => setLightboxImg({ url, category: 'Football Achievement' })}
                        className="w-16 h-16 object-cover rounded-md cursor-pointer hover:opacity-80 border border-zinc-200 dark:border-zinc-800 transition"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Sports Leadership & Athletic Press Coverage - POSITIONED RESPECTFULLY BELOW JOURNEY */}
      <section id="sports-spotlight" className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <div className="p-6 md:p-8 rounded-2xl border-2 border-emerald-500/80 bg-gradient-to-br from-emerald-50/50 via-white to-blue-50/30 dark:from-emerald-950/30 dark:via-zinc-950 dark:to-blue-950/20 shadow-xl relative overflow-hidden">
          
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs font-black bg-emerald-600 text-white rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                <Trophy size={14} /> Sports Leadership & Athletic Press Coverage
              </span>
              <span className="hidden sm:inline-block px-3 py-1 text-xs font-bold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-full">
                Former National Football Player
              </span>
            </div>
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Sparkles size={14} className="text-emerald-500" /> Core Foundation: Discipline, Strategy & Team Leadership
            </span>
          </div>

          <div className="text-center md:text-left mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2 justify-center md:justify-start">
              <Activity className="text-emerald-500" size={28} />
              Football Newspaper Cuttings & Athletic Media
            </h2>
            <p className="text-sm text-zinc-650 dark:text-zinc-400 mt-2 max-w-3xl leading-relaxed">
              Media coverage detailing national football selection trials, varsity captaincy, hat-tricks, and 100% sports scholarship honors. Click any clipping for a high-res readable view.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8 justify-center md:justify-start">
            {['All Highlights', 'National Trials', 'Captaincy', 'Scholarships & Awards', 'Match Reports', 'Fitness & Hyrox'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCuttingTab(tab)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all duration-200 ${
                  selectedCuttingTab === tab
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-emerald-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Floating Interactive Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(selectedCuttingTab === 'All Highlights' 
              ? ANIRUDH_DATA.footballCuttings 
              : ANIRUDH_DATA.footballCuttings.filter(c => c.category === selectedCuttingTab)
            ).map((cut) => (
              <div
                key={cut.id}
                onClick={() => setLightboxImg({ url: cut.image, category: cut.badge, caption: cut.caption, title: cut.title })}
                className="group relative flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] overflow-hidden shadow-md hover:shadow-2xl hover:border-emerald-500/80 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                {/* Large Readable Image Container */}
                <div className="relative h-72 md:h-80 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900/60 border-b border-zinc-100 dark:border-zinc-850 flex items-center justify-center p-3">
                  <img
                    src={cut.image}
                    alt={cut.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <span className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn size={16} /> Open High-Res Readable View
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur-md text-emerald-400 text-[10px] font-black uppercase tracking-wider rounded-md border border-emerald-500/40">
                    {cut.badge}
                  </span>
                </div>

                {/* Explanatory Caption */}
                <div className="p-4 bg-white dark:bg-[#0c0c0f]">
                  <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white mb-1.5 line-clamp-1 group-hover:text-emerald-500 transition-colors">
                    {cut.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2 font-medium">
                    {cut.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Interactive Photo Gallery Hub */}
      <section id="photos" className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-center flex items-center justify-center gap-2">
          <ImageIcon className="text-emerald-500" size={24} />
          Interactive Photo Journal
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center mb-10 max-w-lg mx-auto">
          Explore photos highlighting my school days, college achievements, sports milestones, and Karma Yoga leadership project. Click any photo to expand.
        </p>

        {/* Categories filters for photos */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
            { id: 'college', label: 'College & GLIM' },
            { id: 'school', label: 'School' },
            { id: 'sports', label: 'Sports & Football' },
            { id: 'karma', label: 'Karma Yoga' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActivePhotoTab(tab.id)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg border transition-all duration-200 shadow-sm ${
                activePhotoTab === tab.id
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[600px] overflow-y-auto pr-2 border border-zinc-200 dark:border-zinc-900 p-4 rounded-xl bg-white dark:bg-[#0c0c0f] shadow-inner">
          {currentPhotos.map((photo, index) => (
            <div 
              key={index} 
              onClick={() => setLightboxImg(photo)}
              className="relative group aspect-square rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-900 cursor-pointer border border-zinc-100 dark:border-zinc-800 shadow-sm"
            >
              <img 
                src={photo.url} 
                alt={photo.category} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-2 text-center text-white">
                <div>
                  <span className="text-sm font-semibold text-emerald-400 tracking-wider">Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Achievements & Responsibilities */}
      <section id="achievements" className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Achievements list */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-8 flex items-center gap-2">
              <Award className="text-emerald-500" size={24} />
              Key Achievements & Awards
            </h2>
            <div className="space-y-4">
              {ANIRUDH_DATA.achievements.map((ach, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] shadow-sm flex items-start gap-4 hover:border-emerald-500/40 transition-colors">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400">
                    <Award size={18} />
                  </span>
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{ach.title}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{ach.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Positions of Responsibility */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-8 flex items-center gap-2">
              <User className="text-emerald-500" size={24} />
              Positions of Responsibility
            </h2>
            <div className="space-y-4">
              {ANIRUDH_DATA.responsibilities.map((pos, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] shadow-sm hover:border-emerald-500/40 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white leading-tight">
                      {pos.role}
                    </h3>
                    <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-md">
                      {pos.year}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-2">{pos.organization}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">{pos.details}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-zinc-200 dark:border-zinc-900" />

      {/* Interactive Contact & Resume Download Section */}
      <section id="contact" className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-center flex items-center justify-center gap-2">
          <Mail className="text-emerald-500" size={24} />
          Let's Work Together
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center mb-12 max-w-md mx-auto">
          Feel free to download my updated marketing resume, connect on LinkedIn, or drop a message directly using the form below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
          
          {/* Action Hub Panel */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Resume Download Box */}
            <div className="p-6 rounded-xl border-2 border-emerald-500 bg-white dark:bg-[#0c0c0f] shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 bg-emerald-500 text-black font-extrabold text-[9px] uppercase px-3 py-1 rotate-12 translate-x-2 translate-y-1 shadow-sm">
                Verified
              </div>
              <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white mb-2 flex items-center gap-2">
                <FileText className="text-emerald-500" size={20} />
                Executive Resume
              </h3>
              <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed mb-6">
                Download my latest verified marketing resume containing performance metrics, project breakdowns, and qualifications.
              </p>
              <a 
                href={ANIRUDH_DATA.resumeUrl} 
                download="Anirudh_Patel_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-3 font-semibold transition shadow-sm"
              >
                <FileText size={16} />
                Download Resume (PDF)
              </a>
            </div>

            {/* Direct Phone & Email info */}
            <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Contact Number</p>
                  <a href={`tel:${ANIRUDH_DATA.phone}`} className="text-sm font-semibold text-zinc-850 dark:text-zinc-200 hover:text-emerald-500 transition-colors">
                    {ANIRUDH_DATA.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-900 pt-4">
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
                    <Mail size={18} />
                  </span>
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Email Address</p>
                    <p className="text-sm font-semibold text-zinc-850 dark:text-zinc-200 truncate">{ANIRUDH_DATA.email}</p>
                  </div>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-emerald-500 transition-colors shrink-0"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* LinkedIn Connection */}
            <a 
              href={ANIRUDH_DATA.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0f] hover:border-emerald-500/50 shadow-sm transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-500 group-hover:text-emerald-500 transition-colors">
                    <Linkedin size={20} />
                  </span>
                  <div>
                    <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">LinkedIn Profile</p>
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-500 transition-colors">anirudh-patel-474996215</p>
                  </div>
                </div>
                <span className="text-zinc-400 group-hover:text-emerald-500 transition-transform group-hover:translate-x-1 duration-200">
                  <ChevronRight size={18} />
                </span>
              </div>
            </a>

          </div>

          {/* Quick Message Form */}
          <div className="md:col-span-3 bg-white dark:bg-[#0c0c0f] p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-md">
            <h3 className="font-extrabold text-lg mb-6">Drop Me A Message</h3>
            
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Your Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  disabled={formStatus === 'submitting'}
                  placeholder="Enter your name"
                  className="w-full bg-[#ffffff] dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-zinc-950 dark:text-zinc-100 transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  disabled={formStatus === 'submitting'}
                  placeholder="Enter your email"
                  className="w-full bg-[#ffffff] dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-zinc-950 dark:text-zinc-100 transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Message Details</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  disabled={formStatus === 'submitting'}
                  placeholder="How can we collaborate on growth or marketing?"
                  className="w-full bg-[#ffffff] dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-zinc-950 dark:text-zinc-100 transition-all"
                />
              </div>

              {formStatus === 'success' && (
                <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30 text-emerald-800 dark:text-emerald-400 rounded-lg text-sm flex items-center gap-2">
                  <Check size={16} className="text-emerald-500" />
                  Your message has been sent successfully! I will reply shortly.
                </div>
              )}

              {formStatus === 'error' && (
                <div className="p-3.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/30 text-rose-800 dark:text-rose-450 rounded-lg text-sm flex items-center gap-2">
                  <X size={16} className="text-rose-500" />
                  Failed to send message. Please fill in all required fields.
                </div>
              )}

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-3.5 font-bold transition-all shadow-sm disabled:opacity-50"
              >
                {formStatus === 'submitting' ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 text-center py-8 text-xs text-zinc-500 dark:text-zinc-500 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {ANIRUDH_DATA.name}. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse mx-0.5" /> for Performance Marketing & Great Lakes PGPM Journey
          </div>
          <div className="flex gap-4">
            <a href={ANIRUDH_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-800 dark:hover:text-white transition-colors">LinkedIn</a>
            <a href={`mailto:${ANIRUDH_DATA.email}`} className="hover:text-zinc-800 dark:hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
