import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="pb-16 text-center">
        <h1 className="text-4xl font-bold">Next.js Streaming</h1>
        <p>SSR, React Suspense & Loading Skeleton</p>
        <Button asChild className="mt-8 px-4 rounded-full">
          <Link href="/emoji">
            <span className="text-2xl">Go to Emoji</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
