/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { DEFAULT_SCAM_DOMAINS, LOCAL_FAQS } from "./src/data";
import { ScamDomain } from "./src/types";

// Initialize Gemini SDK with lazy key validation
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini AI client successfully initialized server-side.");
  } catch (error) {
    console.error("Failed to initialize Gemini AI client:", error);
  }
} else {
  console.warn("GEMINI_API_KEY environment variable is missing. Search will fallback to a smart keyword-matching offline database.");
}

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to persist reported scams
const SCAM_DB_FILE = path.join(process.cwd(), "scam_database_persist.json");

// Load initial domains
let scamDatabase: ScamDomain[] = [...DEFAULT_SCAM_DOMAINS];

// Load from persistence file if exists
try {
  if (fs.existsSync(SCAM_DB_FILE)) {
    const fileContent = fs.readFileSync(SCAM_DB_FILE, "utf-8");
    scamDatabase = JSON.parse(fileContent);
    console.log(`Loaded ${scamDatabase.length} scam domains from persistence store.`);
  } else {
    // Write defaults to the file
    fs.writeFileSync(SCAM_DB_FILE, JSON.stringify(scamDatabase, null, 2), "utf-8");
  }
} catch (e) {
  console.error("Error loading persisted scam database, using defaults in-memory.", e);
}

