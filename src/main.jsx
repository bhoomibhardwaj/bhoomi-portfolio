import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Sparkles, Code2, BrainCircuit, Layers3, ExternalLink, GraduationCap, Award, MapPin, Terminal, Cpu, Globe2 } from 'lucide-react';
import './styles.css';

const projects = [
  { n:'01', title:'SpeakUp AI', type:'Interview Practice Platform', desc:'A responsive practice environment helping candidates prepare for interviews and strengthen English communication through structured mock sessions and actionable feedback.', tech:['React.js','JavaScript','CSS','Local Storage'], points:['Interactive mock interview interface','Question selection and answer submission','Rule-based feedback on length, sentence structure and keywords','Practice history and dynamic dashboard statistics'], visual:'speak', accent:'violet' },
  { n:'02', title:'Zero Trace', type:'Secure Data Wiping System', desc:'A security utility built to securely wipe files using established multi-pass overwrite approaches, with validation across common file systems.', tech:['Python','Flask','File Systems'], points:['Gutmann and DoD 5220.22-M algorithms','Multi-pass overwrite validation','NTFS and FAT32 support','30% faster wiping compared with standard Python file-handling methods'], visual:'zero', accent:'gold' },
  { n:'03', title:'AKTU AI Search Engine', type:'Hackathon Project', desc:'A contextual search engine for academic documents that applies natural language processing to interpret user intent and improve retrieval relevance.', tech:['NLP','AI','Search'], points:['Context-aware academic document retrieval','NLP-based user intent interpretation','40% faster retrieval speed','15% improvement in search-result relevance'], visual:'search', accent:'blue' },
  { n:'04', title:'Skill Sprint', type:'AI Career Coach', desc:'A career roadmap generator that analyzes skill sets and recommends potential career paths, supported by adaptive learning milestones.', tech:['AI','Career Guidance','Adaptive Learning'], points:['Skill-set analysis and career recommendations','Top five career path suggestions','Adaptive learning algorithm','Real-time milestone updates; reported 90% accuracy'], visual:'career', accent:'pink' },
  { n:'05', title:'From Skills to Careers', type:'AI NCO Employment Exchange', desc:'A data-driven matching concept aligning candidate profiles with National Career Service (NCO) standards using vector embeddings.', tech:['Vector Embeddings','Matching Engine','AI'], points:['Candidate profile matching','NCO standards alignment','Vector embeddings','Reduced skill-gap identification time by 50%'], visual:'match', accent:'mint' }
];
const skills = [
  ['Programming Languages','Python','Java','JavaScript','SQL'],
  ['Web Technologies','HTML','CSS','React.js','Node.js'],
  ['Frameworks & Libraries','Django','Streamlit'],
  ['Developer Tools','Git','GitHub','VS Code','AWS Academy Cloud Foundations'],
  ['Core Competencies','Full-Stack Development','Database Management']
];
const certs = ['AWS Academy Cloud Foundations','AWS Academy Graduate – Generative AI Foundations','Supercharge Your Career with AI – IIIDE','AI Tools Mastery Workshop – Clapingo'];
const nav = ['About','Skills','Projects','Hackathons','Certifications','Education','Contact'];

