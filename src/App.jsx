import React, { useState } from 'react';
import { ChevronDown, Linkedin, Mail, Github, Code, Database, Globe, Layers, PlayCircle, GitFork } from 'lucide-react';

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    // Smoothly scroll to the top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (currentPage) {
      case 'home':
        return (
          <section
            id="home"
            className="home-section"
          >
            <div className="home-content">
              {/* Image slot for profile picture */}
              <div className="profile-image-container">
               <img
  src="/mypic.jpg"
  alt="Profile Picture"
  className="profile-image"
/>

              </div>
              <h1 className="main-title">
                SRINIVAS KORRAPATI
              </h1>
              <p className="subtitle">
                A passionate Computer Science professional building impactful solutions with code.
              </p>
              <div className="button-container">
                <button
                  onClick={() => handleNavClick('projects')}
                  className="btn-primary"
                >
                  View My Work
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="btn-secondary"
                >
                  Get in Touch
                </button>
              </div>
            </div>
            <button
              onClick={() => handleNavClick('about')}
              className="scroll-down-btn"
            >
              <ChevronDown className="h-10 w-10" />
            </button>
          </section>
        );
      case 'about':
  return (
    <Section id="about" title="About Me">
      <div className="about-text">
        <p className="mb-4">
          I am a Computer Science professional passionate about turning ideas into impactful solutions. 
          With a strong foundation in programming, data structures, and algorithms, I enjoy solving 
          challenging problems and building applications that create value.
        </p>
        <p className="mb-4">
          My experience spans both front-end and back-end development, including modern frameworks 
          like <strong>React</strong>, <strong>Node.js</strong>, and <strong>MongoDB</strong>. 
          I love designing intuitive user interfaces while also engineering scalable systems under the hood. 
        </p>
        <p>
          Beyond coding, I thrive on continuous learning, collaboration, and adapting to new technologies. 
          My goal is to contribute to projects that make a real-world difference and grow into a versatile 
          full-stack developer who bridges the gap between creativity and technology.
        </p>
      </div>
    </Section>
  );

      case 'skills':
        return (
          <Section id="skills" title="Skills">
            <div className="skills-grid">
              <SkillCard title="Programming Languages" icon={<Code />}
                skills={['Java', 'Python', 'HTML', 'CSS', 'JavaScript']} />
              <SkillCard title="Web Development" icon={<Globe />}
                skills={['MERN Stack', 'React', 'Node.js', 'Express.js', 'MongoDB']} />
              <SkillCard title="Databases & Tools" icon={<Database />}
                skills={['MySQL', 'SQLite', 'MongoDB', 'Git', 'Linux']} />
              <SkillCard title="Academic Coursework" icon={<Layers />}
                skills={['Data Structures', 'Algorithms', 'Operating Systems', 'OOP', 'DBMS']} />
            </div>
          </Section>
        );
      case 'projects':
        return (
          <Section id="projects" title="Featured Projects">
            <div className="projects-grid">
              <ProjectCard
                title="Learning Pathway Platform"
                description="An innovative learning platform with a custom compiler for hands-on coding, featuring a unique Three.js compiler for 3D graphics, multiplayer gaming, and an AI-powered assistant for personalized learning. A truly comprehensive environment for developers."
                techStack={['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Three.js']}
                imageUrl="https://placehold.co/600x400/0f172a/cbd5e1?text=LEARNING+PATHWAY"
                liveUrl="#"
                githubUrl="#"
              />
              <ProjectCard
                title="PhD Scholar Portal"
                description="A robust full-stack portal designed to simplify the academic workflow. It enables PhD scholars to track their attendance, grades, and research submissions, while providing faculty with an intuitive dashboard for efficient academic record management."
                techStack={['HTML', 'CSS', 'JavaScript', 'EJS', 'MongoDB']}
                imageUrl="https://placehold.co/600x400/0f172a/cbd5e1?text=PHD+PORTAL"
                liveUrl="#"
                githubUrl="#"
              />
              <ProjectCard
                title="Real-time Chat App"
                description="A scalable, real-time chat application built with modern web technologies. Features include user authentication, private messaging, and group chats, all powered by a robust backend. Demonstrates proficiency in WebSocket-based communication and state management."
                techStack={['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO']}
                imageUrl="https://placehold.co/600x400/0f172a/cbd5e1?text=CHAT+APP"
                liveUrl="#"
                githubUrl="#"
              />
            </div>
          </Section>
        );
      case 'contact':
        return (
          <Section id="contact" title="Get in Touch">
            <div className="contact-content">
              <p className="contact-text">
                I am open to new opportunities and collaborations. Feel free to reach out to me via email or connect on social media.
              </p>
              <div className="social-links">
                <a href="mailto:srinivaskorrapati51@gmail.com" className="social-icon">
                  <Mail className="h-8 w-8" />
                </a>
                <a href="www.linkedin.com/in/srinivas-korrapati-a88745250" className="social-icon">
                  <Linkedin className="h-8 w-8" />
                </a>
                <a href="#" className="social-icon">
                  <Github className="h-8 w-8" />
                </a>
              </div>
            </div>
          </Section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <style>
        {`
          /* Global Styles */
          body {
            background-color: #000000;
            color: #d1d5db;
            font-family: 'Inter', sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex; /* Ensure the body is a flex container */
            flex-direction: column;
            overflow-x: hidden;
            background: linear-gradient(to bottom right, #000000, #1a202c); /* Subtle background gradient */
          }

          /* Animations */
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes slideInRight {
            from { transform: translateX(20px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideInLeft {
            from { transform: translateX(-20px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
            50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
          }
          @keyframes projectCardEnter {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }

          /* App Container */
          .app-container {
            display: flex;
            flex-direction: column;
            width: 100%;
          }

          /* Navigation */
          .navbar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 50;
            padding: 1rem 0;
            background-color: rgba(17, 17, 17, 0.8);
            backdrop-filter: blur(8px);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            animation: fadeIn 1s ease-in-out;
          }

          .nav-content {
            max-width: 80rem; /* equivalent to max-w-7xl */
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 1.5rem; /* equivalent to px-6 */
          }

          .logo {
            font-weight: bold;
            font-size: 1.125rem;
            letter-spacing: 0.05em;
            color: #e5e7eb;
            animation: slideInRight 0.5s ease-out;
          }

          .nav-links {
            display: none;
            gap: 1.5rem;
            color: #9ca3af;
          }

          @media (min-width: 768px) {
            .nav-links {
              display: flex;
            }
          }

          .nav-link-btn {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            transition: color 0.3s;
            font-size: 1rem;
            font-weight: 500;
          }
          .nav-link-btn:hover {
            color: #22d3ee;
            text-shadow: 0 0 8px #22d3ee;
          }
          .nav-link-btn.active {
            color: #22d3ee;
            font-weight: 600;
          }

          .social-icons {
            display: flex;
            gap: 1rem;
            animation: slideInLeft 0.5s ease-out;
          }
          .social-icon-btn {
            color: #9ca3af;
            transition: color 0.3s;
          }
          .social-icon-btn:hover {
            color: #22d3ee;
            transform: scale(1.1);
          }

          /* Sections */
          .section {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 5rem 1.5rem;
            animation: scaleIn 0.5s ease-in-out;
            text-align: center;
          }
          
          .section-content {
            max-width: 80rem;
            width: 100%;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .section-title {
            font-size: 2.25rem;
            font-weight: bold;
            text-align: center;
            margin-bottom: 3rem;
            color: #e5e7eb;
            position: relative;
          }
          .section-title::after {
            content: '';
            display: block;
            width: 50px;
            height: 4px;
            background-color: #22d3ee;
            margin: 1rem auto 0;
            border-radius: 9999px;
            animation: fadeInUp 0.8s ease-out;
          }
          @media (min-width: 768px) {
            .section-title {
              font-size: 3rem;
            }
          }

          /* Home Section */
          .home-section {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.5rem;
            position: relative;
            z-index: 10;
            animation: fadeIn 0.8s ease-in-out;
          }

          .home-content {
            text-align: center;
            max-width: 56rem;
            margin: 0 auto;
            animation: fadeInUp 1s ease-out;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .main-title {
            font-size: 3rem;
            font-weight: bold;
            letter-spacing: -0.05em;
            color: #e5e7eb;
            line-height: 1.25;
            margin-top: 1rem;
            animation: slideInLeft 1s ease-out;
          }
          @media (min-width: 768px) {
            .main-title {
              font-size: 4.5rem;
            }
          }

          .subtitle {
            font-size: 1.25rem;
            color: #9ca3af;
            font-weight: 300;
            max-width: 42rem;
            margin: 0 auto;
            animation: slideInRight 1s ease-out;
          }
          @media (min-width: 768px) {
            .subtitle {
              font-size: 1.5rem;
            }
          }

          .button-container {
            display: flex;
            justify-content: center;
            gap: 1rem;
            animation: fadeInUp 1.2s ease-out;
          }

          .btn-primary {
            background-color: #0891b2;
            color: white;
            font-weight: bold;
            padding: 0.75rem 2rem;
            border-radius: 9999px;
            box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
            transition: all 0.3s;
            transform: scale(1);
            border: none;
            cursor: pointer;
          }
          .btn-primary:hover {
            background-color: #0e7490;
            transform: scale(1.05);
            box-shadow: 0 10px 20px rgba(34, 211, 238, 0.2);
          }

          .btn-secondary {
            border: 1px solid #4b5563;
            color: #d1d5db;
            font-weight: bold;
            padding: 0.75rem 2rem;
            border-radius: 9999px;
            transition: all 0.3s;
            transform: scale(1);
            background: none;
            cursor: pointer;
          }
          .btn-secondary:hover {
            border-color: #22d3ee;
            color: #22d3ee;
            transform: scale(1.05);
            box-shadow: 0 10px 20px rgba(34, 211, 238, 0.2);
          }

          .scroll-down-btn {
            position: absolute;
            bottom: 2.5rem;
            left: 50%;
            transform: translateX(-50%);
            animation: bounce 1s infinite;
            transition: transform 0.3s;
            color: #9ca3af;
            cursor: pointer;
            border: none;
            background: none;
          }
          .scroll-down-btn:hover {
            color: #22d3ee;
            transform: translateY(-25%) scale(1.1);
          }

          /* About Section */
          .about-text {
            font-size: 1.125rem;
            color: #9ca3af;
            line-height: 1.75rem;
            max-width: 48rem;
            margin: 0 auto;
            text-align: center;
          }

          /* Skills Section */
          .skills-grid {
            display: grid;
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 2rem;
            margin: 0 auto;
            width: 100%;
            max-width: 64rem;
          }
          @media (min-width: 640px) {
            .skills-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }
          @media (min-width: 1024px) {
            .skills-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          .skill-card {
            background-color: #111111;
            padding: 2rem;
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border: 1px solid #333333;
            transition: all 0.3s;
            transform: translateY(0) scale(1);
          }
          .skill-card:hover {
            box-shadow: 0 10px 15px rgba(34, 211, 238, 0.1);
            transform: translateY(-8px) scale(1.02);
          }

          .skill-card-header {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 1rem;
            color: #22d3ee;
          }

          .skill-card-icon-wrapper {
            padding: 0.5rem;
            background-color: #000000;
            border-radius: 9999px;
            box-shadow: 0 0 10px #22d3ee;
          }

          .skill-card-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: #e5e7eb;
          }

          .skill-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.5rem;
            color: #9ca3af;
            text-align: left;
          }
          .skill-list-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }
          .skill-list-item span:first-child {
            color: #06b6d4;
          }

          /* Projects Section */
          .projects-grid {
            display: grid;
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 2rem;
            margin: 0 auto;
            width: 100%;
            max-width: 64rem;
            animation: projectCardEnter 0.5s ease-out;
          }
          @media (min-width: 768px) {
            .projects-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }
          @media (min-width: 1024px) {
            .projects-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          .project-card {
            background-color: #111111;
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border: 1px solid #333333;
            transition: all 0.3s;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            transform: translateY(0) scale(1);
          }
          .project-card:hover {
            box-shadow: 0 10px 15px rgba(34, 211, 238, 0.1);
            transform: translateY(-8px) scale(1.02);
          }
          .project-image-wrapper {
            width: 100%;
            height: 200px;
            overflow: hidden;
          }
          .project-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
          }
          .project-card:hover .project-image {
            transform: scale(1.1);
          }

          .project-content {
            padding: 2rem;
          }
          .project-title {
            font-size: 1.875rem;
            font-weight: bold;
            color: #e5e7eb;
            margin-bottom: 0.5rem;
          }
          .project-description {
            color: #9ca3af;
            margin-bottom: 1rem;
          }
          .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1rem;
          }
          .tech-tag {
            background-color: #374151;
            color: #d1d5db;
            font-size: 0.875rem;
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-weight: 500;
          }
          .project-links {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
          }
          .project-link-btn {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: none;
            border: 1px solid #4b5563;
            color: #d1d5db;
            padding: 0.5rem 1rem;
            border-radius: 9999px;
            transition: all 0.3s;
          }
          .project-link-btn:hover {
            border-color: #22d3ee;
            color: #22d3ee;
            box-shadow: 0 0 10px rgba(34, 211, 238, 0.5);
          }

          /* Contact Section */
          .contact-content {
            text-align: center;
            max-width: 36rem;
            margin: 0 auto;
            gap: 1rem;
          }
          .contact-text {
            font-size: 1.125rem;
            color: #9ca3af;
            text-align: center;
          }
          .social-links {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            margin-top: 1rem;
          }
          .social-link-icon {
            color: #22d3ee;
            transition: color 0.3s;
          }
          .social-link-icon:hover {
            color: #67e8f9;
            transform: scale(1.1);
          }

          /* Footer */
          .footer {
            padding: 1.5rem;
            text-align: center;
            color: #6b7280;
            font-size: 0.875rem;
            border-top: 1px solid #1f2937;
          }
          
          /* New styles for the image and updated background */
          .home-section {
            background-color: transparent; /* Changed to transparent to let gradient show */
          }

          .profile-image-container {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            overflow: hidden;
            border: 4px solid #374151;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
            margin-bottom: 2rem;
            transition: transform 0.3s ease-in-out;
            animation: scaleIn 0.8s ease-out;
          }

          .profile-image-container:hover {
            transform: scale(1.05);
          }

          .profile-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        `}
      </style>
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            SRINIVAS KORRAPATI
          </div>
          <div className="nav-links">
            {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
              <button
                key={section}
                onClick={() => handleNavClick(section)}
                className={`nav-link-btn ${currentPage === section ? 'active' : ''}`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
         </div>
<div className="social-icons">
  <a 
    href="https://www.linkedin.com/in/srinivas-korrapati-a88745250" 
    target="_blank" 
    rel="noopener noreferrer" 
    aria-label="LinkedIn" 
    className="social-icon-btn"
  >
    <Linkedin className="h-6 w-6" />
  </a>
  <a 
    href="https://github.com/YOUR-USERNAME" 
    target="_blank" 
    rel="noopener noreferrer" 
    aria-label="GitHub" 
    className="social-icon-btn"
  >
    <Github className="h-6 w-6" />
  </a>
  <a 
    href="mailto:srinivaskorrapati@example.com" 
    aria-label="Email" 
    className="social-icon-btn"
  >z
    <Mail className="h-6 w-6" />
  </a>
</div>
</div>

      </nav>

      {/* Main Content Area */}
      <div className="flex-grow">
        {renderSection()}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Srinivas Korrapati. All rights reserved.</p>
      </footer>
    </div>
  );
};

// Reusable Section Component
const Section = ({ id, title, children }) => {
  return (
    <section
      id={id}
      className="section"
    >
      <div className="section-content">
        <h2 className="section-title">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
};

// Reusable Skill Card Component
const SkillCard = ({ title, icon, skills }) => {
  return (
    <div className="skill-card">
      <div className="skill-card-header">
        <div className="skill-card-icon-wrapper">
          {React.cloneElement(icon, { size: 48 })}
        </div>
        <h3 className="skill-card-title">{title}</h3>
      </div>
      <ul className="skill-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-list-item">
            <span>•</span>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Reusable Project Card Component
const ProjectCard = ({ title, description, techStack, imageUrl, liveUrl, githubUrl }) => {
  return (
    <div className="project-card">
      <div className="project-image-wrapper">
        <img src={imageUrl} alt={`Screenshot of ${title} project`} className="project-image" />
      </div>
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        <div className="tech-stack">
          {techStack.map((tech, index) => (
            <span key={index} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        <div className="project-links">
          <a href={liveUrl} className="project-link-btn" target="_blank" rel="noopener noreferrer">
            <PlayCircle className="h-5 w-5" />
            Live Demo
          </a>
          <a href={githubUrl} className="project-link-btn" target="_blank" rel="noopener noreferrer">
            <GitFork className="h-5 w-5" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
