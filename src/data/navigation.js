/**
 * Every menu link on the site. Add or rename pages here.
 * Used in: Navbar, Footer and PagePlaceholder.
 */
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { site } from "@/data/site";

export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About us", href: "/about" },
      { label: "Trustee message", href: "/about/trustee-message" },
      { label: "Our goals", href: "/about/goals" },
      { label: "Our journey", href: "/about/journey" },
      { label: "Our team", href: "/about/team" },
      { label: "Awards", href: "/about/awards" },
      { label: "Testimonials", href: "/about/testimonials" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    children: [
      { label: "Overview", href: "/programmes" },
      { label: "Training", href: "/programmes/training" },
      { label: "Facilities", href: "/programmes/facilities" },
      { label: "Achievements", href: "/programmes/achievements" },
      { label: "Admission", href: "/programmes/admission" },
    ],
  },
  {
    label: "Support",
    href: "/support",
    children: [
      { label: "Ways to help", href: "/support" },
      { label: "Donate", href: "/support/donate" },
      { label: "Our donors", href: "/support/donors" },
      { label: "Supporters", href: "/support/supporters" },
      { label: "Volunteer", href: "/support/volunteer" },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
    children: [
      { label: "All", href: "/gallery" },
      { label: "Events", href: "/gallery/events" },
      { label: "Activities", href: "/gallery/activities" },
      { label: "Videos", href: "/gallery/videos" },
      { label: "Press", href: "/gallery/press" },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "Quick links",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Programmes", href: "/programmes" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Donate", href: "/support/donate" },
      { label: "Admission", href: "/programmes/admission" },
      { label: "Our products", href: "/products" },
      { label: "Volunteer", href: "/support/volunteer" },
    ],
  },
];

export const socialLinks = [
  { label: "Facebook", Icon: FaFacebookF, href: "https://www.facebook.com/share/1AaZaDXbWS/" },
  { label: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/aaidaycare._" },
  { label: "YouTube", Icon: FaYoutube, href: site.youtube },
];
