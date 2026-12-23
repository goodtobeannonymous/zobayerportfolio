import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Globe2, GraduationCap, Heart, Instagram, Linkedin, Mail, MapPin, Menu, Monitor, Rocket, Sparkles, Terminal, X, Zap } from "lucide-react";

const socialLinks = [
  // Replace the # values with your real profile URLs in this one place.
  { label: "GitHub", href: "#", Icon: Github },
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "Email", href: "mailto:hello@example.com", Icon: Mail }
];

const skills = ["React", "Next.js", "Python", "JavaScript", "Tailwind CSS", "GitHub"];
const interests = ["AI & Machine Learning", "Web Development", "Open Source", "Cybersecurity", "Tech Gadgets", "Gaming"];

function Socials({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? "socials compact" : "socials"}>
    {socialLinks.map(({label, href, Icon}) => <a key={label} href={href} aria-label={label} title={label}><Icon size={compact ? 17 : 19}/>{!compact && <span>{label}</span>}</a>)}
  </div>;
}

export default function Portfolio({ variant }: { variant: 1 | 2 }) {
  const second = variant === 2;
  return <main className={second ? "portfolio v2" : "portfolio v1"}>
    <div className="ambient ambient-a"/><div className="ambient ambient-b"/>
    <header className="topbar">
      <Link href="/" className="brand"><span className="brand-mark">ZH</span><span>Zobayer Hasan</span></Link>
      <nav><a href="#home">Home</a><a href="#about">About</a><a href="#interests">Interests</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
      <a className="availability" href="#contact"><i/> Available for collaboration</a>
    </header>

    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="role-pill"><Code2 size={17}/> VIBE CODER <b/></span>
        <h1>{second ? <>Zobayer <em>Hasan</em></> : <>Zobayer<br/><em>Hasan</em><span className="spark">✦</span></>}</h1>
        <div className="hero-kicker">CODE <i/> LEARN <i/> BUILD <i/> INNOVATE</div>
        <p className="intro">A passionate vibe coder with millions of interests in tech — from AI and web development to open-source technologies, creative experiments, and beyond.</p>
        <div className="facts">
          <div><GraduationCap/><span><b>HSC Student</b><small>Higher Secondary</small></span></div>
          <div><MapPin/><span><b>Bogura</b><small>Bangladesh 🇧🇩</small></span></div>
          <div><Monitor/><span><b>Vibe Coder</b><small>Always exploring</small></span></div>
        </div>
        <div className="interest-wrap" id="interests">
          <h3><Sparkles size={17}/> My Interests</h3>
          <div className="chips">{interests.map((x,i)=><span key={x}>{x}</span>)}</div>
        </div>
        <div className="hero-actions"><a className="primary-btn" href="#about">Explore My World <ArrowRight size={18}/></a><a className="secondary-btn" href="#contact"><Mail size={17}/> Let’s Connect</a></div>
      </div>

      <div className="portrait-side">
        <div className="portrait-ring"/><div className="portrait-glow"/>
        <div className="portrait-frame">
          <Image src="/images/zobayer-hasan.png" alt="Portrait of Zobayer Hasan" fill priority sizes="(max-width: 800px) 90vw, 48vw"/>
        </div>
        <div className="float-card code-float"><Code2 size={29}/><span>BUILD<br/>SOMETHING</span></div>
        <div className="float-card quote-float"><b>Dream Big.</b><em>Code Bigger.</em></div>
        <div className="float-card status-float"><Zap/><span>Tech Enthusiast<small>Always learning...</small></span></div>
      </div>
    </section>

    <section className="about-section" id="about">
      <div className="section-heading"><span>01 / ABOUT</span><h2>Curiosity drives<br/><em>everything I build.</em></h2></div>
      <p>Hey, I’m Zobayer Hasan, an HSC student from Bogura, Bangladesh. I enjoy exploring the limitless possibilities of technology, learning new tools, and turning creative ideas into useful digital experiences. I believe technology is not just about code — it’s about creativity, problem-solving, and making things that matter.</p>
      <div className="principles"><div><Code2/><b>Code</b><small>My passion</small></div><div><Rocket/><b>Innovation</b><small>My drive</small></div><div><Globe2/><b>Technology</b><small>My world</small></div><div><Heart/><b>A better future</b><small>My goal</small></div></div>
    </section>

    <section className="skills-section" id="skills">
      <div className="section-heading"><span>02 / TOOLKIT</span><h2>Things I’m <em>exploring.</em></h2></div>
      <div className="skill-grid">{skills.map((s,i)=><div className="skill-card" key={s}><span>{["⚛","N","🐍","JS","〰","◉"][i]}</span><b>{s}</b></div>)}</div>
    </section>

    <section className="contact-section" id="contact">
      <span className="section-index">03 / CONNECT</span>
      <h2>Have an idea?<br/><em>Let’s make it real.</em></h2>
      <p>Always open to learning, exchanging ideas, and connecting with curious people.</p>
      <a className="primary-btn" href="mailto:hello@example.com">Say Hello <ArrowUpRight size={18}/></a>
    </section>

    <footer className="site-footer">
      <div className="footer-top"><Link href="/" className="brand"><span className="brand-mark">ZH</span><span>Zobayer Hasan</span></Link><p>Code. Create. Innovate.</p><Socials/></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Zobayer Hasan. Built with curiosity.</span><span>BOGURA, BANGLADESH 🇧🇩</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  </main>;
}
