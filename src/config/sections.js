export const pageGroups = [
  {
    title: "Homepage",
    sections: [
      {
        slug: "home-navbar",
        title: "Navbar",
        description: "Logo and menu names shown at the top of every page.",
      },
      {
        slug: "home-hero",
        title: "Hero Section",
        description: "Top banner: heading, button and the four live comments.",
      },
      {
        slug: "home-brand-introduction",
        title: "Brand Introduction",
        description: "Customer rating and the three cards under the hero.",
      },
      {
        slug: "home-clinical-proof",
        title: "Clinical Proof",
        description: "Trusted by Dermatologist badges and partner logos.",
      },
      {
        slug: "home-most-loved-products",
        title: "Most Loved Products",
        description: "Products selected to show on the homepage.",
      },
      {
        slug: "home-skin-concerns",
        title: "Skin Concerns",
        description: "Signs of Aging, Hydration and the other concern cards.",
      },
      {
        slug: "home-glow-stories",
        title: "Glow Stories",
        description: "Large video review and the moving customer reviews.",
      },
    ],
  },
];

export const findSection = (slug) =>
  pageGroups
    .flatMap(({ title: group, sections }) =>
      sections.map((section) => ({ ...section, group })),
    )
    .find((section) => section.slug === slug);