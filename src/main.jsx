import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Instagram,
  Download,
  Sparkles,
  GraduationCap,
  Users,
  Code2,
  Palette,
  FileBadge,
  Heart,
  MoveUpRight,
} from 'lucide-react';
import './style.css';
import zahraPhoto from './images/zahra.png';

const BASE_URL = import.meta.env.BASE_URL;

/* =========================
   PORTFOLIO DATA
========================= */

const projects = [
  {
    id: '01',
    title: 'Mobile Health App Redesign',
    category: 'UI/UX Design',
    desc: 'Redesigning a mobile health application experience by exploring user needs, identifying usability issues, and improving the overall interface and user flow.',
    tags: ['UI/UX', 'Design Thinking', 'User Research', 'SUS'],
    color: 'health',
    visual: 'health-ui',
    year: '2026',
    featured: true,
  },
  {
    id: '02',
    title: 'Personal Blog Website',
    category: 'Web Development',
    desc: 'A personal blog website built with Laravel, exploring content presentation, page structure, and basic CRUD functionality.',
    tags: ['Laravel', 'PHP', 'CRUD', 'Web'],
    color: 'blog',
    visual: 'blog-ui',
    year: '2025',
    featured: false,
  },
  {
    id: '03',
    title: 'To-Do List Website',
    category: 'Web Development',
    desc: 'A simple task management website designed to help users organize daily activities and keep track of their tasks.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: 'todo',
    visual: 'todo-ui',
    year: '2025',
    featured: false,
  },
  {
    id: '04',
    title: 'Sales Website',
    category: 'Web Development',
    desc: 'A website concept for presenting products and creating a simple, intuitive browsing experience.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: 'shop',
    visual: 'shop-ui',
    year: '2025',
    featured: false,
  },
];

const education = [
  {
    degree: 'Bachelor of Informatics',
    institution: 'UIN Sultan Maulana Hasanuddin Banten',
    period: '2023 — Present',
    description:
      'Exploring information technology, programming, software development, and digital solutions.',
    icon: Code2,
  },
  {
    degree: 'Bachelor of Law',
    institution: 'Universitas Pamulang',
    period: '2023 — Present',
    description:
      'Studying legal principles, legal reasoning, and the foundations of law.',
    icon: GraduationCap,
  },
];

const experiences = [
  {
    role: 'Research Intern — MBKM Program',
    company: 'BRIN — Research Center for Data Science and Information',
    division: 'Human-Computer Interaction (HCI)',
    location: 'KST B.J. Habibie, Serpong, Indonesia',
    period: 'February — July 2026',
    topic: 'Mobile Health Application Interface Redesign',
  },
];

const organizations = [
  {
    organization: 'Faculty Student Executive Board (DEMA F-Sains)',
    role: 'Member — Communications and Information Division',
    period: 'Student Organization',
    description:
      'Contributed as a member of the Communications and Information Division.',
  },
  {
    organization: 'Faculty Student Senate (SEMA F-Sains)',
    role: 'Member — Communications and Information Division',
    period: 'Student Organization',
    description:
      'Participated in student senate activities as part of the Communications and Information Division.',
  },
];

