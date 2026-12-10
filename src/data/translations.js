  /**
   * All visible copy lives here, in English and Nepali.
   * Components resolve dotted keys through src/lib/i18n.js.
   *
   * Editorial rule: never add invented dates, places, organisations,
   * achievements or quotations. Mark unverified material as such.
   */
  import heroData from './hero.json';

  export const heroStyle = heroData.fontStyle;

  const translations = {
    en: {
      meta: {
        ogLocale: 'en_US',
        htmlLang: 'en',
        pages: {
          home: {
            title: 'Anuj Tamang — Personal website from Nepal',
            description:
              'The personal website of Anuj Tamang (अनुज तामाङ), from Nepal — a story of kindness, resilience, service, and the road ahead.',
          },
          about: {
            title: 'About Anuj Tamang — Story, values and vision',
            description:
              'A respectful portrait of Anuj Tamang: his roots in Nepal, the challenges that shaped him, the values that guide him, and the future he hopes to help build.',
          },
          contact: {
            title: 'Contact Anuj Tamang',
            description:
              'Contact Anuj Tamang — call, email, or write a message that opens straight in Gmail.',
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
        profileImage: 'Portrait of Anuj Tamang',
      },
      nav: {
        home: 'Home',
        about: 'About',
        contact: 'Contact',
        menu: 'Menu',
      },
      brand: {
        name: 'Anuj Tamang',
        initials: 'A',
        location: 'Nepal',
        tagline: 'A personal website from Nepal.',
        home: 'Anuj Tamang — home',
      },
      common: {
        readStory: 'Explore my story',
        getInTouch: 'Get in touch',
        readAbout: 'Read about Anuj',
        backHome: 'Back home',
        email: 'Email',
        social: 'Social',
        location: 'Location',
        notPublished: 'Not published yet',
        opensInNewTab: 'Opens in a new tab',
        copyEmail: 'Copy email address',
        copied: 'Email address copied',
        copyFailed: 'Could not copy the address',
        writeEmail: 'Write an email',
        emailHint: 'This opens your own email app.',
        pending: 'To be confirmed',
      },
      home: {
        hero: {
          eyebrow: heroData.en.eyebrow,
          statement: heroData.en.statement,
          intro: heroData.en.intro,
          primary: heroData.en.primary,
          secondary: heroData.en.secondary,
          imageAlt: 'Portrait of Anuj Tamang',
          imageCaption: 'Anuj Tamang · Nepal',
          index: '01',
          themes: heroData.en.themes,
        },
        about: {
          label: '01 — About',
          heading: '<em>To be good, to live meaningfully.</em>',
          body:
            'I believe the true worth of a person is not measured by how much they have achieved, but by how they treat others and the difference their presence makes. I value honesty, empathy, and a commitment to lifelong learning as the foundations of life. Life does not always go the way we want, but hardships can teach us to be more sensitive, compassionate, and responsible. I strive to understand myself better, push beyond my limits, and do my part to make a positive difference wherever I can.',
        },
        principles: {
          label: '02 — Voice of a Generation',
          heading: '',
          items: [
            {
              numeral: '',
              title: 'The voice of a generation, a question for the future',
              desc: "Nepal’s Gen Z movement on Bhadra 23, 2082 brought the growing demand for change among young Nepalis to the forefront of national debate. Widespread frustration over corruption, lack of accountability, and restrictions on freedom of expression pushed young people to question the direction of their country and their own future.\n\nIn my view, change is not just about transforming systems — it also means changing our way of thinking, our behavior, and our sense of responsibility. Listening to young voices, respecting differing opinions, and refusing to stay silent in the face of injustice are all essential to building a better society.\n\nThe desire for change is necessary, but so is the willingness to pursue it with honesty, wisdom, and human compassion. After all, the future is not built merely by the courage to ask questions, but by the persistent effort to take responsibility for finding answers.\n\nI believe that thinking this way, a personal website can be more than just an introduction — it can be a space that reflects a commitment to becoming a better person, a deeper understanding of one’s generation, and a sense of responsibility towards society.",
            },
          ],
        },
        closing: {
          eyebrow: 'A final thought',
          heading: 'However far the road goes, <em>it is better travelled with others.</em>',
          body:
            'If Anuj’s story resonates, or if there is something worth building together, the door is open.',
          primary: 'Get in touch',
          secondary: 'Read about Anuj',
        },
      },
      about: {
        hero: {
          eyebrow: 'About Anuj',
          name: 'Anuj Tamang',
          headline: 'The name is only a word — <em>the person is a story.</em>',
          intro:
            'A photograph shows the face; it rarely shows the person. The person is known through thought, temperament, and the way one treats the people in front of them. This page is a small attempt at that second portrait.',
          support: 'Beyond a name — a journey still being written.',
          imageAlt: 'Anuj Tamang',
          imageCaption: 'Anuj Tamang · Nepal',
          index: '02',
        },
        essay: {
          paragraphs: [
            'A person’s true identity is not limited to a name, a title, or achievements — it also lives in the impression their life leaves on other people’s hearts. Success and reputation can change with time, but the respect given to someone, the support shown in a difficult hour, and the closeness shared through everyday conduct stay in memory for a long time. I believe life’s most beautiful achievement is to remain in someone’s life as a positive experience.',
            'The Gen-Z movement on Bhadra 23, 2082 became an unforgettable and sensitive chapter of my life. I was injured in the course of it as well. It was not merely an experience of physical injury; it was also a hard experience of understanding life, society, and human sensitivity in greater depth. That event has left its mark on my thinking and my outlook on life. Even so, I do not wish to be defined by that event alone; rather, I want to learn from that experience and move ahead as a more responsible, aware, and humane person.',
            'My journey is still under way. There is much yet to learn, weaknesses of my own to improve, and responsibilities yet to fulfil. I do not consider myself complete, nor do I claim to be. Rather, I try to learn from every experience, accept my mistakes, and become a more responsible, honest, and sensitive person than I was yesterday. The wish that, alongside my own progress, I may also offer something meaningful to others — that wish is the inspiration of my journey.',
          ],
        },
        closing: {
          eyebrow: 'Still in progress',
          heading: '<em>The story is still unwritten —</em> the journey continues.',
          body: 'If something here resonates — or there is something worth building together — the door is open.',
          ctaContact: 'Get in touch',
          ctaHome: 'Back home',
        },
      },
      contact: {
        hero: {
          eyebrow: 'Contact',
          heading: 'Let’s talk.',
          intro: 'Call, write below, or send a message straight from your mail app — every word goes to Anuj’s inbox.',
        },
        card: {
          label: 'Direct contact',
          heading: 'The shortest route.',
          phone: 'Phone',
          phoneMissing: 'The phone number has not been published yet.',
          emailMissing: 'The email address has not been published yet.',
          locationValue: 'Nepal',
        },
        form: {
          label: 'Write a message',
          heading: 'Write your problem or thought — it lands in Anuj’s inbox.',
          nameLabel: 'Your name',
          namePlaceholder: 'Type your name (optional)',
          phoneLabel: 'Your mobile number',
          phonePlaceholder: 'Type your number (optional)',
          messageLabel: 'Your message',
          messagePlaceholder: 'Write your problem, idea, or question here…',
          submit: 'Send',
          hint: 'On a phone, send opens the mail app (Gmail) with your message already written — just press send there. On a computer, it opens Gmail in the browser.',
          pendingNote: 'The message feature activates once the email address is verified.',
          subject: 'Message from the website',
        },
      },
      footer: {
        tagline: 'A personal website from Nepal.',
        explore: 'Explore',
        contact: 'Contact',
        backToTop: 'Back to top',
        rights: 'All rights reserved.',
        note: 'Made to be read slowly.',
      },
      notFound: {
        eyebrow: '404',
        heading: 'This path ends here.',
        body:
          'The page you were looking for may have moved, or never existed. The way home is still open.',
        home: 'Back home',
        contact: 'Get in touch',
      },
    },

    ne: {
      meta: {
        ogLocale: 'ne_NP',
        htmlLang: 'ne',
        pages: {
          home: {
            title: 'अनुज तामाङ — नेपालबाट व्यक्तिगत वेबसाइट',
            description:
              'अनुज तामाङ (Anuj Tamang) को नेपालबाट व्यक्तिगत वेबसाइट — दया, लचकता, सेवा र अघि बढ्ने बाटोको कथा।',
          },
          about: {
            title: 'अनुज तामाङको परिचय — कथा, मूल्य र दृष्टिकोण',
            description:
              'अनुज तामाङको सम्मानजनक परिचय — नेपालमा उहाँका जरा, उहाँलाई बनाएका चुनौतीहरू, उहाँलाई दिशा दिने मूल्यहरू र उहाँले बन्न सघाउन चाहनुभएको भविष्य।',
          },
          contact: {
            title: 'अनुज तामाङसँग सम्पर्क',
            description:
              'अनुज तामाङसँग सम्पर्क — फोन गर्नुहोस्, इमेल लेख्नुहोस्, वा सन्देश लेखी सिधै Gmail बाट पठाउनुहोस्।',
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
        profileImage: 'अनुज तामाङको तस्बिर',
      },
      nav: {
        home: 'गृह',
        about: 'परिचय',
        contact: 'सम्पर्क',
        menu: 'मेनु',
      },
      brand: {
        name: 'अनुज तामाङ',
        initials: 'अ',
        location: 'नेपाल',
        tagline: 'नेपालबाट एउटा व्यक्तिगत वेबसाइट।',
        home: 'अनुज तामाङ — गृहपृष्ठ',
      },
      common: {
        readStory: 'मेरो कथा पढ्नुहोस्',
        getInTouch: 'सम्पर्क गर्नुहोस्',
        readAbout: 'अनुजको बारेमा पढ्नुहोस्',
        backHome: 'गृहपृष्ठ फर्कनुहोस्',
        email: 'इमेल',
        social: 'सामाजिक सञ्जाल',
        location: 'स्थान',
        notPublished: 'अझै प्रकाशित छैन',
        opensInNewTab: 'नयाँ ट्याबमा खोलिन्छ',
        copyEmail: 'इमेल प्रतिलिपि गर्नुहोस्',
        copied: 'इमेल प्रतिलिपि भयो',
        copyFailed: 'प्रतिलिपि गर्न सकिएन',
        writeEmail: 'इमेल लेख्नुहोस्',
        emailHint: 'यसले तपाईंको आफ्नै इमेल एप खोल्नेछ।',
        pending: 'पुष्टि हुन बाँकी',
      },
      home: {
        hero: {
          eyebrow: heroData.ne.eyebrow,
          statement: heroData.ne.statement,
          intro: heroData.ne.intro,
          primary: heroData.ne.primary,
          secondary: heroData.ne.secondary,
          imageAlt: 'अनुज तामाङको तस्बिर',
          imageCaption: 'अनुज तामाङ · नेपाल',
          index: '०१',
          themes: heroData.ne.themes,
        },
        about: {
          label: '०१ — परिचय',
          heading: '<em>असल हुनु, अर्थपूर्ण जीवन जिउनु।</em>',
          body:
            'मेरो विश्वास सरल छ—मान्छेको वास्तविक मूल्य उसले कति हासिल गर्‍यो भन्ने कुराले मात्र होइन, उसले अरूप्रति कस्तो व्यवहार गर्‍यो र आफ्नो उपस्थितिले कस्तो फरक पार्‍यो भन्ने कुराले पनि निर्धारण गर्छ। म इमानदारी, सहानुभूति र निरन्तर सिकाइलाई जीवनका महत्त्वपूर्ण आधार मान्छु। जीवन सधैँ आफूले चाहेझैँ हुँदैन। तर कठिनाइले हामीलाई अझ संवेदनशील, सहानुभूतिपूर्ण र जिम्मेवार बन्न सिकाउन सक्छ। म आफूलाई बुझ्दै, आफ्ना सीमाहरू पार गर्दै र जहाँ सकूँ त्यहाँ सकारात्मक फरक पार्न योगदान दिँदै अघि बढ्न चाहन्छु।',
        },
        principles: {
          label: '०२ — पुस्ताको आवाज',
          heading: '',
          items: [
            {
              numeral: '',
              title: 'एउटा पुस्ताको आवाज, भविष्यप्रतिको प्रश्न',
              desc: '२०८२ भदौ २३ गतेको नेपालको Gen Z आन्दोलनले नेपाली युवाहरूबीच बढ्दै गएको परिवर्तनको चाहनालाई राष्ट्रिय बहसको केन्द्रमा ल्यायो। भ्रष्टाचार, जवाफदेहिताको अभाव र अभिव्यक्ति स्वतन्त्रतामाथिका प्रतिबन्धप्रतिको व्यापक असन्तुष्टिले युवाहरूलाई आफ्नो देश र आफ्नै भविष्यको दिशाबारे प्रश्न उठाउन प्रेरित गर्‍यो।\n\nमेरो विचारमा, परिवर्तनको अर्थ केवल व्यवस्था बदलिनु होइन; सोच, व्यवहार र जिम्मेवारीप्रतिको दृष्टिकोण बदलिनु पनि हो। युवाको आवाज सुन्नु, फरक विचारलाई सम्मान गर्नु र अन्यायको सामु मौन नबस्नु एउटा राम्रो समाज निर्माणका महत्त्वपूर्ण आधार हुन्।\n\nपरिवर्तनको चाहना राख्नु जति आवश्यक छ, त्यसलाई इमानदारी, विवेक र मानवीय संवेदनासँग अघि बढाउनु पनि उत्तिकै महत्त्वपूर्ण छ। किनकि भविष्य केवल प्रश्न उठाउने साहसले होइन, ती प्रश्नको उत्तर खोज्न जिम्मेवारी लिने निरन्तर प्रयासले पनि निर्माण हुन्छ।\n\nमेरो विश्वास छ, यसरी सोच्दा एउटा व्यक्तिगत वेबसाइट केवल परिचयभन्दा पर हुन सक्छ — यो अझ राम्रो मान्छे बन्ने प्रतिबद्धता, आफ्नो पुस्तालाई अझ गहिरो बुझाइ र समाजप्रतिको जिम्मेवारी झल्काउने एउटा ठाउँ हुन सक्छ।',
            },
          ],
        },
        closing: {
          eyebrow: 'एउटा अन्तिम विचार',
          heading: 'बाटो जति लामो भए पनि, <em>अरूसँगै हिँडुँदा अझ राम्रो हुन्छ।</em>',
          body: 'अनुजको कथाले मन छोएको भए, वा सँगै बनाउन लायक केही छ भने, ढोका खुला छ।',
          primary: 'सम्पर्क गर्नुहोस्',
          secondary: 'अनुजको बारेमा पढ्नुहोस्',
        },
      },
      about: {
        hero: {
          eyebrow: 'अनुजको बारेमा',
          name: 'अनुज तामाङ',
          headline: 'नाम त केवल शब्द हो — <em>मान्छे भने एउटा कथा हो।</em>',
          intro:
            'तस्बिरमा अनुहार देखिन्छ, तर मान्छे देखिँदैन। मान्छे आफ्नो सोच, स्वभाव र आफूसामु उभिएका मान्छेहरूसँग व्यवहार गर्ने तरिकाबाट चिनिन्छ। यो पृष्ठ त्यही दोस्रो परिचय गराउने सानो प्रयास हो।',
          support: 'एउटा नामभन्दा पर, निरन्तर बन्दै गरेको जीवनयात्रा।',
          imageAlt: 'अनुज तामाङ',
          imageCaption: 'अनुज तामाङ · नेपाल',
          index: '०२',
        },
        essay: {
          paragraphs: [
            'मान्छेको वास्तविक परिचय उसको नाम, पद वा उपलब्धिमा मात्र सीमित हुँदैन; उसले आफ्नो जीवनमार्फत अरूको मनमा कस्तो छाप छोड्यो भन्नेमा पनि निहित हुन्छ। समयसँगै सफलता र प्रतिष्ठा बदलिन सक्छन्, तर कसैलाई दिएको सम्मान, कठिन समयमा देखाएको साथ र व्यवहारबाट बाँडिएको आत्मीयता लामो समयसम्म सम्झनामा रहिरहन्छ। मेरो विश्वास छ, जीवनको सबैभन्दा सुन्दर उपलब्धि कसैको जीवनमा एउटा सकारात्मक अनुभूति बनेर रहन सक्नु हो।',
            'मेरो जीवनमा २०८२ भदौ २३ गतेको जेन–जी आन्दोलन एउटा अविस्मरणीय र संवेदनशील अध्याय बनेर रह्यो। त्यस आन्दोलनका क्रममा म पनि घाइते भएँ। त्यो केवल शारीरिक चोटको अनुभव मात्र थिएन, जीवन, समाज र मानवीय संवेदनालाई अझ गहिराइबाट बुझ्ने एउटा कठिन अनुभव पनि थियो। त्यस घटनाले मेरो सोच र जीवनप्रतिको दृष्टिकोणमा आफ्नो छाप छोडेको छ। यद्यपि, म आफूलाई त्यस घटनाबाट मात्र परिभाषित गर्न चाहन्नँ; बरु त्यस अनुभवबाट सिक्दै अझ जिम्मेवार, सचेत र मानवीय भएर अघि बढ्न चाहन्छु।',
            'मेरो यात्रा अझै जारी छ। सिक्नुपर्ने धेरै कुरा छन्, सुधार्नुपर्ने आफ्नै कमजोरीहरू छन् र पूरा गर्नुपर्ने जिम्मेवारीहरू छन्। म आफूलाई पूर्ण मान्दिनँ, न त त्यस्तो दाबी गर्न चाहन्छु। बरु हरेक अनुभवबाट सिक्दै, आफ्ना गल्ती स्वीकार्दै र हिजोभन्दा अझ जिम्मेवार, इमानदार तथा संवेदनशील मान्छे बन्ने प्रयासमा छु। आफ्नो प्रगतिसँगै अरूका लागि पनि केही अर्थपूर्ण योगदान दिन सकूँ भन्ने चाहना नै मेरो यात्राको प्रेरणा हो।',
          ],
        },
        closing: {
          eyebrow: 'अझै प्रगतिमा',
          heading: '<em>कथा अझै लेखिएको छैन —</em> यात्रा जारी छ।',
          body: 'यहाँका केही कुराले मन छोएको भए, वा सँगै बनाउन लायक केही छ भने, ढोका खुला छ।',
          ctaContact: 'सम्पर्क गर्नुहोस्',
          ctaHome: 'गृहपृष्ठ फर्कनुहोस्',
        },
      },
      contact: {
        hero: {
          eyebrow: 'सम्पर्क',
          heading: 'कुरा गरौँ।',
          intro: 'फोन गर्नुहोस्, तल लेख्नुहोस्, वा आफ्नै मेल एपबाट सन्देश पठाउनुहोस् — हरेक शब्द सिधै अनुजको इनबक्समा पुग्छ।',
        },
        card: {
          label: 'सिधा सम्पर्क',
          heading: 'सबैभन्दा छोटो बाटो।',
          phone: 'फोन',
          phoneMissing: 'फोन नम्बर अझै प्रकाशित भएको छैन।',
          emailMissing: 'इमेल ठेगाना अझै प्रकाशित भएको छैन।',
          locationValue: 'नेपाल',
        },
        form: {
          label: 'सन्देश लेख्नुहोस्',
          heading: 'आफ्नो समस्या वा विचार लेख्नुहोस् — यो सिधै अनुजको इनबक्समा पुग्छ।',
          nameLabel: 'तपाईंको नाम',
          namePlaceholder: 'आफ्नो नाम लेख्नुहोस् (इच्छाए)',
          phoneLabel: 'तपाईंको मोबाइल नम्बर',
          phonePlaceholder: 'आफ्नो नम्बर लेख्नुहोस् (इच्छाए)',
          messageLabel: 'तपाईंको सन्देश',
          messagePlaceholder: 'आफ्नो समस्या, विचार वा प्रश्न यहाँ लेख्नुहोस्…',
          submit: 'पठाउनुहोस्',
          hint: 'फोनमा यो बटनले मेल एप (Gmail) खोल्छ — तपाईंको सन्देश पहिले नै लेखिएको हुन्छ, गएर Send थिच्नुपर्छ। कम्प्युटरमा ब्राउजरमा Gmail खुल्छ।',
          pendingNote: 'इमेल ठेगाना पुष्टि भएपछि यहीँबाट सन्देश पठाउन सकिनेछ।',
          subject: 'वेबसाइटबाट सन्देश',
        },
      },
      footer: {
        tagline: 'नेपालबाट एउटा व्यक्तिगत वेबसाइट।',
        explore: 'अन्वेषण',
        contact: 'सम्पर्क',
        backToTop: 'माथि जानुहोस्',
        rights: 'सर्वाधिकार सुरक्षित।',
        note: 'धैर्यसाथ पढ्नका लागि बनाइएको।',
      },
      notFound: {
        eyebrow: '४०४',
        heading: 'यो बाटो यहीँ टुंगिन्छ।',
        body:
          'तपाईंले खोज्नुभएको पृष्ठ सर्न सक्छ वा कहिल्यै नभएको हुन सक्छ। घर फर्कने बाटो भने खुला छ।',
        home: 'गृहपृष्ठ फर्कनुहोस्',
        contact: 'सम्पर्क गर्नुहोस्',
      },
    },
  };

  export default translations;