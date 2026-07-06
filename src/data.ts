/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SecurityFAQ, ScamDomain, Tutorial } from "./types";

export const LOCAL_FAQS: SecurityFAQ[] = [
  {
    id: "popup-virus",
    question: "My screen says I have a virus and must call a number. What should I do?",
    category: "popups",
    question_simplified: "A pop-up says I have a virus. What do I do?",
    answer: "This is a fake warning designed to scare you. Computers and web browsers do not show virus alerts through normal web pages or advertisements. It is an internet trickster trying to get you to call them and pay money. Do NOT call the number, do NOT click anything in the pop-up, and do NOT download any files.",
    steps: [
      "Do NOT call the phone number on the screen.",
      "Close the browser window by clicking the 'X' in the top-right corner, or close your phone's web browser app.",
      "If the screen is locked or won't close, restart your device (turn it off and back on).",
      "Breathe easily: your computer is safe as long as you didn't click anything or call the number."
    ]
  } as any,
  {
    id: "safe-sites",
    question: "How do I know if a website is safe to use?",
    category: "safe-browsing",
    answer: "Look at the web address at the very top of your screen. Safe websites usually show a small 'Lock' icon next to the name. This means your connection is private. Always double check that the name is spelled correctly (for example, 'netflix.com' and not 'net-flix-safety.xyz'). Avoid entering credit cards on websites that don't have the lock icon.",
    steps: [
      "Look at the address bar at the top of your browser.",
      "Check for the little closed Padlock icon.",
      "Verify the spelling of the name of the website.",
      "If in doubt, search for the official company name on Google instead of clicking an email link."
    ]
  },
  {
    id: "password-secure",
    question: "How do I make a secure password that I can actually remember?",
    category: "passwords",
    answer: "Instead of using one word with hard-to-remember symbols (like 'P@ssw0rd1!'), use the 'Three-Word Method'. Pick three simple, random words that you can picture in your mind, and join them together with hyphens (like 'green-guitar-blanket'). It is incredibly secure against hacker programs and much easier for you to type and remember.",
    steps: [
      "Choose three simple, unrelated words (e.g., 'table', 'blue', 'apple').",
      "Put hyphens or dots between them: 'table-blue-apple'.",
      "Never use your birthday, address, or grandchild's name.",
      "Write them down in a secure physical paper notebook at home where hackers can't reach."
    ]
  },
  {
    id: "text-delivery-scams",
    question: "I got a text message about a package delivery with a link. Is it real?",
    category: "scams",
    answer: "This is one of the most common scams. Fraudsters pretend to be delivery companies like Canada Post, USPS, FedEx, or DHL, sending fake tracking links. They want you to click the link and enter your address and card details. Unless you are actively expecting a delivery and know the tracking code, never click links in text messages.",
    steps: [
      "Do not tap on the link in the message.",
      "If you are expecting a package, go directly to the official website (e.g., fedex.com) and type in your tracking number there.",
      "Delete the message immediately.",
      "You can report the message to help protect others."
    ]
  },
  {
    id: "email-bank-alert",
    question: "I received an urgent email saying my bank account is locked. How do I fix it?",
    category: "scams",
    answer: "This is a fake email trick (called 'phishing'). Banks will NEVER send you an email asking you to click a link to unlock your card or enter your passcode. Scammers create fake pages that look exactly like your bank to steal your password.",
    steps: [
      "Do NOT click any link in the email.",
      "Look at the back of your actual, physical plastic bank card for the official phone number.",
      "Call that number directly and ask: 'Is there a problem with my account?'",
      "The bank will reassure you that your account is perfectly fine."
    ]
  },
  {
    id: "vpn-basics",
    question: "What is a VPN and do I need one?",
    category: "safe-browsing",
    answer: "A VPN (Virtual Private Network) is like a secure, private tunnel that protects your internet connection. It is especially useful when you are connected to public networks (like at a cafe, library, or hotel) to prevent other people on the same network from seeing your activity, passwords, or personal detail entries.",
    steps: [
      "Understand the analogy: A VPN acts like an unmarked transport vehicle with tinted windows hiding you from onlookers.",
      "Know the main benefit: It seals and encrypts your connections when using public Wi-Fi outside your house.",
      "Know the downside: It can slightly slow down your internet speed, and some secure websites (like banks) might ask for extra proof (like a text code) because they notice you are using a secure connection.",
      "Choose a trusted, highly reputable provider instead of clicking 'free' VPN ads (trusted choices include Proton VPN, NordVPN, and ExpressVPN)."
    ]
  }
];

