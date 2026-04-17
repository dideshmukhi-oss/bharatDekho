"use client";

import { useState } from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Post, formatCount, timeAgo } from "@/lib/mockData";
import Link from "next/link";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.like_count);
  const [saved, setSaved] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleDoubleTap = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount((c) => c + 1);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 800);
  };

  return (
    <div className="border-b border-gray-200 bg-white">

      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-3">
        <Link
          href={`/profile/${post.user.username}`}
          className="flex items-center gap-3"
        >
          <Avatar className="w-8 h-8 border">
            <AvatarImage src={post.user.profile_picture} />
            <AvatarFallback>
              {post.user.username[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <span className="text-sm font-semibold text-gray-900">
            {post.user.username}
          </span>
        </Link>

        <button className="p-2 hover:bg-gray-100 rounded-full">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* IMAGE */}
      <div
        className="relative aspect-square bg-gray-100"
        onDoubleClick={handleDoubleTap}
      >
        <img
          src={post.media_url}
          alt="post"
          className="w-full h-full object-cover"
        />

        <AnimatePresence>
          {showHeart && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Heart className="w-24 h-24 text-white fill-white drop-shadow-lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ACTIONS */}
      <div className="px-3 pt-2">

        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-3">

            <motion.button whileTap={{ scale: 1.2 }} onClick={toggleLike}>
              <Heart
                className={`w-6 h-6 ${
                  liked ? "text-red-500 fill-red-500" : "text-gray-900"
                }`}
              />
            </motion.button>

            <button>
              <MessageCircle className="w-6 h-6 text-gray-900" />
            </button>

            <button>
              <Send className="w-6 h-6 text-gray-900" />
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 1.2 }}
            onClick={() => setSaved(!saved)}
          >
            <Bookmark
              className={`w-6 h-6 ${
                saved ? "fill-black text-black" : "text-gray-900"
              }`}
            />
          </motion.button>
        </div>

        {/* META */}
        <div className="px-1 pb-3">
          <p className="text-sm font-semibold text-gray-900 mb-1">
            {formatCount(likeCount)} likes
          </p>

          {post.caption && (
            <p className="text-sm text-gray-900 mb-1">
              <Link
                href={`/profile/${post.user.username}`}
                className="font-semibold mr-1"
              >
                {post.user.username}
              </Link>
              {post.caption}
            </p>
          )}

          {post.comment_count > 0 && (
            <p className="text-sm text-gray-500 cursor-pointer">
              View all {post.comment_count} comments
            </p>
          )}

          <p className="text-[11px] text-gray-400 uppercase mt-1">
            {timeAgo(post.created_at)} ago
          </p>
        </div>
      </div>
    </div>
  );
}