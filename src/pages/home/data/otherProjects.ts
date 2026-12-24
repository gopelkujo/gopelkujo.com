import type { OtherProject } from "../types";

import sayoApp1 from "../../../assets/images/projects/sayo-app/screen-1.png";
import sayoApp2 from "../../../assets/images/projects/sayo-app/screen-2.png";
import sayoApp3 from "../../../assets/images/projects/sayo-app/screen-3.png";
import sayoApp4 from "../../../assets/images/projects/sayo-app/screen-4.png";
import sayoApp5 from "../../../assets/images/projects/sayo-app/screen-5.png";
import sayoApp6 from "../../../assets/images/projects/sayo-app/screen-6.png";
import sayoApp7 from "../../../assets/images/projects/sayo-app/screen-7.png";

import portalCargo1 from "../../../assets/images/projects/portal-cargo/screen-1.png";
import portalCargo2 from "../../../assets/images/projects/portal-cargo/screen-2.png";
import portalCargo3 from "../../../assets/images/projects/portal-cargo/screen-3.png";
import portalCargo4 from "../../../assets/images/projects/portal-cargo/screen-4.png";
import portalCargo5 from "../../../assets/images/projects/portal-cargo/screen-5.png";
import portalCargo6 from "../../../assets/images/projects/portal-cargo/screen-6.png";

import periplusHome from "../../../assets/images/projects/periplus/home.png";
import periplusCategory from "../../../assets/images/projects/periplus/category.png";
import periplusLogin from "../../../assets/images/projects/periplus/login.png";
import periplusProfile from "../../../assets/images/projects/periplus/profile.png";
import periplusBook from "../../../assets/images/projects/periplus/book.png";
import periplusCart from "../../../assets/images/projects/periplus/cart.png";
import periplusPayment from "../../../assets/images/projects/periplus/payment.png";
import periplusTransaction from "../../../assets/images/projects/periplus/transaction.png";

import multiPirantiJayaHome1 from "../../../assets/images/projects/multi-piranti-jaya/home-1.png";
import multiPirantiJayaHome2 from "../../../assets/images/projects/multi-piranti-jaya/home-2.png";
import multiPirantiJayaHome3 from "../../../assets/images/projects/multi-piranti-jaya/home-3.png";
import multiPirantiJayaHome4 from "../../../assets/images/projects/multi-piranti-jaya/home-4.png";
import multiPirantiJayaHome5 from "../../../assets/images/projects/multi-piranti-jaya/home-5.png";
import multiPirantiJayaAbout from "../../../assets/images/projects/multi-piranti-jaya/about.png";
import multiPirantiJayaActivity from "../../../assets/images/projects/multi-piranti-jaya/activity.png";
import multiPirantiJayaService from "../../../assets/images/projects/multi-piranti-jaya/service.png";
import multiPirantiJayaContactUs from "../../../assets/images/projects/multi-piranti-jaya/contact-us.png";

import sinbadaCover from "../../../assets/images/projects/sinbada/cover.png";
import siinventCover from "../../../assets/images/projects/siinvent/cover.png";
import gorasCover from "../../../assets/images/projects/goras/cover.png";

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
  {
    title: "Multi Piranti Jaya",
    description: "Profile company website of Multi Piranti Jaya.",
    images: [
      { src: multiPirantiJayaHome1, alt: "Multi Piranti Jaya Home 1" },
      { src: multiPirantiJayaHome2, alt: "Multi Piranti Jaya Home 2" },
      { src: multiPirantiJayaHome3, alt: "Multi Piranti Jaya Home 3" },
      { src: multiPirantiJayaHome4, alt: "Multi Piranti Jaya Home 4" },
      { src: multiPirantiJayaHome5, alt: "Multi Piranti Jaya Home 5" },
      { src: multiPirantiJayaAbout, alt: "Multi Piranti Jaya About" },
      { src: multiPirantiJayaActivity, alt: "Multi Piranti Jaya Activity" },
      { src: multiPirantiJayaService, alt: "Multi Piranti Jaya Service" },
      { src: multiPirantiJayaContactUs, alt: "Multi Piranti Jaya Contact Us" },
    ],
  },
  {
    title: "SINBADA",
    description: "Inventory system website based on ReactJS and Ruby.",
    images: [{ src: sinbadaCover, alt: "SINBADA Preview" }],
  },
  {
    title: "SIINVENT",
    description: "Inventory system website based on ReactJS and ExpressJS.",
    images: [{ src: siinventCover, alt: "SIINVENT Preview" }],
  },
  {
    title: "Goras Ludo Games",
    description:
      "My team project at first year in college. A board game similar to snakes and ladders.",
    images: [{ src: gorasCover, alt: "Goras Ludo Games Preview" }],
  },
];
