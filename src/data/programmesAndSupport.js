/**
 * Content data for Supporters, Donors, Children's Achievements, Facilities, and Training pages.
 * Used in: src/app/support/supporters/page.js, donors/page.js, programmes/achievements/page.js, facilities/page.js, training/page.js
 */
const m = "/media";

export const supportersData = {
  banner: { label: "About us", title: "Our supporters", image: `${m}/2025/05/home-5.jpg` },
  tag: "Our supporters",
  title: "Standing Beside Us: Our Supporters",
  text: "At Aai Day Care Centre, our supporters are the backbone of our mission to nurture and empower special children. Their unwavering encouragement, time, resources, and belief in our vision have helped us create a safe, loving, and stimulating environment for every child who walks through our doors. Whether through volunteering, advocacy, donations, or simply spreading awareness, our supporters play a vital role in every achievement and milestone our children reach. It is their kindness, commitment, and compassion that inspire us every day to continue making a difference in the lives of these bright and beautiful children.",
  items: [
    { name: "HIKAL Ltd", sub: "Belapur, Navi Mumbai", logo: `${m}/2025/05/HIKAL.png` },
    { name: "JSW Steel Ltd", sub: "Pen, Dist. Raigad", logo: `${m}/2025/05/JSW-Steel-Ltd.jpg` },
    { name: "Uttam Galva Steel Ltd", sub: "Corporate supporter", logo: `${m}/2025/05/HIKAL.png` },
    { name: "Reliance Industries Ltd", sub: "Thane", logo: `${m}/2025/05/rl.png` },
    { name: "Camlin Ltd", sub: "Mumbai", logo: `${m}/2025/05/Camlin_Kokuyo_logo.png` },
    { name: "Navjeevan Global Health Center", sub: "Healthcare supporter", logo: `${m}/2025/05/JSW-Steel-Ltd.jpg` },
  ],
};

export const donorsData = {
  banner: { label: "About us", title: "Our donors", image: `${m}/2020/09/annual5-scaled.jpg` },
  tag: "Our donors",
  title: "The Heart Behind Our Mission",
  text: "At Aai Day Care Centre, our journey of empowering special children has been made possible through the heartfelt support of our generous donors. Every contribution, big or small, has helped us build better facilities, provide quality therapies, organise developmental programmes, and create a nurturing environment where children can thrive. Our donors are more than just contributors; they are an integral part of our Aai Day Care family, sharing in the dreams and successes of every child we support. Their compassion and belief in our mission inspire us to reach higher and touch more lives each day.",
  photos: [
    { src: `${m}/2020/09/annual1.jpg`, alt: "Donors supporting Aai Day Care" },
    { src: `${m}/2020/09/annual2.jpg`, alt: "Community donation at Aai Day Care" },
    { src: `${m}/2020/09/annual5-scaled.jpg`, alt: "Supporters with children" },
    { src: `${m}/2020/09/teacher1.jpg`, alt: "Donors visiting classrooms" },
    { src: `${m}/2020/09/dahihandi1.jpg`, alt: "Festival support from donors" },
    { src: `${m}/2020/09/other1.jpg`, alt: "Donation handover at Aai" },
    { src: `${m}/2020/09/annual11-scaled.jpg`, alt: "Donors with students" },
    { src: `${m}/2020/09/annual12-scaled.jpg`, alt: "Annual function supporters" },
    { src: `${m}/2025/05/home-5.jpg`, alt: "Classroom support" },
  ],
};

