import { stories, currentUser } from "@/lib/mockData";
import { Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function StoriesBar() {
  return (
    <Card className="rounded-none border-x-0 border-t-0 shadow-none">
      <ScrollArea className="w-full">
        <div className="flex gap-4 py-4 px-4">
          {/* Your story */}
          <button className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="relative w-16 h-16">
              <Avatar className="w-full h-full border-2 border-border">
                <AvatarImage src={currentUser.profile_picture} alt="Your story" />
                <AvatarFallback>{currentUser.username[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-card">
                <Plus className="w-3 h-3 text-primary-foreground" />
              </div>
            </div>
            <span className="text-[11px] text-muted-foreground font-medium">Your story</span>
          </button>

          {stories.map((story) => (
            <button
              key={story.id}
              className="flex flex-col items-center gap-1 flex-shrink-0"
            >
              <div className={story.seen ? "p-[2px] rounded-full bg-muted" : "story-ring"}>
                <Avatar className="w-[60px] h-[60px] border-2 border-card">
                  <AvatarImage src={story.user.profile_picture} alt={story.user.username} />
                  <AvatarFallback>{story.user.username[0]?.toUpperCase()}</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[11px] text-foreground font-normal max-w-[64px] truncate">
                {story.user.username.split(".")[0]}
              </span>
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </Card>
  );
}
