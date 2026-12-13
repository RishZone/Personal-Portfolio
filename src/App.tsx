import { useEffect, useRef, useState, ReactNode } from "react";
import { LINKS, skills, projects, jobs, helpIdeas, Project } from "./data";

const Ext = ({ href, children, cls = "btn" }: { href: string; children: ReactNode; cls?: string }) => (
  <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);
const Tags = ({ list }: { list: string }) => (
  <div className="tags">{list.split(", ").map((t) => <span className="tag" key={t}>{t}</span>)}</div>
);
const ProjectLinks = ({ p }: { p: Project }) => (
  <>{p.demo && <Ext href={p.demo} cls="btn p">Live demo</Ext>}{p.repo && <Ext href={p.repo}>GitHub repository</Ext>}</>
);

export default function App() {
  const [theme, setTheme] = useState<string>(() => { try { return localStorage.getItem("theme") ?? ""; } catch { return ""; } });
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<Project | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
  }, [theme]);
  useEffect(() => { if (sel) dlg.current?.showModal(); }, [sel]);

  const toggleTheme = () => {
    const dark = getComputedStyle(document.documentElement).colorScheme === "dark";
    setTheme(dark ? "light" : "dark");
  };

  const nav = ["About", "Help", "Skills", "Experience", "Projects", "Education", "Coding", "Contact"];
  return (
    <>
      <header><div className="wrap">
        <nav className={open ? "open" : ""} aria-label="Main">
          <a className="logo" href="#top">Rishabh Chaudhary</a>
          {nav.map((n) => <a key={n} className="l" href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>)}
          <button className="ib" onClick={toggleTheme} aria-label="Toggle light or dark theme">◐</button>
          <button className="ib" id="menu" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}>☰</button>
        </nav>
      </div></header>
      <main id="top">
        <section className="hero"><div className="wrap grid"><div>
          <div className="avail"><span className="dot" />Open to AI/ML and software engineering roles</div>
          <h1>Rishabh Chaudhary</h1>
          <div className="role">AI/ML Developer and Software Engineer</div>
          <p>I build backend services and AI products: FastAPI and Spring Boot APIs, RAG pipelines, and LangGraph agents that turn language models into dependable features.</p>
          <div className="row">
            <a className="btn p" href={`${import.meta.env.BASE_URL}Rishabh_Chaudhary_Resume.pdf`} download>Download resume</a>
            <a className="btn" href={`${import.meta.env.BASE_URL}Rishabh_Chaudhary_Cover_Letter.pdf`} download>Download cover letter</a>
            <a className="btn" href="#projects">View projects</a>
            <a className="btn" href="#contact">Contact me</a>
            <Ext href={LINKS.github}>GitHub</Ext><Ext href={LINKS.linkedin}>LinkedIn</Ext>
          </div>
        </div></div></section>

        <section id="about"><div className="wrap"><h2>About me</h2>
          <p>I’m an AI/ML developer and software engineer with a strong base in Python, Java, data structures and algorithms, backend development, REST APIs and machine learning.</p>
          <p>I work with FastAPI, Spring Boot, MongoDB, PostgreSQL, Docker and Git, alongside generative AI tools such as RAG, LangChain and AI agents. I studied B.Tech in Computer Science and Engineering with an AI/ML specialization.</p>
          <p>I’m focused on building scalable software and real-world AI solutions. I’m especially interested in driving simulation data, driver-behaviour analysis and algorithms that stay accurate and efficient in real-world conditions.</p></div></section>

        <section id="help"><div className="wrap"><h2>How I can help AAER</h2>
          <p>I have looked closely at the
