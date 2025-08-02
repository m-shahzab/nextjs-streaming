import EmojiCard from "@/components/emoji-card";
import getEmoji from "@/lib/getIcon";

const EmojiList = async () => {
  const emojis = await getEmoji();
  const emojiData = await Promise.all(emojis);
  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-4 scale-95">
          {emojiData.map((emoji, i) => (
            <EmojiCard key={i} emoji={emoji} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiList;