export const DEFAULT_SCAM_DOMAINS: ScamDomain[] = [
  {
    id: "scam-1",
    domain: "win-free-gift-2026.click",
    carrierType: "Fake Prize Scam",
    description: "Pretends to offer a free iPad or Walmart gift card to steal credit card details.",
    reportedAt: "2026-07-01",
    status: "verified"
  },
  {
    id: "scam-2",
    domain: "secure-login-alert-paypal.info",
    carrierType: "Phishing",
    description: "Fake Paypal login page designed to steal username and passwords.",
    reportedAt: "2026-07-03",
    status: "verified"
  },
  {
    id: "scam-3",
    domain: "update-windows-defender-now.tech",
    carrierType: "Fake Tech Support",
    description: "Displays a large red warning saying your computer is infected to sell fake software.",
    reportedAt: "2026-07-04",
    status: "verified"
  },
  {
    id: "scam-4",
    domain: "your-bank-security-verification.com",
    carrierType: "Phishing",
    description: "Pretends to be a security alert from major banks to steal account logins.",
    reportedAt: "2026-07-05",
    status: "verified"
  },
  {
    id: "scam-5",
    domain: "alert-virus-found-system.xyz",
    carrierType: "Fake Tech Support",
    description: "Malicious pop-up ad warning about system failure and asking to dial a 1-800 number.",
    reportedAt: "2026-07-05",
    status: "verified"
  },
  {
    id: "scam-6",
    domain: "netflix-billing-update-site.org",
    carrierType: "Phishing",
    description: "Pretends to be Netflix warning that your account is suspended unless you enter card info.",
    reportedAt: "2026-07-06",
    status: "verified"
  },
  {
    id: "scam-7",
    domain: "amazon-gift-winner-claim.net",
    carrierType: "Fake Prize Scam",
    description: "Pretends you have a package or gift waiting at Amazon to collect a small shipping fee.",
    reportedAt: "2026-07-06",
    status: "verified"
  }
];

export const PRIVACY_TUTORIALS: Tutorial[] = [
  {
    id: "web-lock",
    title: "How to Spot a Safe Website (The Lock Lesson)",
    description: "Learn how to find the safety lock at the top of your screen to browse with peace of mind.",
    steps: [
      {
        title: "Look at the Top of Your Screen",
        description: "In the drawing below, you can see where you type website names. It is called the 'Address Bar'. Scammers use names that look very similar to real ones to confuse you.",
        imageType: "lock",
        interactiveInstructions: "Click on the word 'Lock Icon' or the symbol '🔒' in the address bar below to activate secure mode.",
        successMessage: "Wonderful job! When that lock is closed, it means your conversation with this website is private."
      },
      {
        title: "Double Check the Address Spelling",
        description: "Scammers often register names like 'your-baank-alert.com' instead of 'yourbank.com'. They hope you won't notice the extra letters.",
        imageType: "settings",
        interactiveInstructions: "Examine the web address. Click the 'Approve' button only if it is spelled perfectly, or 'Reject' if it has a typo.",
        successMessage: "Excellent eye! Always make sure the name of the website matches the real company exactly."
      }
    ]
  },
  {
    id: "popup-navigator",
    title: "How to Defeat Fake Virus Pop-ups",
    description: "An ad might pop up saying you have 10 viruses. Let's practice how to close it safely without touching the scary buttons.",
    steps: [
      {
        title: "Identify the Fake Ad",
        description: "You are reading news, and suddenly a bright red message fills the screen: 'WARNING! VIRUS DETECTED! CLICK HERE TO REPAIR!' It has a big glowing 'OK' button.",
        imageType: "popup",
        interactiveInstructions: "Do NOT click the big green or blue buttons on the pop-up page. Instead, locate and click the tiny 'X' or 'Close' button at the very top corner of the box.",
        successMessage: "Perfect! Clicking the 'X' closes the scam ad safely. Never trust anything that shouts at you."
      },
      {
        title: "Avoid calling fake support numbers",
        description: "The pop-up might say: 'Call 1-800-SAFE-NOW immediately.' This is just a scammer waiting on the phone.",
        imageType: "popup",
        interactiveInstructions: "Click the 'Close Browser Tab' button to completely exit the bad website.",
        successMessage: "Fantastic! You safely left the bad website. Your computer is completely safe."
      }
    ]
  },
  {
    id: "password-builder",
    title: "Create a Super Safe Password",
    description: "Learn how to make a password that hackers can never guess, but is simple for you to remember.",
    steps: [
      {
        title: "The Three-Word Method",
        description: "Instead of hard passwords like 'Jn$9!kLp', pick three random words in your house. For example: 'clock', 'blue', 'teacup'.",
        imageType: "password",
        interactiveInstructions: "Type three words joined by dashes (like 'clock-blue-teacup') into the box to see its safety score.",
        successMessage: "Brilliant! You've created a password that would take a computer 1,000 years to guess, but is easy for you to remember!"
      }
    ]
  },
  {
    id: "vpn-guide",
    title: "What is a VPN? (The Tinted Windows Lesson)",
    description: "Learn what a Virtual Private Network actually does, the honest pros and cons, and which choices are safe to use.",
    steps: [
      {
        title: "Step 1: Public Sidewalk vs. Private Vehicle",
        description: "Normally, your internet connection is like walking down a busy public sidewalk. Anyone on the same network can peek at what websites you visit. A VPN is like stepping into a private, unmarked vehicle with tinted windows. It carries you safely to your destination.",
        imageType: "vpn-seal",
        interactiveInstructions: "Click the 'Close Secure Tunnel' button below to seal your connection inside a private envelope.",
        successMessage: "Outstanding! Your browser traffic is now sealed inside a secure private tunnel where onlookers on public networks cannot see it."
      },
      {
        title: "Step 2: Weighing the Balance & Selecting a Provider",
        description: "Remember: VPNs keep you secure on public Wi-Fi and protect your privacy, but they can slightly slow down your speed. Always use trusted choices. Avoid random pop-up ads claiming '100% Free Lifetime VPN' because they often steal your logs.",
        imageType: "vpn-providers",
        interactiveInstructions: "Examine the trustworthy options below, then click 'I Understand the Balance' to finish.",
        successMessage: "Magnificent! You now know how to choose a secure VPN provider safely."
      }
    ]
  }
];

