import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { EmojiData } from "@/lib/getIcon";
import { use } from "react";

export default function IconCard({ emoji }: { emoji: EmojiData }) {
  return (
    <Card className="w-full hover:cursor-pointer hover:shadow-md transition-all duration-200 py-6 rounded-[0.5rem] gap-0">
      <CardHeader className="p-0">
        <span className="text-6xl text-center h-20">{emoji.icon}</span>
      </CardHeader>
      <CardContent className="p-0 text-center">{emoji.name}</CardContent>
    </Card>
  );
}
