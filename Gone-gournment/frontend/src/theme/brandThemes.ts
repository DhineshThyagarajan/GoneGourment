export interface CityTheme {
  background: string; // CSS gradient base
  overlayGradient?: string;
  landmarkEmoji?: string;
  taglineSuffix?: string;
  image?: string; // NEW: city-specific image URL
}

export interface BrandTheme {
  code: string;
  displayName: string;
  className: string;
  headerGradient: string;
  background: string;
  accent: string;
  accentAlt: string;
  textOnAccent: string;
  description: string;
  emoji: string;
  overlayGradient?: string;
  image?: string; // NEW: brand-wide hero image
  cityBackgrounds?: Record<string, CityTheme>;
}

export const brandThemes: Record<string, BrandTheme> = {
  TACOHUT: {
    code: 'TACOHUT',
    displayName: 'Taco Hut',
    className: 'brand-theme-tacohut',
    headerGradient: 'linear-gradient(135deg,#ff8a29,#ff512f)',
    background: 'linear-gradient(140deg,#fff4ec 0%,#ffe2cc 35%,#ffd4b0 70%,#ffc393 100%)',
    accent: '#ff6a1a',
    accentAlt: '#ff874d',
    textOnAccent: '#fff',
    description: 'Bold Tex‑Mex flavors, zesty salsas, fire‑roasted goodness.',
    emoji: '🌮',
    overlayGradient: 'radial-gradient(circle at 30% 20%, rgba(255,140,64,0.45) 0%, rgba(255,140,64,0) 60%), radial-gradient(circle at 80% 70%, rgba(255,81,47,0.35) 0%, rgba(255,81,47,0) 65%)',
    image: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=1600&q=80',
    cityBackgrounds: {
      'new york': { background: 'linear-gradient(150deg,#ffecd2 0%,#fcb69f 40%,#ff9966 100%)', landmarkEmoji: '🗽', taglineSuffix: 'NY street fusion.', overlayGradient: 'radial-gradient(circle at 15% 25%,rgba(255,150,90,.55)0%,rgba(255,150,90,0)55%)', image: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=1600&q=80' },
      'los angeles': { background: 'linear-gradient(145deg,#ffe29f 0%,#ffa99f 48%,#ff719a 100%)', landmarkEmoji: '🌴', taglineSuffix: 'LA sunset spice.', overlayGradient: 'radial-gradient(circle at 80% 20%,rgba(255,140,140,.45)0%,rgba(255,140,140,0)60%)', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1600&q=80' },
      'chicago': { background: 'linear-gradient(140deg,#f6d365 0%,#fda085 100%)', landmarkEmoji: '🌬️', taglineSuffix: 'Windy city heat.', overlayGradient: 'radial-gradient(circle at 70% 75%,rgba(246,210,101,.5)0%,rgba(246,210,101,0)60%)', image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=1600&q=80' },
      'austin': { background: 'linear-gradient(145deg,#fddb92 0%,#d1fdff 100%)', landmarkEmoji: '🎸', taglineSuffix: 'Austin fire & flare.', overlayGradient: 'radial-gradient(circle at 20% 80%,rgba(253,219,146,.55)0%,rgba(253,219,146,0)65%)', image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=1600&q=80' }
    }
  },
  PIZZAPAL: {
    code: 'PIZZAPAL',
    displayName: 'Pizza Pal',
    className: 'brand-theme-pizzapal',
    headerGradient: 'linear-gradient(135deg,#ff512f,#dd2476)',
    background: 'linear-gradient(145deg,#fff5f2 0%,#ffe0db 45%,#ffd2cb 85%)',
    accent: '#e84025',
    accentAlt: '#ff684c',
    textOnAccent: '#fff',
    description: 'Stone‑fired crusts, bubbling cheese, rustic toppings.',
    emoji: '🍕',
    overlayGradient: 'radial-gradient(circle at 75% 25%, rgba(255,96,64,0.40) 0%, rgba(255,96,64,0) 60%)',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1600&q=80',
    cityBackgrounds: {
      'new york': { background: 'linear-gradient(145deg,#fdfcfb 0%,#e2d1c3 100%)', landmarkEmoji: '🗽', taglineSuffix: 'Classic slice capital.', overlayGradient: 'radial-gradient(circle at 25% 70%,rgba(226,209,195,.55)0%,rgba(226,209,195,0)65%)', image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=1600&q=80' },
      'boston': { background: 'linear-gradient(150deg,#f3e7e9 0%,#e3eeff 99%,#e3eeff 100%)', landmarkEmoji: '⚓', taglineSuffix: 'Harbor hearth bake.', overlayGradient: 'radial-gradient(circle at 80% 30%,rgba(243,231,233,.55)0%,rgba(243,231,233,0)65%)', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80' },
      'san francisco': { background: 'linear-gradient(160deg,#f6d365 0%,#fda085 100%)', landmarkEmoji: '🌉', taglineSuffix: 'Bay artisan fire.', overlayGradient: 'radial-gradient(circle at 60% 85%,rgba(246,211,101,.55)0%,rgba(246,211,101,0)60%)', image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=1600&q=80' }
    }
  },
  BURGERBARN: {
    code: 'BURGERBARN',
    displayName: 'Burger Barn',
    className: 'brand-theme-burgerbarn',
    headerGradient: 'linear-gradient(135deg,#b86b00,#ffb347)',
    background: 'linear-gradient(150deg,#fff7ed 0%,#ffe9cc 50%,#ffdfae 95%)',
    accent: '#d97a12',
    accentAlt: '#f59f38',
    textOnAccent: '#fff',
    description: 'Char‑grilled classics, smoky sauces, hearty layers.',
    emoji: '🍔',
    overlayGradient: 'radial-gradient(circle at 20% 30%, rgba(184,107,0,0.35) 0%, rgba(184,107,0,0) 55%)',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=80',
    cityBackgrounds: {
      'new york': { background: 'linear-gradient(145deg,#f8efd4 0%,#f1d1b5 100%)', landmarkEmoji: '🗽', taglineSuffix: 'Urban grill craft.', overlayGradient: 'radial-gradient(circle at 10% 80%,rgba(248,239,212,.5)0%,rgba(248,239,212,0)60%)', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80' },
      'san francisco': { background: 'linear-gradient(140deg,#f9d29d 0%,#ffd8cb 100%)', landmarkEmoji: '🌉', taglineSuffix: 'Golden sear & fog.', overlayGradient: 'radial-gradient(circle at 85% 25%,rgba(249,210,157,.5)0%,rgba(249,210,157,0)60%)', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1600&q=80' },
      'seattle': { background: 'linear-gradient(145deg,#cfd9df 0%,#e2ebf0 100%)', landmarkEmoji: '☔', taglineSuffix: 'Rain-kissed smoke.', overlayGradient: 'radial-gradient(circle at 65% 15%,rgba(207,217,223,.45)0%,rgba(207,217,223,0)55%)', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1600&q=80' }
    }
  },
  SALADSPOT: {
    code: 'SALADSPOT',
    displayName: 'Salad Spot',
    className: 'brand-theme-saladspot',
    headerGradient: 'linear-gradient(135deg,#16a34a,#4ade80)',
    background: 'linear-gradient(160deg,#f1fff2 0%,#dfffe6 40%,#c8f9d6 90%)',
    accent: '#16a34a',
    accentAlt: '#34d160',
    textOnAccent: '#ffffff',
    description: 'Crisp greens, vibrant dressings, mindful freshness.',
    emoji: '🥗',
    overlayGradient: 'radial-gradient(circle at 60% 40%, rgba(22,163,74,0.30) 0%, rgba(22,163,74,0) 55%)',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=1600&q=80',
    cityBackgrounds: {
      'austin': { background: 'linear-gradient(145deg,#d4fc79 0%,#96e6a1 100%)', landmarkEmoji: '🎸', taglineSuffix: 'Hill Country fresh.', overlayGradient: 'radial-gradient(circle at 30% 75%,rgba(150,230,161,.55)0%,rgba(150,230,161,0)65%)', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=80' },
      'new york': { background: 'linear-gradient(155deg,#e0ffef 0%,#c6ffe5 100%)', landmarkEmoji: '🗽', taglineSuffix: 'Vertical garden vibe.', overlayGradient: 'radial-gradient(circle at 70% 20%,rgba(192,255,220,.55)0%,rgba(192,255,220,0)65%)', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80' }
    }
  }
};

export const getBrandTheme = (code?: string): BrandTheme | undefined => {
  if (!code) return undefined;
  return brandThemes[code.toUpperCase()];
};

export const getBrandCityBackground = (brandCode?: string, city?: string): CityTheme | undefined => {
  if (!brandCode || !city) return undefined;
  const theme = getBrandTheme(brandCode);
  if (!theme || !theme.cityBackgrounds) return undefined;
  return theme.cityBackgrounds[city.toLowerCase()];
};