Drivamo platform and at what AAER is building: I mapped my background to your work on simulator-based driver assessment, scoring and training. These are ideas I’d like to explore with you. They are not claims of prior simulator experience.</p>
          <div className="cards">{helpIdeas.map((i) => <div className="card" key={i.h}><h3>{i.h}</h3><p>{i.d}</p><p className="mute">{i.e}</p></div>)}</div>
          <div className="row"><Ext href="https://aaeresearch.com/" cls="btn">Visit AAER</Ext><a className="btn p" href={`${import.meta.env.BASE_URL}Rishabh_Chaudhary_Cover_Letter.pdf`} download>Download cover letter</a></div></div></section>

        <section id="skills"><div className="wrap"><h2>Technical skills</h2><div className="cards">
          {skills.map(([h, t]) => <div className="card skill" key={h}><h3>{h}</h3><Tags list={t} /></div>)}
        </div></div></section>

        <section id="experience"><div className="wrap"><h2>Experience</h2><div className="tl">
          {jobs.map((j) => <div className="job" key={j.r}><h3>{j.r}</h3><div className="mute">{j.c}</div>
            <ul>{j.b.map((x) => <li key={x}>{x}</li>)}</ul><Tags list={j.tags.join(", ")} /></div>)}
        </div></div></section>

        <section id="projects"><div className="wrap proj"><h2>Featured projects</h2><div className="cards">
          {projects.map((p) => <div className="card" key={p.n}><h3>{p.n}</h3><p>{p.d}</p><Tags list={p.t} />
            <div className="row"><ProjectLinks p={p} /><button className="btn" onClick={() => setSel(p)}>Details</button></div></div>)}
        </div></div></section>

        <section id="education"><div className="wrap"><h2>Education and certifications</h2><div className="cards">
          <div className="card"><h3>B.Tech, Computer Science & Engineering</h3><p className="mute">AI/ML Specialization · 2020 – 2024</p><p>The NorthCap University, Gurugram. CGPA: 7.10</p></div>
          <div className="card"><h3>School</h3><p>12th (Science), Kenbridge School, Kota, 2019 – 2020</p><p>10th, D.A.V. Public School, Faridabad, 2017 – 2018</p></div>
          <div className="card"><h3>Certifications</h3>
            <p><Ext href={LINKS.aws} cls="">AWS Machine Learning Foundations</Ext>, Amazon Web Services</p>
            <p><Ext href={LINKS.ibm} cls="">Data Analysis with Python</Ext>, IBM / Coursera</p></div>
        </div></div></section>

        <section id="coding"><div className="wrap"><h2>Code and coding profiles</h2><div className="cards">
          <div className="card"><h3>GitHub</h3><p>Source for my projects, including DhobiG and the lane detection system.</p><Ext href={LINKS.github}>github.com/RishZone</Ext></div>
          <div className="card"><h3>LeetCode</h3><p>Data structures and algorithm practice.</p><Ext href={LINKS.leetcode}>leetcode.com/u/RishabhOnline</Ext></div>
        </div></div></section>

        <section id="contact"><div className="wrap"><h2>Let’s work together</h2>
          <p>I’m looking for roles where I can build AI-powered products and backend systems. Call, email or message me on LinkedIn.</p>
          <div className="row"><a className="btn p" href={`tel:${LINKS.phoneTel}`}>Call {LINKS.phone}</a><a className="btn" href={`mailto:${LINKS.email}`}>{LINKS.email}</a></div>
          <div className="soc"><Ext href={LINKS.linkedin}>LinkedIn</Ext><Ext href={LINKS.github}>GitHub</Ext><Ext href={LINKS.leetcode}>LeetCode</Ext><Ext href={LINKS.x}>X / Twitter</Ext></div>
        </div></section>
      </main>
      <footer><div className="wrap">© 2026 Rishabh Chaudhary · Faridabad, Haryana, India</div></footer>
      <dialog ref={dlg} onClose={() => setSel(null)} onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        {sel && <><h3 style={{ fontSize: 26, marginBottom: 8 }}>{sel.n}</h3><p className="mute">{sel.t}</p><p>{sel.d}</p>
          <ul>{sel.f.map((x) => <li key={x}>{x}</li>)}</ul><div className="row"><ProjectLinks p={sel} /></div></>}
        <div className="row"><button className="btn" onClick={() => dlg.current?.close()}>Close</button></div>
      </dialog>
    </>
  );
}
