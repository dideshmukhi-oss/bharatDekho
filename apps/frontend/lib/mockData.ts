export interface User {
  id: number;
  username: string;
  email: string;
  bio: string | null;
  profile_picture: string;
  follower_count: number;
  following_count: number;
  post_count: number;
}

export interface Post {
  id: number;
  user_id: number;
  user: User;
  caption: string | null;
  media_url: string;
  created_at: string;
  like_count: number;
  comment_count: number;
  liked: boolean;
}

export interface Comment {
  id: number;
  user: User;
  content: string;
  created_at: string;
  reply_count: number;
}

export interface Story {
  id: number;
  user: User;
  media_url: string;
  seen: boolean;
}

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop&crop=face",
];

const postImages = [
  "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&h=600&fit=crop",
];

export const users: User[] = [
  { id: 1, username: "sarah.design", email: "sarah@mail.com", bio: "✨ Designer & dreamer\n📍 San Francisco", profile_picture: avatars[0], follower_count: 12400, following_count: 890, post_count: 234 },
  { id: 2, username: "alex.travel", email: "alex@mail.com", bio: "🌍 Exploring the world one photo at a time", profile_picture: avatars[1], follower_count: 8900, following_count: 456, post_count: 178 },
  { id: 3, username: "mike.creates", email: "mike@mail.com", bio: "📸 Photographer | Content Creator", profile_picture: avatars[2], follower_count: 23100, following_count: 312, post_count: 567 },
  { id: 4, username: "emma.style", email: "emma@mail.com", bio: "👗 Fashion & Lifestyle", profile_picture: avatars[3], follower_count: 45200, following_count: 234, post_count: 890 },
  { id: 5, username: "julia.fit", email: "julia@mail.com", bio: "💪 Fitness | Wellness | Mindset", profile_picture: avatars[4], follower_count: 19800, following_count: 678, post_count: 345 },
  { id: 6, username: "david.lens", email: "david@mail.com", bio: "🎬 Filmmaker & Visual Storyteller", profile_picture: avatars[5], follower_count: 15600, following_count: 543, post_count: 456 },
  { id: 7, username: "luna.art", email: "luna@mail.com", bio: "🎨 Digital artist | Illustrator", profile_picture: avatars[6], follower_count: 31200, following_count: 189, post_count: 678 },
  { id: 8, username: "noah.eats", email: "noah@mail.com", bio: "🍕 Food photographer | Recipe dev", profile_picture: avatars[7], follower_count: 9400, following_count: 765, post_count: 234 },
];

export const currentUser = users[0];

const captions = [
  "Golden hour never disappoints ✨",
  "Lost in the mountains 🏔️",
  "Nature's canvas 🎨",
  "Weekend vibes 🌊",
  "The world is a book and those who do not travel read only one page 📖",
  "Just another sunset chaser 🌅",
  "Adventure awaits 🧭",
  "Chasing light ☀️",
  "Moments like these 💫",
  "Living for the views 👀",
];

export const posts: Post[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  user_id: users[(i + 1) % users.length].id,
  user: users[(i + 1) % users.length],
  caption: captions[i],
  media_url: postImages[i],
  created_at: new Date(Date.now() - i * 3600000 * Math.random() * 24).toISOString(),
  like_count: Math.floor(Math.random() * 5000) + 100,
  comment_count: Math.floor(Math.random() * 200) + 5,
  liked: Math.random() > 0.5,
}));

export const stories: Story[] = users.slice(1).map((user, i) => ({
  id: i + 1,
  user,
  media_url: postImages[i + 2],
  seen: i > 3,
}));

export const exploreImages = postImages.concat([
  "https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=400&fit=crop",
]);

export function formatCount(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

export function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return Math.floor(seconds / 60) + "m";
  if (seconds < 86400) return Math.floor(seconds / 3600) + "h";
  return Math.floor(seconds / 86400) + "d";
}
