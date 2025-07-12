import { useTheme } from "@/components/theme-provider";
import { motion } from "framer-motion";
import { FaJs, FaReact, FaNodeJs, FaDocker, FaGit } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiRedux, SiHtml5, SiCss3 } from 'react-icons/si';
import { BiLogoGithub } from 'react-icons/bi';
import { FaLinkedin, FaGithub, FaTwitter, FaFile } from "react-icons/fa";
import { MinimalCard, MinimalCardTitle, MinimalCardDescription, MinimalCardContent } from "@/components/ui/minimal-card";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import FlipLink from "@/components/ui/text-effect-flipper";

const SinglePage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const skills = [
    { name: "HTML", icon: <SiHtml5 size={24} /> },
    { name: "CSS", icon: <SiCss3 size={24} /> },
    { name: "JavaScript", icon: <FaJs size={24} /> },
    { name: "TypeScript", icon: <SiTypescript size={24} /> },
    { name: "React", icon: <FaReact size={24} /> },
    { name: "Next.js", icon: <span className="text-black dark:text-white text-2xl font-bold">N</span> },
    { name: "Node.js", icon: <FaNodeJs size={24} /> },
    { name: "TailwindCSS", icon: <SiTailwindcss size={24} /> },
    { name: "MongoDB", icon: <SiMongodb size={24} /> },
    { name: "Git", icon: <FaGit size={24} /> },
    { name: "GitHub", icon: <BiLogoGithub size={24} /> },
    { name: "Docker", icon: <FaDocker size={24} /> },
    { name: "Redux Toolkit", icon: <SiRedux size={24} /> },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop"
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop"
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with React and Tailwind CSS. Features smooth animations and a clean design.",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop"
    }
  ];

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <div className="min-h-screen">
      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl bg-background/80">
              <img src="/yash.jpg" alt="Yash Bansod" className="w-full h-full object-cover" />
            </div>
          </div>
          <h1 className={`text-4xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>
            <span className="block mb-2">Hello there!</span>
            <span className={`bg-clip-text text-transparent ${isDark ? "bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300" : "bg-gradient-to-l from-indigo-600 via-purple-600 to-rose-500"}`}>
              I'm Yash
            </span>
          </h1>

          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-semibold mb-8 ${isDark ? "text-white/80" : "text-gray-700"}`}>
            Full-Stack Developer
          </h2>

          <p className={`text-lg sm:text-xl md:text-2xl ${isDark ? "text-white/60" : "text-gray-600"} leading-relaxed font-medium tracking-wide max-w-2xl mx-auto`}>
            I love building products and web apps that can impact millions of lives with 1 year of experience in scalable, performance-optimized solutions.
          </p>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center h-full"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-12 ${isDark ? "text-white" : "text-gray-900"}`}>
            About Me
          </h2>
          <div className="flex flex-col items-center justify-center w-full max-w-2xl mb-12">
            <p className={`text-lg ${isDark ? "text-white/70" : "text-gray-600"} mb-6 leading-relaxed`}>
              I'm a passionate Full-Stack Developer with 1 year of experience in building modern web applications.
              I specialize in React, Node.js, and modern web technologies, creating scalable and user-friendly solutions.
            </p>
            <p className={`text-lg ${isDark ? "text-white/70" : "text-gray-600"} leading-relaxed`}>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
              or sharing my knowledge with the developer community.
            </p>
          </div>
          <div className="w-full flex flex-col items-center justify-center">
            <h3 className={`text-2xl font-semibold mb-8 ${isDark ? "text-white" : "text-gray-900"}`}>
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  custom={index}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`flex flex-col items-center p-4 rounded-xl border-2 ${isDark ? "border-gray-700 bg-gray-800/50" : "border-gray-200 bg-white"} hover:border-primary/50 transition-all duration-300`}
                >
                  <div className="mb-2 text-primary">
                    {skill.icon}
                  </div>
                  <span className={`text-sm font-medium ${isDark ? "text-white/80" : "text-gray-700"}`}>
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center ${isDark ? "text-white" : "text-gray-900"}`}>
            My Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                custom={index}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`group rounded-2xl overflow-hidden border-2 ${isDark ? "border-gray-700 bg-gray-800/50" : "border-gray-200 bg-white"} hover:border-primary/50 transition-all duration-300 hover:shadow-xl`}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm mb-4 leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 text-xs font-medium rounded-full ${isDark ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary"}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="mb-8 flex justify-center">
            <FlipLink href="#contact">Contact&nbsp;Me</FlipLink>
          </div>
          <div className="flex flex-col gap-8 items-center w-full">
            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/yash-bansod-b61471268/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <span className="bg-gray-200 dark:bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaLinkedin className="w-12 h-12 text-black dark:text-white" />
              </span>
              <FlipLink href="https://www.linkedin.com/in/yash-bansod-b61471268/">LINKEDIN</FlipLink>
            </a>
            {/* X (Twitter) */}
            <a href="https://x.com/dev_yash04?t=v5m3QNlyBNnCtq7dsoNaPw&s=09" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <FlipLink href="https://x.com/dev_yash04?t=v5m3QNlyBNnCtq7dsoNaPw&s=09">X</FlipLink>
              <span className="bg-gray-200 dark:bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaTwitter className="w-12 h-12 text-black dark:text-white" />
              </span>
            </a>
            {/* GitHub */}
            <a href="https://github.com/yxsh-exe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <span className="bg-gray-200 dark:bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaGithub className="w-12 h-12 text-black dark:text-white" />
              </span>
              <FlipLink href="https://github.com/yxsh-exe">GITHUB</FlipLink>
            </a>
            {/* Resume */}
            <a href="/Yash Bansod.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <FlipLink href="/Yash Bansod.pdf">RESUME</FlipLink>
              <span className="bg-gray-200 dark:bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaFile className="w-12 h-12 text-black dark:text-white" />
              </span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default SinglePage; 