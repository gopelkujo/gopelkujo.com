import type { FeaturedWork, SelectedWork } from "../types";

import periplusIcon from "../../../assets/images/projects/periplus/icon.jpeg";
import periplusHome from "../../../assets/images/projects/periplus/home.png";
import periplusCategory from "../../../assets/images/projects/periplus/category.png";
import periplusLogin from "../../../assets/images/projects/periplus/login.png";
import periplusProfile from "../../../assets/images/projects/periplus/profile.png";
import periplusBook from "../../../assets/images/projects/periplus/book.png";
import periplusCart from "../../../assets/images/projects/periplus/cart.png";
import periplusPayment from "../../../assets/images/projects/periplus/payment.png";
import periplusTransaction from "../../../assets/images/projects/periplus/transaction.png";

import humanCapitalIcon from "../../../assets/images/projects/periplus-human-capital/icon.jpg";
import humanCapitalLogin from "../../../assets/images/projects/periplus-human-capital/login.png";
import humanCapitalHome from "../../../assets/images/projects/periplus-human-capital/home.png";
import humanCapitalAttendance from "../../../assets/images/projects/periplus-human-capital/attendance.png";
import humanCapitalAttendanceForm from "../../../assets/images/projects/periplus-human-capital/attendance-form.png";
import humanCapitalNotification from "../../../assets/images/projects/periplus-human-capital/notification.png";
import humanCapitalProfile from "../../../assets/images/projects/periplus-human-capital/profile.png";
import humanCapitalDemo from "../../../assets/videos/projects/periplus-human-capital/demo.mp4";

import multiPirantiJayaIcon from "../../../assets/images/projects/multi-piranti-jaya/icon.png";
import multiPirantiJayaHome1 from "../../../assets/images/projects/multi-piranti-jaya/home-1.png";
import multiPirantiJayaHome2 from "../../../assets/images/projects/multi-piranti-jaya/home-2.png";
import multiPirantiJayaHome3 from "../../../assets/images/projects/multi-piranti-jaya/home-3.png";
import multiPirantiJayaHome4 from "../../../assets/images/projects/multi-piranti-jaya/home-4.png";
import multiPirantiJayaHome5 from "../../../assets/images/projects/multi-piranti-jaya/home-5.png";
import multiPirantiJayaAbout from "../../../assets/images/projects/multi-piranti-jaya/about.png";
import multiPirantiJayaActivity from "../../../assets/images/projects/multi-piranti-jaya/activity.png";
import multiPirantiJayaService from "../../../assets/images/projects/multi-piranti-jaya/service.png";
import multiPirantiJayaContactUs from "../../../assets/images/projects/multi-piranti-jaya/contact-us.png";

const PERIPLUS: SelectedWork = {
  title: "Periplus",
  description: "Periplus online bookstore, 10k+ total downloads.",
  icon: periplusIcon,
  appStoreUrl: "https://apps.apple.com/id/app/periplus/id6444208499",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.bookindo.periplus.periplus&hl=en",
  techs: ["Figma", "Flutter", "Firebase", "Midtrans"],
  screenshots: [
    { src: periplusHome, alt: "Home" },
    { src: periplusCategory, alt: "Category" },
    { src: periplusLogin, alt: "Login" },
    { src: periplusProfile, alt: "Profile" },
    { src: periplusBook, alt: "Book" },
    { src: periplusCart, alt: "Cart" },
    { src: periplusPayment, alt: "Payment" },
    { src: periplusTransaction, alt: "Transaction" },
  ],
};

export const PERIPLUS_HUMAN_CAPITAL: SelectedWork = {
  title: "Periplus Human Capital",
  description:
    "An application for employee management, mainly for employee attendance. Published privately on App Store and Play Store.",
  icon: humanCapitalIcon,
  techs: ["Figma", "Flutter", "Firebase", "Geolocation"],
  screenshots: [
    { src: humanCapitalLogin, alt: "Login Page" },
    { src: humanCapitalHome, alt: "Home Page" },
    { src: humanCapitalAttendance, alt: "Attendance Page" },
    { src: humanCapitalAttendanceForm, alt: "Attendance Form Page" },
    { src: humanCapitalNotification, alt: "Notification Page" },
    { src: humanCapitalProfile, alt: "Profile Page" },
  ],
};

const MULTI_PIRANTI_JAYA: SelectedWork = {
  title: "Multi Piranti Jaya",
  description: "Profile company website of Multi Piranti Jaya.",
  icon: multiPirantiJayaIcon,
  websiteUrl: "https://multipirantijaya.com/",
  techs: ["React JS", "MUI", "Wordpress", "Javascript"],
  isScreenshotWide: true,
  screenshots: [
    { src: multiPirantiJayaHome1, alt: "Home 1" },
    { src: multiPirantiJayaHome2, alt: "Home 2" },
    { src: multiPirantiJayaHome3, alt: "Home 3" },
    { src: multiPirantiJayaHome4, alt: "Home 4" },
    { src: multiPirantiJayaHome5, alt: "Home 5" },
    { src: multiPirantiJayaAbout, alt: "About" },
    { src: multiPirantiJayaActivity, alt: "Activity" },
    { src: multiPirantiJayaService, alt: "Service" },
    { src: multiPirantiJayaContactUs, alt: "Contact Us" },
  ],
};

export const FEATURED_WORK: FeaturedWork = {
  video: humanCapitalDemo,
  project: PERIPLUS_HUMAN_CAPITAL,
};

export const SELECTED_WORKS: SelectedWork[] = [
  PERIPLUS,
  PERIPLUS_HUMAN_CAPITAL,
  MULTI_PIRANTI_JAYA,
];
