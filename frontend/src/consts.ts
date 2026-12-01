export const PAGE_PATHS = {
  home: "/",
  about: "/about",
  offerings: "/offerings",
  projects: "/projects",
  skills: "/skills",
  experience: "/experience",
  contact: "/contact",
  testimonies: "/testimonies",
};

const MENU_ITEM__HOME = { link: PAGE_PATHS.home, label: "Home" };
const MENU_ITEM__ABOUT = { link: PAGE_PATHS.about, label: "About Me" };
const MENU_ITEM__OFFERINGS = {
  link: PAGE_PATHS.offerings,
  label: "My Offerings",
};
const MENU_ITEM__PROJECTS = {
  link: PAGE_PATHS.projects,
  label: "My Portfolio",
};
const MENU_ITEM__SKILLS = { link: PAGE_PATHS.skills, label: "My Skills" };
const MENU_ITEM__EXPERIENCE = {
  link: PAGE_PATHS.experience,
  label: "My Experience",
};
const MENU_ITEM__TESTIMONIES = {
  link: PAGE_PATHS.testimonies,
  label: "Testimonies",
};

export const MENU: { [name: string]: { label: string; link: string }[] } = {
  navbar: [
    MENU_ITEM__HOME,
    MENU_ITEM__ABOUT,
    MENU_ITEM__OFFERINGS,
    MENU_ITEM__PROJECTS,
    MENU_ITEM__SKILLS,
    MENU_ITEM__EXPERIENCE,
    MENU_ITEM__TESTIMONIES,
  ],
  home: [
    MENU_ITEM__ABOUT,
    MENU_ITEM__OFFERINGS,
    MENU_ITEM__PROJECTS,
    MENU_ITEM__SKILLS,
    MENU_ITEM__EXPERIENCE,
    MENU_ITEM__TESTIMONIES,
  ],
};
