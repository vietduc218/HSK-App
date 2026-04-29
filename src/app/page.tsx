import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Book, BrainCircuit } from "lucide-react";
import { ProgressTracker } from "@/components/dashboard/progress-tracker";
import { PageHeader } from "@/components/page-header";

const hskLevels = [
  {
    level: 1,
    title: "HSK Cấp Độ 1",
    description: "Nắm vững 150 từ cơ bản cho người mới bắt đầu.",
  },
  {
    level: 2,
    title: "HSK Cấp Độ 2",
    description: "Mở rộng vốn từ lên 300 từ cho các cuộc hội thoại đơn giản.",
  },
  {
    level: 3,
    title: "HSK Cấp Độ 3",
    description: "Học 600 từ để giao tiếp về cuộc sống hàng ngày, học tập.",
  },
  {
    level: 4,
    title: "HSK Cấp Độ 4",
    description: "Thành thạo 1200 từ để thảo luận về nhiều chủ đề rộng hơn.",
  },
  {
    level: 5,
    title: "HSK Cấp Độ 5",
    description:
      "Đạt 2500 từ để đọc báo, xem phim và diễn đạt ý kiến phức tạp.",
  },
  {
    level: 6,
    title: "HSK Cấp Độ 6",
    description:
      "Nắm vững trên 5000 từ để giao tiếp như người bản xứ.",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Trang chủ"
        description="Chọn cấp độ HSK để bắt đầu học hoặc ôn luyện."
      />

      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {hskLevels.map((item) => (
              <Card key={item.level} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end justify-between gap-4">
                  <div className="flex gap-2">
                    <Button asChild variant="outline">
                      <Link href={`/vocabulary/${item.level}`}>
                        <Book className="mr-2 h-4 w-4" />
                        Học
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link href={`/quiz/${item.level}`}>
                        <BrainCircuit className="mr-2 h-4 w-4" />
                        Quiz
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <aside className="md:col-span-4">
          <ProgressTracker />
        </aside>
      </div>
    </div>
  );
}
