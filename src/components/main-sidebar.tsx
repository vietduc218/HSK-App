"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Home, Book, BrainCircuit, GraduationCap, Languages, Rocket } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { useState } from "react";

const hskLevels = [1, 2, 3, 4, 5, 6];

export function MainSidebar() {
  const pathname = usePathname();
  const [vocabOpen, setVocabOpen] = useState(pathname.includes("/vocabulary"));
  const [quizOpen, setQuizOpen] = useState(pathname.includes("/quiz"));

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <GraduationCap className="w-8 h-8 text-primary" />
            <div className="group-data-[collapsed=icon]:hidden">
                <h1 className="text-xl font-semibold">HSK Viet Học</h1>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/"}
              tooltip="Trang chủ"
            >
              <Link href="/">
                <Home />
                <span>Trang chủ</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/translate"}
              tooltip="Dịch thuật"
            >
              <Link href="/translate">
                <Languages />
                <span>Dịch thuật</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/deploy"}
              tooltip="Triển khai"
            >
              <Link href="/deploy">
                <Rocket />
                <span>Triển khai</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <Collapsible open={vocabOpen} onOpenChange={setVocabOpen}>
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip="Học Từ Vựng">
                        <Book />
                        <span>Học Từ Vựng</span>
                    </SidebarMenuButton>
                </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent>
              <SidebarMenuSub>
                {hskLevels.map((level) => (
                  <SidebarMenuSubItem key={level}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === `/vocabulary/${level}`}
                    >
                      <Link href={`/vocabulary/${level}`}>
                        Cấp độ {level}
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
          
          <Collapsible open={quizOpen} onOpenChange={setQuizOpen}>
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip="Làm Quiz">
                        <BrainCircuit />
                        <span>Làm Quiz</span>
                    </SidebarMenuButton>
                </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent>
              <SidebarMenuSub>
                {hskLevels.map((level) => (
                  <SidebarMenuSubItem key={level}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === `/quiz/${level}`}
                    >
                      <Link href={`/quiz/${level}`}>
                        Cấp độ {level}
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
          
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 hidden md:flex">
         <SidebarTrigger />
      </SidebarFooter>
    </Sidebar>
  );
}
