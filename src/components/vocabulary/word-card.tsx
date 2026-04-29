"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HSKWord } from "@/lib/types";
import { Button } from "../ui/button";
import { Volume2, Text, FilePenLine } from "lucide-react";
import { StrokeOrderDialog } from "./stroke-order-dialog";
import { AiExampleView } from "./ai-example-view";

type WordCardProps = {
  word: HSKWord;
};

export function WordCard({ word }: WordCardProps) {
  const handleSpeak = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word.hanzi);
      utterance.lang = "zh-CN";
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-4xl font-bold font-serif">{word.hanzi}</CardTitle>
                <CardDescription className="text-lg">{word.pinyin}</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSpeak}>
                <Volume2 className="h-5 w-5" />
                <span className="sr-only">Phát âm</span>
            </Button>
        </div>
        <p className="text-xl pt-2">{word.meaning}</p>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <p className="text-sm font-semibold">Ví dụ:</p>
        <div className="pl-4 border-l-2 border-primary/50">
            <p className="font-medium">{word.example.hanzi}</p>
            <p className="text-sm text-muted-foreground">{word.example.pinyin}</p>
            <p className="text-sm italic text-muted-foreground">"{word.example.meaning}"</p>
        </div>
      </CardContent>
      <CardFooter className="flex-wrap gap-2">
        <StrokeOrderDialog character={word.hanzi} />
        <AiExampleView
          word={{
            chineseCharacter: word.hanzi,
            pinyin: word.pinyin,
            vietnameseMeaning: word.meaning,
          }}
        />
      </CardFooter>
    </Card>
  );
}
