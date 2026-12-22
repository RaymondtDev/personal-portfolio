import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

const html = readFileSync('dist/index.html', 'utf8')
const canonical = 'https://www.raymondtdev.co.za/'
const body = html.split('<body>')[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ')
const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']

test('the first HTML response includes visible services, locations and contact details', () => {
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  assert.match(html, /<title>[^<]*KwaMhlanga[^<]*Pretoria/)
  for (const text of ['KwaMhlanga', 'Mpumalanga', 'Pretoria', 'Gauteng', 'remotely', 'R250 each']) {
    assert.ok(body.includes(text), 'Missing ' + text)
  }
  assert.match(body, /Website and hosting management is optional.*R250 per month/)
  const person = graph.find(node => node['@type'] === 'Person')
  for (const uri of ['tel:' + person.telephone, 'mailto:' + person.email]) {
    assert.ok(html.includes('href="' + uri + '"'))
  }
})

test('structured service data matches visible starting prices and optional monthly fee', () => {
  const service = graph.find(node => node['@type'] === 'Service')
  for (const place of service.areaServed) {
    assert.ok(body.includes(place.name) && body.includes(place.containedInPlace.name))
  }
  const offers = service.hasOfferCatalog.itemListElement
  assert.equal(offers.length, 4)
  for (const { itemOffered, priceSpecification: price } of offers) {
    assert.ok(body.includes(itemOffered.name))
    assert.equal(price.priceCurrency, 'ZAR')
    if (price.unitCode === 'MON') {
      assert.equal(price.price, 250)
      assert.ok(body.includes('R' + price.price + ' per month'))
    } else {
      assert.ok(body.includes('From R' + price.minPrice.toLocaleString('en-US')))
    }
  }
})

test('crawlers and sharing platforms see one production URL and a local social image', () => {
  assert.equal(html.match(/rel="canonical"/g)?.length, 1)
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'))
  assert.ok(html.includes('property="og:url" content="' + canonical + '"'))
  assert.equal(graph.find(node => node['@type'] === 'WebSite').url, canonical)
  assert.ok(readFileSync('dist/robots.txt', 'utf8').includes('Sitemap: ' + canonical + 'sitemap.xml'))
  assert.ok(readFileSync('dist/sitemap.xml', 'utf8').includes('<loc>' + canonical + '</loc>'))
  const image = html.match(/property="og:image" content="([^"]+)"/)[1]
  assert.ok(image.startsWith(canonical) && existsSync('dist/' + image.slice(canonical.length)))
  assert.ok(html.includes('name="twitter:image" content="' + image + '"'))
})
