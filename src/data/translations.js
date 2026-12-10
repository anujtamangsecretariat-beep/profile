import heroData from './hero.json';
import homeSections from './home-sections.json';
import aboutData from './about.json';
import contactData from './contact.json';
import siteData from './site.json';

export const heroStyle = heroData.fontStyle || 'font-editorial';
export const heroAccentColor = heroData.accentColor || 'default';

const translations = {
  en: {
    meta: {
      ogLocale: 'en_US',
      htmlLang: 'en',
      pages: {
        home: {
          title: siteData.en.meta.homeTitle,
          description: siteData.en.meta.homeDescription,
        },
        about: {
          title: siteData.en.meta.aboutTitle,
          description: siteData.en.meta.aboutDescription,
        },
        contact: {
          title: siteData.en.meta.contactTitle,
          description: siteData.en.meta.contactDescription,
        },
        notFound: {
          title: 'Page not found — Anuj Tamang',
          description: 'The page you were looking for could not be found.',
        },
      },
    },
    a11y: {
      skip: 'Skip to main content',
      primaryNav: 'Primary navigation',
      footerNav: 'Footer navigation',
      language: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      backToTop: 'Back to top',
      external: 'Opens in a new tab',
      profileImage: heroData.en.imageAlt || 'Portrait of Anuj Tamang',
    },
    nav: siteData.en.nav,
    brand: siteData.en.brand,
    common: siteData.en.common,
    home: {
      hero: {
        eyebrow: heroData.en.eyebrow,
        statement: heroData.en.statement,
        intro: heroData.en.intro,
        primary: heroData.en.primary,
        secondary: heroData.en.secondary,
        image: heroData.image || '',
        imageAlt: heroData.en.imageAlt || 'Portrait of Anuj Tamang',
        imageCaption: heroData.en.imageCaption || 'Anuj Tamang · Nepal',
        index: '01',
        themes: heroData.en.themes,
      },
      about: homeSections.en.about,
      principles: homeSections.en.principles,
      closing: homeSections.en.closing,
    },
    about: {
      hero: {
        ...aboutData.en.hero,
        image: aboutData.image || '',
        index: '02',
      },
      essay: {
        paragraphs: aboutData.en.essay.map((item) =>
          typeof item === 'string' ? item : item.text
        ),
      },
      closing: aboutData.en.closing,
    },
    contact: contactData.en,
    footer: siteData.en.footer,
    notFound: {
      eyebrow: '404',
      heading: 'This path ends here.',
      body: 'The page you were looking for may have moved, or never existed. The way home is still open.',
      home: siteData.en.common.backHome,
      contact: siteData.en.common.getInTouch,
    },
  },

  ne: {
    meta: {
      ogLocale: 'ne_NP',
      htmlLang: 'ne',
      pages: {
        home: {
          title: siteData.ne.meta.homeTitle,
          description: siteData.ne.meta.homeDescription,
        },
        about: {
          title: siteData.ne.meta.aboutTitle,
          description: siteData.ne.meta.aboutDescription,
        },
        contact: {
          title: siteData.ne.meta.contactTitle,
          description: siteData.ne.meta.contactDescription,
        },
        notFound: {
          title: 'पृष्ठ भेटिएन — अनुज तामाङ',
          description: 'तपाईंले खोज्नुभएको पृष्ठ भेटिएन।',
        },
      },
    },
    a11y: {
      skip: 'मुख्य सामग्रीमा जानुहोस्',
      primaryNav: 'मुख्य नेभिगेसन',
      footerNav: 'फुटर नेभिगेसन',
      language: 'भाषा',
      openMenu: 'नेभिगेसन मेनु खोल्नुहोस्',
      closeMenu: 'नेभिगेसन मेनु बन्द गर्नुहोस्',
      backToTop: 'माथि जानुहोस्',
      external: 'नयाँ ट्याबमा खोलिन्छ',
      profileImage: heroData.ne.imageAlt || 'अनुज तामाङको तस्बिर',
    },
    nav: siteData.ne.nav,
    brand: siteData.ne.brand,
    common: siteData.ne.common,
    home: {
      hero: {
        eyebrow: heroData.ne.eyebrow,
        statement: heroData.ne.statement,
        intro: heroData.ne.intro,
        primary: heroData.ne.primary,
        secondary: heroData.ne.secondary,
        image: heroData.image || '',
        imageAlt: heroData.ne.imageAlt || 'अनुज तामाङको तस्बिर',
        imageCaption: heroData.ne.imageCaption || 'अनुज तामाङ · नेपाल',
        index: '०१',
        themes: heroData.ne.themes,
      },
      about: homeSections.ne.about,
      principles: homeSections.ne.principles,
      closing: homeSections.ne.closing,
    },
    about: {
      hero: {
        ...aboutData.ne.hero,
        image: aboutData.image || '',
        index: '०२',
      },
      essay: {
        paragraphs: aboutData.ne.essay.map((item) =>
          typeof item === 'string' ? item : item.text
        ),
      },
      closing: aboutData.ne.closing,
    },
    contact: contactData.ne,
    footer: siteData.ne.footer,
    notFound: {
      eyebrow: '४०४',
      heading: 'यो बाटो यहीँ टुंगिन्छ।',
      body: 'तपाईंले खोज्नुभएको पृष्ठ सर्न सक्छ वा कहिल्यै नभएको हुन सक्छ। घर फर्कने बाटो भने खुला छ।',
      home: siteData.ne.common.backHome,
      contact: siteData.ne.common.getInTouch,
    },
  },
};

export default translations;