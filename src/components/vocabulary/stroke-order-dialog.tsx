"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { FilePenLine } from "lucide-react";
import { useState } from "react";

type StrokeOrderDialogProps = {
  character: string;
};

export function StrokeOrderDialog({ character }: StrokeOrderDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Use the first character for multi-character words
  const displayChar = character.charAt(0);
  const strokeURL = `https://www.hanzishacer.com/anim/${displayChar}`;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <FilePenLine className="mr-2 h-4 w-4" />
          Thứ tự nét
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md w-full p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>Thứ tự nét chữ: {displayChar}</DialogTitle>
        </DialogHeader>
        <div className="aspect-square w-full">
            {isOpen && (
                 <iframe
                    src={strokeURL}
                    title={`Stroke order for ${displayChar}`}
                    className="w-full h-full border-0"
                />
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
