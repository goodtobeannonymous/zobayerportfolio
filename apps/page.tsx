import Link from "next/link";
import { ArrowUpRight, Code2, Sparkles } from "lucide-react";

export default function Home() {
  return <main className="chooser">
    <div className="chooser-orb" />
    <span className="eyebrow"><Sparkles size={15}/> TWO PORTFOLIO DIRECTIONS</span>
    <h1>Choose your<br/><em>digital identity.</em></h1>
    <p>Two responsive portfolio concepts for Zobayer Hasan, inspired by the two visual designs.</p>
    <div className="choice-grid">
      <Link className="choice-card" href="/version-1">
        <img src="/references/concept-1.png" alt="Portfolio concept one preview"/>
        <div className="choice-meta"><div><b>01 / Electric developer</b><small>Neon blue · Editorial · Bold</small></div><ArrowUpRight/></div>
      </Link>
      <Link className="choice-card" href="/version-2">
        <img src="/references/concept-2.png" alt="Portfolio concept two preview"/>
        <div className="choice-meta"><div><b>02 / Cyber profile</b><small>Dark tech · Glass panels · Skills</small></div><ArrowUpRight/></div>
      </Link>
    </div>
    <footer className="chooser-foot"><Code2 size={16}/> BUILT TO TURN IDEAS INTO REALITY</footer>
  </main>;
}