import { sounds } from "@/data/sounds";
import { Soundboard } from "./soundboard";
import Image from "next/image";

export default function Page() {
  return (
    <main className="app-shell">
      <div className="side-decor left-0">
        <Image
          src="/images/kari.png"
          alt=""
          fill
          priority
          className="object-cover object-[30%_bottom] scale-[1.15] opacity-70"
        />
      </div>
      <div className="app-frame">
        <div className="titlebar">
          <h1 className="title-90s">My summer and winter car swearboard</h1>
          <p className="subtitle-90s">
            A collection of Finnish swear words from My Summer Car and My Winter
            Car games.
          </p>
          <div className="statusline">
            STATUS: READY
            <span className="caret" />
          </div>
        </div>

        <div className="p-6">
          <Soundboard initialSounds={sounds} />
        </div>
      </div>
      <div className="side-decor right-0">
        <Image
          src="/images/teimo_costume.png"
          alt=""
          fill
          priority
          className="object-cover object-center scale-[1.15] opacity-80"
        />
      </div>
    </main>
  );
}
