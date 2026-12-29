import profileImage from "../../../assets/images/profile.jpeg";
import { OTHER_PROJECTS } from "./otherProjects";
import { FEATURED_WORK } from "./selectedWorks";

const galleryImageUrls = OTHER_PROJECTS.flatMap((project) =>
  project.images.map((image) => image.src),
);

export const PAGE_ASSET_URLS = [
  profileImage,
  FEATURED_WORK.poster,
  FEATURED_WORK.project.icon,
  ...galleryImageUrls,
].filter((url, index, urls) => urls.indexOf(url) === index);
