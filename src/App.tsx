import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Code, Database, Brain, Cloud, Layout, Wrench, FileText, Briefcase, Copy } from 'lucide-react';
import profilePhoto from './assets/ajinkya-muley.jpeg';
import resumeUrl from './assets/Resume_Ajinkya_Muley.pdf';

const contactEmail = 'avm121104@gmail.com';

const experiences = [
  {
    company: 'Bluestacks (now.gg)',
    role: 'MTS – Development',
    period: 'July 2026 – Present',
    location: 'Remote',
    highlights: [
      'Migrated and modernized 10+ production APIs from Python to Rust, supporting 10M+ daily user requests.',
      'Reduced average API latency by approximately 50% through backend migration and database optimizations.',
      'Reviewed and refined Claude Code-assisted development through validation checks and code review gates.',
      'Reduced memory usage, CPU time, and RPC calls, and adopted jemalloc to minimize memory fragmentation.',
      'Optimized GCP infrastructure and APIs, saving an estimated INR 1+ lakh annually.',
      'Collaborated with QA and DevOps on deployments, parity checks, and Postman testing, and participated in Agile sprints and PR reviews.'
    ],
    technologies: ['Rust', 'Python', 'GCP', 'jemalloc', 'Claude Code', 'Postman', 'Jira']
  },
  {
    company: 'Bluestacks (now.gg)',
    role: 'Engineering Intern',
    period: 'June 2025 – June 2026',
    location: 'Remote',
    highlights: [
      'Worked with Flask, webapp2, Rust, and GCP tools on backend services.',
      'Built a Redis observability system across 15+ services, exporting sampled metrics to Cloud Monitoring and BigQuery to visualize latency, throughput, and usage.',
      'Enhanced backend APIs with product-specific features, instance-based caching, and Rust migration.',
      'Resolved production issues across Python and Rust services, including API failures, serialization bugs, database issues, and asynchronous execution errors.'
    ],
    technologies: ['Python', 'Rust', 'Flask', 'webapp2', 'Redis', 'GCP', 'Cloud Monitoring', 'BigQuery']
  }
];

