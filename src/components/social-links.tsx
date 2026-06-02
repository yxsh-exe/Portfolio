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
          className="flex cursor-pointer items-center gap-4 p-4 sm:pr-2 border border-line sm:border-0 sm:border-r sm:border-line hover:bg-accent-muted rounded-xl sm:rounded-none"
        >
          <div className="relative size-8 shrink-0">
            <img
              src={social.image}
              alt={social.name}
              className="size-8 rounded-xl select-none"
            />
            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/10 ring-inset dark:ring-white/15" />
          </div>
          <span className="flex-1 font-medium text-sm">
            {social.name}
          </span>
          <ArrowUpRight size={16} className="text-muted-foreground flex-shrink-0" weight="bold" />
        </a>
      ))}
    </div>
  )
}
