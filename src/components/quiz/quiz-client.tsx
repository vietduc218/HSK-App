"use client";

import { useState, useEffect, useMemo } from "react";
import { HSKWord, QuizScore } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { CheckCircle, XCircle, Award } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type QuizClientProps = {
  words: HSKWord[];
  level: number;
};

type Question = {
  word: HSKWord;
  options: string[];
  correctAnswer: string;
};

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function QuizClient({ words, level }: QuizClientProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const [scores, setScores] = useLocalStorage<QuizScore[]>("hsk-scores", []);
  const [alias] = useLocalStorage<string>("hsk-alias", "");

  useEffect(() => {
    const generateQuestions = () => {
      // Take a random subset of 10 words for the quiz
      const quizWords = shuffleArray(words).slice(0, 10);

      const quizQuestions = quizWords.map((correctWord) => {
        const otherWords = words.filter((w) => w.id !== correctWord.id);
        const wrongOptions = shuffleArray(otherWords)
          .slice(0, 3)
          .map((w) => w.meaning);
        const options = shuffleArray([correctWord.meaning, ...wrongOptions]);
        return {
          word: correctWord,
          options,
          correctAnswer: correctWord.meaning,
        };
      });
      setQuestions(quizQuestions);
    };

    if (words && words.length > 0) {
      generateQuestions();
    }
  }, [words]);

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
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
          <Button asChild>
            <Link href="/">Quay lại Trang chủ</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <Progress value={progressValue} className="mb-4" />
        <CardTitle className="text-center text-6xl font-serif py-8">
          {currentQuestion.word.hanzi}
        </CardTitle>
        <p className="text-center text-muted-foreground text-xl">
          {currentQuestion.word.pinyin}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => {
            const isCorrect = option === currentQuestion.correctAnswer;
            const isSelected = option === selectedAnswer;

            return (
              <Button
                key={option}
                variant="outline"
                className={cn("h-auto py-4 text-base whitespace-normal justify-center",
                    isAnswered && isCorrect && "bg-green-100 border-green-500 text-green-800 hover:bg-green-200",
                    isAnswered && isSelected && !isCorrect && "bg-red-100 border-red-500 text-red-800 hover:bg-red-200"
                )}
                onClick={() => handleAnswer(option)}
                disabled={isAnswered}
              >
                {option}
                {isAnswered && isCorrect && <CheckCircle className="ml-2 w-5 h-5"/>}
                {isAnswered && isSelected && !isCorrect && <XCircle className="ml-2 w-5 h-5"/>}
              </Button>
            );
          })}
        </div>
        {isAnswered && (
          <div className="flex flex-col items-center gap-4 pt-4">
             <p className="text-sm">
                Nghĩa đúng:{" "}
                <span className="font-semibold text-primary">{currentQuestion.correctAnswer}</span>
            </p>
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
