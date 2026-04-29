"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { HSKWord, QuizScore } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { CheckCircle, XCircle, Award, Volume2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

type QuizClientProps = {
  words: HSKWord[];
  level: number;
};

// New question types
type QuestionType =
  | "meaning_for_hanzi"
  | "hanzi_for_audio"
  | "pinyin_for_hanzi"
  | "fill_in_the_blank";

type BaseQuestion = {
  id: string;
  questionType: QuestionType;
  word: HSKWord;
};

type MeaningForHanziQuestion = BaseQuestion & {
  questionType: "meaning_for_hanzi";
  options: string[];
  correctAnswer: string;
};

type HanziForAudioQuestion = BaseQuestion & {
  questionType: "hanzi_for_audio";
  options: string[];
  correctAnswer: string;
};

type PinyinForHanziQuestion = BaseQuestion & {
  questionType: "pinyin_for_hanzi";
  correctAnswer: string; // pinyin without tone marks
};

type FillInTheBlankQuestion = BaseQuestion & {
  questionType: "fill_in_the_blank";
  sentence: string;
  options: string[];
  correctAnswer: string;
};

type Question =
  | MeaningForHanziQuestion
  | HanziForAudioQuestion
  | PinyinForHanziQuestion
  | FillInTheBlankQuestion;


function shuffleArray<T>(array: T[]): T[] {
  let currentIndex = array.length,  randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}

function removePinyinTones(pinyin: string): string {
    if (!pinyin) return "";
    return pinyin
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ü/g, "u");
}


