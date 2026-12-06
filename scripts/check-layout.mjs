// Dev check: loads the preview build in headless Chrome, reports overflow
// and console errors, and saves screenshots at phone and desktop widths.
import puppeteer from 'puppeteer-core'

const OUT = process.argv[2] ?? '.'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true })

for (const [name, vp] of Object.entries({
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  tablet: { width: 820, height: 1180, isMobile: true, hasTouch: true },
  desktop: { width: 1440, height: 900 },
})) {
  const page = await browser.newPage()
  const errors = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.setViewport(vp)
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })

  // Scroll through so every reveal fires, then back to the top.
  const h = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < h; y += vp.height / 2) {
    await page.evaluate((y) => window.scrollTo(0, y), y)
    await new Promise((r) => setTimeout(r, 120))
  }
  await new Promise((r) => setTimeout(r, 1200))
  await page.evaluate(() => window.scrollTo(0, 0))
  await new Promise((r) => setTimeout(r, 400))

  const r = await page.evaluate(() => ({
    vw: document.documentElement.clientWidth,
    sw: document.documentElement.scrollWidth,
  }))
  console.log(name, JSON.stringify(r), 'errors:', errors)
  await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true })
  await page.close()
}
await browser.close()