function App() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copying' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    setCopyStatus('copying');
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  const skills = [
    {
      category: 'Languages & Fundamentals',
      icon: Brain,
      items: ['Rust', 'Python', 'C++', 'JavaScript', 'SQL', 'Data Structures & Algorithms']
    },
    {
      category: 'Backend Development',
      icon: Code,
      items: ['Axum, Tokio & Rust', 'Flask & webapp2', 'Django & Django REST Framework', 'Node.js & Express.js', 'REST API Design', 'API Performance Optimization']
    },
    {
      category: 'Development Tools',
      icon: Wrench,
      items: ['Git & GitHub', 'Postman', 'Claude Code', 'Jira', 'VS Code', 'Code Review & Validation']
    },
    {
      category: 'Databases & Caching',
      icon: Database,
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'BigQuery', 'Database Optimization', 'Caching & Observability']
    },
    {
      category: 'Cloud & DevOps',
      icon: Cloud,
      items: ['Google Cloud Platform (GCP)', 'Cloud Monitoring', 'Docker', 'Jenkins', 'Linux']
    },
    {
      category: 'Frontend Development',
      icon: Layout,
      items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Socket.io']
    }
  ];

  const projects = [
    {
      title: 'SevaMitra',
      description: 'Full-stack Application for helping blue-collar workers find a job',
      tech: ['React', 'NodeJS', 'PostgreSQL', 'Socket.io', 'ExpressJS']
    },
    {
      title: 'FlatMate',
      description: 'Application for users to search a roommate & find a nice place to live along',
      tech: ['ReactJS', 'Node.js', 'PostgreSQL', 'Socket.io', 'NeonDB']
    },
    {
      title: 'Scriptify',
      description: 'A MarketPlace Platform for Developers to sell their projects online',
      tech: ['Python', 'Django', 'DjangoRestFramework', 'PostgreSQL', 'Bootstrap']
    },
    {
      title: 'ChatWithMe',
      description: 'An online platform for friends relatives & family members to streamline real time chat with each other along with images and files',
      tech: ['ReactJS', 'MongoDB', 'Node.js', 'TailwindCSS', 'Socket.io']
    },
    {
      title: 'Memogram',
      description: 'An online platform for friends relatives & family members to share memories with each other',
      tech: ['ReactJS', 'MongoDB', 'Node.js', 'TailwindCSS']
    },
    {
      title: 'CollegeERP',
      description: 'CollegeERP a College Management App that manages student enrollment, grades, attendance, faculty data, and website content like banners and images.',
      tech: ['ReactJS', 'PostgreSQL', 'Node.js', 'ExpressJS']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-indigo-900">
        <div className="container mx-auto px-8 py-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">Ajinkya Muley</h1>
              <p className="text-2xl mb-8 text-purple-200">Full Stack Developer</p>
              <div className="flex items-center space-x-4 mb-8 text-purple-200 hover:text-white transition-colors">
                <Mail className="w-6 h-6" />
                <span>{contactEmail}</span>
              </div>
              <div className="flex items-center space-x-4 text-purple-200 hover:text-white transition-colors">
                <Phone className="w-6 h-6" />
                <span>+91 8780531901</span>
              </div>
              <div className="flex space-x-6 mt-8">
                <a href="https://github.com/AjinkyaMuley" className="text-purple-200 hover:text-white transition-transform hover:scale-110">
                  <Github className="w-8 h-8" />
                </a>
                <a href="https://www.linkedin.com/in/ajinkya-muley-6bb205272/" className="text-purple-200 hover:text-white transition-transform hover:scale-110">
                  <Linkedin className="w-8 h-8" />
                </a>
              </div>
              <div className="flex flex-wrap gap-4 mt-10">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  View Resume
                </a>
                <a
                  href={resumeUrl}
                  download="Resume_Ajinkya_Muley.pdf"
                  className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-purple-400 hover:border-purple-300 text-purple-200 hover:text-white rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Download Resume
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="transform transition-transform duration-500 hover:scale-105">
                <img
                  src={profilePhoto}
                  alt="Ajinkya Muley"
                  className="rounded-full w-72 h-72 object-cover object-[50%_45%] mx-auto border-4 border-purple-300 shadow-xl hover:border-purple-200 transition-colors duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-gray-900" id="experience" aria-labelledby="experience-heading">
        <div className="container mx-auto px-8">
          <h2 id="experience-heading" className="text-4xl font-bold text-center mb-16 text-purple-200">Experience</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.role}`}
                className="bg-gray-800 rounded-lg p-6 md:p-8 shadow-xl border border-purple-900"
              >
                <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <Briefcase className="w-6 h-6 shrink-0 text-purple-400 mt-1" aria-hidden="true" />
                      <h3 className="text-2xl font-semibold text-purple-200">{experience.role}</h3>
                    </div>
                    <p className="text-lg text-gray-200">{experience.company}</p>
                  </div>
                  <div className="md:text-right text-gray-300 shrink-0">
                    <p>{experience.period}</p>
                    <p className="text-purple-300 mt-1">{experience.location}</p>
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed marker:text-purple-400">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <ul aria-label="Technologies used" className="flex flex-wrap gap-3 mt-6">
                  {experience.technologies.map((technology) => (
                    <li key={technology} className="px-4 py-1 bg-purple-900 text-purple-200 rounded-full text-sm">
                      {technology}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-gray-800" id="skills">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-purple-200">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {skills.map(({ category, icon: Icon, items: skillList }) => (
              <div
                key={category}
                className="bg-gray-900 rounded-lg p-8 shadow-xl border border-purple-900 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-purple-700"
              >
                <div className="flex items-center mb-6">
                  <Icon className="w-7 h-7 shrink-0 text-purple-400 mr-3" aria-hidden="true" />
                  <h3 className="text-2xl font-semibold text-purple-200">{category}</h3>
                </div>
                <ul className="space-y-3">
                  {skillList.map((skill) => (
                    <li key={skill} className="flex items-center text-gray-300 hover:text-purple-200 transition-colors duration-200">
                      <span className="w-2 h-2 shrink-0 bg-purple-400 rounded-full mr-3" aria-hidden="true"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-gray-900" id="projects">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-purple-200">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-gray-800 rounded-lg shadow-xl overflow-hidden border border-purple-900 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-purple-700"
              >
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-purple-200">{project.title}</h3>
                  <p className="text-gray-400 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-1 bg-purple-900 text-purple-200 rounded-full text-sm transition-colors duration-300 hover:bg-purple-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gray-800" id="contact">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-6 text-purple-200">Contact Me</h2>
          <p className="text-center text-gray-300 mb-12">Reach me by email or connect with me on LinkedIn.</p>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900 rounded-lg p-6 md:p-8 border border-purple-900 shadow-xl">
              <Mail className="w-8 h-8 text-purple-400 mb-4" aria-hidden="true" />
              <h3 className="text-2xl font-semibold text-purple-200 mb-3">Email</h3>
              <a href={`mailto:${contactEmail}`} className="block text-gray-200 break-all select-text underline hover:text-purple-200 mb-6">
                {contactEmail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                disabled={copyStatus === 'copying'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-white bg-purple-600 hover:bg-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300 disabled:opacity-60 transition-colors"
              >
                <Copy className="w-5 h-5" aria-hidden="true" />
                {copyStatus === 'copying' ? 'Copying…' : 'Copy Email'}
              </button>
              <p role="status" className="text-sm text-purple-200 mt-3">
                {copyStatus === 'copied' && 'Email copied to clipboard.'}
                {copyStatus === 'error' && 'Could not copy automatically. Select and copy the email address above.'}
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 md:p-8 border border-purple-900 shadow-xl">
              <Linkedin className="w-8 h-8 text-purple-400 mb-4" aria-hidden="true" />
              <h3 className="text-2xl font-semibold text-purple-200 mb-3">LinkedIn</h3>
              <p className="text-gray-300 mb-6">Connect with me professionally.</p>
              <a
                href="https://www.linkedin.com/in/ajinkya-muley-6bb205272/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-purple-400 text-purple-200 hover:bg-purple-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300 transition-colors"
              >
                View LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
