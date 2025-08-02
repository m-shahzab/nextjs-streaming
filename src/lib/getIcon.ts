const emojiData = [
  {
    name: "Smile",
    icon: "😊",
  },
  {
    name: "Fire",
    icon: "🔥",
  },
  {
    name: "Thumbs Up",
    icon: "👍",
  },
  {
    name: "Rocket",
    icon: "🚀",
  },
  {
    name: "Heart",
    icon: "❤️",
  },
  {
    name: "Star",
    icon: "⭐",
  },
  {
    name: "Cool",
    icon: "😎",
  },
  {
    name: "Party",
    icon: "🎉",
  },
  {
    name: "Idea",
    icon: "💡",
  },
];

const DELAY = 5000;

export interface EmojiData {
  name: string;
  icon: string;
}

async function generateEmojiData(
  emoji: EmojiData,
  delay: number
): Promise<EmojiData> {
  await new Promise<void>((resolve) =>
    setTimeout(resolve, Math.random() * delay)
  );

  return emoji;
}

const getEmoji = async () => {
  "use server";

  return emojiData.map((icon) => generateEmojiData(icon, DELAY));
};

export default getEmoji;
