"use client"
import { Grid3X3, Bookmark, PlaySquare } from "lucide-react";
import { useState } from "react";
import { currentUser, posts, formatCount } from "@/lib/mockData";

const userPosts = posts.filter((_, i) => i % 2 === 0).concat(posts.filter((_, i) => i % 2 !== 0));

export default function Profile() {
  const [activeTab, setActiveTab] = useState<"posts" | "saved" | "reels">("posts");

  return (
    <div className="max-w-233.75 mx-auto px-4 pt-6">
      {/* Header */}
      <div className="flex items-start gap-8 md:gap-20 mb-8">
        <div className="story-ring shrink-0">
          <img
            src={currentUser.profile_picture}
            alt={currentUser.username}
            className="w-20 h-20 md:w-[150px] md:h-[150px] rounded-full object-cover border-4 border-card"
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <h1 className="text-xl font-normal text-foreground">{currentUser.username}</h1>
            <button className="px-5 py-1.5 bg-muted text-foreground text-sm font-semibold rounded-lg hover:bg-border transition-colors">
              Edit profile
            </button>
          </div>

          {/* Stats */}
          <div className="hidden md:flex gap-10 mb-4">
            <span className="text-foreground"><strong>{currentUser.post_count}</strong> posts</span>
            <span className="text-foreground"><strong>{formatCount(currentUser.follower_count)}</strong> followers</span>
            <span className="text-foreground"><strong>{formatCount(currentUser.following_count)}</strong> following</span>
          </div>

          {/* Bio */}
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-foreground">{currentUser.username}</p>
            <p className="text-sm text-foreground whitespace-pre-line">{currentUser.bio}</p>
          </div>
        </div>
      </div>

      {/* Mobile bio */}
      <div className="md:hidden mb-4">
        <p className="text-sm font-semibold text-foreground">{currentUser.username}</p>
        <p className="text-sm text-foreground whitespace-pre-line">{currentUser.bio}</p>
      </div>

      {/* Mobile stats */}
      <div className="flex md:hidden border-y border-border py-3 mb-1">
        <div className="flex-1 text-center">
          <p className="text-sm font-semibold text-foreground">{currentUser.post_count}</p>
          <p className="text-xs text-muted-foreground">posts</p>
        </div>
        <div className="flex-1 text-center">
          <p className="text-sm font-semibold text-foreground">{formatCount(currentUser.follower_count)}</p>
          <p className="text-xs text-muted-foreground">followers</p>
        </div>
        <div className="flex-1 text-center">
          <p className="text-sm font-semibold text-foreground">{formatCount(currentUser.following_count)}</p>
          <p className="text-xs text-muted-foreground">following</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-t border-border">
        {([
          { key: "posts" as const, icon: Grid3X3, label: "POSTS" },
          { key: "reels" as const, icon: PlaySquare, label: "REELS" },
          { key: "saved" as const, icon: Bookmark, label: "SAVED" },
        ]).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-semibold tracking-wider transition-colors border-t ${
              activeTab === tab.key
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Post grid */}
      <div className="grid grid-cols-3 gap-0.5 mt-0.5">
        {userPosts.map((post) => (
          <div key={post.id} className="relative aspect-square overflow-hidden cursor-pointer group">
            <img
              src={post.media_url}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="text-card font-semibold text-sm">
                ❤️ {formatCount(post.like_count)}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="h-14 md:h-8" />
    </div>
  );
}
