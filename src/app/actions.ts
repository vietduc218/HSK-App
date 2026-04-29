"use server";

import { generateAdvancedExamples } from "@/ai/flows/generate-advanced-examples";
import {
  evaluateTranslationAttempt,
} from "@/ai/flows/translation-flow";
import {
  type GenerateTranslationChallengeInput,
  type EvaluateTranslationAttemptInput,
} from "@/ai/flows/translation-schema";
import { getStaticTranslationChallenge, findChallengeByText } from "@/lib/translation-challenges";
import { z } from "zod";

const hskWordSchema = z.object({
  chineseCharacter: z.string(),
  pinyin: z.string(),
  vietnameseMeaning: z.string(),
});

export async function getAiExamples(input: {
  chineseCharacter: string;
  pinyin: string;
  vietnameseMeaning: string;
}) {
  const validatedInput = hskWordSchema.safeParse(input);
  if (!validatedInput.success) {
    throw new Error("Invalid input");
  }

  try {
    const result = await generateAdvancedExamples(validatedInput.data);
    return {
      success: true,
      examples: result.examples,
    };
  } catch (error) {
    console.error("AI example generation failed:", error);
    return {
      success: false,
      error: "Không thể tạo ví dụ. Vui lòng thử lại.",
    };
  }
}

// New actions for translation mode
const generateChallengeSchema = z.object({
  topic: z.string(),
  level: z.string(),
});

export async function getTranslationChallenge(
  input: GenerateTranslationChallengeInput
) {
  const validatedInput = generateChallengeSchema.safeParse(input);
  if (!validatedInput.success) {
    throw new Error("Invalid input for generating translation challenge");
  }

  const challenge = getStaticTranslationChallenge(validatedInput.data);

  if (challenge) {
    return {
      success: true,
      chineseText: challenge.chineseText,
      pinyin: challenge.pinyin,
    };
  } else {
    return {
      success: false,
      error: "Không tìm thấy nội dung dịch phù hợp. Vui lòng thử lại.",
    };
  }
}

const evaluateTranslationSchema = z.object({
  chineseText: z.string(),
  userTranslation: z.string(),
});

export async function getTranslationEvaluation(
  input: EvaluateTranslationAttemptInput
) {
  const validatedInput = evaluateTranslationSchema.safeParse(input);
  if (!validatedInput.success) {
    throw new Error("Invalid input for evaluating translation");
  }

  if (validatedInput.data.userTranslation.trim() === "") {
    return {
      success: false,
      error: "Bản dịch không được để trống.",
    };
  }

  try {
    const [aiResult, referenceChallenge] = await Promise.all([
      evaluateTranslationAttempt(validatedInput.data),
      findChallengeByText(validatedInput.data.chineseText)
    ]);
    
    return { 
      success: true, 
      ...aiResult,
      referenceTranslation: referenceChallenge?.vietnamese || 'Không tìm thấy bản dịch gốc.'
    };
  } catch (error) {
    console.error("AI translation evaluation failed:", error);
    return {
      success: false,
      error: "Không thể chấm điểm bản dịch. Vui lòng thử lại.",
    };
  }
}