export function QuizClient({ words, level }: QuizClientProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const [scores, setScores] = useLocalStorage<QuizScore[]>("hsk-scores", []);
  const [alias] = useLocalStorage<string>("hsk-alias", "");

  useEffect(() => {
    const generateQuestions = () => {
      const quizWords = shuffleArray(words).slice(0, 10);
      const allQuestionTypes: QuestionType[] = [
        "meaning_for_hanzi",
        "hanzi_for_audio",
        "pinyin_for_hanzi",
        "fill_in_the_blank",
      ];

      const newQuestions: Question[] = quizWords.map((correctWord, index) => {
        const id = `${correctWord.id}-${Date.now()}-${index}`;
        const otherWords = words.filter((w) => w.id !== correctWord.id);
        
        const possibleTypes = allQuestionTypes.filter(type => {
            if (type === 'fill_in_the_blank' && (!correctWord.example?.hanzi || !correctWord.example.hanzi.includes(correctWord.hanzi))) {
                return false;
            }
            return true;
        });

        const questionType = possibleTypes[Math.floor(Math.random() * possibleTypes.length)];

        switch (questionType) {
          case "hanzi_for_audio": {
            const wrongOptions = shuffleArray(otherWords).slice(0, 3).map((w) => w.hanzi);
            const options = shuffleArray([correctWord.hanzi, ...wrongOptions]);
            return {
              id,
              word: correctWord,
              questionType,
              options,
              correctAnswer: correctWord.hanzi,
            };
          }
          case "pinyin_for_hanzi": {
            return {
              id,
              word: correctWord,
              questionType,
              correctAnswer: removePinyinTones(correctWord.pinyin),
            };
          }
          case "fill_in_the_blank": {
            const wrongOptions = shuffleArray(otherWords).slice(0, 3).map(w => w.hanzi);
            const options = shuffleArray([correctWord.hanzi, ...wrongOptions]);
            return {
              id,
              word: correctWord,
              questionType,
              sentence: correctWord.example.hanzi.replace(correctWord.hanzi, "____"),
              options,
              correctAnswer: correctWord.hanzi,
            };
          }
          case "meaning_for_hanzi":
          default: {
            const wrongOptions = shuffleArray(otherWords).slice(0, 3).map((w) => w.meaning);
            const options = shuffleArray([correctWord.meaning, ...wrongOptions]);
            return {
              id,
              word: correctWord,
              questionType: "meaning_for_hanzi",
              options,
              correctAnswer: correctWord.meaning,
            };
          }
        }
      });

      setQuestions(shuffleArray(newQuestions));
      setCurrentQuestionIndex(0);
      setScore(0);
      setQuizFinished(false);
      setIsAnswered(false);
      setSelectedAnswer(null);
      setTypedAnswer("");
    };

    if (words && words.length >= 4) {
      generateQuestions();
    }
  }, [words]);

  const speak = useCallback((text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    let isCorrect = false;

    if (currentQuestion.questionType === 'pinyin_for_hanzi') {
        setSelectedAnswer(answer); // for display purposes
        isCorrect = answer.trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    } else {
        setSelectedAnswer(answer);
        isCorrect = answer === currentQuestion.correctAnswer;
    }

    if (isCorrect) {
      setScore(score + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setIsAnswered(false);
      setSelectedAnswer(null);
      setTypedAnswer("");
    } else {
      const finalScore = Math.round((score / questions.length) * 100);
      const newScore: QuizScore = {
        level,
        score: finalScore,
        date: new Date().toISOString(),
        alias: alias || "Guest",
      };
      setScores([...scores, newScore]);
      setQuizFinished(true);
    }
  };
  
  const handlePinyinSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleAnswer(typedAnswer);
  }

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);
  
  if (questions.length === 0) {
    return (
      <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle>Đang tải câu hỏi...</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  const progressValue = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (quizFinished) {
    const finalScore = Math.round((score / questions.length) * 100);
    return (
      <Card className="w-full max-w-2xl text-center p-6">
        <CardHeader>
          <div className="flex justify-center">
            <Award className="w-16 h-16 text-amber-500" />
          </div>
          <CardTitle className="text-3xl">Hoàn thành!</CardTitle>
          <p className="text-muted-foreground">Bạn đã hoàn thành bài quiz.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-5xl font-bold text-primary">{finalScore}%</p>
          <p className="text-muted-foreground">
            Bạn đã trả lời đúng {score} trên {questions.length} câu hỏi.
          </p>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => window.location.reload()}>Làm lại</Button>
            <Button asChild variant="outline">
                <Link href="/">Quay lại Trang chủ</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const renderQuestionSpecifics = () => {
    if (!currentQuestion) return null;

    switch (currentQuestion.questionType) {
      case "meaning_for_hanzi":
        return (
          <>
            <CardTitle className="text-center text-6xl font-serif py-8">
              {currentQuestion.word.hanzi}
            </CardTitle>
            <p className="text-center text-muted-foreground text-xl mb-4">
              {currentQuestion.word.pinyin}
            </p>
            <p className="text-center text-lg font-semibold mb-4">Chọn nghĩa đúng:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => {
                const isCorrect = option === currentQuestion.correctAnswer;
                const isSelected = option === selectedAnswer;
                return (
                  <Button
                    key={option}
                    variant="outline"
                    className={cn(
                      "h-auto py-4 text-base whitespace-normal justify-center",
                      isAnswered && isCorrect && "bg-green-100 border-green-500 text-green-800 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700",
                      isAnswered && isSelected && !isCorrect && "bg-red-100 border-red-500 text-red-800 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700"
                    )}
                    onClick={() => handleAnswer(option)}
                    disabled={isAnswered}
                  >
                    {option}
                    {isAnswered && isCorrect && <CheckCircle className="ml-2 w-5 h-5" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="ml-2 w-5 h-5" />}
                  </Button>
                );
              })}
            </div>
          </>
        );
      case "hanzi_for_audio":
        return (
          <>
            <div className="text-center py-8">
              <Button size="icon" className="w-24 h-24 rounded-full" onClick={() => speak(currentQuestion.word.hanzi)}>
                <Volume2 className="w-12 h-12" />
              </Button>
            </div>
             <p className="text-center text-lg font-semibold mb-4">Nghe và chọn chữ Hán đúng:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                    const isCorrect = option === currentQuestion.correctAnswer;
                    const isSelected = option === selectedAnswer;
                    return (
                        <Button
                            key={option}
                            variant="outline"
                            className={cn(
                            "h-auto py-4 text-2xl font-serif whitespace-normal justify-center",
                            isAnswered && isCorrect && "bg-green-100 border-green-500 text-green-800 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700",
                            isAnswered && isSelected && !isCorrect && "bg-red-100 border-red-500 text-red-800 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700"
                            )}
                            onClick={() => handleAnswer(option)}
                            disabled={isAnswered}
                        >
                            {option}
                            {isAnswered && isCorrect && <CheckCircle className="ml-2 w-5 h-5" />}
                            {isAnswered && isSelected && !isCorrect && <XCircle className="ml-2 w-5 h-5" />}
                        </Button>
                    );
                })}
            </div>
          </>
        );
      case "pinyin_for_hanzi":
        const isPinyinCorrect = selectedAnswer && (selectedAnswer.trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase());
        return (
          <>
            <CardTitle className="text-center text-6xl font-serif py-8">
              {currentQuestion.word.hanzi}
            </CardTitle>
            <p className="text-center text-lg font-semibold mb-4">Viết pinyin (không dấu):</p>
            <form onSubmit={handlePinyinSubmit} className="flex flex-col items-center gap-4">
              <Input
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                disabled={isAnswered}
                placeholder="ví dụ: nihao"
                className="text-center text-lg"
              />
              {!isAnswered && <Button type="submit">Kiểm tra</Button>}
               {isAnswered && (
                 <div className={cn("p-2 rounded-md w-full text-center font-semibold", isPinyinCorrect ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300")}>
                    {isPinyinCorrect ? "Chính xác!" : `Sai rồi! Đáp án đúng: ${currentQuestion.correctAnswer}`}
                 </div>
               )}
            </form>
          </>
        );
      case "fill_in_the_blank":
        return (
          <>
            <CardTitle className="text-center text-2xl py-8">
              {currentQuestion.sentence}
            </CardTitle>
             <p className="text-center text-lg font-semibold mb-4">Điền từ còn thiếu vào chỗ trống:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => {
                const isCorrect = option === currentQuestion.correctAnswer;
                const isSelected = option === selectedAnswer;
                return (
                  <Button
                    key={option}
                    variant="outline"
                    className={cn(
                      "h-auto py-4 text-xl font-serif whitespace-normal justify-center",
                      isAnswered && isCorrect && "bg-green-100 border-green-500 text-green-800 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700",
                      isAnswered && isSelected && !isCorrect && "bg-red-100 border-red-500 text-red-800 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700"
                    )}
                    onClick={() => handleAnswer(option)}
                    disabled={isAnswered}
                  >
                    {option}
                    {isAnswered && isCorrect && <CheckCircle className="ml-2 w-5 h-5" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="ml-2 w-5 h-5" />}
                  </Button>
                );
              })}
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <Progress value={progressValue} className="mb-4" />
      </CardHeader>
      <CardContent className="space-y-4">
        {renderQuestionSpecifics()}
        {isAnswered && (
          <div className="flex flex-col items-center gap-4 pt-4">
             {currentQuestion.questionType !== 'pinyin_for_hanzi' && (
                <p className="text-sm">
                    Đáp án đúng:{" "}
                    <span className="font-semibold text-primary">{currentQuestion.correctAnswer}</span>
                </p>
             )}
            <Button onClick={handleNext} className="w-full md:w-auto">
              {currentQuestionIndex === questions.length - 1
                ? "Xem kết quả"
                : "Câu tiếp theo"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
