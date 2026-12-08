// One place to edit everything personal about the site.
import headshot from "./assets/headshot.jpg";

export const site = {
  name: "Elizabeth van Schalkwyk",
  tagline: "Illustrator & digital art teacher",
  intro:
    "I make bright, character-driven illustration and animation — and I teach kids how to make their own.",
  location: "Somerset West · Online",
  headshot, // shown on the home and About pages
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/in/elizabeth-van-schalkwyk-0921502aa/",

  // Booking: create a free Cal.com account, make an event type (e.g. "Trial lesson"),
  // then paste "username/event-slug" here. Leave empty to show a placeholder.
  calLink: "elizabeth-van-schalkwyk-enocde/free-trial-lesson",

  // Contact form: get a free access key at web3forms.com (it emails submissions to you)
  // and set it as PUBLIC_WEB3FORMS_KEY in .env (locally) or the host's environment variables.
  // Leave it unset and the form falls back to opening the visitor's email app.
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? "",

  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "ArtStation", href: "https://artstation.com/" },
  ],
};

export const nav = [
  { label: "Classes", href: "/classes" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
