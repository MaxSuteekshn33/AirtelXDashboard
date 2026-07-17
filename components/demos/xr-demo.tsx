"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Glasses, X, UserPlus, Check } from "lucide-react";
import { XR_ROOMS, type XRRoom } from "@/data/mock";

function RoomCard({ room, onOpen }: { room: XRRoom; onOpen: (r: XRRoom) => void }) {
  return (
    <button
      onClick={() => onOpen(room)}
      className="group relative flex flex-col justify-end overflow-hidden rounded-xl border border-white/[0.08] h-44 p-4 text-left transition-transform hover:-translate-y-1 focus-visible:-translate-y-1 outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      style={{
        background: `linear-gradient(155deg, ${room.gradient[0]}, ${room.gradient[1]} 55%, ${room.gradient[2]})`,
      }}
    >
      <Glasses className="absolute top-4 right-4 h-5 w-5 text-white/40" />
      <p className="font-display font-semibold text-white">{room.title}</p>
      <p className="text-xs text-white/60 mt-1 line-clamp-2">{room.description}</p>
    </button>
  );
}

export function XRDemo() {
  const [activeRoom, setActiveRoom] = useState<XRRoom | null>(null);
  const [invited, setInvited] = useState(false);

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-surface-2 p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4 text-sm font-medium text-text-secondary">
        <Glasses className="h-4 w-4" /> XR Rooms
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {XR_ROOMS.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            onOpen={(r) => {
              setActiveRoom(r);
              setInvited(false);
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {activeRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeRoom.title} immersive view`}
          >
            <motion.div
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10"
              style={{
                background: `radial-gradient(ellipse 120% 80% at 50% 100%, ${activeRoom.gradient[1]}, ${activeRoom.gradient[2]} 70%), conic-gradient(from 0deg at 50% 50%, ${activeRoom.gradient[0]}, ${activeRoom.gradient[1]}, ${activeRoom.gradient[0]})`,
              }}
            >
              <button
                onClick={() => setActiveRoom(null)}
                aria-label="Exit immersive view"
                className="absolute top-5 right-5 z-10 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute top-5 left-5 z-10">
                <p className="font-display font-semibold text-white text-lg">{activeRoom.title}</p>
                <p className="text-xs text-white/60">Live immersive session</p>
              </div>

              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-5">
                <div className="flex -space-x-3">
                  {activeRoom.avatars.map((name, i) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.15 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-background bg-primary text-sm font-semibold text-white"
                      title={name}
                    >
                      {name.charAt(0)}
                    </motion.div>
                  ))}
                  {invited && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-background bg-white/20 text-sm font-semibold text-white"
                      title="You"
                    >
                      You
                    </motion.div>
                  )}
                </div>

                <button
                  onClick={() => setInvited(true)}
                  disabled={invited}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-70 disabled:cursor-default transition-colors"
                >
                  {invited ? <Check className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                  {invited ? "Family invited" : "Invite family"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
