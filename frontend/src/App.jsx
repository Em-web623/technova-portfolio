import "./App.css";
import hero from "./assets/hero.png";
import Contact from "./components/Contact";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
const capabilities = [
  {
    title: "Web Development",
    body: "Modern, fast, and responsive websites built with React and Node.js.",
  },
  {
    title: "Mobile Apps",
    body: "Cross-platform mobile applications for Android and iOS.",
  },
  {
    title: "AI Integration",
    body: "AI-powered tools integrated into real business workflows.",
  },
];

const work = [
  {
    year: "2026",
    name: "TechCommerce",
    tag: "E-commerce Platform",
  },
  {
    year: "2025",
    name: "HealthCare Pro",
    tag: "Hospital Management System",
  },
  {
    year: "2025",
    name: "EduTrack",
    tag: "Learning Dashboard",
  },
];

const team = [
  {
    name: "Ali Khan",
    role: "Frontend Developer",
  },
  {
    name: "Sara Malik",
    role: "UI / UX Designer",
  },
  {
    name: "Ahmed Raza",
    role: "Backend Developer",
  },
];

const process = [
  {
    num: "01",
    title: "Planning",
    body: "Understand the client requirements and define project goals.",
  },
  {
    num: "02",
    title: "Design",
    body: "Create wireframes and modern user interfaces.",
  },
  {
    num: "03",
    title: "Development",
    body: "Build scalable and production-ready applications.",
  },
  {
    num: "04",
    title: "Deployment",
    body: "Launch and maintain the application.",
  },
];

 function HomePage() {
  return (
    <div className="tn">
      {/* Navbar */}

      <nav className="tn-nav">
        <div className="tn-wrap tn-nav-inner">
          <div className="tn-logo">
            <span className="tn-logo-dot"></span>
            TechNova
          </div>

          <div className="tn-nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#team">Team</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </div>

          <a className="tn-nav-cta" href="#contact">
            Start a project
          </a>
        </div>
      </nav>

      {/* Hero */}

      <header className="tn-wrap tn-hero" id="home">
        <div>
          <div className="tn-eyebrow">TECH COMPANY / EST. 2026</div>

          <h1>
            We build <em>modern software</em> for the future.
          </h1>

          <p className="tn-lead">
            TechNova designs and develops websites, mobile apps, and
            AI-powered solutions for businesses around the world.
          </p>

          <div className="tn-hero-actions">
            <a className="tn-btn-primary" href="#projects">
              View Projects
            </a>

            <a className="tn-btn-ghost" href="#contact">
              Contact Us
            </a>
          </div>
        </div>

        <img src={hero} alt="TechNova" className="hero-image" />
      </header>

      {/* Services */}

      <section className="tn-section" id="services">
        <div className="tn-wrap">
          <div className="tn-section-head">
            <h2>Our Services</h2>

            <p>
              We provide complete software solutions for startups and
              companies.
            </p>
          </div>

          <div className="tn-cap-grid">
            {capabilities.map((item, index) => (
              <div className="tn-cap-card" key={index}>
                <span className="tn-cap-index">0{index + 1}</span>

                <h3>{item.title}</h3>

                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}

      <section className="tn-section" id="projects">
        <div className="tn-wrap">
          <div className="tn-section-head">
            <h2>Projects</h2>

            <p>Some projects that our team has developed.</p>
          </div>

          <div className="tn-work-list">
            {work.map((project) => (
              <a href="#" className="tn-work-item" key={project.name}>
                <span className="tn-work-year">{project.year}</span>

                <span className="tn-work-name">{project.name}</span>

                <span className="tn-work-tag">{project.tag}</span>

                <span className="tn-work-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}

      <section className="tn-section" id="team">
        <div className="tn-wrap">
          <div className="tn-section-head">
            <h2>Our Team</h2>

            <p>A talented team of developers and designers.</p>
          </div>

          <div className="tn-cap-grid">
            {team.map((member) => (
              <div className="tn-cap-card" key={member.name}>
                <h3>{member.name}</h3>

                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}

      <section className="tn-section" id="process">
        <div className="tn-wrap">
          <div className="tn-section-head">
            <h2>How We Work</h2>

            <p>Our workflow from idea to deployment.</p>
          </div>

          <div className="tn-process">
            {process.map((step) => (
              <div className="tn-process-step" key={step.num}>
                <span className="tn-process-num">{step.num}</span>

                <h4>{step.title}</h4>

                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Start Project */}

      <section className="tn-section" id="project">
        <div className="tn-wrap">
          <div className="tn-section-head">
            <h2>Start Your Project</h2>

            <p>
              Share your project idea with us and let's build something
              amazing together.
            </p>
          </div>

          <div className="tn-cap-grid">
            <div className="tn-cap-card">
              <h3> Website Development</h3>

              <p>
                Professional company websites, portfolios, and web
                applications.
              </p>
            </div>

            <div className="tn-cap-card">
              <h3> Mobile Applications</h3>

              <p>
                Android and iOS apps designed for modern businesses.
              </p>
            </div>

            <div className="tn-cap-card">
              <h3> AI Solutions</h3>

              <p>
                AI-powered tools and automation for your workflows.
              </p>
            </div>
          </div>

          <div className="project-box">
            <h3>Ready to start?</h3>

            <p>
              Fill out the contact form below and our team will contact
              you.
            </p>

            <a className="tn-nav-cta" href="#contact">
              Contact Our Team
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}

      <section className="tn-cta" id="contact">
        <div className="tn-wrap">
          <Contact />
        </div>
      </section>

      {/* Footer */}

      <footer className="tn-footer">
        <div
          className="tn-wrap tn-nav-inner"
          style={{ padding: 0 }}
        >
          <span>© 2026 TechNova</span>

          <span>Built with React</span>
        </div>
      </footer>
    </div>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

