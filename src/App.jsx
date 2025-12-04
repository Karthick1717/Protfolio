import { motion, useScroll, useTransform } from "framer-motion";
import { Code, Laptop, Mail, Github, Linkedin, Moon, Sun, ArrowUp, Download, Award, BookOpen, Users, Star, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const fullText = "I am a passionate web developer";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 100); // Adjust speed as needed

    return () => clearInterval(typingInterval);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className={`min-h-screen w-full ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'} scroll-smooth duration-700 ease-in-out`}>
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full backdrop-blur ${darkMode ? 'bg-gray-800/70 border-gray-700' : 'bg-white/70 border-gray-200'} border-b z-50`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.5 }}
            className="text-lg sm:text-xl font-bold"
          >
            My Portfolio
          </motion.h1>
          <div className="hidden md:flex gap-6 text-sm font-medium">
            {["Home", "About", "Experience", "Skills", "Projects", "Testimonials", "Contact"].map((item, i) => (
              <motion.li 
                key={item}
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className="list-none"
              >
                <a href={`#${item.toLowerCase()}`} className={`hover:text-blue-600 transition ${darkMode ? 'hover:text-blue-400' : ''}`}>{item}</a>
              </motion.li>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={toggleMenu} className="md:hidden p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
          >
            <ul className="flex flex-col gap-4 p-4 text-sm font-medium">
              {["Home", "About", "Experience", "Skills", "Projects", "Testimonials", "Contact"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className={`hover:text-blue-600 transition ${darkMode ? 'hover:text-blue-400' : ''}`} onClick={() => setIsMenuOpen(false)}>{item}</a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </nav>

      {/* Home */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 sm:pt-24 relative overflow-hidden">
        <motion.div 
          style={{ y }}
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-center max-w-3xl w-full"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 flex flex-wrap justify-center items-baseline leading-tight">
            {displayedText.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="inline-block hover:scale-110 transition-transform"
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
            {!isTypingComplete && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block w-1 h-8 sm:h-10 lg:h-12 bg-blue-600 animate-pulse ml-1 align-baseline"
              />
            )}
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: isTypingComplete ? 1 : 0 }}
            transition={{ delay: 2, duration: 0.5 }}
            className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-6 px-4"
          >
            I build modern, fast, and elegant web applications using React, Vite, and Tailwind CSS.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isTypingComplete ? 1 : 0, y: isTypingComplete ? 0 : 20 }}
            transition={{ delay: 2.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              View My Work
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-600 hover:text-white transition flex items-center justify-center"
            >
              <Download className="w-4 h-4 mr-2" /> Download Resume
            </motion.button>
          </motion.div>
        </motion.div>
        {/* Floating elements for visual interest */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-4 sm:right-10 w-12 h-12 sm:w-16 sm:h-16 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20"
        ></motion.div>
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-20 left-4 sm:left-10 w-10 h-10 sm:w-12 sm:h-12 bg-green-200 dark:bg-green-800 rounded-full opacity-20"
        ></motion.div>
      </section>

      {/* About */}
      <section id="about" className="min-h-screen flex items-center px-4 sm:px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-4xl mx-auto w-full"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center sm:text-left">About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg mb-4">
                I'm a passionate web developer focused on delivering seamless user experiences. I love working with modern tech such as React, Tailwind CSS, Vite, and Node.js, ensuring every application is fast, responsive, and scalable.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg mb-4">
                With over 3 years of experience, I've built projects ranging from e-commerce platforms to interactive dashboards. I'm always eager to learn new technologies and tackle challenging problems.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
                When I'm not coding, you can find me exploring new hiking trails, reading tech blogs, or contributing to open-source projects.
              </p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-full h-48 sm:h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl font-bold"
            >
              Profile Image Placeholder
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Experience */}
      <section id="experience" className="min-h-screen flex items-center px-4 sm:px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-4xl mx-auto w-full"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Experience</h2>
          <div className="space-y-6 sm:space-y-8">
            {[
              { title: "Senior Web Developer", company: "TechCorp", period: "2021 - Present", desc: "Led a team of 5 developers in building scalable web applications. Improved performance by 40% using React and Node.js." },
              { title: "Frontend Developer", company: "StartupXYZ", period: "2019 - 2021", desc: "Developed responsive UIs for mobile and web. Collaborated with designers to implement pixel-perfect designs." },
              { title: "Junior Developer", company: "WebAgency", period: "2018 - 2019", desc: "Assisted in building client websites using HTML, CSS, and JavaScript. Learned agile development practices." },
            ].map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className={`p-4 sm:p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-sm border`}
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-2">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-full flex items-center justify-center text-white">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold">{exp.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">{exp.company} • {exp.period}</p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="min-h-screen flex items-center px-4 sm:px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-4xl mx-auto w-full"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: "React", icon: <Code />, level: 90 },
              { name: "JavaScript", icon: <Code />, level: 85 },
              { name: "Tailwind CSS", icon: <Laptop />, level: 95 },
              { name: "Node.js", icon: <Code />, level: 80 },
              { name: "Git", icon: <Laptop />, level: 88 },
              { name: "MongoDB", icon: <Code />, level: 75 },
              { name: "TypeScript", icon: <Code />, level: 70 },
              { name: "Next.js", icon: <Laptop />, level: 85 },
              { name: "GraphQL", icon: <Code />, level: 65 },
            ].map((skill, i) => (
              <motion.div 
                key={skill.name} 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }} 
                className={`flex flex-col items-center gap-2 p-3 sm:p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-sm border hover:shadow-md transition`}
              >
                {skill.icon}
                <span className="font-medium text-gray-800 dark:text-gray-200 text-sm sm:text-base">{skill.name}</span>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.5, duration: 1 }}
                    className="bg-blue-600 h-2 rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="min-h-screen flex items-center px-4 sm:px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-5xl mx-auto w-full"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { 
                title: "E-Commerce Platform", 
                desc: "A full-stack e-commerce site with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.", 
                tech: ["React", "Node.js", "MongoDB"], 
                link: "#",
                details: "This project involved building a complete e-commerce solution from scratch. I implemented secure user authentication using JWT, integrated Stripe for payments, and created an admin dashboard for inventory management. The site handles over 10,000 daily users with 99.9% uptime."
              },
              { 
                title: "Task Management App", 
                desc: "A collaborative task manager built with Next.js and Tailwind CSS. Includes real-time updates, drag-and-drop functionality, and team collaboration.", 
                tech: ["Next.js", "Tailwind", "Socket.io"], 
                link: "#",
                details: "Developed a real-time task management application with drag-and-drop features using React DnD. Implemented WebSocket connections for live updates across multiple users."
              },{ 
                title: "Portfolio Website", 
                desc: "This very portfolio site! Built with React, Framer Motion, and Tailwind CSS for a modern, responsive design.", 
                tech: ["React", "Framer Motion", "Tailwind"], 
                link: "#",
                details: "Designed and developed this portfolio website with a focus on performance and user experience. Implemented dark mode, smooth animations, and responsive design. The site loads in under 2 seconds and scores 95+ on Lighthouse."
              },
              { 
                title: "Blog Platform", 
                desc: "A headless CMS blog with Gatsby and Contentful. Features SEO optimization, markdown support, and fast loading times.", 
                tech: ["Gatsby", "Contentful", "GraphQL"], 
                link: "#",
                details: "Built a high-performance blog platform using Gatsby for static site generation. Integrated with Contentful CMS for easy content management. Implemented advanced SEO features and achieved sub-second load times."
              },
              { 
                title: "Fitness Tracker", 
                desc: "A mobile-first fitness app using React Native. Tracks workouts, calories, and progress with data visualization.", 
                tech: ["React Native", "Firebase", "Charts"], 
                link: "#",
                details: "Developed a cross-platform fitness tracking app with React Native. Features include workout logging, calorie tracking, progress charts, and social sharing. The app has over 50,000 downloads and maintains a 4.8-star rating."
              },
            ].map((project, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03, y: -5 }} 
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-4 sm:p-6 rounded-2xl shadow-sm border hover:shadow-md transition cursor-pointer`}
                onClick={() => openProjectModal(project)}
              >
                <div className="w-full h-24 sm:h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-4 flex items-center justify-center text-white text-sm sm:text-lg font-bold">
                  Project Image
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm sm:text-base">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-sm sm:text-base"
                >
                  View Details
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="min-h-screen flex items-center px-4 sm:px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-5xl mx-auto w-full"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">What Clients Say</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { name: "John Doe", role: "CEO, TechCorp", content: "Amazing work! The website exceeded our expectations and boosted our conversions by 30%.", rating: 5 },
              { name: "Jane Smith", role: "Designer, StartupXYZ", content: "Collaborating was a breeze. The code is clean, efficient, and the UI is stunning.", rating: 5 },
              { name: "Mike Johnson", role: "Founder, WebAgency", content: "Professional, timely, and creative. Highly recommend for any web development needs.", rating: 5 },
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-4 sm:p-6 rounded-2xl shadow-sm border`}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm sm:text-base">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm sm:text-base">{testimonial.name}</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex items-center px-4 sm:px-6 py-12 pb-16 sm:pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-4xl mx-auto text-center w-full"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Contact Me</h2>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 sm:p-8 rounded-2xl shadow-sm border max-w-lg mx-auto mb-8`}>
            <p className="text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2 justify-center text-sm sm:text-base"><Mail className="w-4 h-4 sm:w-5 sm:h-5" /> yourmail@example.com</p>
            <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm sm:text-base">Let's collaborate!</p>
            <div className="flex justify-center gap-4">
              <motion.a 
                whileHover={{ scale: 1.1 }} 
                href="#" 
                className="p-2 sm:p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1 }} 
                href="#" 
                className="p-2 sm:p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1 }} 
                href="#" 
                className="p-2 sm:p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            </div>
          </div>
          <form className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 sm:p-8 rounded-2xl shadow-sm border max-w-lg mx-auto`}>
            <div className="mb-4">
              <input 
                type="text" 
                placeholder="Your Name" 
                className={`w-full p-3 border rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base`} 
              />
            </div>
            <div className="mb-4">
              <input 
                type="email" 
                placeholder="Your Email" 
                className={`w-full p-3 border rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base`} 
              />
            </div>
            <div className="mb-4">
              <textarea 
                placeholder="Your Message" 
                rows="4" 
                className={`w-full p-3 border rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base`}
              ></textarea>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              type="submit" 
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-sm sm:text-base"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t py-6 sm:py-8 px-4 sm:px-6`}>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">© 2023 My Portfolio. All rights reserved.</p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-6 sm:bottom-8 right-4 sm:right-8 p-2 sm:p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition z-50"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}

      {/* Project Modal */}
      {selectedProject && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeProjectModal}
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-4 sm:p-8 rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl sm:text-2xl font-bold">{selectedProject.title}</h3>
              <button onClick={closeProjectModal} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="w-full h-32 sm:h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-4 flex items-center justify-center text-white text-lg sm:text-xl font-bold">
              Project Image
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm sm:text-base">{selectedProject.details}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedProject.tech.map((t) => (
                <span key={t} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                href={selectedProject.link} 
                className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-center text-sm sm:text-base"
              >
                View Live Demo
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="px-4 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-600 hover:text-white transition text-center text-sm sm:text-base"
              >
                View Code
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
