export const language = document.querySelector("select");
try {
  const saved = localStorage.getItem("language");
  if (["fr", "ar"].includes(saved)) language.value = saved;
} catch {
  // The shelf also works when embedded with storage disabled.
}

export function t(en, fr, ar) {
  return { en, fr, ar }[language.value];
}

export const books = [
  { id: "about", icon: "Smile", title: ["About Me", "À propos", "من أنا"] },
  { id: "projects", icon: "FolderOpen", title: ["Projects", "Projets", "المشاريع"] },
  { id: "certificates", icon: "GraduationCap", title: ["Certificates", "Certificats", "الشهادات"] },
  { id: "ai", icon: "BrainCircuit", title: ["AI Lab", "Labo IA", "مختبر الذكاء"] },
  { id: "experience", icon: "BriefcaseBusiness", title: ["Experience", "Expérience", "الخبرة"] },
  { id: "skills", icon: "CodeXml", title: ["Skills", "Outils", "المهارات"] },
  { id: "education", icon: "GraduationCap", title: ["Education", "Formation", "الدراسة"] }
];

export const email = "mohammedelattar4work@hotmail.com";
export const github = "https://github.com/simoxdev1173";

// Rolling-year GitHub snapshot. Update the snapshot year and total here. Rows run Sunday to Saturday,
// one digit per week (0 = empty, 1–4 = light to dark). Omit trailing future days.
export const contributions = {
  year: 2026,
  total: 707,
  rows: [
    "00000000000000000010000000000000000000100000000000000",
    "13124422121000230131202222130010020100120021222003403",
    "23212322320101442110122222021001220000130211130040201",
    "22002232312100114111302202210120220002210122110223202",
    "02244321221001223103301211110000201102112101100022123",
    "0224243111100142201112402224220000111110030100121000",
    "0001000000000000000000000000000000000000000000000000"
  ]
};

