"use client";

import { users } from "@/lib/mockData";
import { Heart } from "lucide-react";

const notifications = users.slice(1, 6).map((user, i) => ({
  id: i,
  user,
  type: i % 2 === 0 ? ("like" as const) : ("follow" as const),
  time: `${i + 1}h`,
}));

export function ActivityView() {
  return (
    <div className="max-w-[470px] mx-auto px-4 pt-4">
      
      {/* HEADER */}
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        Notifications
      </h2>

      {/* LIST */}
      <div>
        {notifications.map((n) => (
          <div key={n.id} className="flex items-center gap-3 py-3 border-b border-gray-100">

            {/* PROFILE IMAGE */}
            <img
              src={n.user.profile_picture}
              alt={n.user.username}
              className="w-11 h-11 rounded-full object-cover flex-shrink-0"
            />

            {/* TEXT */}
            <p className="flex-1 text-sm text-gray-900">
              <span className="font-semibold">{n.user.username}</span>{" "}
              
              {n.type === "like" ? (
                <>
                  liked your photo.{" "}
                  <span className="text-gray-500">{n.time}</span>
                </>
              ) : (
                <>
                  started following you.{" "}
                  <span className="text-gray-500">{n.time}</span>
                </>
              )}
            </p>

            {/* ACTION */}
            {n.type === "like" ? (
              <Heart className="w-4 h-4 text-red-500 fill-red-500 flex-shrink-0" />
            ) : (
              <button className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-md">
                Follow
              </button>
            )}
          </div>
        ))}
      </div>

      {/* MOBILE SPACING */}
      <div className="h-14 md:h-0" />
    </div>
  );
}