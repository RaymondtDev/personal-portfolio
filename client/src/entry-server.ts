import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { management, packages, profile } from './content'

export function render() {
  return renderToString(createSSRApp(App))
}

const url = profile.origin + '/'
const person = { '@id': url + '#raymond' }
const areaServed = [
  { name: 'KwaMhlanga', province: 'Mpumalanga' },
  { name: 'Pretoria', province: 'Gauteng' },
].map(({ name, province }) => ({
  '@type': 'City',
  name,
  containedInPlace: {
    '@type': 'AdministrativeArea',
    name: province,
    containedInPlace: { '@type': 'Country', name: 'South Africa' },
  },
}))

// Use the same package data as the visible pricing section. Starting prices are not fixed fees.
const offers = packages.map(({ name, description, price }) => ({
  '@type': 'Offer',
  url: url + '#pricing',
  itemOffered: { '@type': 'Service', name, description, provider: person },
  priceSpecification: {
    '@type': 'PriceSpecification',
    minPrice: Number(price.replaceAll(',', '')),
    priceCurrency: 'ZAR',
  },
}))

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'RaymondtDev',
      url,
      inLanguage: 'en-ZA',
      publisher: person,
    },
    {
      '@type': 'Person',
      ...person,
      name: 'Raymond',
      alternateName: 'RaymondtDev',
      jobTitle: 'Full-stack web developer',
      url,
      email: profile.email,
      telephone: profile.phone,
      sameAs: [profile.github, profile.linkedin],
    },
    {
      '@type': 'Service',
      name: 'Web development',
      description: 'Websites, web applications and dashboards for local and remote clients.',
      provider: person,
      areaServed,
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: url + '#contact' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web development pricing',
        itemListElement: [
          ...offers,
          {
            '@type': 'Offer',
            url: url + '#pricing',
            itemOffered: {
              '@type': 'Service',
              name: management.name,
              description: 'Optional with every website package.',
              provider: person,
            },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: management.monthlyPrice,
              priceCurrency: 'ZAR',
              unitCode: 'MON',
              unitText: 'month',
            },
          },
        ],
      },
    },
  ],
}
