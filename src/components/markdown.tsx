import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeExternalLinks from 'rehype-external-links'

const UTM_PARAMS = {
  utm_source: 'portfolio',
  utm_medium: 'about',
  utm_campaign: 'profile',
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[
        rehypeRaw,
        [
          rehypeExternalLinks,
          {
            target: '_blank',
            rel: 'nofollow noopener',
          },
        ],
      ]}
    >
      {children}
    </ReactMarkdown>
  )
}
