// All facts come from Matthew's résumé (project/materials). Edit this file to update the site;
// nothing here is invented. Add a new role by copying one object to the top of ROLES.
window.SITE = {
  name: ["Matthew", "Mardis"],
  headline: "Economics, kept in order.",
  intro:
    "Managerial Economics major with an IT minor at UMass Amherst. Experience in financial operations, bookkeeping and client service, heading toward financial advising.",
  email: "mattmardis11@gmail.com",
  linkedin: "https://www.linkedin.com/in/matthew-mardis2005",
  location: "Amherst, Massachusetts",

  // Tags drive the filter. Keep them to these three so the filter stays short.
  TAGS: ["Finance", "Operations", "Service"],

  ROLES: [
    {
      id: "ab-trading",
      kind: "Internship",
      title: "AB Trading",
      dates: "May 2026 – Aug 2026",
      place: "Miami, FL",
      tags: ["Operations", "Service"],
      bullets: [
        "Managed client and business information to support daily operations",
        "Provided customer service by addressing questions and assisting with requests",
        "Corresponded with suppliers and international clients to coordinate business operations while maintaining a functional relationship",
        "Completed day-to-day administrative tasks, keeping the working environment running smoothly"
      ]
    },
    {
      id: "kam-long",
      kind: "Internship",
      title: "Kam Long Company, Intern of Financial Operations",
      dates: "May 2025 – Aug 2025",
      place: "Miami, FL",
      tags: ["Finance", "Operations"],
      bullets: [
        "Assisted office management in developing and organizing a modernized transaction system",
        "Organized company bookkeeping and basic financial recordkeeping",
        "Coordinated with employees across departments to ensure smooth operations",
        "Processed and inspected pallets to fulfill customer orders accurately before delivery"
      ]
    },
    {
      id: "memorial",
      kind: "Volunteer",
      title: "Memorial Hospital West, Admin Assistance",
      dates: "Oct 2022 – Mar 2024",
      place: "Pembroke Pines, FL",
      tags: ["Service", "Operations"],
      bullets: [
        "Organized and maintained patient paperwork to support efficient clinical operations",
        "Ensured availability of essential medical and administrative materials across units",
        "Coordinated with nursing staff on patient discharge to improve workflow and patient experience",
        "Distributed meals to patients while following hospital safety and care standards"
      ]
    },
    {
      id: "feeding-sf",
      kind: "Volunteer",
      title: "Feeding South Florida, Food safety inspector",
      dates: "Sep 2021 – Aug 2022",
      place: "Pembroke Park, FL",
      tags: ["Operations", "Service"],
      bullets: [
        "Inspected food and products to ensure compliance with safety and quality standards",
        "Sorted products into designated categories to support efficient inventory management",
        "Packed products accurately for distribution and delivery"
      ]
    }
  ],

  EDUCATION: {
    school: "University of Massachusetts Amherst",
    detail: "Managerial Economics, minor in Information Technology",
    when: "Expected graduation 2027",
    lines: [
      "Chancellor’s Award Scholar",
      "Dean’s List",
      "UMassBJJ, Vice President and Treasurer",
      "CVS Mentorship Program"
    ]
  },

  SKILLS: [
    { group: "Analysis", items: ["Economic modeling", "Cost–benefit analysis", "Data analysis and interpretation"] },
    { group: "Tools", items: ["Excel (intermediate)", "Microsoft Office 365", "Python (basic)", "Generative AI"] },
    { group: "Languages", items: ["English (native)", "Cantonese (conversational)", "Spanish (intermediate)"] }
  ],

  // Project summary: Summary rewritten by Matthew on 2026-12-03 (original draft came from project/report/main.tex).
  PROJECTS: [
    {
      title: "AI and the Future of My Industry",
      status: "RESECON 490AI, Fall 2026",
      draft: false,
      links: [
        { label: "Final report (PDF)", href: "./report.pdf" },
        { label: "Presentation slides (PDF)", href: "./slides.pdf" }
      ],
      text: "I have researched small, independent investment advisory firms in the United States, with a focus on Florida. They are classified under NAICS 523940. Based on data from the Bureau of Labor Statistics, this sector is expanding: in 2025 the United States had 91,096 establishments and 522,613 jobs, up 3.4% and 3.2% respectively from 2024. Since 2022, the number of establishments has increased by 13.8% nationally, 14.7% in Florida, 15.5% in Palm Beach, 13.0% in Miami-Dade, and only 7.4% in Broward. Based on these data, I infer that the industry is in a growth phase and may be starting to consolidate. Because the data count only establishments, I was unable to distinguish small independent firms from branches of larger firms. Regarding generative AI, I found no research that examines how it affects junior positions, fees, or margins at investment advisory firms. The closest research looks at other sectors and its results are mixed: one study reports that employment for people aged 22 to 25 in the most AI-exposed positions is 19% below trend. Another study, in Denmark, found no effect on financial advisors. Based on my analysis, I believe the biggest benefits will go to larger firms and experienced advisors, while those in junior positions will likely face the greatest risks. This is my judgment, not a measured result.",
      chart: {
        src: "./central_chart.png",
        alt: "Line chart of investment-advisory establishments, indexed so 2022 equals 100, for the U.S., Florida, Palm Beach, Miami-Dade and Broward, 2022 to 2025.",
        caption: "Investment-advisory establishments grew in all five areas from 2022 to 2025, and Broward grew the least. Source: BLS Quarterly Census of Employment and Wages, NAICS 523940, private ownership; index calculated by the author."
      }
    }
  ],

  OUTSIDE: [
    { title: "Brazilian Jiu-Jitsu", text: "Competitive practitioner. Vice President and Treasurer of UMassBJJ." },
    { title: "Flute", text: "Seven years of formal training and ensemble experience." }
  ]
};
