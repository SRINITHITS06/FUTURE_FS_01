import React, { useState } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Braces,
  Layers3, GraduationCap, ExternalLink, Sparkles, ChevronRight,
  Sun, Moon, Palette, Globe, Terminal, Database, Cpu, PenTool,
  ChevronDown, CheckCircle2
} from "lucide-react";

const skills = [
  { name: "HTML", group: "Frontend", icon: Globe, mark: "01" },
  { name: "CSS", group: "Frontend", icon: Palette, mark: "02" },
  { name: "JavaScript", group: "Frontend", icon: Braces, mark: "03" },
  { name: "Node.js", group: "Backend", icon: Database, mark: "04" },
  { name: "C", group: "Programming", icon: Terminal, mark: "05" },
  { name: "C++", group: "Programming", icon: Cpu, mark: "06" },
  { name: "Python", group: "Programming", icon: Code2, mark: "07" },
  { name: "Java", group: "Programming", icon: Braces, mark: "08" },
  { name: "CAD Design", group: "Design", icon: PenTool, mark: "09" },
];

const projects = [
  {
    number: "01",
    name: "ProjectMate",
    category: "Team collaboration platform",
    description: "A student collaboration concept designed to help learners find teammates, form project groups, send invitations and organize tasks.",
    tags: ["Web Development", "Team Matching", "Task Management"],
    note: "Add your live demo and repository links when available.",
    detail: "The concept focuses on making student project collaboration easier by bringing teammate discovery, team formation and task organization into one place."
  },
  {
    number: "02",
    name: "CommerceIQ AI",
    category: "AI-powered e-commerce",
    description: "A shopping platform concept with product browsing, analytics, separate buyer and seller dashboards, cart, login and registration, plus a floating assistant interface.",
    tags: ["E-commerce", "Analytics", "Buyer & Seller"],
    note: "AI assistant capabilities can be described more specifically after confirmation.",
    detail: "The interface brings together a storefront, buyer and seller views, product discovery and an analytics-focused dashboard experience."
  },
  {
    number: "03",
    name: "Personal Professional Portfolio",
    category: "Personal website",
    description: "A responsive portfolio website presenting profile information, technical skills, selected projects and contact links.",
    tags: ["React", "CSS", "Responsive Design"],
    note: "This portfolio is the project currently being built.",
    detail: "This website is being developed as a central place to present academic background, technical interests and selected work."
  },
  {
    number: "04",
    name: "Client Lead Management System",
    category: "Full-stack web application",
    description: "A full-stack project focused on managing client leads. Add the exact workflow and modules here before publishing.",
    tags: ["Full Stack", "Client Management"],
    note: "Project functionality details to be added.",
    detail: "The project description can be expanded once its confirmed modules and workflow are supplied."
  },
  {
    number: "05",
    name: "Business Management Website",
    category: "Full-stack web application",
    description: "A full-stack business management project. Add the specific business operations and features supported by the website.",
    tags: ["Full Stack", "Business Management"],
    note: "Project functionality details to be added.",
    detail: "Add the business processes and features this website actually supports before publishing a detailed case study."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);

  const closeMenu = () => setMenuOpen(false);
  const updateForm = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const sendMessage = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText("YOUR_EMAIL@example.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={darkMode ? "portfolio theme-dark" : "portfolio theme-light"}>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>S<span>.</span></a>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} title={darkMode ? "Light mode" : "Dark mode"}>
            {darkMode ? <Sun size={17}/> : <Moon size={17}/>}
            <span>{darkMode ? "Light" : "Dark"} mode</span>
          </button>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Education", "Contact"].map(item =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> ASPIRING FULL STACK WEB DEVELOPER</div>
            <h1 className="hero-title">Building ideas<br/>into <em>digital</em><br/>experiences<span className="period">.</span></h1>
            <p className="hero-intro">I'm <strong>Srinithi T S</strong>, an Information Technology student and aspiring full-stack developer who enjoys creating useful, thoughtful web experiences.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#about">More about me <ChevronRight size={16}/></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/SRINITHITS06" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href="https://www.linkedin.com/in/srinithi-ts-6841973a4" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Animated portfolio initials graphic">
            <div className="hero-glow"/>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="hero-card">
              <div className="card-top"><span>PORTFOLIO / 2026</span><Sparkles size={17}/></div>
              <div className="monogram">S<span>T</span></div>
              <div className="card-bottom"><span>SRINITHI T S</span><span>IT • DEVELOPER</span></div>
            </div>
            <div className="floating-chip chip-one"><Code2 size={16}/> Build</div>
            <div className="floating-chip chip-two"><Layers3 size={16}/> Create</div>
            <div className="floating-chip chip-three"><Sparkles size={15}/> Imagine</div>
            <div className="hero-index">01 / 05</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-label"><span>01</span> / ABOUT ME</div>
          <div className="about-grid">
            <h2>A curious mind,<br/><em>building for the web.</em></h2>
            <div className="about-content">
              <p className="large-copy">I’m an Information Technology student at <strong>SRM Institute of Science and Technology</strong>, currently in my second year.</p>
              <p>I’m interested in full-stack web development and enjoy learning how different technologies come together to solve practical problems. Through academic and personal projects, I’ve explored web interfaces, application workflows and programming fundamentals.</p>
              <a className="inline-link" href="#education">Explore my education <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-label"><span>02</span> / TOOLKIT</div>
          <div className="section-heading">
            <h2>Skills & <em>technologies</em></h2>
            <p>A visual snapshot of the tools and technologies I’ve been learning and working with.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => {
              const SkillIcon = skill.icon;
              return (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-card-top"><span className="skill-index">{skill.mark}</span><span className="skill-icon"><SkillIcon size={20}/></span></div>
                  <strong>{skill.name}</strong>
                  <div className="skill-card-bottom"><span className="skill-group">{skill.group}</span><span className="skill-dots"><i/><i/><i/></span></div>
                </div>
              );
            })}
          </div>
          <p className="skills-footnote">Skill indicators are grouped by area, not proficiency scores.</p>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-label"><span>03</span> / SELECTED WORK</div>
          <div className="section-heading projects-heading">
            <h2>Things I’ve <em>worked on.</em></h2>
            <p>Explore each project to see a little more about its focus.</p>
          </div>
          <div className="project-grid">
            {projects.map(project => {
              const isExpanded = expandedProject === project.number;
              return (
                <article className={isExpanded ? "project-card project-expanded" : "project-card"} key={project.number}>
                  <div className="project-card-top"><span className="project-number">{project.number} / 05</span><span className="project-category">{project.category}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                  {isExpanded && <div className="project-detail"><strong>Project focus</strong><p>{project.detail}</p><small>{project.note}</small></div>}
                  <button className="project-expand" onClick={() => setExpandedProject(isExpanded ? null : project.number)} aria-expanded={isExpanded}>
                    {isExpanded ? "Show less" : "Explore project"} {isExpanded ? <ChevronDown className="rotate-up" size={16}/> : <ArrowUpRight size={17}/>}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="education section-wrap" id="education">
          <div className="section-label"><span>04</span> / EDUCATION</div>
          <div className="section-heading">
            <h2>Learning is a <em>journey.</em></h2>
            <p>My current academic journey and area of study.</p>
          </div>
          <div className="timeline">
            <div className="timeline-line"/>
            <div className="timeline-item">
              <div className="timeline-marker"><GraduationCap size={19}/></div>
              <div className="timeline-content">
                <span className="timeline-status"><i/> CURRENTLY PURSUING</span>
                <h3>B.Tech in Information Technology</h3>
                <h4>SRM Institute of Science and Technology</h4>
                <p>Second-year student exploring software development, programming and practical technology projects.</p>
                <span className="timeline-meta">Undergraduate · Information Technology</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="section-label"><span>05</span> / GET IN TOUCH</div>
          <div className="contact-grid">
            <div>
              <h2>Have an idea?<br/><em>Let’s connect.</em></h2>
              <p className="contact-intro">Interested in collaborating, discussing a project or connecting about technology? Send me a message.</p>
              <button className="contact-email" type="button" onClick={copyEmail}>YOUR_EMAIL@example.com <span>{copied ? <CheckCircle2 size={16}/> : <Mail size={16}/>}</span></button>
              <span className="copy-feedback">{copied ? "Email copied" : "Replace the placeholder with your email address"}</span>
              <div className="contact-socials">
                <a href="https://github.com/SRINITHITS06" target="_blank" rel="noreferrer">GitHub <ExternalLink size={14}/></a>
                <a href="https://www.linkedin.com/in/srinithi-ts-6841973a4" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14}/></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" required/></label>
              <label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required/></label>
              <label>Message<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell me a little about it..." rows="4" required/></label>
              <button className="button button-dark" type="submit">Prepare email <ArrowUpRight size={17}/></button>
              <span className="form-hint">Opens your default email app. Add your email address in the source code first.</span>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">S<span>.</span></a>
        <span>© {new Date().getFullYear()} Srinithi T S. Built with care.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
