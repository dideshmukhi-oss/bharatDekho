import registerIllustration from "@/assets/register-illustration.jpg"
import { Eye, EyeOff, Camera, Heart, MessageCircle, Sparkles } from "lucide-react";
import Image from "next/image";


function IllustrationSide(){
    return (

                <div className="hidden lg:block relative ">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={registerIllustration}
              alt="Join the Instagram community"
              width={832}
              height={1216}
              loading="lazy"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />

            {/* Floating badges */}
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-background/90 backdrop-blur px-3 py-2 rounded-full shadow-lg animate-in fade-in slide-in-from-left-4 duration-700">
              <Heart className="h-4 w-4 fill-destructive text-destructive" />
              <span className="text-xs font-semibold">2.4k likes</span>
            </div>
            <div className="absolute top-20 right-6 flex items-center gap-2 bg-background/90 backdrop-blur px-3 py-2 rounded-full shadow-lg animate-in fade-in slide-in-from-right-4 duration-700 delay-150">
              <MessageCircle className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold">New comment</span>
            </div>
            <div className="absolute bottom-24 left-6 flex items-center gap-2 bg-background/90 backdrop-blur px-3 py-2 rounded-full shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Camera className="h-4 w-4 text-foreground" />
              <span className="text-xs font-semibold">Share moments</span>
            </div>
          </div>

          <div className="mt-6 space-y-2 px-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Join millions of creators</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Share your story, connect with friends, and discover what the world is creating.
            </p>
          </div>
        </div>
    )
}

export{
    IllustrationSide
}