import { StoriesBar } from "@/components/StoriesBar";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/mockData";

export function FeedView() {
  return (
    <div className="max-w-[470px] mx-auto">
      <StoriesBar />
      <div>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <div className="h-14 md:h-0" />
    </div>
  );
}
