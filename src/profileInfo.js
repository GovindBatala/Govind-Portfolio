export const PROFILE_CONTEXT = `
Govind Chand Batala is pursuing a Bachelor in Information Technology (BIT),
2024–ongoing, at Padmashree International College/Nilai University. He
completed N.E.B (Higher Secondary School) in 2023 at Birendra Vidhya Mandir
Secondary School and S.E.E (Secondary School) in 2021 at Saraswati Secondary
School. His work includes responsive frontend development, microcontroller
prototyping, IoT, cloud-connected projects, and community technology workshops.

Portfolio projects include a Vintage Cafe website, a Hoodie Store, an
E-Learning Platform, an IoT kitchen smoke and exhaust fan system, a smart
irrigation system, Firebase IoT practicals using DHT11 and soil-moisture
sensors, and a smart kitchen safety showcase.

He has participated in a Grade 9 IoT workshop called Smart Community Garden &
Environmental Safety Hub and a community tree-plantation initiative in Tokha
Ward-3. His listed technical skills include HTML, CSS, JavaScript, React, Vite,
ESP8266 NodeMCU, Arduino, sensors, Firebase Realtime Database, and Blynk IoT.
`;

const PROFILE_ANSWERS = [
  {
    keywords: /\b(workshop|teaching|teach|grade 9|plantation|community)\b/i,
    answer:
      'Govind has taken part in a Grade 9 IoT workshop, “Smart Community Garden & Environmental Safety Hub,” and a community tree-plantation initiative in Tokha Ward-3.',
  },
  {
    keywords: /\b(education|study|studies|degree|college|university|school|qualification)\b/i,
    answer:
      'Govind is pursuing a Bachelor in Information Technology (BIT) at Padmashree International College/Nilai University (2024–ongoing). He completed N.E.B (Higher Secondary School) at Birendra Vidhya Mandir Secondary School in 2023, and S.E.E (Secondary School) at Saraswati Secondary School in 2021.',
  },
  {
    keywords: /\b(skill|stack|technology|technologies|know|programming)\b/i,
    answer:
      'His listed skills include HTML, CSS, JavaScript, React, Vite, ESP8266 NodeMCU, Arduino, sensors, Firebase Realtime Database, and Blynk IoT.',
  },
  {
    keywords:
      /\b(project|built|build|iot|system|website|cafe|hoodie|e-learning|firebase|irrigation)\b/i,
    answer:
      'His portfolio features a Vintage Cafe website, a Hoodie Store, an E-Learning Platform, an IoT kitchen smoke and exhaust fan system, a smart irrigation system, Firebase sensor practicals, and a smart kitchen safety showcase.',
  },
  {
    keywords: /\b(contact|email|reach|hire)\b/i,
    answer:
      'Use the Contact section on this portfolio to reach Govind about collaborations, workshops, or opportunities.',
  },
  {
    keywords: /\b(resume|résumé|cv)\b/i,
    answer:
      'Govind’s resume is available to download from the Resume section of this portfolio.',
  },
  {
    keywords: /\b(about|who|introduce|yourself)\b/i,
    answer:
      'Govind Chand Batala is a BIT student and web and IoT developer in Kathmandu, Nepal. He builds responsive web projects, prototypes connected hardware, and takes part in community technology workshops.',
  },
];

export function answerFromProfile(question) {
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/i.test(question.trim())) {
    return 'Hello! I can answer questions about Govind’s profile locally. Connect the Gemini service for open-ended questions about other topics.';
  }

  const match = PROFILE_ANSWERS.find(({ keywords }) => keywords.test(question));
  return match?.answer || null;
}