// 1. API: Search safety questions (via Gemini or high-quality offline fallback)
app.post("/api/gemini/search", async (req, res) => {
  const { query } = req.body;

  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Search query is required." });
  }

  // If Gemini client is not initialized, use the smart offline fallback matcher
  if (!ai) {
    console.log("No Gemini API client. Using local smart offline matcher.");
    const matchedFaq = findLocalFaqFallback(query);
    return res.json({
      answer: matchedFaq.answer,
      steps: matchedFaq.steps,
      isOffline: true,
      source: "Offline Knowledge Base"
    });
  }

  try {
    const systemInstruction = `You are a warm, highly empathetic, reassuring, and patient online safety assistant specifically for seniors and elderly users who are not smartphone or tech-savvy.
      - Your instructions MUST be completely jargon-free, using easy-to-understand analogies. For example, explain 'phishing' as 'getting a fake letter in your physical mailbox' and 'pop-ups' as 'unwanted flyers stuck to your windshield'.
      - Use short, clear, humble, and reassuring sentences.
      - Break down answers into numbered steps using clear, active language (e.g. '1. Do this', '2. Do that').
      - NEVER use technical jargon like 'adware', 'malware', 'phishing', or 'trojan' without explaining them in a warm, simple analogy first.
      - Absolutely avoid scaring the user. Maintain a calm, encouraging, and supportive tone. Reassure them that as long as they didn't share their details, they are completely safe.
      - NEVER use the word "Bespoke" under any circumstances.
      - End the advice with a comforting, warm thought.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `My search question: "${query}"\n\nPlease answer this clearly, calmly, and simply using the warm tone outlined.`,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const answerText = response.text || "I was unable to retrieve a response. Please try typing your question again, and I will do my best to help.";
    return res.json({
      answer: answerText,
      isOffline: false,
      source: "Gemini Online Assistant"
    });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    // Fall back to local search gracefully so the app NEVER crashes
    const matchedFaq = findLocalFaqFallback(query);
    return res.json({
      answer: matchedFaq.answer,
      steps: matchedFaq.steps,
      isOffline: true,
      source: "Offline Knowledge Base (Gemini error fallback)"
    });
  }
});

// 2. API: Search scam database
app.get("/api/scam-database/search", (req, res) => {
  const query = (req.query.q || "").toString().toLowerCase().trim();
  if (!query) {
    return res.json(scamDatabase);
  }

  const results = scamDatabase.filter(
    (item) =>
      item.domain.toLowerCase().includes(query) ||
      item.carrierType.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
  );

  return res.json(results);
});

// 3. API: Report suspicious scam site or message
app.post("/api/scam-database/report", (req, res) => {
  const { domain, carrierType, description } = req.body;

  if (!domain || !carrierType) {
    return res.status(400).json({ error: "Website address or type of scam is required." });
  }

  // Clean domain input: strip http/https and trailing slash
  let cleanDomain = domain.replace(/^(https?:\/\/)?(www\.)?/, "").trim();
  // Strip path or trailing slash if present
  cleanDomain = cleanDomain.split("/")[0];

  const newReport: ScamDomain = {
    id: `report-${Date.now()}`,
    domain: cleanDomain,
    carrierType: carrierType,
    description: description || "No description provided.",
    reportedAt: new Date().toISOString().split("T")[0],
    status: "pending"
  };

  scamDatabase.unshift(newReport);

  // Write to persistence file
  try {
    fs.writeFileSync(SCAM_DB_FILE, JSON.stringify(scamDatabase, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to save report to file:", error);
  }

  return res.json({ success: true, report: newReport });
});

// 4. API: Check single website safety status
app.get("/api/scam-database/check", (req, res) => {
  const site = (req.query.domain || "").toString().toLowerCase().trim();
  if (!site) {
    return res.status(400).json({ error: "Please enter a web address to verify." });
  }

  // Clean the checked address
  let cleanSite = site.replace(/^(https?:\/\/)?(www\.)?/, "");
  cleanSite = cleanSite.split("/")[0];

  const match = scamDatabase.find((item) => cleanSite.includes(item.domain.toLowerCase()));

  if (match) {
    return res.json({
      safe: false,
      reason: "This address has been flagged as suspicious in our community database.",
      details: match
    });
  }

  return res.json({
    safe: true,
    reason: "This address is not listed in our database of known scam sites. However, always verify that the name is spelled correctly!"
  });
});

// Helper function for local smart keyword matching
function findLocalFaqFallback(query: string) {
  const q = query.toLowerCase();

  // Keyword weights
  let bestFaq = LOCAL_FAQS[0];
  let maxScore = -1;

  for (const faq of LOCAL_FAQS) {
    let score = 0;
    const questionWords = faq.question.toLowerCase().split(/\s+/);
    const answerWords = faq.answer.toLowerCase().split(/\s+/);

    // Search query match
    questionWords.forEach(word => {
      if (word.length > 3 && q.includes(word)) score += 3;
    });

    answerWords.forEach(word => {
      if (word.length > 3 && q.includes(word)) score += 1;
    });

    if (faq.id === "popup-virus" && (q.includes("virus") || q.includes("warning") || q.includes("number") || q.includes("phone") || q.includes("infected") || q.includes("pop") || q.includes("ad"))) {
      score += 10;
    }
    if (faq.id === "safe-sites" && (q.includes("safe") || q.includes("lock") || q.includes("website") || q.includes("trusted") || q.includes("address") || q.includes("how to know"))) {
      score += 10;
    }
    if (faq.id === "password-secure" && (q.includes("password") || q.includes("secure") || q.includes("remember") || q.includes("login"))) {
      score += 10;
    }
    if (faq.id === "text-delivery-scams" && (q.includes("text") || q.includes("package") || q.includes("delivery") || q.includes("tracking") || q.includes("message") || q.includes("usps") || q.includes("fedex") || q.includes("ups"))) {
      score += 10;
    }
    if (faq.id === "email-bank-alert" && (q.includes("email") || q.includes("bank") || q.includes("card") || q.includes("locked") || q.includes("alert") || q.includes("phishing"))) {
      score += 10;
    }
    if (faq.id === "vpn-basics" && (q.includes("vpn") || q.includes("proton") || q.includes("nord") || q.includes("expressvpn") || q.includes("tunnel") || q.includes("private network") || q.includes("public wifi") || q.includes("public network"))) {
      score += 15;
    }

    if (score > maxScore) {
      maxScore = score;
      bestFaq = faq;
    }
  }

  return bestFaq;
}

// Set up server assets depending on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
