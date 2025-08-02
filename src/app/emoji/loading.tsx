import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function EmojiPageLoader() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-4 scale-95">
          {Array.from({ length: 9 }, (_, i) => (
            <Card
              className="w-full hover:cursor-pointer hover:shadow-md transition-all duration-200 py-6 rounded-[0.5rem] gap-0"
              key={i}
            >
              <CardHeader className="p-0">
                <span className="text-6xl text-center h-20">
                  <Skeleton className="size-20 mx-auto" />
                </span>
              </CardHeader>
              <CardContent className="p-0 text-center">
                <Skeleton className="h-4 w-3/4 mx-auto" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
