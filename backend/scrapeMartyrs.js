const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://shohid.info/?lang=en', { waitUntil: 'networkidle2' });

  // Wait for martyr cards to appear
  await page.waitForSelector('.cursor-pointer.relative.group.lg\\:shadow-sm.lg\\:hover\\:shadow.rounded.duration-500.transition.ease-in-out');

  // Extract data
  const martyrs = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('.cursor-pointer.relative.group.lg\\:shadow-sm.lg\\:hover\\:shadow.rounded.duration-500.transition.ease-in-out'));
    return cards.map(card => {
      const img = card.querySelector('img');
      const name = card.querySelector('h3')?.innerText || '';
      // Occupation and district are inside the first <p> with spans
      const infoSpans = card.querySelectorAll('p.mt-1 span');
      const occupation = infoSpans[0]?.innerText || '';
      const district = infoSpans[1]?.innerText || '';
      // Date of shahadah is in the second <p>
      const date = card.querySelector('p.text-gray-600')?.innerText || '';
      return {
        name,
        picture: img ? img.src : '',
        occupation,
        district,
        dateOfShahadah: date
      };
    });
  });

  fs.writeFileSync('martyrs.json', JSON.stringify(martyrs, null, 2));
  console.log('Scraping complete. Data saved to martyrs.json');

  await browser.close();
})();