function Orbital() {
  return <div className="orbital-scene" aria-hidden="true">
    <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
    <div className="core"><div className="core-inner"><Sparkles size={35}/></div></div>
    <span className="float-chip chip-one"><Code2 size={16}/> React</span>
    <span className="float-chip chip-two"><BrainCircuit size={16}/> AI / ML</span>
    <span className="float-chip chip-three"><Terminal size={16}/> Python</span>
    <span className="float-chip chip-four"><Layers3 size={16}/> Full-stack</span>
    <i className="particle p1"/><i className="particle p2"/><i className="particle p3"/><i className="particle p4"/>
  </div>
}
function App(){
  const [menu,setMenu]=useState(false), [active,setActive]=useState('Home'), [selected,setSelected]=useState(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0,1], [0,1]);
  useEffect(()=>{
    const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-35% 0px -55% 0px'});
    document.querySelectorAll('section[id]').forEach(s=>obs.observe(s));
    return ()=>obs.disconnect();
  },[]);
  const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
  return <>
    <motion.div className="progress" style={{scaleX}}/>
    <header className="nav-wrap">
      <a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}><span className="brand-mark">B.</span><span>BHOOMI<span className="brand-light"> BHARDWAJ</span></span></a>
      <nav className={menu?'nav-links open':'nav-links'}>{nav.map(x=><a key={x} className={active.toLowerCase()===x.toLowerCase()?'active':''} href={'#'+x.toLowerCase()} onClick={e=>{e.preventDefault();go(x.toLowerCase())}}>{x}</a>)}</nav>
      <a className="nav-cta" href="mailto:bhoomiibhardwajj@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
      <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-glow"></div>
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.15}}><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</motion.div>
          <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.25}}>Crafting digital<br/><em>experiences</em> with<br/>purpose<span className="gold-dot">.</span></motion.h1>
          <motion.p className="hero-intro" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.45}}>Hi, I'm <strong>Bhoomi Bhardwaj</strong> — a Full-Stack Developer, AI enthusiast and problem solver turning thoughtful ideas into useful digital products.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.6}}>
            <button className="btn btn-primary" onClick={()=>go('projects')}>Explore my work <ArrowUpRight size={17}/></button>
            <a className="btn btn-ghost" href="/Bhoomi_Bhardwaj_Resume.pdf" download><Download size={16}/> Download resume</a>
          </motion.div>
          <div className="hero-meta"><span><MapPin size={14}/> Delhi, India</span><span className="meta-line"></span><span>B.Tech IT · 2023—2027</span></div>
        </div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.3}}><Orbital/><div className="art-caption"><span>01 / CREATIVE ENGINEERING</span><span>Curiosity → Creation</span></div></motion.div>
        <button className="scroll-cue" onClick={()=>go('about')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
      </section>

      <section className="section-shell about-section" id="about">
        <div className="section-heading"><span className="section-kicker">01 — A LITTLE INTRO</span><h2>Curious mind.<br/><em>Builder's mindset.</em></h2></div>
        <div className="about-grid">
          <div className="about-text"><p className="lead">I enjoy the space where technology meets creativity.</p><p>I'm a B.Tech Information Technology student at Inderprastha Engineering College, passionate about full-stack development, artificial intelligence, and building meaningful technology solutions.</p><p>From crafting responsive interfaces to exploring intelligent systems, I love transforming ideas into interactive digital experiences and solving challenging problems with care.</p><div className="signature">Bhoomi <span>✳</span></div></div>
          <div className="stats-grid"><div className="stat-card"><span className="stat-icon"><GraduationCap/></span><strong>2023—27</strong><small>B.Tech · Information Technology</small></div><div className="stat-card"><span className="stat-icon"><Award/></span><strong>7.85</strong><small>Current CGPA</small></div><div className="stat-card"><span className="stat-icon"><Code2/></span><strong>05</strong><small>Featured projects</small></div><div className="stat-card"><span className="stat-icon"><BrainCircuit/></span><strong>AI + Web</strong><small>Areas of exploration</small></div></div>
        </div>
      </section>

      <section className="section-shell skills-section" id="skills">
        <div className="section-heading"><span className="section-kicker">02 — MY TOOLKIT</span><h2>Tools I use to<br/><em>make things happen.</em></h2><p className="heading-note">A growing toolkit for building, experimenting and shipping ideas.</p></div>
        <div className="skills-grid">{skills.map((group,i)=><motion.div className="skill-card glass" key={group[0]} whileHover={{y:-7,rotateX:2}} transition={{type:'spring',stiffness:240}}><div className="skill-number">0{i+1}</div><h3>{group[0]}</h3><div className="skill-tags">{group.slice(1).map(s=><span key={s}>{s}</span>)}</div><div className="skill-orbit">{['✳','⌘','◈','✦','⌬'][i]}</div></motion.div>)}</div>
      </section>

      <section className="section-shell projects-section" id="projects">
        <div className="section-heading heading-row"><div><span className="section-kicker">03 — SELECTED WORK</span><h2>Ideas turned into<br/><em>real things.</em></h2></div><p className="heading-note">A selection of projects built around practical problems, thoughtful engineering and experimentation.</p></div>
        <div className="projects-grid">{projects.map((p,i)=><motion.article className={`project-card ${p.accent}`} key={p.n} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.06}} onClick={()=>setSelected(p)}>
          <div className={`project-visual ${p.visual}`}><span className="visual-index">{p.n} / PROJECT</span><div className="visual-art">{p.visual==='speak'?<><div className="speech-window"><div className="window-top"><i/><i/><i/></div><div className="wave-lines"><b/><b/><b/><b/><b/></div><div className="answer-line"/><div className="answer-line short"/></div><div className="mini-orb">✦</div></>:p.visual==='zero'?<><div className="shield"><div className="shield-inner">✓</div></div><div className="scan-ring"/></>:p.visual==='search'?<><div className="search-lens"><div/></div><div className="search-pills"><i/><i/><i/></div></>:p.visual==='career'?<><div className="career-node n-a">AI</div><div className="career-node n-b">SKILLS</div><div className="career-node n-c">GOALS</div><div className="career-path"/></>:<><div className="match-circle">↗</div><div className="match-bars"><i/><i/><i/></div></>}</div><span className="visual-type">{p.type}</span></div>
          <div className="project-info"><div className="project-title-row"><div><span className="project-type">{p.type}</span><h3>{p.title}</h3></div><button className="round-arrow" aria-label={'View '+p.title}><ArrowUpRight/></button></div><p>{p.desc}</p><div className="project-tech">{p.tech.map(t=><span key={t}>{t}</span>)}</div></div>
        </motion.article>)}</div>
      </section>

      <section className="section-shell hack-section" id="hackathons">
        <div className="section-heading"><span className="section-kicker">04 — BUILDING IN SPRINTS</span><h2>Hackathons &<br/><em>experiments.</em></h2></div>
        <div className="timeline">
          {[['AKTU AI Search Engine','Contextual academic search with NLP-based intent understanding.','40% faster retrieval · 15% better relevance'],['Skill Sprint – AI Career Coach','Career roadmap generation from skill-set analysis, with adaptive learning milestones.','Top 5 career paths · Reported 90% accuracy'],['From Skills to Careers – AI NCO Employment Exchange','Candidate matching aligned with NCO standards using vector embeddings.','50% less skill-gap identification time']].map((x,i)=><div className="timeline-item" key={x[0]}><div className="timeline-marker">{String(i+1).padStart(2,'0')}</div><div className="timeline-content"><span>HACKATHON PROJECT 0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p><strong>{x[2]}</strong></div></div>)}
        </div>
      </section>

      <section className="section-shell cert-section" id="certifications">
        <div className="section-heading"><span className="section-kicker">05 — LEARNING NEVER STOPS</span><h2>Credentials &<br/><em>curiosity.</em></h2></div>
        <div className="cert-grid">{certs.map((c,i)=><div className="cert-card glass" key={c}><div className="cert-top"><span>0{i+1}</span><Award size={21}/></div><h3>{c}</h3><span className="cert-label">CERTIFICATION / WORKSHOP</span><div className="cert-watermark">✳</div></div>)}</div>
      </section>

      <section className="section-shell education-section" id="education">
        <div className="section-heading"><span className="section-kicker">06 — THE FOUNDATION</span><h2>Learning by<br/><em>doing.</em></h2></div>
        <div className="education-card glass"><div className="edu-icon"><GraduationCap size={30}/></div><div className="edu-main"><span className="section-kicker">2023 — 2027</span><h3>Inderprastha Engineering College</h3><p>Bachelor of Technology · Information Technology</p></div><div className="edu-score"><strong>7.85</strong><span>CURRENT CGPA</span></div></div>
      </section>

      <section className="section-shell contact-section" id="contact">
        <div className="contact-orb"></div><span className="section-kicker">07 — YOUR TURN</span><h2>Have an idea?<br/><em>Let's build it.</em></h2><p className="contact-copy">I'm always interested in thoughtful conversations, new challenges and opportunities to create something meaningful.</p>
        <a className="contact-mail" href="mailto:bhoomiibhardwajj@gmail.com">bhoomiibhardwajj@gmail.com <ArrowUpRight/></a>
        <div className="contact-bottom"><span><MapPin size={14}/> Delhi, India</span><div className="social-links"><a href="mailto:bhoomiibhardwajj@gmail.com" aria-label="Email"><Mail/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a></div><span>© 2026 BHOOMI BHARDWAJ</span></div>
      </section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">B.</span><span>BHOOMI<span className="brand-light"> BHARDWAJ</span></span></a><span>Designed with intention. Built with curiosity.</span><button onClick={()=>go('home')}>BACK TO TOP ↑</button></footer>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><motion.div className="project-modal glass" initial={{opacity:0,scale:.94,y:20}} animate={{opacity:1,scale:1,y:0}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><span className="section-kicker">{selected.n} — PROJECT DETAILS</span><h2>{selected.title}</h2><p>{selected.desc}</p><h4>Highlights</h4><ul>{selected.points.map(x=><li key={x}>{x}</li>)}</ul><div className="project-tech">{selected.tech.map(t=><span key={t}>{t}</span>)}</div><small>Project links can be added when public repositories or demos are available.</small></motion.div></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
