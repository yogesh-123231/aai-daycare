/**
 * Data for the Admission page (/programmes/admission).
 * Used in: src/app/programmes/admission/page.js
 */
export const admissionData = {
  banner: {
    label: "Programmes",
    title: "How to join Aai",
  },
  intro: {
    title: "Admission is simple and supportive",
    text: "Parents can visit the centre or call us for a first talk. Our team meets the child and the family, explains the papers needed, and guides you through enrolment.",
  },
  requirements: [
    {
      number: 1,
      title: "Medical certificate",
      text: "A valid certificate from a Civil Surgeon about the child's condition.",
    },
    {
      number: 2,
      title: "Psychological report",
      text: "A psychologist's report with an official IQ test certificate.",
    },
    {
      number: 3,
      title: "Academic assessment",
      text: "Our special educator assesses the child for classroom learning.",
    },
    {
      number: 4,
      title: "Documents",
      text: "Birth certificate, proof of residence, copy of the child's Aadhaar and a parent's PAN.",
    },
    {
      number: 5,
      title: "Parents take part",
      text: "Parents attend all meetings during the year to stay involved in their child's growth.",
    },
  ],
  afterStepsRow1: [
    { photo: null, iconKey: "search", caption: "We observe your child" },
    { photo: null, iconKey: "house", caption: "A visit to the child's home" },
    { photo: null, iconKey: "clipboard", caption: "Assessment" },
  ],
  afterStepsRow2: [
    { photo: null, iconKey: "book", caption: "An Individual Education Program" },
    { photo: null, iconKey: "calendar", caption: "Review every 3 months" },
  ],
};
