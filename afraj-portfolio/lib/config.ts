/** Everything you may want to edit lives here. */

export type Project = {
  slug: string;
  title: string;
  domain: string;
  desc: string;
  /** Why the project exists. Edit to describe the real situation. */
  problem: string;
  /** Key features, shown on the card and the project page. */
  points: string[];
  /** Your part in the project. */
  role: string;
  /** Technologies used. Replace with the real stack for each project. */
  tags: string[];
  repo?: string;
  demo?: string;
};

export const CONFIG = {
  name: "AFRAJ",
  fullName: "Ibralebbe Afraj Ahamed",
  handle: "afraj",
  roles: [
    "I build complete web systems",
    "Intern Software Developer",
    "HND in IT Student",
    "Full-Stack Developer",
    "Database to interface",
    "Open to Internship & Full-Time Roles",
    "Skills are more important in our life",
  ],
  /** Six chips orbit the profile card. Replace with your real stack. */
  stack: ["JS", "React", "Node", "SQL", "Git", "API"],
  links: {
    email: "afrajafuu1212@gmail.com",
    github: "https://github.com/afrajafuu1212-cpu",
    linkedin: "https://www.linkedin.com/in/afraj-ahamed-833b28279",
  },
  projects: <Project[]>[
    {
      slug: "clinic-booking-system",
      title: "Clinic Booking System",
      domain: "Healthcare",
      desc: "Appointment booking for a clinic. Patients choose a doctor and a time, and staff manage the daily schedule.",
      problem:
        "Clinics that take bookings by phone or on paper lose time to double bookings and missed visits. This system puts the schedule in one place that patients and staff both use.",
      points: ["Online appointment booking", "Doctor and time-slot scheduling", "Staff view of the day's visits"],
      role: "Designed the data model and built the full system, from the database and API to the booking screens.",
      tags: ["Full-stack"],
    },
    {
      slug: "fast-food-ordering-system",
      title: "Fast Food Ordering System",
      domain: "Food and retail",
      desc: "Ordering for a fast-food outlet. Customers browse the menu and place orders, and the kitchen sees them in real time.",
      problem:
        "A busy outlet needs orders to reach the kitchen quickly and correctly. This system replaces spoken and handwritten orders with a menu, a cart and an order queue.",
      points: ["Menu browsing and cart", "Order placement and tracking", "Order queue for the kitchen"],
      role: "Designed the data model and built the full system, from the database and API to the ordering screens.",
      tags: ["Full-stack"],
    },
    {
      slug: "profit-handling-system",
      title: "Profit Handling System",
      domain: "Finance",
      desc: "Records sales and expenses and works out profit, so an owner can see what the business actually earns.",
      problem:
        "Small business owners often track sales and costs in separate notebooks and cannot see profit clearly. This system records both and calculates profit for any period.",
      points: ["Sales and expense records", "Profit calculation", "Summaries by period"],
      role: "Designed the data model and built the full system, from the database and API to the reports.",
      tags: ["Full-stack"],
    },
    {
      slug: "ecommerce-store",
      title: "E-commerce Store",
      domain: "E-commerce",
      desc: "An online store where customers browse products, add them to a cart and check out.",
      problem:
        "Shops that sell only in person miss online customers. This store lets shoppers browse products, fill a cart and check out from any device.",
      points: ["Product listing", "Shopping cart", "Checkout flow"],
      role: "Built the store as part of the CodeAlpha internship program.",
      tags: ["Full-stack"],
      repo: "https://github.com/afrajafuu1212-cpu/CodeAlpha_ecommerce-store",
    },
  ],
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
