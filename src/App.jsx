import { useState } from "react";
import profileImg from "./assets/profile.jpg";

const skills = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    items: ["React.js", "TailwindCSS", "Responsive Design"],
  },
  {
    category: "Backend & Database",
    items: ["Node.js", "Express.js", "REST APIs", "MySQL", "MongoDB"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Cloudinary"],
  },
];

const projects = [
  {
    title: "FreshMart - E-Commerce App",
    description:
      "Full-stack grocery e-commerce platform with category browsing, shopping cart, and a full CRUD admin panel backed by Express REST APIs, MongoDB, and Cloudinary.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
    link: "https://github.com/saritavishwakarma2004",
  },
  {
    title: "Financial Literacy Website",
    description:
      "Responsive academic group project designed to promote financial awareness among rural communities and young users using clean HTML, CSS, and JavaScript.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    link: "https://github.com/saritavishwakarma2004",
  },
  {
    title: "More Projects on GitHub",
    description:
      "Explore my other frontend, full-stack, and academic repositories actively updated on my GitHub profile.",
    tech: ["React", "JavaScript", "Full Stack"],
    link: "https://github.com/saritavishwakarma2004",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          Sarita<span>.dev</span>
        </div>
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          ☰
        </button>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div>
          <span className="badge">Full Stack Developer Intern</span>
          <h1>
            Hi, I&apos;m <span className="gradient-text">Sarita Vishwakarma</span>
          </h1>
          <h2>MERN Stack Developer | B.Tech CSE Student</h2>
          <p>
            Motivated developer from Sagar, Madhya Pradesh, passionate about
            building responsive, modern, and user-friendly web applications with
            React.js, JavaScript, TypeScript, and Express.js.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary">View Projects</a>
            <a
              href="https://github.com/saritavishwakarma2004"
              target="_blank"
              rel="noreferrer"
              className="btn outline"
            >
              GitHub Profile
            </a>
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="image-ring">
            <img src={profileImg} alt="Sarita Vishwakarma" />
          </div>
        </div>
      </section>

      {/* About & Education */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="section-sub">Education, background & certifications</p>
        <div className="about-grid">
          <div className="glass-card">
            <h3>Education</h3>
            <ul>
              <li>
                <strong>B.Tech, Computer Science</strong> (2022–2026)
                <br />RGPV, Bhopal, MP — CGPA: 7.5
              </li>
              <li>
                <strong>12th (PCM)</strong> (2021–2022)
                <br />Govt. Girls Higher Secondary School, Sagar — 73%
              </li>
            </ul>
          </div>
          <div className="glass-card">
            <h3>Certifications & Training</h3>
            <ul>
              <li>• Web Development — Smart Tech</li>
              <li>• Soft Skills & Personality Development Workshop</li>
              <li>• Core Concepts: OOP, Java Collections, JSON & API Integration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-sub">Technologies I work with</p>
        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="glass-card">
              <h3>{group.category}</h3>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2 className="section-title">My Projects</h2>
        <p className="section-sub">Selected work & GitHub repositories</p>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="glass-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.tech.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact Me</h2>
        <p className="section-sub">Let&apos;s connect and build something great</p>
        <div className="contact-wrap">
          <div className="glass-card">
            <h3>Get in Touch</h3>
            <ul>
              <li><strong>Location:</strong> Sagar, Madhya Pradesh, India</li>
              <li><strong>Phone:</strong> +91-9753550046</li>
              <li><strong>Email:</strong> sarita.vishma2004@gmail.com</li>
              <li>
                <strong>GitHub:</strong>{" "}
                <a
                  href="https://github.com/saritavishwakarma2004"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#f5b942" }}
                >
                  saritavishwakarma2004
                </a>
              </li>
            </ul>
          </div>

          <form className="glass-card contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
            <button type="submit" className="btn primary">Send Message</button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>
      </section>

      <footer className="footer">
        © 2026 Sarita Vishwakarma | Auspify Technologies Internship — Task 1
      </footer>
    </>
  );
}