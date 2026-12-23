import type { OtherProject } from "../types";
import periplusHome from "../../../assets/images/projects/periplus/home.png";
import multiPirantiJayaHome1 from "../../../assets/images/projects/multi-piranti-jaya/home-1.png";
import sinbadaCover from "../../../assets/images/projects/sinbada/cover.png";
import siinventCover from "../../../assets/images/projects/siinvent/cover.png";
import gorasCover from "../../../assets/images/projects/goras/cover.png";

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "Periplus",
    description: "Periplus online bookstore, 10k+ total downloads.",
    cover: periplusHome,
  },
  {
    title: "Multi Piranti Jaya",
    description: "Profile company website of Multi Piranti Jaya.",
    cover: multiPirantiJayaHome1,
  },
  {
    title: "SINBADA",
    description: "Inventory system website based on ReactJS and Ruby.",
    cover: sinbadaCover,
  },
  {
    title: "SIINVENT",
    description: "Inventory system website based on ReactJS and ExpressJS.",
    cover: siinventCover,
  },
  {
    title: "Goras Ludo Games",
    description:
      "My team project at first year in college. A board game similar to snakes and ladders.",
    cover: gorasCover,
  },
];
