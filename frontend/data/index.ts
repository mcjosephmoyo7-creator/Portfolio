export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Flames Website",
    des: "A food ordering site for Flames Restaurant. Multi-page menu, a cart you can really add to and tweak, and a live order summary that updates as you go. Built it for a fast, friendly ordering flow.",
    img: "/p1.png",
    iconLists: ["/html.svg", "/css.svg", "/js.svg"],
    link: "https://flames-project-main.vercel.app/",
  },
  {
    id: 2,
    title: "JumpStart",
    des: "A landing site for a youth mental-health and skill-building program. Swiper carousel, glassmorphism cards, a responsive nav, and separate resource pages for kids, parents, and teachers.",
    img: "/p2.png",
    iconLists: ["/re.svg", "/sc.svg", "/swiper.svg"],
    link: "https://jumpstart-nb7f.vercel.app/",
  },
  {
    id: 3,
    title: "African Coast Travel & Tours",
    des: "A travel agency site covering tours across six African countries. Lazy-loaded routes, a searchable tour filter, and a dark/light mode — plus detail pages for each destination instead of a single-page mock.",
    img: "/p3.png",
    iconLists: ["/re.svg", "/vite.svg", "/sc.svg", "/router.svg"],
    link: "https://african-coast-travel-and-tours.vercel.app/",
  },
  {
    id: 4,
    title: "TaskMate",
    des: "A small task manager I use for my own lists — add, complete, and clear tasks. Pick between dark, light, and purple themes, and it keeps your tasks around thanks to localStorage.",
    img: "/p4.png",
    iconLists: ["/re.svg", "/vite.svg", "/sc.svg", "/router.svg"],
    link: "https://todoo-web.netlify.app/",
  },
  {
    id: 5,
    title: "ElectroCart",
    des: "A full-stack electronics storefront with product categories, shopping cart, wishlist, and account features. Built with Next.js, TypeScript, and Tailwind CSS.",
    img: "/electrocart-project.png",
    iconLists: ["/next.svg", "/re.svg", "/ts.svg", "/tail.svg"],
    link: "https://electro-cart-xxsh.vercel.app/",
  },
  {
    id: 6,
    title: "Finora",
    des: "A smart expense tracker with transaction management, budgets, spending insights, and an AI finance assistant, built with Expo, React Native, and Firebase.",
    img: "/finora-project.png",
    imageLayout: "portrait",
    iconLists: ["/re.svg", "/ts.svg"],
    link: "https://finora-smart-expense-tracker-assist.vercel.app/",
  },
  {
    id: 7,
    title: "The Shrub Lodge",
    des: "A website and owner dashboard for a family-run lodge in Victoria Falls, with editable content powered by a Next.js frontend and Supabase-backed API.",
    img: "/shrub-lodge-project.png",
    iconLists: ["/next.svg", "/re.svg", "/ts.svg", "/tail.svg"],
    link: "https://the-shrub-lodge.vercel.app/",
  },
  {
    id: 8,
    title: "Real Estate App",
    des: "A property discovery app with Google sign-in, searchable listings, price and feature filters, property details, and profile management, built with Expo, React Native, and Appwrite.",
    img: "/real-estate-project.png",
    imageLayout: "portrait",
    iconLists: ["/re.svg", "/ts.svg"],
    link: "https://github.com/mcjosephmoyo7-creator/react_native-restate",
    linkType: "repository",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Frontend Engineer Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Mobile App Dev",
    desc: "Designed and developed mobile app for both iOS & Android platforms using React Native.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Freelance App Dev Project",
    desc: "Led the dev of a mobile app for a client, from initial concept to deployment on app stores.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Lead Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/mcjosephmoyo7-creator",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/mcjoseph-moyo-892a343aa/",
  },
];