const certificateGroups = [
  {
    id: 'informatics',
    title: 'Informatics & Technology',
    subtitle: 'Courses, training & technology learning',
    certificates: [
      {
        title: 'Dicoding Certificate',
        issuer: 'Dicoding Indonesia',
        description: 'Certificate of learning and skill development through Dicoding.',
        file: `${BASE_URL}certificates/sertifikat-dicoding.pdf`,
        type: 'COURSE',
      },
      {
        title: 'Body Language Training',
        issuer: 'BRIN',
        description: 'Training on body language and communication.',
        file: `${BASE_URL}certificates/Pelatihan-bahasa-tubuh-BRIN.pdf`,
        type: 'TRAINING',
      },
      {
        title: 'Scientific Poster Creation Training',
        issuer: 'BRIN',
        description: 'Training on creating and presenting scientific posters.',
        file: `${BASE_URL}certificates/pelatihan-membuat-poster-ilmiah.pdf`,
        type: 'TRAINING',
      },
      {
        title: 'Presentation Technique Training',
        issuer: 'BRIN',
        description: 'Training to develop presentation skills and techniques.',
        file: `${BASE_URL}certificates/pelatihan-teknik-presentasi-BRIN.pdf`,
        type: 'TRAINING',
      },
    ],
  },
  {
    id: 'law',
    title: 'Law & Legal Studies',
    subtitle: 'Seminars, legal learning & judicial practice',
    certificates: [
      {
        title: 'Court Proceedings Practice',
        issuer: 'Legal Practice / Court',
        description: 'Certificate related to practice in district court proceedings.',
        file: `${BASE_URL}certificates/praktik-acara-pengadilan-negeri.pdf`,
        type: 'LEGAL PRACTICE',
      },
      {
        title: 'Cybercrime Seminar',
        issuer: 'Seminar Certificate',
        description: 'Participation in a seminar on cybercrime.',
        file: `${BASE_URL}certificates/seminar-cybercrime.pdf`,
        type: 'SEMINAR',
      },
      {
        title: 'Good Governance ASEAN Seminar',
        issuer: 'Seminar Certificate',
        description: 'Participation in a seminar discussing good governance in ASEAN.',
        file: `${BASE_URL}certificates/seminar-goodgoverasean.pdf`,
        type: 'SEMINAR',
      },
      {
        title: 'Certificate Authenticity Seminar',
        issuer: 'Seminar Certificate',
        description: 'Participation in a seminar related to certificate authenticity.',
        file: `${BASE_URL}certificates/seminar-keabsahansertifikat.pdf`,
        type: 'SEMINAR',
      },
      {
        title: 'National Religious Seminar',
        issuer: 'Seminar Certificate',
        description: 'Participation in a national seminar on religious topics.',
        file: `${BASE_URL}certificates/seminar-nasional-keagamaan.pdf`,
        type: 'SEMINAR',
      },
      {
        title: 'National Seminar',
        issuer: 'Seminar Certificate',
        description: 'Participation in a national seminar.',
        file: `${BASE_URL}certificates/seminar-nasional.pdf`,
        type: 'SEMINAR',
      },
      {
        title: 'Criminal Law Revitalization Seminar',
        issuer: 'Seminar Certificate',
        description: 'Participation in a seminar discussing criminal law revitalization.',
        file: `${BASE_URL}certificates/seminar-revitalisasi-hukum-pidana.pdf`,
        type: 'SEMINAR',
      },
    ],
  },
];

const skillGroups = [
  {
    category: 'UI/UX & Design',
    icon: Palette,
    description: 'Designing user-focused digital experiences.',
    skills: ['Figma', 'UI Design', 'UX Research', 'Design Thinking', 'Prototyping'],
  },
  {
    category: 'Web Development',
    icon: Code2,
    description: 'Building and exploring web interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel'],
  },
  {
    category: 'Programming',
    icon: Code2,
    description: 'Learning programming concepts and logic.',
    skills: ['Java'],
  },
  {
    category: 'Productivity',
    icon: FileBadge,
    description: 'Supporting academic and project workflows.',
    skills: ['Microsoft Word', 'Microsoft Excel'],
  },
];

const socials = [
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/nzaaraa7/',
  },
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/arazizah15',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/zahra-azizah-3373543a6/',
  },
];

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

/* =========================
   REUSABLE COMPONENTS
========================= */

