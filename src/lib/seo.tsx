import { useEffect } from 'react'
import { SITE } from '../data/site'
import type { FaqItem } from '../data/types'

interface SeoProps {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  faqs?: FaqItem[]
  breadcrumbs?: { name: string; path: string }[]
  noindex?: boolean
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function setJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function removeJsonLd(id: string) {
  document.getElementById(id)?.remove()
}

export function useSeo({ title, description, path, type = 'website', faqs, breadcrumbs, noindex }: SeoProps) {
  useEffect(() => {
    const fullTitle = title
    const url = `${SITE.url}${path}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setLink('canonical', url)

    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', SITE.brand)
    setMeta('property', 'og:image', `${SITE.url}/og-image.svg`)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', `${SITE.url}/og-image.svg`)

    if (faqs && faqs.length > 0) {
      setJsonLd('faq-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      })
    } else {
      removeJsonLd('faq-jsonld')
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      setJsonLd('breadcrumb-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${SITE.url}${b.path}`,
        })),
      })
    } else {
      removeJsonLd('breadcrumb-jsonld')
    }

    return () => {
      removeJsonLd('faq-jsonld')
      removeJsonLd('breadcrumb-jsonld')
    }
  }, [title, description, path, type, faqs, breadcrumbs, noindex])
}

export function useOrganizationSchema() {
  useEffect(() => {
    setJsonLd('org-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE.brand,
      url: SITE.url,
      description:
        'RevXForge is a B2B revenue research, benchmarking and diagnostics platform within MOTM Technologies.',
      parentOrganization: {
        '@type': 'Organization',
        name: SITE.parentOrg,
      },
    })
    setJsonLd('website-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.brand,
      url: SITE.url,
    })
    return () => {
      removeJsonLd('org-jsonld')
      removeJsonLd('website-jsonld')
    }
  }, [])
}
