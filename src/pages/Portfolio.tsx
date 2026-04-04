import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-black z-50">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="text-2xl font-bold border border-black px-4 py-2">CD</div>
          <div className="flex gap-12 items-center">
            <a href="#components" className="text-sm text-black hover:underline">Components</a>
            <a href="#blocks" className="text-sm text-black hover:underline">Blocks</a>
            <a href="#blog" className="text-sm text-black hover:underline">Blog</a>
            <a href="#sponsors" className="text-sm text-black hover:underline">Sponsors</a>
            <button className="text-sm text-black border border-black px-3 py-2">🔍</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-8 max-w-7xl mx-auto">
        {/* Bordered Hero Container */}
        <div className="relative border border-black bg-white">
          {/* Decorative dotted background */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle, #000 0.5px, transparent 0.5px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* Decorative corner dots */}
          <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-black" />
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-black" />
          <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-black" />
          <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-black" />

          {/* Content */}
          <div className="relative z-10 p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <div>
                <p className="text-sm text-black mb-8 border-l border-black pl-4">Design Engineer</p>
                <h1 className="text-7xl font-bold mb-8 leading-tight">Yash Bansod</h1>
                <p className="text-lg text-black mb-12 leading-relaxed border-l border-black pl-4">
                  A design engineer and developer passionate about creating beautiful, functional web experiences. Specialized in modern web technologies and pixel-perfect execution.
                </p>
                <div className="flex gap-6">
                  <a href="#" className="text-2xl text-black border border-black p-3 hover:bg-black hover:text-white transition">
                    <FaGithub />
                  </a>
                  <a href="#" className="text-2xl text-black border border-black p-3 hover:bg-black hover:text-white transition">
                    <FaLinkedin />
                  </a>
                  <a href="#" className="text-2xl text-black border border-black p-3 hover:bg-black hover:text-white transition">
                    <FaTwitter />
                  </a>
                </div>
              </div>
              <div>
                <div className="w-full aspect-square bg-gray-50 border border-black overflow-hidden">
                  <img
                    src="/yash.jpg"
                    alt="Yash Bansod"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f0f0f0' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='%23999' text-anchor='middle' dy='.3em'%3EProfile Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 border-b border-black pb-8">About</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="border border-black p-12">
              <h3 className="text-xl font-bold mb-8 border-b border-black pb-4">Experience</h3>
              <p className="text-lg text-black leading-relaxed mb-8">
                Full-stack developer with 1+ year of experience building modern web applications. Specialized in React, TypeScript, and Node.js with a focus on creating scalable, user-centric solutions.
              </p>
              <p className="text-lg text-black leading-relaxed">
                Passionate about exploring new technologies and turning ideas into polished, thoughtfully crafted products that solve real problems.
              </p>
            </div>
            <div className="border border-black p-12">
              <h3 className="text-xl font-bold mb-8 border-b border-black pb-4">Highlights</h3>
              <ul className="space-y-6 text-lg text-black">
                <li className="border-l border-black pl-6">12k+ weekly downloads on npm</li>
                <li className="border-l border-black pl-6">Creator of React Wheel Picker</li>
                <li className="border-l border-black pl-6">Open source contributor</li>
                <li className="border-l border-black pl-6">Vercel OSS Program summer 2025 cohort</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16 border-b border-black pb-8">
            <h2 className="text-5xl font-bold">Projects</h2>
            <span className="text-lg text-black border border-black px-4 py-2">(12)</span>
          </div>

          <div className="space-y-12">
            {/* Featured Project */}
            <div className="border border-black overflow-hidden">
              <div className="aspect-video bg-gray-50 overflow-hidden border-b border-black">
                <img
                  src="/project-1.png"
                  alt="React Wheel Picker"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect fill='%23f0f0f0' width='800' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='%23999' text-anchor='middle' dy='.3em'%3EProject Thumbnail%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="p-12">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">React Wheel Picker</h3>
                    <p className="text-sm text-black">05.2025 – ∞</p>
                  </div>
                  <div>
                    <a href="#" className="text-black border border-black p-2 inline-block">🔗</a>
                  </div>
                </div>
                <p className="text-lg text-black mb-8 border-l border-black pl-6 leading-relaxed">
                  iOS-like wheel picker for React with smooth inertia scrolling and infinite loop support. Features natural touch scrolling, mouse drag for desktop, and full keyboard navigation.
                </p>
                <div className="flex flex-wrap gap-4">
                  <span className="px-4 py-2 bg-white text-sm border border-black font-medium">React</span>
                  <span className="px-4 py-2 bg-white text-sm border border-black font-medium">TypeScript</span>
                  <span className="px-4 py-2 bg-white text-sm border border-black font-medium">npm Package</span>
                </div>
              </div>
            </div>

            {/* Grid Projects */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "chahdai.com", date: "01.2025 – ∞", tags: ["Next.js", "Tailwind", "Personal"] },
                { name: "quaric.com", date: "03.2024 – ∞", tags: ["Design", "Branding"] },
                { name: "ZaDark", date: "01.2022 – ∞", tags: ["Chrome Extension", "Product"] },
              ].map((project, idx) => (
                <div key={idx} className="border border-black p-8">
                  <h3 className="text-lg font-bold mb-4 border-b border-black pb-3">{project.name}</h3>
                  <p className="text-sm text-black mb-6">{project.date}</p>
                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-white text-xs border border-black font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 border-b border-black pb-8">Experience</h2>

          <div className="space-y-12">
            <div className="border border-black p-12 border-l-4 border-l-black">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl font-bold">Design Engineer</h3>
                <span className="text-sm text-black border border-black px-3 py-2">Full-time | 01.2026 – ∞</span>
              </div>
              <p className="text-lg text-black mb-6 border-l border-black pl-6">at Shadowcraft</p>
              <ul className="text-lg text-black space-y-4">
                <li className="border-l border-black pl-6">Work on the registry and React component library</li>
                <li className="border-l border-black pl-6">Design and build Pro application components and blocks</li>
              </ul>
            </div>

            <div className="border border-black p-12 border-l-4 border-l-black">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl font-bold">Design Engineer</h3>
                <span className="text-sm text-black border border-black px-3 py-2">Part-time | 03.2024 – ∞</span>
              </div>
              <p className="text-lg text-black mb-6 border-l border-black pl-6">at Quaric</p>
              <ul className="text-lg text-black space-y-4">
                <li className="border-l border-black pl-6">Full-stack development and UI/UX design</li>
                <li className="border-l border-black pl-6">Building brand identity and design systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16 border-b border-black pb-8">
            <h2 className="text-5xl font-bold">Certifications</h2>
            <span className="text-lg text-black border border-black px-4 py-2">(19)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Gemini Certified Educator", issuer: "Google for Education", date: "09.12.2025" },
              { title: "Animations on the Web", issuer: "animations.dev", date: "03.11.2025" },
              { title: "Certificate of Trademark Registration", issuer: "Intellectual Property Office of Viet Nam", date: "18.08.2025" },
            ].map((cert, idx) => (
              <div key={idx} className="border border-black p-8">
                <h3 className="font-bold mb-4 border-b border-black pb-3 text-lg">{cert.title}</h3>
                <p className="text-sm text-black mb-4">{cert.issuer}</p>
                <p className="text-xs text-black border-t border-black pt-4">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bookmarks Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16 border-b border-black pb-8">
            <h2 className="text-5xl font-bold">Bookmarks</h2>
            <span className="text-lg text-black border border-black px-4 py-2">(9)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "How we think about design", author: "Resend", date: "20.12.2025" },
              { title: "Philosophy", author: "Resend", date: "20.12.2025" },
              { title: "7 Principles of Rich Web Applications", author: "Guillermo Rauch", date: "16.12.2025" },
            ].map((bookmark, idx) => (
              <div key={idx} className="border border-black p-8">
                <h3 className="font-bold mb-3 border-b border-black pb-3 text-lg">{bookmark.title}</h3>
                <p className="text-sm text-black mb-4">{bookmark.author}</p>
                <p className="text-xs text-black border-t border-black pt-4">{bookmark.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 border-b border-black pb-8">Stack</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Tailwind CSS", "MongoDB", "Docker", "Git", "GitHub", "Figma", "Framer"].map((tech, idx) => (
              <div key={idx} className="flex items-center justify-center p-6 bg-white border border-black text-sm font-medium">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-32 px-8 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16 border-b border-black pb-8">
            <h2 className="text-5xl font-bold">Blog</h2>
            <span className="text-lg text-black border border-black px-4 py-2">(32)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "React Wheel Picker joins Vercel Open Source Program", date: "24.07.2025" },
              { title: "Followed by @shadowcn on X", date: "21.06.2025" },
              { title: "Twemoji", date: "04.04.2026" },
              { title: "Middle Truncation", date: "01.04.2026" },
            ].map((post, idx) => (
              <div key={idx} className="border border-black p-8 cursor-pointer hover:bg-black hover:text-white transition">
                <div className="w-full h-40 bg-gray-50 border border-black mb-6"></div>
                <h3 className="font-bold mb-3 border-b border-black pb-3 text-lg">{post.title}</h3>
                <p className="text-sm">{post.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black py-16 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-black mb-8 border-b border-black pb-8">
            Inspired by tailwindcss.com / ui.shadcn.com / vercel.com
          </p>
          <p className="text-sm text-black mb-8">
            Built by <a href="#" className="font-bold border-b border-black">yash bansod</a>
          </p>
          <div className="flex justify-center gap-6 mt-8">
            <a href="#" className="text-black border border-black px-4 py-2 font-medium hover:bg-black hover:text-white transition">GitHub</a>
            <a href="#" className="text-black border border-black px-4 py-2 font-medium hover:bg-black hover:text-white transition">LinkedIn</a>
            <a href="#" className="text-black border border-black px-4 py-2 font-medium hover:bg-black hover:text-white transition">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
