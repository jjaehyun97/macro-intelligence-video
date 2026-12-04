const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const L = process.argv[2]||'en'; await ctx.addInitScript(`localStorage.setItem('mi.lang','${L}');localStorage.setItem('mi.theme','dark');`);
  const p = await ctx.newPage();
  const tabs = ['dashboard','global','agents','scenarios','markets','advisory','occupations','household','simulator','ask','backtest','news','architecture'];
  for (const t of tabs) {
    await p.goto('https://macro-intelligence-demo.vercel.app/#'+t, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `shots/${process.argv[2]||'en'}-${t}.png` });
  }
  await b.close();
})();
