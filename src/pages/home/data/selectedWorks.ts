import type { FeaturedWork, SelectedWork } from "../types";

import periplusIcon from "../../../assets/images/projects/periplus/icon.jpeg";
import periplusHome from "../../../assets/images/projects/periplus/home.webp";
import periplusCategory from "../../../assets/images/projects/periplus/category.png";
import periplusLogin from "../../../assets/images/projects/periplus/login.png";
import periplusProfile from "../../../assets/images/projects/periplus/profile.webp";
import periplusBook from "../../../assets/images/projects/periplus/book.webp";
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
import humanCapitalDemoPoster from "../../../assets/images/projects/periplus-human-capital/demo-poster.jpg";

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

export const FEATURED_WORK: FeaturedWork = {
  video: humanCapitalDemo,
  poster: humanCapitalDemoPoster,
  project: PERIPLUS_HUMAN_CAPITAL,
};

export const SELECTED_WORKS: SelectedWork[] = [
  PERIPLUS,
  PERIPLUS_HUMAN_CAPITAL,
];