export function pages() {
  const overview = t("Overview", "Aperçu", "نظرة عامة");
  return {
    about: [{
      image: "work/mohammed.webp",
      title: t("Hi, I’m Mohammed!", "Bonjour, moi c’est Mohammed !", "مرحباً، أنا محمد!"),
      text: t(
        "I’m a full-stack developer based in Rabat, Morocco. At AIDSMO I build dashboards and Arabic AI assistants that help people explore industrial data.",
        "Je suis développeur full-stack à Rabat. À l’AIDSMO, je développe des tableaux de bord et des assistants IA en arabe pour explorer les données industrielles.",
        "أنا مطوّر ويب متكامل من الرباط. أطوّر في المنظمة العربية للتنمية الصناعية والتقييس والتعدين لوحات بيانات ومساعدات ذكية بالعربية لاستكشاف المؤشرات الصناعية."
      ),
      note: t(
        "I’m studying Big Data and Artificial Intelligence at EST Salé. Outside work, I built Balegh to help neighbors report local issues.",
        "Je prépare un bachelor en Big Data et intelligence artificielle à l’EST de Salé. J’ai aussi créé Balegh pour signaler les problèmes de quartier.",
        "أدرس البيانات الضخمة والذكاء الاصطناعي في المدرسة العليا للتكنولوجيا بسلا. وطورت مشروع بلّغ لمساعدة السكان على الإبلاغ عن مشاكل أحيائهم."
      ),
      link: "assets/cv.pdf",
      action: t("View CV (PDF, FR)", "Voir le CV (PDF)", "عرض السيرة بالفرنسية")
    }],
    projects: [
      {
        cover: "indicators",
        category: t("Data dashboards", "Tableaux de bord", "لوحات البيانات"),
        technologies: ["Next.js", "React", "Tailwind CSS"],
        photos: [
          {
            image: "work/indicators.webp",
            label: overview,
            alt: t(
              "Arabic homepage with an industrial data ticker, site search and an AI assistant button.",
              "Accueil en arabe avec un bandeau de données industrielles, un champ de recherche et un bouton d’assistant IA.",
              "الصفحة الرئيسية بالعربية تعرض شريط البيانات الصناعية والبحث وزر المساعد الذكي."
            )
          },
          {
            image: "work/indicators-assistant.webp",
            label: t("AI assistant", "Assistant IA", "المساعد الذكي"),
            alt: t(
              "The AI assistant opens beside country reports and suggests comparing inflation across three countries.",
              "L’assistant IA s’ouvre à côté des rapports et suggère de comparer l’inflation de trois pays.",
              "يظهر المساعد الذكي بجانب تقارير الدول ويقترح مقارنة التضخم بين ثلاث دول."
            )
          },
          {
            image: "work/indicators-compare.webp",
            label: t("Country comparison", "Comparaison par pays", "مقارنة الدول"),
            alt: t(
              "A bar chart compares countries, with green bars above zero and red bars below.",
              "Un graphique compare les pays avec des barres vertes au-dessus de zéro et rouges en dessous.",
              "يقارن رسم بالأعمدة بين الدول، باللون الأخضر فوق الصفر والأحمر تحته."
            )
          }
        ],
        note: t(
          "I helped build the dashboards. Select a year to compare countries on one chart, or open a country’s profile to explore its indicators.",
          "J’ai participé à la création des tableaux de bord. Choisissez une année pour comparer les pays sur un graphique ou ouvrez la fiche d’un pays pour explorer ses indicateurs.",
          "ساهمت في تطوير لوحات البيانات. اختر سنة لمقارنة الدول في رسم واحد، أو افتح صفحة دولة للاطلاع على مؤشراتها."
        ),
        title: t("Industrial Indicators", "Indicateurs industriels", "المؤشرات الصناعية"),
        text: t(
          "How does inflation in Qatar compare with the UAE? On AIDSMO’s industrial indicators platform, researchers can compare countries, explore charts and ask follow-up questions in Arabic.",
          "Comment se compare l’inflation au Qatar et aux Émirats ? La plateforme de l’AIDSMO permet de comparer les pays, d’explorer les graphiques et de poser des questions en arabe.",
          "كيف يقارن التضخم في قطر بنظيره في الإمارات؟ تمكّن المنصة الباحثين من مقارنة الدول وقراءة الرسوم البيانية وطرح أسئلة إضافية بالعربية."
        ),
        link: "https://aiip.aidsmo.org/ar"
      },
      {
        cover: "minerals",
        category: t("Maps & markets", "Cartes et marchés", "الخرائط والأسواق"),
        technologies: ["React", "JavaScript", "Apache ECharts"],
        photos: [
          {
            image: "work/minerals.webp",
            label: overview,
            alt: t(
              "The Future Minerals homepage shows a live price ticker above links to maps and investments.",
              "L’accueil de la plateforme affiche un bandeau de cours au-dessus des liens vers les cartes et les investissements.",
              "تعرض الصفحة الرئيسية شريط الأسعار أعلى روابط الخرائط والاستثمارات."
            )
          },
          {
            image: "work/minerals-prices.webp",
            label: t("Price charts", "Cours des minéraux", "رسوم الأسعار"),
            alt: t(
              "The aluminium price chart sits beside a metal selector, with a one-month range selected.",
              "Le graphique du cours de l’aluminium s’affiche à côté de la liste des métaux, sur une période d’un mois.",
              "يظهر رسم سعر الألمنيوم بجانب قائمة المعادن مع تحديد فترة شهر واحد."
            )
          },
          {
            image: "work/minerals-catalogue.webp",
            label: t("Mineral resources", "Ressources minérales", "الموارد المعدنية"),
            alt: t(
              "A row of mineral cards pairs rock samples with their names.",
              "Une rangée de fiches présente des échantillons de roches et leurs noms.",
              "تعرض بطاقات الموارد عينات الصخور مع أسمائها."
            )
          }
        ],
        note: t(
          "The aluminium chart shows how prices moved over a month, a quarter or a year. Switch between a line, bars and a shaded area to read the same series in different ways.",
          "Le graphique de l’aluminium retrace les cours sur un mois, un trimestre ou un an. On peut afficher la même série en courbe, en barres ou en aires.",
          "يعرض الرسم تغيّر سعر الألمنيوم خلال شهر أو ثلاثة أشهر أو سنة. ويمكن استعراض البيانات نفسها على شكل خط أو أعمدة أو مساحات مظللة."
        ),
        title: t("Future Minerals", "Minéraux d’avenir", "معادن المستقبل"),
        text: t(
          "The Arab Platform for Future Minerals combines a regional map with price charts. Investors can locate a resource and check how its market price has changed.",
          "La plateforme arabe des minéraux d’avenir associe une carte régionale à des graphiques de prix pour localiser les ressources et suivre les cours.",
          "تجمع المنصة العربية لمعادن المستقبل بين خريطة إقليمية ورسوم بيانية لتحديد مواقع الموارد ومتابعة تغيّر أسعارها."
        ),
        link: "https://arabpfm.org/ar/home"
      },
      {
        cover: "library",
        category: t("Search & discovery", "Recherche documentaire", "البحث والاكتشاف"),
        technologies: ["Next.js", "React", "Tailwind CSS"],
        photos: [
          {
            image: "work/library.webp",
            label: overview,
            alt: t(
              "Arabic library homepage with search and subject navigation above a bookshelf photograph.",
              "Accueil de la bibliothèque en arabe, avec recherche et thèmes au-dessus d’une photo de rayonnages.",
              "صفحة المكتبة بالعربية مع البحث والموضوعات أعلى صورة رفوف الكتب."
            )
          },
          {
            image: "work/library-catalogue.webp",
            label: t("Catalogue", "Catalogue", "الفهرس"),
            alt: t(
              "Book covers are grouped by subject beneath category filters.",
              "Les couvertures sont regroupées par thème sous les filtres du catalogue.",
              "تظهر أغلفة الكتب مجمّعة حسب الموضوع أسفل مرشحات الفهرس."
            )
          },
          {
            image: "work/library-search.webp",
            label: t("Advanced search", "Recherche avancée", "البحث المتقدم"),
            alt: t(
              "Keyword, year and content-type filters sit above three matching industrial studies.",
              "Les filtres par mot-clé, année et type de contenu s’affichent au-dessus de trois études industrielles.",
              "تعرض صفحة البحث مرشحات الكلمات والسنة ونوع المحتوى أعلى ثلاث دراسات صناعية مطابقة."
            )
          }
        ],
        note: t(
          "Readers can search by title, author or topic, then narrow the results by publication year and content type.",
          "Les lecteurs peuvent chercher un titre, un auteur ou un sujet, puis filtrer les résultats par année et type de publication.",
          "يمكن البحث بالعنوان أو المؤلف أو الموضوع، ثم تصفية النتائج حسب سنة النشر ونوع المحتوى."
        ),
        title: t("Smart Digital Library", "Bibliothèque numérique", "المكتبة الرقمية الذكية"),
        text: t(
          "A searchable collection of AIDSMO publications. Readers can browse by subject or jump straight to a specific study on industry, mining or standards.",
          "Une bibliothèque des publications de l’AIDSMO. Le lecteur peut parcourir les thèmes ou rechercher une étude sur l’industrie, les mines ou la normalisation.",
          "مكتبة لمنشورات المنظمة تتيح تصفح المواضيع والبحث عن دراسات محددة في الصناعة والتعدين والتقييس."
        ),
        link: "https://library-aidsmo.duckdns.org/"
      },
      {
        cover: "training",
        category: t("Training & education", "Formation", "التدريب والتعليم"),
        technologies: ["JavaScript", "Tailwind CSS", "Axios"],
        photos: [
          {
            image: "work/aimtci.webp",
            label: overview,
            alt: t(
              "The AIMTCI homepage promotes AI training and links to the institute’s training plan.",
              "L’accueil de l’AIMTCI présente ses formations en IA et renvoie vers le plan de formation.",
              "تقدّم الصفحة الرئيسية للمعهد دورات الذكاء الاصطناعي ورابط خطة التدريب."
            )
          },
          {
            image: "work/aimtci-courses.webp",
            label: t("Courses", "Cours", "الدورات"),
            alt: t(
              "Course cards show the topic, number of lessons and total hours.",
              "Les fiches des cours indiquent le thème, le nombre de leçons et la durée.",
              "تعرض بطاقات الدورات الموضوع وعدد الدروس ومجموع الساعات."
            )
          },
          {
            image: "work/aimtci-programs.webp",
            label: t("Programs", "Programmes", "البرامج"),
            alt: t(
              "Hexagonal program illustrations surround the environment and sustainability category.",
              "Des illustrations hexagonales entourent la catégorie environnement et durabilité.",
              "تحيط رسومات سداسية بفئة البيئة والاستدامة في صفحة البرامج."
            )
          }
        ],
        note: t(
          "Each course card shows the subject, delivery format, number of lessons and total hours, so visitors can compare the time commitment before enrolling.",
          "Chaque fiche indique le thème, la modalité, le nombre de leçons et la durée totale pour comparer les formations avant de s’inscrire.",
          "توضح بطاقة كل دورة المجال وطريقة الحضور وعدد الدروس ومجموع الساعات، ليتمكن الزائر من مقارنة المدة المطلوبة قبل التسجيل."
        ),
        title: t("AIMTCI Training Portal", "Formations AIMTCI", "بوابة تدريب AIMTCI"),
        text: t(
          "A catalogue of courses, diplomas and expert profiles for the Arab Institute for Industrial and Mining Training and Consulting.",
          "Le catalogue des cours, diplômes et profils d’experts de l’Institut arabe pour la formation et le conseil dans l’industrie et les mines.",
          "دليل للدورات والدبلومات والخبراء في المعهد العربي للتدريب والاستشارات الصناعية والتعدينية."
        ),
        link: "https://beta.aimtci-aidsmo.org/ar"
      },
      {
        cover: "balegh",
        category: t("Civic technology", "Technologie citoyenne", "التقنية المدنية"),
        technologies: ["JavaScript", "React", "Leaflet", "Python", "SQLite"],
        photos: [
          {
            image: "work/balegh.webp",
            label: overview,
            alt: t(
              "A report list sits next to a map of Morocco with colored markers for reported issues.",
              "Une liste de signalements jouxte une carte du Maroc avec des repères colorés.",
              "تظهر قائمة البلاغات بجانب خريطة المغرب وعلامات ملوّنة تحدد أماكن المشاكل."
            )
          },
          {
            image: "work/balegh-reports.webp",
            label: t("Reports", "Signalements", "البلاغات"),
            alt: t(
              "Status filters sit above reports about a pothole and broken streetlights.",
              "Des filtres de statut surmontent les signalements d’un nid-de-poule et de lampadaires en panne.",
              "تظهر مرشحات الحالة فوق بلاغات عن حفرة في الطريق ومصابيح إنارة معطلة."
            )
          },
          {
            image: "work/balegh-forum.webp",
            label: t("Community", "Communauté", "المجتمع"),
            alt: t(
              "Forum threads ask about lighting at crossings and organizing a neighborhood cleanup.",
              "Le forum propose des discussions sur l’éclairage des passages et une opération de nettoyage du quartier.",
              "تتناول نقاشات المنتدى إضاءة المعابر وتنظيم حملة تنظيف في الحي."
            )
          }
        ],
        note: t(
          "I paired a custom map of Morocco with street maps from OpenStreetMap. Neighbors can zoom in to locate a report or start a discussion in the community forum.",
          "J’ai associé une carte personnalisée du Maroc aux plans de rues OpenStreetMap. Les habitants peuvent zoomer pour localiser un signalement ou lancer une discussion sur le forum.",
          "جمعت بين خريطة مخصّصة للمغرب وخرائط الشوارع من OpenStreetMap. يمكن للسكان تكبير الخريطة لتحديد موقع بلاغ أو فتح نقاش في المنتدى."
        ),
        title: t("Balegh", "Balegh", "بلّغ"),
        text: t(
          "I built a map for residents across Morocco to report a damaged road or a broken streetlight. Neighbors discuss the issue and verify it with two independent confirmations.",
          "J’ai créé une carte du Maroc pour signaler un problème de voirie ou d’éclairage. Les voisins en discutent et le valident avec deux confirmations indépendantes.",
          "أنشأت خريطة للمغرب للإبلاغ عن مشاكل الطرق والإنارة. يناقش السكان البلاغ ويُعتمد بعد تأكيدين مستقلين من الجيران."
        ),
        link: github + "/balegh",
        action: t("View on GitHub", "Voir sur GitHub", "عرض على GitHub")
      }
    ],
    certificates: [
      {
        issuer: "Harvard University · CS50",
        image: "work/cs50ai.png",
        link: "https://cs50.harvard.edu/certificates/f494f689-d9e7-4e12-ba68-cf015cdcb021",
        action: t("View certificate (PDF)", "Voir le certificat (PDF)", "عرض الشهادة (PDF)"),
        title: t(
          "Introduction to Artificial Intelligence with Python",
          "Introduction à l’intelligence artificielle avec Python",
          "مقدمة في الذكاء الاصطناعي باستخدام بايثون"
        ),
        text: t("2026 · 12 projects completed", "2026 · 12 projets réalisés", "2026 · أنجزت 12 مشروعًا")
      },
      {
        issuer: "Meta · Coursera",
        image: "work/meta-javascript.png",
        link: "https://coursera.org/share/73e733b59d46cdffb745affea0769ae8",
        action: t("Verify on Coursera", "Vérifier sur Coursera", "تحقق عبر كورسيرا"),
        title: t("Programming with JavaScript", "Programmation en JavaScript", "البرمجة باستخدام JavaScript"),
        text: t("December 18, 2024", "18 décembre 2024", "18 ديسمبر 2024")
      }
    ],
    ai: [
      {
        video: "demo-1",
        title: t("Comparing inflation", "Comparer l’inflation", "مقارنة التضخم"),
        prompt: t(
          "How does inflation compare in Qatar, the UAE and Saudi Arabia?",
          "Comment l’inflation se compare-t-elle au Qatar, aux Émirats et en Arabie saoudite ?",
          "كيف تختلف معدلات التضخم بين قطر والإمارات والسعودية؟"
        ),
        text: t(
          "Watch the Industrial Indicators assistant compare inflation in Qatar, the UAE and Saudi Arabia, then explain the chart in Arabic.",
          "L’assistant des indicateurs industriels compare l’inflation au Qatar, aux Émirats et en Arabie saoudite, puis explique le graphique en arabe.",
          "شاهد مساعد المؤشرات الصناعية يقارن التضخم في قطر والإمارات والسعودية ثم يشرح الرسم البياني بالعربية."
        )
      },
      {
        video: "demo-2",
        title: t("The Arab Halal Mark", "La marque Halal arabe", "علامة حلال العربية"),
        prompt: t(
          "What does the Arab Halal Mark mean?",
          "Que signifie la marque Halal arabe ?",
          "ماذا تعني علامة حلال العربية؟"
        ),
        text: t(
          "The assistant explains how licensing and certification work in Arabic.",
          "L’assistant explique en arabe les démarches de licence et de certification.",
          "يشرح المساعد بالعربية إجراءات الترخيص وإصدار الشهادات."
        )
      }
    ],
    experience: [
      {
        logo: "aidsmo.png",
        title: "AIDSMO",
        date: t("Oct 2025 – Present", "Oct. 2025 – Aujourd’hui", "أكتوبر ٢٠٢٥ – الآن"),
        text: t(
          "As a full-stack web developer in Rabat, I build and maintain institutional sites and data platforms. I also manage Linux servers and troubleshoot live services.",
          "Développeur full-stack à Rabat, je développe et maintiens des sites institutionnels et des plateformes de données. J’administre aussi des serveurs Linux.",
          "أعمل بالرباط مطوّر ويب متكامل. أنشئ وأصون المواقع المؤسسية ومنصات البيانات وأدير خوادم لينكس وأتابع الخدمات."
        )
      },
      {
        logo: "creative-agent.jpg",
        title: "Creative AIgent LLC",
        date: t("Mar – Apr 2025", "Mars – avril 2025", "مارس – أبريل ٢٠٢٥"),
        text: t(
          "During a remote full-stack internship, I worked on an AI web app that helps job seekers improve their professional profiles and search for roles.",
          "Lors de mon stage full-stack à distance, j’ai contribué à une application IA pour améliorer les profils professionnels et trouver des offres d’emploi.",
          "خلال فترة تدريب عن بُعد في تطوير الويب، شاركت في تطبيق ذكي يساعد الباحثين عن العمل على تحسين ملفاتهم المهنية وإيجاد فرص مناسبة."
        )
      }
    ],
    skills: [
      {
        icon: "CodeXml",
        title: t("Web development", "Développement web", "تطوير الويب"),
        tags: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Express", "Laravel"],
        text: t("I work across the stack, from multilingual interfaces to the APIs behind them.", "Je développe les interfaces multilingues et les API qui les alimentent.", "أطوّر الواجهات متعددة اللغات وواجهات البرمجة التي تدعمها.")
      },
      {
        icon: "ChartNoAxesCombined",
        title: t("Data & AI", "Données et IA", "البيانات والذكاء الاصطناعي"),
        tags: ["Python", "FastAPI", "PostgreSQL", "MongoDB", "OpenAI API", "LangChain", "LightRAG", "Docling OCR"],
        text: t("My toolkit for storing data, extracting text from documents and building assistants that answer questions about it.", "Mes outils pour stocker les données, extraire le texte des documents et créer des assistants qui répondent aux questions.", "أدواتي لتخزين البيانات واستخراج نصوص الوثائق وبناء مساعدات تجيب عن الأسئلة.")
      }
    ],
    education: [
      {
        logo: "est-sale.png",
        date: "2026 – 2027",
        title: t("Big Data & AI", "Big Data et IA", "البيانات الضخمة والذكاء الاصطناعي"),
        text: t("Bachelor’s degree in progress at EST Salé.", "Bachelor en cours à l’École supérieure de technologie de Salé.", "أتابع دراسة البكالوريوس بالمدرسة العليا للتكنولوجيا بسلا.")
      },
      {
        logo: "ofppt.png",
        date: "2023 – 2025",
        title: t("Full-stack development", "Développement full-stack", "تطوير الويب المتكامل"),
        text: t("Specialized Technician Diploma (Bac+2) · ISTA NTIC Rabat, OFPPT", "Diplôme de technicien spécialisé (Bac+2) · ISTA NTIC Rabat, OFPPT", "دبلوم تقني متخصص · معهد ISTA NTIC بالرباط، OFPPT")
      },
      {
        logo: "flsh-rabat.png",
        date: "2021 – 2023",
        title: t("English studies", "Études anglaises", "الدراسات الإنجليزية"),
        text: t("Faculty of Letters and Human Sciences · Mohammed V University, Rabat", "Faculté des lettres et des sciences humaines · Université Mohammed V de Rabat", "كلية الآداب والعلوم الإنسانية · جامعة محمد الخامس بالرباط")
      },
      {
        icon: "GraduationCap",
        date: "2019 – 2021",
        title: t("Physical sciences", "Sciences physiques", "العلوم الفيزيائية"),
        text: t("Baccalaureate · Lycée Abi Bakr Errazi", "Baccalauréat · Lycée Abi Bakr Errazi", "بكالوريا · ثانوية أبي بكر الرازي")
      }
    ],
    contact: [{
      image: "art/rabat.webp",
      title: t("Get in touch", "Écrivez-moi", "تواصل معي"),
      text: t("Have a project in mind? Send me a note.", "Un projet en tête ? Envoyez-moi un message.", "لديك فكرة لمشروع؟ راسلني.")
    }]
  };
}
