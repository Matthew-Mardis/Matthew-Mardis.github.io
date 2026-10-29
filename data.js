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

  // The one project that exists today, plus a reserved row for the next one.
  PROJECTS: [
    {
      title: "AI and the Future of My Industry",
      status: "In progress",
      text: "Course project for RESECON 490AI at UMass Amherst: an industry study of small and independent investment advisory firms in the U.S., with a South Florida focus, and how generative AI may change them."
    },
    {
      title: "Next entry",
      status: "Reserved",
      text: "Space for the next project. Add it in data.js."
    }
  ],

  OUTSIDE: [
    { title: "Brazilian Jiu-Jitsu", text: "Competitive practitioner. Vice President and Treasurer of UMassBJJ." },
    { title: "Flute", text: "Seven years of formal training and ensemble experience." }
  ]
};
