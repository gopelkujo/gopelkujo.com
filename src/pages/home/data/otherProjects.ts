import type { OtherProject } from "../types";

import sayoApp1 from "../../../assets/images/projects/sayo-app/screen-1.webp";
import sayoApp2 from "../../../assets/images/projects/sayo-app/screen-2.webp";
import sayoApp3 from "../../../assets/images/projects/sayo-app/screen-3.png";
import sayoApp4 from "../../../assets/images/projects/sayo-app/screen-4.png";
import sayoApp5 from "../../../assets/images/projects/sayo-app/screen-5.webp";
import sayoApp6 from "../../../assets/images/projects/sayo-app/screen-6.png";
import sayoApp7 from "../../../assets/images/projects/sayo-app/screen-7.webp";

import portalCargo1 from "../../../assets/images/projects/portal-cargo/screen-1.webp";
import portalCargo2 from "../../../assets/images/projects/portal-cargo/screen-2.webp";
import portalCargo3 from "../../../assets/images/projects/portal-cargo/screen-3.webp";
import portalCargo4 from "../../../assets/images/projects/portal-cargo/screen-4.webp";
import portalCargo5 from "../../../assets/images/projects/portal-cargo/screen-5.webp";
import portalCargo6 from "../../../assets/images/projects/portal-cargo/screen-6.png";

import periplusHome from "../../../assets/images/projects/periplus/home.webp";
import periplusCategory from "../../../assets/images/projects/periplus/category.png";
import periplusLogin from "../../../assets/images/projects/periplus/login.png";
import periplusProfile from "../../../assets/images/projects/periplus/profile.webp";
import periplusBook from "../../../assets/images/projects/periplus/book.webp";
import periplusCart from "../../../assets/images/projects/periplus/cart.png";
import periplusPayment from "../../../assets/images/projects/periplus/payment.png";
import periplusTransaction from "../../../assets/images/projects/periplus/transaction.png";

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "Sayo App",
    description:
      "AI-powered language learning app with an AI tutor for English, Mandarin, and Cantonese.",
    images: [
      { src: sayoApp1, alt: "Sayo App Screen 1" },
      { src: sayoApp2, alt: "Sayo App Screen 2" },
      { src: sayoApp3, alt: "Sayo App Screen 3" },
      { src: sayoApp4, alt: "Sayo App Screen 4" },
      { src: sayoApp5, alt: "Sayo App Screen 5" },
      { src: sayoApp6, alt: "Sayo App Screen 6" },
      { src: sayoApp7, alt: "Sayo App Screen 7" },
    ],
  },
  {
    title: "Portal Cargo KAI",
    description:
      "Web application for PT Kereta Api Indonesia's cargo freight (Angkutan Barang) division.",
    images: [
      { src: portalCargo1, alt: "Portal Cargo KAI Screen 1" },
      { src: portalCargo2, alt: "Portal Cargo KAI Screen 2" },
      { src: portalCargo3, alt: "Portal Cargo KAI Screen 3" },
      { src: portalCargo4, alt: "Portal Cargo KAI Screen 4" },
      { src: portalCargo5, alt: "Portal Cargo KAI Screen 5" },
      { src: portalCargo6, alt: "Portal Cargo KAI Screen 6" },
    ],
  },
  {
    title: "Periplus",
    description: "Periplus online bookstore, 10k+ total downloads.",
    images: [
      { src: periplusHome, alt: "Periplus Home" },
      { src: periplusCategory, alt: "Periplus Category" },
      { src: periplusLogin, alt: "Periplus Login" },
      { src: periplusProfile, alt: "Periplus Profile" },
      { src: periplusBook, alt: "Periplus Book Detail" },
      { src: periplusCart, alt: "Periplus Cart" },
      { src: periplusPayment, alt: "Periplus Payment" },
      { src: periplusTransaction, alt: "Periplus Transaction" },
    ],
  },
];
