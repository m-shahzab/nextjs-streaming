import { CardSkeleton } from "@/components/card-sktn";
import EmojiCard from "@/components/emoji-card";
import getEmoji, { EmojiData } from "@/lib/getIcon";
import { Suspense, use } from "react";

function EmojiCardPreloader({ emoji }: { emoji: Promise<EmojiData> }) {
  const emojiData = use(emoji);
  return <EmojiCard emoji={emojiData} />;
}

const EmojiList = async () => {
  const emojis = await getEmoji();

  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-4 scale-95">
          {emojis.map((emojiPromise, i) => (
            <Suspense key={i} fallback={<CardSkeleton />}>
              <EmojiCardPreloader emoji={emojiPromise} />
            </Suspense>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiList;
