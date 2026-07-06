/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ScamDomain {
  id: string;
  domain: string;
  carrierType: string; // e.g., "Phishing", "Fake Tech Support", "Malware Ad", "Fake Store"
  description: string;
  reportedAt: string;
  status: "verified" | "pending";
}

export interface SecurityFAQ {
  id: string;
  question: string;
  answer: string;
  category: "popups" | "passwords" | "scams" | "safe-browsing";
  steps?: string[];
}

export interface TutorialStep {
  title: string;
  description: string;
  imageType: "lock" | "password" | "popup" | "settings" | "vpn-seal" | "vpn-providers";
  interactiveInstructions: string;
  successMessage: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  steps: TutorialStep[];
}
