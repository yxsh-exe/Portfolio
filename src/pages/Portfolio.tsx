import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">CD</div>
          <div className="flex gap-8 items-center">
            <a href="#components" className="text-sm text-gray-600 hover:text-black">Components</a>
            <a href="#blocks" className="text-sm text-gray-600 hover:text-black">Blocks</a>
            <a href="#blog" className="text-sm text-gray-600 hover:text-black">Blog</a>
            <a href="#sponsors" className="text-sm text-gray-600 hover:text-black">Sponsors</a>
            <button className="text-sm text-gray-600">🔍</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        {/* Grid Pattern Background with Border */}
        <div className="relative rounded-3xl border-2 border-gray-300 bg-white overflow-hidden">
          {/* Decorative grid background */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle, #000 0.5px, transparent 0.5px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Decorative corner diamonds */}
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-black rotate-45" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-black rotate-45" />
          <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-black rotate-45" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-black rotate-45" />

          {/* Content */}
          <div className="relative z-10 p-12 md:p-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm text-gray-500 mb-4">Design Engineer</p>
                <h1 className="text-6xl font-bold mb-6">Yash Bansod</h1>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  A design engineer and developer passionate about creating beautiful, functional web experiences. Specialized in modern web technologies and pixel-perfect execution.
                </p>
                <div className="flex gap-6">
                  <a href="#" className="text-2xl text-gray-700 hover:text-black transition">
                    <FaGithub />
                  </a>
                  <a href="#" className="text-2xl text-gray-700 hover:text-black transition">
                    <FaLinkedin />
                  </a>
                  <a href="#" className="text-2xl text-gray-700 hover:text-black transition">
                    <FaTwitter />
                  </a>
                </div>
              </div>
              <div>
                <div className="w-full aspect-square bg-gray-200 rounded-2xl overflow-hidden">
                  <img
                    src="/yash.jpg"
                    alt="Yash Bansod"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23ddd' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='%23999' text-anchor='middle' dy='.3em'%3EProfile Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">About</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4">Experience</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Full-stack developer with 1+ year of experience building modern web applications. Specialized in React, TypeScript, and Node.js with a focus on creating scalable, user-centric solutions.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Passionate about exploring new technologies and turning ideas into polished, thoughtfully crafted products that solve real problems.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Highlights</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• 12k+ weekly downloads on npm</li>
                <li>• Creator of React Wheel Picker</li>
                <li>• Open source contributor</li>
                <li>• Vercel OSS Program summer 2025 cohort</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold">Projects</h2>
            <span className="text-gray-500 text-sm">(12)</span>
          </div>

          <div className="space-y-6">
            {/* Featured Project */}
            <div className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-400 transition">
              <div className="aspect-video bg-gray-100 overflow-hidden">
                <img
                  src="/project-1.png"
                  alt="React Wheel Picker"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect fill='%23ddd' width='800' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='%23999' text-anchor='middle' dy='.3em'%3EProject Thumbnail%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">React Wheel Picker</h3>
                    <p className="text-sm text-gray-500 mt-1">05.2025 – ∞</p>
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className="text-gray-400 hover:text-black">🔗</a>
                  </div>
                </div>
                <p className="text-gray-700 mb-6">
                  iOS-like wheel picker for React with smooth inertia scrolling and infinite loop support. Features natural touch scrolling, mouse drag for desktop, and full keyboard navigation.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-sm rounded-full">React</span>
                  <span className="px-3 py-1 bg-gray-100 text-sm rounded-full">TypeScript</span>
                  <span className="px-3 py-1 bg-gray-100 text-sm rounded-full">npm Package</span>
                </div>
              </div>
            </div>

            {/* Grid Projects */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "chahdai.com", date: "01.2025 – ∞", tags: ["Next.js", "Tailwind", "Personal"] },
                { name: "quaric.com", date: "03.2024 – ∞", tags: ["Design", "Branding"] },
                { name: "ZaDark", date: "01.2022 – ∞", tags: ["Chrome Extension", "Product"] },
              ].map((project, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-gray-400 transition">
                  <h3 className="text-lg font-semibold mb-2">{project.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{project.date}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-xs rounded">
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
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Experience</h2>

          <div className="space-y-8">
            <div className="border-l-2 border-gray-300 pl-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-bold">Design Engineer</h3>
                <span className="text-sm text-gray-500">Full-time | 01.2026 – ∞</span>
              </div>
              <p className="text-gray-600 mb-3">at Shadowcraft</p>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• Work on the registry and React component library</li>
                <li>• Design and build Pro application components and blocks</li>
              </ul>
            </div>

            <div className="border-l-2 border-gray-300 pl-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-bold">Design Engineer</h3>
                <span className="text-sm text-gray-500">Part-time | 03.2024 – ∞</span>
              </div>
              <p className="text-gray-600 mb-3">at Quaric</p>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• Full-stack development and UI/UX design</li>
                <li>• Building brand identity and design systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold">Certifications</h2>
            <span className="text-gray-500 text-sm">(19)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Gemini Certified Educator", issuer: "Google for Education", date: "09.12.2025" },
              { title: "Animations on the Web", issuer: "animations.dev", date: "03.11.2025" },
              { title: "Certificate of Trademark Registration", issuer: "Intellectual Property Office of Viet Nam", date: "18.08.2025" },
            ].map((cert, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold mb-2">{cert.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{cert.issuer}</p>
                <p className="text-xs text-gray-500">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bookmarks Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold">Bookmarks</h2>
            <span className="text-gray-500 text-sm">(9)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "How we think about design", author: "Resend", date: "20.12.2025" },
              { title: "Philosophy", author: "Resend", date: "20.12.2025" },
              { title: "7 Principles of Rich Web Applications", author: "Guillermo Rauch", date: "16.12.2025" },
            ].map((bookmark, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-gray-400 transition">
                <h3 className="font-semibold mb-2">{bookmark.title}</h3>
                <p className="text-sm text-gray-600">{bookmark.author}</p>
                <p className="text-xs text-gray-500 mt-2">{bookmark.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Stack</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Tailwind CSS", "MongoDB", "Docker", "Git", "GitHub", "Figma", "Framer"].map((tech, idx) => (
              <div key={idx} className="flex items-center justify-center p-4 bg-gray-100 rounded-lg text-sm font-medium">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold">Blog</h2>
            <span className="text-gray-500 text-sm">(32)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "React Wheel Picker joins Vercel Open Source Program", date: "24.07.2025" },
              { title: "Followed by @shadowcn on X", date: "21.06.2025" },
              { title: "Twemoji", date: "04.04.2026" },
              { title: "Middle Truncation", date: "01.04.2026" },
            ].map((post, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-gray-400 transition cursor-pointer">
                <div className="w-full h-32 bg-gray-200 rounded mb-4"></div>
                <h3 className="font-semibold mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500">{post.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600 mb-6">
            Inspired by tailwindcss.com / ui.shadcn.com / vercel.com
          </p>
          <p className="text-sm text-gray-500">
            Built by <a href="#" className="underline hover:text-gray-700">yash bansod</a>
          </p>
          <div className="flex justify-center gap-6 mt-8">
            <a href="#" className="text-gray-600 hover:text-black">GitHub</a>
            <a href="#" className="text-gray-600 hover:text-black">LinkedIn</a>
            <a href="#" className="text-gray-600 hover:text-black">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
