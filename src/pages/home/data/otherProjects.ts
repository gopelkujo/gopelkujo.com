import type { OtherProject } from "../types";
import sinbadaCover from "../../../assets/images/projects/sinbada/cover.png";
import siinventCover from "../../../assets/images/projects/siinvent/cover.png";
import gorasCover from "../../../assets/images/projects/goras/cover.png";

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "SINBADA",
    description: "Inventory system website based on ReactJS and Ruby.",
    cover: sinbadaCover,
    url: "https://github.com/SekelompokOrangKuat/PROJECTCUAN/tree/frontend",
    stacks: ["ReactJS", "MUI", "Javascript"],
  },
  {
    title: "SIINVENT",
    description: "Inventory system website based on ReactJS and ExpressJS.",
    cover: siinventCover,
    url: "https://github.com/SekelompokOrangKuat/ProjectInventaris/tree/dev",
    stacks: ["ReactJS", "MUI", "Javascript"],
  },
  {
    title: "Goras Ludo Games",
    description:
      "My team project at first year in collage. Goras Ludo Games is a board game that is similar to playing snakes and ladders.",
    cover: gorasCover,
    url: "https://github.com/gopelkujo/gorasproject",
    stacks: ["C"],
  },
];
