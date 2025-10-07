import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaJs, FaReact, FaNodeJs, FaDocker, FaGit } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiRedux, SiHtml5, SiCss3 } from 'react-icons/si';
import { BiLogoGithub } from 'react-icons/bi';
import { FaLinkedin, FaGithub, FaTwitter, FaFile } from "react-icons/fa";
import FlipLink from "@/components/ui/text-effect-flipper";
import TypingText from "@/components/ui/typing-text";
import GradientText from "@/components/ui/gradient-text";
import Particles from "@/components/ui/particles";
import { Octokit } from 'octokit';

interface Repo {
  name: string;
  description: string | null;
  url: string;
  languages: { nodes: { name: string }[] };
  stargazers: { totalCount: number };
}

const SinglePage = () => {
  const octokit = new Octokit({ auth: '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' });

  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const { data } = await octokit.request("GET /users/{username}/repos", { username: 'yxsh-exe' });

        // Fetch languages for each repo
        const reposWithLanguages = await Promise.all(
          data.map(async (repo: any) => {
            try {
              const { data: languages } = await octokit.request("GET /repos/{owner}/{repo}/languages", { owner: 'yxsh-exe', repo: repo.name });
              const langNodes = Object.keys(languages).filter(name => name.toLowerCase() !== 'plpgsql').slice(0, 5).map(name => ({ name }));

              return {
                name: repo.name,
                description: repo.description,
                url: repo.html_url,
                languages: { nodes: langNodes },
                stargazers: { totalCount: repo.stargazers_count },
              };
            } catch (error) {
              console.error(`Error fetching languages for ${repo.name}:`, error);
              return {
                name: repo.name,
                description: repo.description,
                url: repo.html_url,
                languages: { nodes: [] },
                stargazers: { totalCount: repo.stargazers_count },
              };
            }
          })
        );

        // Filter to only show specific repos
        const filteredRepos = reposWithLanguages.filter(repo =>
          ['gameverse', 'dbase', 'agritrust', 'arc8'].includes(repo.name.toLowerCase())
        ).sort((a, b) => {
          if (a.name.toLowerCase() === 'dbase') return -1;
          if (b.name.toLowerCase() === 'dbase') return 1;
          return 0;
        });

        setRepos(filteredRepos);
      } catch (error) {
        console.error('Error fetching repos:', error);
        setRepos([]); // Set empty array on error to prevent undefined state
      }
    };

    fetchRepos();
  }, []);

  const skills = [
    { name: "HTML", icon: <SiHtml5 size={24} /> },
    { name: "CSS", icon: <SiCss3 size={24} /> },
    { name: "JavaScript", icon: <FaJs size={24} /> },
    { name: "TypeScript", icon: <SiTypescript size={24} /> },
    { name: "React", icon: <FaReact size={24} /> },
    { name: "Next.js", icon: <span className="text-white text-2xl font-bold">N</span> },
    { name: "Node.js", icon: <FaNodeJs size={24} /> },
    { name: "TailwindCSS", icon: <SiTailwindcss size={24} /> },
    { name: "MongoDB", icon: <SiMongodb size={24} /> },
    { name: "Git", icon: <FaGit size={24} /> },
    { name: "GitHub", icon: <BiLogoGithub size={24} /> },
    { name: "Docker", icon: <FaDocker size={24} /> },
    { name: "Redux Toolkit", icon: <SiRedux size={24} /> },
  ];

  const getLanguageIcon = (lang: string) => {
    switch (lang.toLowerCase()) {
      case 'javascript': return <FaJs size={12} />;
      case 'typescript': return <SiTypescript size={12} />;
      case 'html': return <SiHtml5 size={12} />;
      case 'css': return <SiCss3 size={12} />;
      case 'react': return <FaReact size={12} />;
      case 'nodejs': case 'node.js': case 'node': return <FaNodeJs size={12} />;
      case 'tailwindcss': case 'tailwind': return <SiTailwindcss size={12} />;
      case 'mongodb': return <SiMongodb size={12} />;
      case 'redux': return <SiRedux size={12} />;
      case 'docker': return <FaDocker size={12} />;
      case 'git': return <FaGit size={12} />;
      default: return null;
    }
  };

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
      <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4 relative">
        <Particles count={30} />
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
          <h1 className={`text-4xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight text-white`}>
            <span className="block mb-2">Hello there!</span>
            <GradientText
              colors={['#a855f7', '#ec4899', '#f97316']}
              animationSpeed={50}
            >
              I'm Yash
            </GradientText>
          </h1>

          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-semibold mb-8 text-white/80`}>
            Full-Stack Developer
          </h2>

          <div className={`text-lg sm:text-xl md:text-2xl text-white/60 leading-relaxed font-medium tracking-wide max-w-2xl mx-auto h-20 flex items-center`}>
            <TypingText
              text={[
                "I love building products and web apps that can impact millions of lives with 1 year of experience in scalable, performance-optimized solutions.",
                "Passionate about React, Node.js, and modern web technologies.",
                "Let's create something amazing together!"
              ]}
              typingSpeed={50}
              deletingSpeed={60}
              pauseDuration={500}
              loop={true}
              showCursor={true}
              cursorCharacter="|"
            />
          </div>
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
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-white`}>
            About Me
          </h2>
          <div className="flex flex-col items-center justify-center w-full max-w-5xl mb-12">
            <p className={`text-2xl text-white/90 mb-6 leading-relaxed text-justify`}>
              I'm a passionate Full-Stack Developer with 1 year of experience in building modern web applications.
              I specialize in React, Node.js, and modern web technologies, creating scalable and user-friendly solutions.
            </p>
            <p className={`text-2xl text-white/90 leading-relaxed text-justify`}>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
              or sharing my knowledge with the developer community.
            </p>
          </div>
          <div className="w-full flex flex-col items-center justify-center">
            <h3 className={`text-2xl font-semibold mb-8 text-white`}>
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
                  className={`flex flex-col items-center p-4 rounded-xl border-2 border-gray-700 bg-gray-800/50 hover:border-primary/50 transition-all duration-300`}
                >
                  <div className="mb-2 text-white">
                    {skill.icon}
                  </div>
                  <span className={`text-sm font-medium text-white/80`}>
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex flex-col items-center justify-center px-4 ">
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center text-white`}>
            My Projects
          </h2>

          <div className="flex flex-col gap-8">
            {repos.filter(repo => repo.name.toLowerCase() === 'dbase').map((repo, index) => (
              <a
                key={repo.name}
                href="https://d-base.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <motion.div
                  custom={index}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="rounded-2xl overflow-hidden border-2 border-gray-700 bg-gray-800/50 w-full"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src="/image.png"
                      alt={repo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className={`text-xl font-semibold mb-3 text-white`}>
                      {repo.name}
                    </h3>
                    <p className={`text-sm text-white/70 mb-4`}>
                      {repo.name.toLowerCase() === 'dbase' && "A robust database management system."}
                      {repo.name.toLowerCase() === 'agritrust' && "A platform dedicated to empowering farmers through innovative technology, personally developed to streamline agricultural processes, provide real-time data insights, and enhance productivity for sustainable farming practices."}
                      {repo.name.toLowerCase() === 'arc8' && "An advanced platform featuring a gaming booking website where users can reserve gaming sessions, track availability, and manage bookings seamlessly."}
                      {repo.name.toLowerCase() === 'gameverse' && "An immersive gaming hub that displays a wide array of games, the latest news updates, and engaging videos to keep gamers informed and entertained."}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {repo.languages.nodes.map((lang) => (
                        <span
                          key={lang.name}
                          className={`px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-white flex items-center gap-1`}
                        >
                          {getLanguageIcon(lang.name)} {lang.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </a>
            ))}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {repos.filter(repo => repo.name.toLowerCase() !== 'dbase').map((repo, index) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <motion.div
                    custom={index + 1}
                    variants={fadeUpVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="rounded-2xl overflow-hidden border-2 border-gray-700 bg-gray-800/50"
                  >
                    <div className="p-6">
                      <h3 className={`text-xl font-semibold mb-3 text-white`}>
                        {repo.name}
                      </h3>
                      <p className={`text-sm text-white/70 mb-4`}>
                        {repo.name.toLowerCase() === 'agritrust' && "A platform dedicated to empowering farmers through innovative technology, personally developed to streamline agricultural processes, provide real-time data insights, and enhance productivity for sustainable farming practices."}
                        {repo.name.toLowerCase() === 'arc8' && "An advanced platform featuring a gaming booking website where users can reserve gaming sessions, track availability, and manage bookings seamlessly."}
                        {repo.name.toLowerCase() === 'gameverse' && "An immersive gaming hub that displays a wide array of games, the latest news updates, and engaging videos to keep gamers informed and entertained."}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {repo.languages.nodes.map((lang) => (
                          <span
                            key={lang.name}
                            className={`px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-white flex items-center gap-1`}
                          >
                            {getLanguageIcon(lang.name)} {lang.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </a>
              ))}
            </div>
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
              <span className="bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaLinkedin className="w-12 h-12 text-white" />
              </span>
              <FlipLink href="https://www.linkedin.com/in/yash-bansod-b61471268/">LINKEDIN</FlipLink>
            </a>
            {/* X (Twitter) */}
            <a href="https://x.com/dev_yash04?t=v5m3QNlyBNnCtq7dsoNaPw&s=09" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <FlipLink href="https://x.com/dev_yash04?t=v5m3QNlyBNnCtq7dsoNaPw&s=09">X</FlipLink>
              <span className="bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaTwitter className="w-12 h-12 text-white" />
              </span>
            </a>
            {/* GitHub */}
            <a href="https://github.com/yxsh-exe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <span className="bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaGithub className="w-12 h-12 text-white" />
              </span>
              <FlipLink href="https://github.com/yxsh-exe">GITHUB</FlipLink>
            </a>
            {/* Resume */}
            <a href="/Yash Bansod.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full justify-center">
              <FlipLink href="/Yash Bansod.pdf">RESUME</FlipLink>
              <span className="bg-neutral-800 rounded-xl p-2 flex items-center justify-center">
                <FaFile className="w-12 h-12 text-white" />
              </span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default SinglePage;

