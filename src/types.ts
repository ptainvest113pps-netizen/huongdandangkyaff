/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CalculatorState {
  dailyViews: number;
  ctr: number; // in percentage, e.g., 2%
  cr: number; // in percentage, e.g., 2.5%
  productPrice: number; // in VND
  commissionRate: number; // in percentage, e.g. 15%
}

export type PlatformType = 'tiktok' | 'facebook' | 'shopee';

export interface PromptInput {
  productName: string;
  niche: string;
  platform: PlatformType;
  keyBenefit: string;
  targetAudience: string;
}

export interface GeneratedScript {
  headline: string;
  hook: string;
  body: string;
  callToAction: string;
  recommendedPrompt: string;
}

export interface QuizQuestion {
  id: number;
  questionText: string;
  options: {
    text: string;
    score: Record<string, number>; // Niche -> weight score
  }[];
}

export interface UserRegistration {
  fullName: string;
  email: string;
  phone: string;
  experience: string;
}
