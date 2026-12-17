/**
 * Content data for About Us, Our Journey, Our Goals, and Certificates & Awards pages.
 * Used in: src/app/about/page.js, journey/page.js, goals/page.js, awards/page.js
 */

export const journeyData = {
  banner: {
    label: "About us",
    title: "Our journey",
    image: `/images/about/journey/image1.jpg`,
  },
  intro: {
    tag: "How it began",
    title: "From a small dream to a beacon of hope",
    text: "Aai began with a simple vision: to bring hope, dignity and opportunity to children with intellectual and developmental disabilities, especially in rural areas. We started by visiting nearby villages door to door and meeting parents one by one.",
    image: `/images/about/journey/image1.jpg`,
    imageAlt: "Children learning at a table at Aai Day Care",
  },
  milestones: [
    {
      number: 1,
      tag: "Before 2010",
      title: "Door-to-door surveys",
      text: "We found children who had no school and families struggling in silence. Awareness was our first milestone.",
    },
    {
      number: 2,
      tag: "2010",
      title: "The trust is born",
      text: "Rotary Club of Pen Orion sponsored the first vocational workshop. Aai was registered as a trust under the Assistant Charity Commissioner, Alibag.",
    },
    {
      number: 3,
      tag: "Seventh move",
      title: "A place to belong",
      text: "After moving from one rented place to another, Mr. Vaman Mirawankar offered his land and house at Lokmanya Housing Society free of rent.",
    },
    {
      number: 4,
      tag: "A priceless gift",
      title: "Land for the future",
      text: "Adv. Savita Phadke and Mrs. Usha Phadke donated a 5,000 sq. ft. plot, the foundation of our home.",
    },
    {
      number: 5,
      tag: "Today",
      title: "A four-floor home",
      text: "A modern hostel for 40 students stands where a dream once began. Buses from JSW, Navjeevan and Sandoz bring children to school.",
    },
  ],
  offerings: [
    { number: 1, title: "Special education", text: "Tailored to each child" },
    { number: 2, title: "Vocational training", text: "Practical, income-earning skills" },
    { number: 3, title: "Speech therapy", text: "Better communication" },
    { number: 4, title: "Occupational therapy", text: "Daily living and motor skills" },
    { number: 5, title: "Physiotherapy", text: "Coordination and strength" },
    { number: 6, title: "Parental counselling", text: "Guidance for families" },
    { number: 7, title: "Learning plans", text: "Based on developmental needs" },
    { number: 8, title: "Therapeutic activities", text: "Social and emotional growth" },
  ],
};

export const aboutData = {
  banner: {
    label: "About us",
    title: "A mission to help the helpless",
    image: `/images/shared/annual5-scaled.jpg`,
  },
  intro: {
    tag: "Who we are",
    title: "Aai Day Care Sanstha, Pen, Raigad",
    text: "A residential vocational training centre for children and adults with intellectual disabilities, founded by Mrs. Swati Mahendra Mohite. Inspired by her daughter Chaitali, she opened her home to other special children, and it grew into a trust in 2010.",
    image: `/images/shared/aboutus-e1744633446329.jpg`,
    imageAlt: "Swati Mohite and family at Aai Day Care",
  },
  stats: [
    { value: 68, suffix: "", label: "children" },
    { value: 12, suffix: "", label: "in the hostel" },
    { value: 32, suffix: "", label: "staff" },
    { value: 2010, suffix: "", label: "trust founded" },
  ],
  pillars: [
    {
      number: 1,
      title: "Recognising the need",
      text: "A survey of villages around Pen showed many children with intellectual disabilities had no access to special education.",
    },
    {
      number: 2,
      title: "Our beginning",
      text: "On 15 June 2010 a group of well-wishers set up Aai Day Care Sanstha to give these children a safe, nurturing home.",
    },
    {
      number: 3,
      title: "Challenges we face",
      text: "Funds to maintain the facility and staff, and reaching more children, remain our biggest challenges.",
    },
    {
      number: 4,
      title: "The meaning of Aai",
      text: "In Marathi, Aai means mother, a word for love, care and sacrifice. Every child here is cherished and supported.",
    },
    {
      number: 5,
      title: "Our new home",
      text: "A four-floor hostel for 40 students. We now need a separate school building so teaching has its own space.",
    },
    {
      number: 6,
      title: "Workshops and events",
      text: "Skill workshops, awareness events and annual award functions help our children build confidence.",
    },
  ],
  moments: [
    { src: `/images/shared/annual1.jpg`, alt: "Annual function at Aai Day Care" },
    { src: `/images/gallery/events/dahihandi1-1.jpg`, alt: "Dahi Handi celebration" },
    { src: `/images/shared/teacher1.jpg`, alt: "Teachers' Day celebration" },
    { src: `/images/shared/other1.jpg`, alt: "Daily life at Aai Day Care" },
    { src: `/images/shared/annual2.jpg`, alt: "Stage performance by children" },
    { src: `/images/shared/annual11-scaled.jpg`, alt: "Community celebration at Aai" },
  ],
};

export const goalsData = {
  banner: {
    label: "About us",
    title: "Our goals",
    image: `/images/shared/annual11-scaled.jpg`,
  },
  intro: {
    title: "Join hands to transform lives with care and compassion",
    text: "Our goal is to nurture the potential of people with intellectual and developmental disabilities in a safe, supportive and inclusive place. Through early intervention, special education, therapy and vocational training we help each person live with independence, dignity and self-confidence.",
  },
  goals: [
    {
      number: 1,
      text: "Rehabilitation and skill development of vocational-level children, so they become productive and confident.",
    },
    {
      number: 2,
      text: "Guidance and training for parents and society to understand the needs of special children.",
    },
    {
      number: 3,
      text: "Social awareness and partnership to end apathy and encourage inclusion.",
    },
    {
      number: 4,
      text: "Helping special children do their daily activities on their own.",
    },
  ],
  promise: {
    tag: "Our promise",
    title: "Strengths first, always",
    text: "We focus on each child's strengths and abilities, keep improving, and care for their education, emotional, physical and social needs.",
    image: `/images/about/goals/image1.jpg`,
    imageAlt: "Children smiling at Aai Day Care",
  },
};

export const awardsData = {
  banner: {
    label: "About us",
    title: "Certificates and awards",
    image: `/images/shared/annual5-scaled.jpg`,
  },
  certificates: [
    { src: `/images/shared/annual1.jpg`, alt: "Charity Commissioner Registration Certificate" },
    { src: `/images/shared/annual2.jpg`, alt: "Government License & Recognition Certificate" },
  ],
  awards: [
    { src: `/images/shared/annual5-scaled.jpg`, alt: "Madhavrao Gore Seva Gaurav Award 2024" },
    { src: `/images/shared/annual11-scaled.jpg`, alt: "Annual function felicitation" },
    { src: `/images/about/goals/image1.jpg`, alt: "State-level social service recognition" },
    { src: `/images/shared/teacher1.jpg`, alt: "Teachers' Day honour" },
    { src: `/images/gallery/events/dahihandi1-1.jpg`, alt: "Community award ceremony" },
    { src: `/images/shared/other1.jpg`, alt: "District felicitation" },
  ],
};
