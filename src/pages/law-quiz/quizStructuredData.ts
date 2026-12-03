export const QUIZ_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://hybridlp.com/law-quiz#webpage",
      url: "https://hybridlp.com/law-quiz",
      name: "Nigerian Law Quiz & Daily Legal Challenge | HybridLP",
      description:
        "Learn Nigerian law and test your legal knowledge — designed for everyday citizens wanting to know their rights, law students, and practitioners.",
      inLanguage: "en-NG",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hybridlp.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Nigerian Law Quiz & Daily Legal Challenge",
          item: "https://hybridlp.com/law-quiz",
        },
      ],
    },
    {
      "@type": "Quiz",
      name: "Hybrid LP Nigerian Law Quiz & Daily Legal Challenge",
      description:
        "Cryptographically shuffled Nigerian legal questions and Daily Legal Challenge scenarios for citizens, law students, and practitioners.",
      educationalLevel: "General Public, Law Students & Legal Practitioners",
      provider: { "@type": "Organization", name: "HybridLP", url: "https://hybridlp.com" },
    },
  ],
};
