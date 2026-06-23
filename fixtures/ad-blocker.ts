import { type BrowserContext } from '@playwright/test';

const AD_PATTERNS = [
  /googleads/i,
  /doubleclick/i,
  /googletagmanager/i,
  /google-analytics/i,
  /adsbygoogle/i,
  /googlesyndication/i,
  /google\.com\/pagead/i,
  /adtrafficquality/i,
  /adsystem/i,
];

export async function blockAds(context: BrowserContext): Promise<void> {
  await context.route('**/*', async (route) => {
    const url = route.request().url();
    const isAd = AD_PATTERNS.some((pattern) => pattern.test(url));

    if (isAd) {
      await route.abort();
    } else {
      await route.continue();
    }
  });
}