function Eyebrow({ children, number }) {
  return (
    <div className="eyebrow">
      {number && <span className="eyebrow-number">{number}</span>}
      <span>{children}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, number, aside }) {
  return (
    <div className="section-head upgraded-section-head">
      <div className="section-heading-main">
        <Eyebrow number={number}>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>

      {aside && <p className="section-aside">{aside}</p>}
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual ${project.color}`}>
      <div className={`mock ${project.visual}`}>
        {project.visual === 'health-ui' && (
          <div className="health-ui">
            <div className="ui-label">health / dashboard</div>

            <div className="ui-cards">
              <div className="ui-card">
                <span>Heart rate</span>
                <strong>72</strong>
                <small>bpm</small>
                <div className="pulse">〰</div>
              </div>

              <div className="ui-card">
                <span>Daily activity</span>
                <strong>8,420</strong>
                <small>steps</small>
                <div className="mini-bar">
                  <i />
                </div>
              </div>
            </div>

            <div className="ui-card health-bottom">
              <span>Your wellness overview</span>
              <div className="health-line">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
            </div>
          </div>
        )}

        {project.visual === 'blog-ui' && (
          <div className="blog-ui">
            <div className="blog-top">THE JOURNAL</div>
            <div className="blog-heading">Stories &amp; thoughts.</div>
            <div className="blog-image" />
            <div className="blog-lines">
              <i /><i /><i />
            </div>
          </div>
        )}

        {project.visual === 'todo-ui' && (
          <div className="todo-ui">
            <div className="todo-heading">My tasks.</div>
            <small>A little progress every day.</small>
            <div className="todo-items">
              <div className="done">✓ Design exploration</div>
              <div className="done">✓ Review project</div>
              <div>○ Finish assignments</div>
              <div>○ Learn something new</div>
            </div>
          </div>
        )}

        {project.visual === 'shop-ui' && (
          <div className="shop-ui">
            <div className="shop-heading">OBJECTS<br />OF INTEREST.</div>
            <div className="shop-orb" />
            <div className="shop-bottom">
              <span>Collection 01</span>
              <span>Discover →</span>
            </div>
          </div>
        )}
      </div>

      <span className="project-visual-index">{project.id}</span>
    </div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'UI/UX Design') return project.category === 'UI/UX Design';
    if (filter === 'Web Development') return project.category === 'Web Development';
    return true;
  });

  const closeMenu = () => setMenu(false);

  return (
    <>
      {/* NAVIGATION */}
      <header className="nav">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">ZA</span>
          <span className="brand-name">Zahra Azizah</span>
        </a>

        <nav className={`nav-links ${menu ? 'open' : ''}`}>
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-cta" onClick={closeMenu}>
          Let's talk <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          className="menubtn"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          onClick={() => setMenu((current) => !current)}
        >
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* HOME */}
      <section className="hero editorial-hero" id="home">
        <div className="hero-stage">
          <div className="hero-topline">
            <div className="hero-greeting">
              <span className="greeting-dot" />
              <span>HELLO, WORLD! I'M</span>
            </div>
            <span className="hero-edition">PORTFOLIO / 2026</span>
          </div>

          <div className="hero-composition">
            <div className="hero-copy">
              <span className="hero-im">A CREATIVE MIND IN PROGRESS</span>

              <h1 className="hero-name">
                <span className="name-first">Zahra</span>
                <span className="name-last">
                  Azizah<span className="name-period">.</span>
                </span>
              </h1>

              <p className="hero-description">
                Informatics &amp; Law student exploring the intersection of
                <span> design, technology, and human experience.</span>
              </p>

              <div className="hero-actions">
                <a href="#projects" className="hero-discover">
                  Explore my work <ArrowRight size={16} />
                </a>

                <a href={`${BASE_URL}cv-zahra.pdf`} className="hero-cv-link" download>
                  <Download size={15} />
                  Download CV
                </a>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <div className="photo-shape" />

              <div className="photo-frame">
                <img
                  src={zahraPhoto}
                  alt="Portrait of Zahra Azizah"
                  className="hero-photo"
                />
              </div>

              <div className="photo-orbit">
                <Sparkles size={18} />
              </div>

              <div className="photo-sticker">
                <span>Curious</span>
                <span>by nature ✳</span>
              </div>

              <div className="photo-caption">
                <span>DESIGN</span>
                <span>·</span>
                <span>TECH</span>
                <span>·</span>
                <span>PEOPLE</span>
              </div>
            </div>

            <div className="hero-side-note">
              <span>THINK</span>
              <span>—</span>
              <span>CREATE</span>
              <span>—</span>
              <span>LEARN</span>
            </div>
          </div>

          <div className="hero-bottomline">
            <p>Turning curiosity into meaningful digital experiences.</p>

            <a href="#about" className="hero-scroll">
              SCROLL TO EXPLORE <span>↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <SectionHeading
          eyebrow="A little about me"
          number="01"
          title={
            <>
              More than just
              <br />
              <span className="serif">what I study.</span>
            </>
          }
          aside="A curious learner, a creative thinker, and someone who enjoys figuring things out."
        />

        <div className="about-content upgraded-about-content">
          <div className="about-note">
            <span className="note-mark">“</span>
            <p>I believe the best digital experiences begin with understanding people.</p>
          </div>

          <div className="about-text">
            <p>
              I'm an Informatics and Law student with an interest in UI/UX design,
              web development, and human-computer interaction. I enjoy exploring
              how technology, design, and human needs come together to create
              meaningful digital experiences.
            </p>

            <p>
              Through academic projects, organizational activities, and research
              experience, I continue to develop my skills in problem-solving,
              interface design, and understanding how people interact with technology.
            </p>

            <p>
              I'm always curious, open to learning, and excited to turn ideas
              into thoughtful and useful solutions.
            </p>

            <a href="#experience" className="text-link">
              Discover my journey <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section education-section" id="education">
        <SectionHeading
          eyebrow="Academic background"
          number="02"
          title={
            <>
              Learning
              <br />
              <span className="serif">from different worlds.</span>
            </>
          }
          aside="Two academic paths, different perspectives, and a continuous journey of learning."
        />

        <div className="education-list">
          {education.map((item) => {
            const Icon = item.icon;

            return (
              <article className="education-card" key={item.institution}>
                <div className="education-icon">
                  <Icon size={22} />
                </div>

                <div className="education-details">
                  <span className="education-period">{item.period}</span>
                  <h3>{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  <p className="education-description">{item.description}</p>
                </div>

                <span className="education-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </article>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section experience-section" id="experience">
        <SectionHeading
          eyebrow="Where I've been"
          number="03"
          title={
            <>
              Learning through
              <br />
              <span className="serif">real experience.</span>
            </>
          }
          aside="Research, exploration, collaboration, and learning beyond the classroom."
        />

        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-card" key={item.role}>
              <div className="experience-card-top">
                <span className="experience-index">
                  0{index + 1} / EXPERIENCE
                </span>

                <span className="experience-period">{item.period}</span>
              </div>

              <div className="experience-card-body">
                <div className="experience-main">
                  <span className="experience-type">
                    RESEARCH &amp; INTERNSHIP
                  </span>

                  <h3 className="experience-title">{item.role}</h3>

                  <p className="experience-company">{item.company}</p>

                  <p className="experience-location">
                    {item.division} · {item.location}
                  </p>

                  <div className="experience-topic">
                    <span>RESEARCH TOPIC</span>
                    <p>{item.topic}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

            {/* ORGANIZATIONS */}
      <section className="section organization-section" id="organizations">
        <SectionHeading
          eyebrow="Beyond academics"
          number="04"
          title={
            <>
              Growing through
              <br />
              <span className="serif">collaboration.</span>
            </>
          }
          aside="Learning to communicate, contribute, and grow together."
        />

        <div className="organization-grid">
          {organizations.map((item, index) => (
            <article className="organization-card" key={item.organization}>
              <div className="organization-card-top">
                <span className="organization-index">0{index + 1}</span>
                <Users size={20} />
              </div>

              <h3>{item.organization}</h3>
              <p className="organization-role">{item.role}</p>
              <p className="organization-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <SectionHeading
          eyebrow="Things I work with"
          number="05"
          title={
            <>
              A toolkit for
              <br />
              <span className="serif">ideas &amp; exploration.</span>
            </>
          }
          aside="Skills I've been learning, practicing, and building through projects and experiences."
        />

        <div className="skills-content upgraded-skills-content">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <article className="skill-group" key={group.category}>
                <div className="skill-group-head">
                  <div className="skill-icon">
                    <Icon size={21} />
                  </div>

                  <span className="skill-category">0{index + 1}</span>
                </div>

                <h3>{group.category}</h3>
                <p className="skill-description">{group.description}</p>

                <div className="skills">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section work" id="projects">
        <SectionHeading
          eyebrow="Selected work"
          number="06"
          title={
            <>
              Ideas turned
              <br />
              <span className="serif">into projects.</span>
            </>
          }
          aside="A selection of projects from design exploration, research, and web development."
        />

        <div className="projects-toolbar">
          <span className="projects-count">
            {filteredProjects.length} PROJECT
            {filteredProjects.length !== 1 ? 'S' : ''}
          </span>

          <div className="filters">
            {['All', 'UI/UX Design', 'Web Development'].map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? 'active' : ''}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid upgraded-project-grid">
          {filteredProjects.map((project) => (
            <article className="project" key={project.id}>
              <ProjectVisual project={project} />

              <div className="project-info">
                <div className="project-info-top">
                  <span className="project-num">{project.id}</span>
                  <span className="project-category">{project.category}</span>
                  <span className="project-year">{project.year}</span>
                  <span className="project-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.desc}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom-note">
          <Sparkles size={16} />
          <p>
            Every project is an opportunity to experiment, learn, and improve.
          </p>
        </div>
      </section>

      {/* CERTIFICATES */}
<section className="section certificate-section" id="certificates">
  <SectionHeading
    eyebrow="Learning & achievements"
    number="07"
    title={
      <>
        Always learning,
        <br />
        <span className="serif">always growing.</span>
      </>
    }
    aside="Courses, seminars, training, and learning experiences that contribute to my growth."
  />

  <div className="certificate-groups">
    {certificateGroups.map((group) => (
      <div className={`certificate-group ${group.id}`} key={group.id}>
        <div className="certificate-group-heading">
          <div>
            <span className="certificate-group-label">
              {group.id === 'informatics'
                ? '01 / TECHNOLOGY'
                : '02 / LEGAL STUDIES'}
            </span>

            <h3>{group.title}</h3>
            <p>{group.subtitle}</p>
          </div>

          <span className="certificate-group-count">
            {String(group.certificates.length).padStart(2, '0')} ITEMS
          </span>
        </div>

        <div className="certificate-grid">
          {group.certificates.map((certificate, index) => (
            <article
              className="certificate-card"
              key={certificate.title}
            >
              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-link"
              >
                <div className="certificate-placeholder">
                  <div className="certificate-art">
                    <span className="certificate-art-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <FileBadge size={36} strokeWidth={1.2} />

                    <span className="certificate-art-label">
                      {certificate.type}
                    </span>

                    <div className="certificate-view">
                      VIEW CERTIFICATE <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>

                <div className="certificate-info">
                  <span className="certificate-index">
                    {String(index + 1).padStart(2, '0')} / {certificate.type}
                  </span>

                  <h3>{certificate.title}</h3>

                  <p className="certificate-issuer">
                    {certificate.issuer}
                  </p>

                  <p>{certificate.description}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="contact-decoration">
          <Sparkles size={26} />
        </div>

        <Eyebrow number="08">LET'S CONNECT</Eyebrow>

        <h2>
          Have an idea?
          <br />
          <span className="serif">Let's make it happen.</span>
        </h2>

        <p className="contact-description">
          I'm always open to new opportunities, collaborations, conversations,
          and learning experiences. Feel free to reach out!
        </p>

        <a className="contact-link" href="mailto:nzaaraa7@gmail.com">
          <Mail size={18} />
          <span>nzaaraa7@gmail.com</span>
          <ArrowUpRight size={19} />
        </a>

        <div className="socials">
          {socials.filter((social) => social.url).map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
              >
                <Icon size={18} />
                <span>{social.name}</span>
                <ArrowUpRight size={13} />
              </a>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer upgraded-footer">
        <a href="#home" className="footer-brand">
          <span className="brand-mark">ZA</span>
          <span>Zahra Azizah</span>
        </a>

        <div className="footer-middle">
          <span>Designed with curiosity.</span>
          <span>
            Made with <Heart size={12} fill="currentColor" /> and a little bit of code.
          </span>
        </div>

        <div className="footer-backtop">
          <span>© {new Date().getFullYear()} Zahra Azizah</span>
          <a href="#home" aria-label="Back to top">
            Back to top <MoveUpRight size={14} />
          </a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
