"use client";

import { SoundItem } from "@/data/sounds";

export function SoundButton({
  item,
  onPlay,
}: {
  item: SoundItem;
  onPlay: (src: string) => void;
}) {
  return (
    <button
      onClick={() => onPlay(item.audio)}
      className="sound-card"
      title={item.audio}
    >
      <div className="sound-label">{item.label}</div>
      <div className="sound-desc">{item.tags?.join(" · ")}</div>
    </button>
  );
}
