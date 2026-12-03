import { QUIZ_FAQS } from "./components/QuizSeoSection";

export const QUIZ_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://hybridlp.com/law-quiz#webpage",
      url: "https://hybridlp.com/law-quiz",
      name: "Daily Legal Challenge & Nigerian Law Quiz | HybridLP",
      description:
        "Test your knowledge of Nigerian law with Hybrid LP's Daily Legal Challenge and Bar & LL.B. quiz covering the 1999 CFRN, Police Act 2020, ACJA 2015, Evidence Act 2011 & CAMA 2020.",
      inLanguage: "en-NG",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hybridlp.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Daily Legal Challenge & Law Quiz",
          item: "https://hybridlp.com/law-quiz",
        },
      ],
    },
    {
      "@type": "Quiz",
      name: "Hybrid LP Daily Legal Challenge & Nigerian Law Quiz",
      description:
        "One day. One question. One legal lesson. Practical Nigerian legal awareness and Bar exam preparation backed by verified statutory authorities.",
      educationalLevel: "Law Students & Public Legal Literacy",
      provider: { "@type": "Organization", name: "HybridLP", url: "https://hybridlp.com" },
    },
    {
      "@type": "FAQPage",
      mainEntity: QUIZ_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