export const EDUCATION_CARDS = [
  {
    title: "What is 'Phishing'?",
    simplified: "A fake letter trick",
    description: "Think of phishing like getting a fake letter in your physical mailbox. A scammer pretends to be your bank, utility company, or Netflix. They say there is an urgent problem and ask you to click a link to log in. Once you do, they steal your password. \n\n**What to watch for:** Emails that sound scary or rushed, asking you to click immediately.",
    protection: "Never click links in unexpected emails. If you are worried, open a new browser window and type in the bank's name yourself."
  },
  {
    title: "What is 'Malware'?",
    simplified: "A sneaky computer bug",
    description: "Malware is simply short for 'bad software'. It is a small program that sneaks onto your device when you download files from websites you don't trust, or click suspicious links. It can slow down your device or spy on what you type.\n\n**What to watch for:** Websites offering 'free movies', 'free software', or asking you to download a 'special player' to watch a video.",
    protection: "Only download programs from official app stores (like Apple App Store or Google Play) and always say NO if a random website asks you to download a file."
  },
  {
    title: "What is 'Adware'?",
    simplified: "Unwanted flyers on your windshield",
    description: "Adware is like someone sticking 100 unwanted advertising flyers onto your car windshield. It shows annoying, repetitive pop-up ads all over your screen, even when you aren't browsing the web.\n\n**What to watch for:** Pop-up ads that won't go away, or a search engine that suddenly looks different.",
    protection: "Avoid clicking 'Agree' or 'Accept' on random browser prompts. We'll show you how to safely navigate these pop-ups in our tutorial!"
  },
  {
    title: "What is a 'VPN'?",
    simplified: "A secure, tinted private vehicle",
    description: "A Virtual Private Network is like a private vehicle with tinted windows. It acts as a secure, closed tunnel for your internet activity. It is essential when you use public networks outside your home to keep others from seeing your passwords or reading habits.\n\n**What to watch for:** Sketchy, unverified 'Free' VPN apps advertised in shiny banners. They often collect and sell your logs.",
    protection: "Only use trusted, reputable providers. A safe free option is Proton VPN. Highly recommended paid options include NordVPN and ExpressVPN."
  }
];
