import type { Course, Talk } from "@/types";

export const courses: Course[] = [
  { id: "mba", institution: "UNIP", startYear: 2019, endYear: 2020 },
  { id: "systems", institution: "UNIP", startYear: 2017, endYear: 2018 },
  { id: "technical", institution: "ETEC", startYear: 2015, endYear: 2016 },
];

export const talks: Talk[] = [
  {
    id: "blockchain",
    url: "https://x.com/Paulo_BressanJr/status/1775252575941480800",
  },
  {
    id: "company-week",
    url: "https://www.youtube.com/live/ODccCJSfV_0?t=2300",
  },
  {
    id: "uemg",
    url: "https://www.linkedin.com/posts/activity-6597841325045964800-UYDX",
  },
  {
    id: "ifsuldeminas",
    url: "https://www.linkedin.com/posts/activity-6588929129079422976-u8H-",
  },
];
