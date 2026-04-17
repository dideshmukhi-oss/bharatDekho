import { Search } from "lucide-react";
import { exploreImages } from "@/lib/mockData";

export function ExploreView() {
  return (
    <div className="max-w-[935px] mx-auto px-4 pt-4">
      <div className="relative mb-4 md:hidden">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-muted rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div className="grid grid-cols-3 gap-0.5">
        {exploreImages.map((img, i) => (
          <div
            key={i}
            className={`relative aspect-square overflow-hidden cursor-pointer group ${
              i % 5 === 0 ? "row-span-2 col-span-1" : ""
            }`}
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
          </div>
        ))}
      </div>
      <div className="h-14 md:h-0" />
    </div>
  );
}