export const achievementsData = {
  banner: { label: "About us", title: "Children's achievements", image: `${m}/2020/09/annual11-scaled.jpg` },
  tag: "Their milestones",
  title: "Children's Achievements at Aai Day Care Centre",
  text: "At Aai Day Care Centre, every small milestone is celebrated as a big achievement. Over the years, our children have made remarkable progress, from speaking their first words and taking their first independent steps to participating in art exhibitions, cultural events, and academic activities. With personalised care, dedicated training, and constant encouragement, many of our children have developed greater confidence, improved social skills, and achieved important life goals.",
  articlesTitle: "We make and sell the following articles during our academic year",
  articles: [
    { stat: "40,000", label: "Candle making", image: `${m}/2020/09/diya1.jpg` },
    { stat: "850", label: "Card-board files for Private High School Junior College, Pen", image: `${m}/2020/09/file1.jpg` },
    { stat: "10,000+", label: "Mushak making for Ganesh festival", image: `${m}/2020/09/mouse1.jpg` },
    { stat: "70,000", label: "Diwali diya painting", image: `${m}/2020/09/diya1.jpg` },
    { stat: "500 kg", label: "Paper bags", image: `${m}/2020/09/paper1.jpg` },
    { stat: "5,500", label: "Earthen lamps for Diwali festival", image: `${m}/2020/09/diya1.jpg` },
    { stat: "300 kg", label: "Paper bags for medical stores, Pen", image: `${m}/2020/09/paper1.jpg` },
    { stat: "1,200", label: "Cloth bags", image: `${m}/2020/09/paper1.jpg` },
    { stat: "Flowers", label: "Flower and bouquet making", image: `${m}/2020/09/rakhi1.jpg` },
  ],
};

export const facilitiesData = {
  banner: { label: "Programmes", title: "Facilities", image: `${m}/2025/05/home-5.jpg` },
  tag: "What we offer",
  title: "Facilities Provided by Aai Day Care Centre",
  text: "At Aai Day Care Centre, we provide a wide range of facilities thoughtfully designed to meet the needs of special children. Our centre is equipped with safe and spacious classrooms, therapy rooms for speech and occupational therapy, sensory play areas, and specially curated learning materials to aid in overall development. We also offer recreational spaces for art, music, and group activities, ensuring a balanced mix of learning and fun. Our trained staff, accessible infrastructure, and family support services create a nurturing environment where every child feels secure, valued, and empowered to grow.",
  gridTitle: "We provide the following facilities to our special children",
  items: [
    { title: "Early Intervention", image: `${m}/2025/05/home-5.jpg` },
    { title: "Special Education", image: `${m}/2020/09/teacher1.jpg` },
    { title: "Vocational Training", image: `${m}/2020/09/diya1.jpg` },
    { title: "Speech Therapy", image: `${m}/2020/09/other1.jpg` },
    { title: "Physiotherapy", image: `${m}/2020/09/annual1.jpg` },
    { title: "Occupational Therapy", image: `${m}/2020/09/paper1.jpg` },
    { title: "Computer Education", image: `${m}/2020/09/file1.jpg` },
    { title: "Free Medical Check-up and Medicine", image: `${m}/2020/09/annual2.jpg` },
  ],
};

export const trainingData = {
  banner: { label: "Programmes", title: "Training", image: `${m}/2020/09/teacher1.jpg` },
  tag: "Skills for life",
  title: "Training Provided by Aai Day Care Centre",
  text: "At Aai Day Care Centre, we believe that skill-building and early intervention are key to a child's growth and independence. That's why we provide specialised training programmes tailored to each child's needs, including life skills training, communication development, behavioural guidance, and academic readiness. Our experienced therapists and educators use proven techniques to enhance motor skills, social interaction, self-care abilities, and cognitive development. Through structured training sessions and personalised attention, we help every child gain the confidence and skills needed to lead a more independent and fulfilling life.",
  items: [
    { number: 1, tag: "Class 1", title: "Pre-Primary", image: `${m}/2025/05/home-5.jpg` },
    { number: 2, tag: "Class 2", title: "Primary", image: `${m}/2020/09/teacher1.jpg` },
    { number: 3, tag: "Class 3", title: "Pre-Vocational (NIOS)", image: `${m}/2020/09/file1.jpg` },
    { number: 4, tag: "Class 4", title: "Pre-Vocational", image: `${m}/2020/09/other1.jpg` },
    { number: 5, tag: "Class 5", title: "Vocational", image: `${m}/2020/09/diya1.jpg` },
    { number: 6, tag: "Class 6", title: "SWAYAM Project", image: `${m}/2020/09/paper1.jpg` },
    { number: 7, tag: "SWAYAM 1", title: "SWAYAM 1", image: `${m}/2020/09/mouse1.jpg` },
    { number: 8, tag: "SWAYAM 2", title: "SWAYAM 2", image: `${m}/2020/09/rakhi1.jpg` },
    { number: 9, tag: "Exhibition", title: "Exhibition Stall", image: `${m}/2020/09/annual1.jpg` },
  ],
};
