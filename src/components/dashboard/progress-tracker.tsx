"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { QuizScore, Alias } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";
import { BarChart } from "lucide-react";

export function ProgressTracker() {
  const [alias, setAlias] = useLocalStorage<Alias>("hsk-alias", "");
  const [scores] = useLocalStorage<QuizScore[]>("hsk-scores", []);
  const [tempAlias, setTempAlias] = useState(alias);

  const handleSaveAlias = () => {
    setAlias(tempAlias);
  };

  const userScores = scores
    .filter((s) => s.alias === alias)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart className="w-6 h-6" />
          Theo dõi tiến độ
        </CardTitle>
        <CardDescription>
          Tạo bí danh để lưu và xem lại kết quả các bài quiz của bạn.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alias ? (
          <div>
            <p className="font-medium">
              Chào mừng trở lại, <span className="text-primary">{alias}</span>!
            </p>
            <p className="text-sm text-muted-foreground">
              Đây là kết quả gần nhất của bạn:
            </p>
            {userScores.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {userScores.map((score, index) => (
                  <li key={index} className="text-sm flex justify-between items-center bg-secondary p-2 rounded-md">
                    <div>
                      <span className="font-semibold">HSK {score.level}</span> -{" "}
                      <span className={`${score.score > 70 ? 'text-green-600' : 'text-amber-600'} font-bold`}>{score.score}%</span>
                    </div>
                    <span className="text-muted-foreground text-xs">
                      {formatDistanceToNow(new Date(score.date), {
                        addSuffix: true,
                        locale: vi,
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground mt-4 text-center py-4 bg-secondary rounded-md">
                Chưa có kết quả nào.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <Input
              placeholder="Nhập bí danh của bạn..."
              value={tempAlias}
              onChange={(e) => setTempAlias(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveAlias()}
            />
             <Button onClick={handleSaveAlias} disabled={!tempAlias.trim()} className="w-full">
                Lưu bí danh
            </Button>
          </div>
        )}
      </CardContent>
      {alias && (
         <CardFooter>
            <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setAlias("")}>Đổi bí danh khác</Button>
         </CardFooter>
      )}
    </Card>
  );
}
