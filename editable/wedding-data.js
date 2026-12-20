/**
 * wedding-data.js — Customer-facing editable data layer for kalyana-mandapam
 * Edit this file to update couple names, Telugu text, families, dates, venue, and images.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Kameswari",
    groom: "Charan",
    brideFirst: "Kameswari",
    groomFirst: "Charan",
    hashtag: "#KameswariWedsCharan",
    brideFamily: "The Kanchinadham Family",
    groomFamily: "The Kothapalli Family",
  },

  ceremony: {
    blessing: "॥ శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు ॥",
    occasionTelugu: "శుభ ముహూర్తం",
    weekdayLabel: "Wednesday Night",
    dateLabel: "December 30th, 2026",
    muhurthamTimeLabel: "Muhurtham at 3:53 AM (Thu, Dec 31)",
    muhurthamISO: "2026-12-31T03:53:00+05:30",
    inviteLine1:
      "With the divine blessings of elders, Brahmasri Kanchinadham Satyanarayana Sharma & Smt. Nagalakshmi cordially invite you and your family to the wedding muhurtham of their brother Brahmasri Kanchinadham Kodandarama Krishna Kishore Sharma & Smt. Madhavi’s only daughter, Chi. La. Sow. Sri Nagatulasi Kameswari, with Chi. Sri Charan Sharma (only son of Smt. Subbalakshmi, with the blessings of Late Kothapalli Sairam Sharma, Simhachalam).",
    inviteLine2:
      "Your gracious presence and blessings for the newlywed couple are our greatest gift. With best compliments from: Sri Kanchinadham Satyanarayana (Bujji) – Nagalakshmi, Munukutla Venkateswarlu – Nagamani, Yarraguntla Venkateswara Rao (Chanti) – Prabhavathi, Racharla Balakrishna – Himabindu, and family & friends.",
  },

  events: [
    {
      id: "muhurtham",
      title: "Muhurtham",
      telugu: "ముహూర్తం",
      dateLabel: "Wednesday Night, December 30th, 2026",
      timeLabel: "3:53 AM sharp (early hours of Thursday, Dec 31st)",
      startISO: "2026-12-31T03:53:00+05:30",
      endISO: "2026-12-31T05:30:00+05:30",
      note: "Sri Parabhava Nama Samvatsara, Margashira Masa Bahula Saptami (tatkala Ashtami), Hasta Nakshatra, Vrishchika Lagnam.",
      icon: "fire",
    },
    {
      id: "dinner",
      title: "Dinner (Vindhu)",
      telugu: "విందు",
      dateLabel: "Wednesday, December 30th, 2026",
      timeLabel: "From 7:30 PM onwards",
      startISO: "2026-12-30T19:30:00+05:30",
      endISO: "2026-12-30T22:30:00+05:30",
      note: "Join us for the wedding feast at the Kalyana Vedika (Paddy Rice Mill Association Bhavanam).",
      icon: "sparkles",
    },
  ],

  venue: {
    name: "Paddy Rice Mill Association Bhavanam",
    line1: "Bhimavaram",
    line2: "Andhra Pradesh – 534201, India",
    address: "Opp. Sri Mavullamma Poorigudi, Adivaram Bazaar, Bhimavaram, Andhra Pradesh 534201",
    mapsQuery: "Paddy Rice Mill Association Bhavanam Adivaram Bazaar Bhimavaram",
    osmEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=81.5131%2C16.5351%2C81.5331%2C16.5511&layer=mapnik&marker=16.5431%2C81.5231",
  },

  bgm: {
    src: "./editable/assets/bgm.mp3",
    title: "Sita Kalyanam",
    autoplay: true,
    loop: true,
    volume: 0.75,
  },

  images: {
    couple: "./editable/assets/couple.webp",
    couplePhoto: "./editable/assets/couple-photo.webp",
    garlandTop: "./editable/assets/garland-top.webp",
    mandapFooter: "./editable/assets/mandap-footer.webp",
  },
};
