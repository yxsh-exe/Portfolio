import { ArrowUpRight } from "phosphor-react"

export function SocialLinks() {
  const socials = [
    {
      id: 'github',
      name: 'GitHub',
      image: 'https://assets.chanhdai.com/images/link-icons/github.webp?v=2',
      href: 'https://github.com/yxsh-exe',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      image: 'https://assets.chanhdai.com/images/link-icons/linkedin.webp?v=2',
      href: 'https://www.linkedin.com/in/yash-bansod-b61471268/',
    },
    {
      id: 'x',
      name: 'X',
      image: 'https://assets.chanhdai.com/images/link-icons/x.webp?v=2',
      href: 'https://x.com/Yash051104',
    },
  ]

  return (
    <div className="flex flex-col gap-3 p-4 sm:grid sm:grid-cols-3 sm:p-0 sm:gap-0 border-t sm:border-l border-line">
      {socials.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex cursor-pointer items-center gap-4 p-4 sm:pr-2 border border-line sm:border-0 sm:border-r sm:border-line overflow-hidden sm:rounded-none rounded-xl"
        >
          <div className="absolute inset-x-0 bottom-0 h-0 bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:h-full z-0" />
          <div className="relative z-10 size-8 shrink-0">
            <img
              src={social.image}
              alt={social.name}
              className="size-8 rounded-xl select-none"
            />
            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/10 ring-inset dark:ring-white/15" />
          </div>
          <span className="relative z-10 flex-1 font-medium text-sm transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:text-black">
            {social.name}
          </span>
          <ArrowUpRight size={16} className="relative z-10 text-muted-foreground flex-shrink-0 transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:text-black" weight="bold" />
        </a>
      ))}
    </div>
  )
}
