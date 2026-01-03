"use client";

import { useMemo, useState } from "react";
import type { SoundItem } from "@/data/sounds";
import { SoundButton } from "@/components/SoundButton";
import { useSoundboardPlayer } from "@/lib/useSoundboardPlayer";

export function Soundboard({ initialSounds }: { initialSounds: SoundItem[] }) {
  const [q, setQ] = useState("");
  const { play, stop, currentSrc, isPlaying } = useSoundboardPlayer();

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return initialSounds;
    return initialSounds.filter((x) => {
      const hay = `${x.label} ${(x.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(s);
    });
  }, [q, initialSounds]);

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search sounds..."
          className="ui-input w-full sm:w-80 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:bg-white/10"
        />

        <div className="flex items-center gap-2">
          <button
            onClick={stop}
            className="ui-btn rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10"
          >
            Stop
          </button>

          <div className="nowplaying">
            {isPlaying ? "▶︎" : "⏸"} {currentSrc ? currentSrc : "nothing"}
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <SoundButton key={item.id} item={item} onPlay={play} />
        ))}
      </section>
    </>
  );
}
