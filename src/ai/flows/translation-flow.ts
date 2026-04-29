'use server';
/**
 * @fileOverview Genkit flows for the translation practice mode.
 * - generateTranslationChallenge: Creates a new Chinese text for the user to translate.
 * - evaluateTranslationAttempt: Evaluates the user's translation and provides feedback.
 */

import { ai } from '@/ai/genkit';
import {
  EvaluateTranslationAttemptInputSchema,
  type EvaluateTranslationAttemptInput,
  EvaluateTranslationAttemptOutputSchema,
  type EvaluateTranslationAttemptOutput,
  GenerateTranslationChallengeInputSchema,
  type GenerateTranslationChallengeInput,
  GenerateTranslationChallengeOutputSchema,
  type GenerateTranslationChallengeOutput,
} from '@/ai/flows/translation-schema';

// --- Flow for generating content ---
const generateChallengePrompt = ai.definePrompt({
  name: 'generateTranslationChallengePrompt',
  input: { schema: GenerateTranslationChallengeInputSchema },
  output: { schema: GenerateTranslationChallengeOutputSchema },
  prompt: `Bạn là một giáo viên dạy tiếng Trung. Hãy tạo một đoạn văn ngắn hoặc đoạn hội thoại bằng tiếng Trung (khoảng 3-5 câu) về chủ đề '{{{topic}}}' ở trình độ '{{{level}}}'.
    Đoạn văn phải tự nhiên và phù hợp cho người học tiếng Việt.
    Cung cấp cả văn bản tiếng Trung và phiên âm Pinyin tương ứng.`,
});

const generateTranslationChallengeFlow = ai.defineFlow(
  {
    name: 'generateTranslationChallengeFlow',
    inputSchema: GenerateTranslationChallengeInputSchema,
    outputSchema: GenerateTranslationChallengeOutputSchema,
  },
  async (input) => {
    const { output } = await generateChallengePrompt(input);
    return output!;
  }
);

export async function generateTranslationChallenge(
  input: GenerateTranslationChallengeInput
): Promise<GenerateTranslationChallengeOutput> {
  return generateTranslationChallengeFlow(input);
}

// --- Flow for evaluating translation ---
const evaluateTranslationPrompt = ai.definePrompt({
  name: 'evaluateTranslationPrompt',
  input: { schema: EvaluateTranslationAttemptInputSchema },
  output: { schema: EvaluateTranslationAttemptOutputSchema },
  prompt: `Bạn là một chuyên gia dịch thuật và giáo viên dạy tiếng Trung-Việt.
    Nhiệm vụ của bạn là đánh giá bản dịch của người học từ tiếng Trung sang tiếng Việt.

    Văn bản gốc tiếng Trung:
    ---
    {{{chineseText}}}
    ---

    Bản dịch của người học:
    ---
    {{{userTranslation}}}
    ---

    Hãy thực hiện các công việc sau:
    1.  Chấm điểm bản dịch trên thang điểm 100, dựa trên độ chính xác về ngữ nghĩa, ngữ pháp và sự tự nhiên trong văn phong tiếng Việt.
    2.  Đưa ra phản hồi mang tính xây dựng:
        -   Khen ngợi những điểm dịch tốt.
        -   Chỉ ra những lỗi sai (nếu có) về từ vựng, ngữ pháp hoặc diễn đạt.
        -   Giải thích tại sao đó là lỗi và cách sửa.
    3.  Đề xuất một bản dịch tiếng Việt chuẩn, tự nhiên và phù hợp nhất.
    `,
});

const evaluateTranslationAttemptFlow = ai.defineFlow(
  {
    name: 'evaluateTranslationAttemptFlow',
    inputSchema: EvaluateTranslationAttemptInputSchema,
    outputSchema: EvaluateTranslationAttemptOutputSchema,
  },
  async (input) => {
    const { output } = await evaluateTranslationPrompt(input);
    return output!;
  }
);

export async function evaluateTranslationAttempt(
  input: EvaluateTranslationAttemptInput
): Promise<EvaluateTranslationAttemptOutput> {
  return evaluateTranslationAttemptFlow(input);
}
