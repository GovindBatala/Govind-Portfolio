import { useEffect, useRef, useState } from 'react';
import './App.css';
import { answerFromProfile } from './profileInfo.js';

const CONTACT_EMAIL = 'govindchandbatala@gmail.com';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/GovindBatala' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/govind-chand-batala-494539321',
  },
  { label: 'YouTube', href: 'https://www.youtube.com/@Govind_Batala' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1BmGCMdYGa/' },
  { label: 'Instagram', href: 'https://www.instagram.com/govind_batala/' },
];

const PROJECTS = [
  {
    title: 'Vintage Cafe',
    tag: 'Web Development',
    description:
      'A cafe showcasing menu items, ambiance, and brand identity.',
    href: 'https://govindbatala.github.io/Vintage_Cafe/',
    linkLabel: 'Visit Site',
  },
  {
    title: 'Hoodie Store',
    tag: 'E-Commerce',
    description:
      'Online storefront concept for apparel browsing, product cards, and showcase layouts.',
    href: 'https://govindbatala.github.io/Hoodie_Store/',
    linkLabel: 'Visit Site',
  },
  {
    title: 'E-Learning Platform',
    tag: 'Education & Learning',
    description:
      'Student-focused web platform designed for structured courses and learning resources.',
    href: 'https://govindbatala.github.io/E-Learning_Platform/',
    linkLabel: 'Visit Site',
  },
  {
    title: 'IoT Kitchen Smoke & Exhaust Fan System',
    tag: 'IoT & Cloud',
    description:
      'ESP8266 NodeMCU system using MQ-2 smoke and flame sensors, 2-channel relay, water pump, buzzer, 16x2 LCD, Blynk, and Firebase Realtime Database.',
    href: 'https://youtu.be/hoOHPn_iNxw?si=Bl8I-Zc-MKF-h2Mq',
    linkLabel: 'Watch Video',
  },
  {
    title: 'Smart Irrigation System',
    tag: 'IoT Hardware',
    description:
      'Automated soil moisture monitoring that triggers a water pump when dry and stops once moisture reaches target levels.',
    href: 'https://youtu.be/Ry8DwwmHbAM?si=3WpHLoXe8YXFb8x2',
    linkLabel: 'Watch Video',
  },
  {
    title: 'Smart Kitchen Safety System',
    tag: 'LinkedIn Highlight',
    description:
      'LinkedIn breakdown of smart kitchen safety prototyping and connected hardware.',
    href: 'https://www.linkedin.com/posts/govind-chand-batala-494539321_internetofthings-iot-smartkitchen-ugcPost-7541146131645317120-NOZG/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFqPnAB4rX94aE7wHI0TUUEGL_MRTnF6yk',
    linkLabel: 'View LinkedIn Post',
  },
];

const GALLERY_ITEMS = [
  {
    id: 'iot-1',
    category: 'iot',
    title: 'Grade 9 IoT Workshop - Live Hardware Demo',
    caption:
      'Smart Community Garden & Environmental Safety Hub (20 Nov 2026, Padmashree College)',
    src: '/gallery/iot-demo.jpg',
  },
  {
    id: 'iot-2',
    category: 'iot',
    title: 'Grade 9 IoT Workshop - Group Photo',
    caption: 'Students, teammates, and workshop banner at Padmashree College',
    src: '/gallery/iot-group.jpeg',
  },
  {
    id: 'iot-3',
    category: 'iot',
    title: 'Classroom Session & Presentation',
    caption: 'Walking Grade 9 students through sensor concepts and setup',
    src: '/gallery/iot-classroom.jpeg',
  },
  {
    id: 'iot-4',
    category: 'iot',
    title: 'Team Walkthrough at the Podium',
    caption: 'Live telemetry review and Q&A during the session',
    src: '/gallery/iot-podium.jpg',
  },
  {
    id: 'iot-5',
    category: 'iot',
    title: 'Stage Setup & Demo Preview',
    caption: 'Pre-session hardware checks and presentation prep',
    src: '/gallery/iot-stage.jpeg',
  },
  {
    id: 'iot-kitchen-1',
    category: 'iot-kitchen',
    title: 'Kitchen Smoke & Exhaust Fan System',
    caption: 'Kitchen safety prototype with sensors, relays, and cloud integration',
    src: '/gallery/Kitchen.jpeg',
  },
  {
    id: 'iot-kitchen-2',
    category: 'iot-kitchen',
    title: 'Group Discussion & Prototype Review',
    caption: 'Project team with the completed Kitchen Smoke and Exhaust Fan System prototype',
    src: '/gallery/kit-discuss.jpeg',
  },
  {
    id: 'iot-kitchen-3',
    category: 'iot-kitchen',
    title: 'Interior Kitchen Layout & Sensor Placement',
    caption: 'Interior view showing the kitchen layout and sensor placements',
    src: '/gallery/kit-int.jpeg',
  },
  {
    id: 'iot-kitchen-4',
    category: 'iot-kitchen',
    title: 'Exterior Kitchen View & Wiring Setup',
    caption: 'Exterior view of the model house showing the physical structure, roof housing, and external wiring',
    src: '/gallery/kit-ext.jpeg',
  },
  {
    id: 'tree1',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt1.jpg',
  },
  {
    id: 'tree2',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt2.jpg',
  },
  {
    id: 'tree3',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt3.jpg',
  },
  {
    id: 'tree4',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt4.jpg',
  },
  {
    id: 'tree5',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt5.jpg',
  },
  {
    id: 'tree6',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt6.jpg',
  },
  {
    id: 'tree7',
    category: 'plant',
    title: 'Tree Plantation Program, Tokha Ward-3',
    caption: 'Tokha Ward-3 community plantation with Padmashree College & Clean up Nepal',
    src: '/gallery/tt7.jpg',
  },
];

const MEDIA_HIGHLIGHTS = [
  {
    title: 'IoT (Internet of Things) Workshop !!',
    meta: 'YouTube • Code With Govind',
    summary:
      'Hands-on walkthrough of sensors and automated response from the Grade 9 workshop.',
    href: 'https://youtu.be/75Zf5k6f3E4?si=BN9GiyK7zPHSfjCV',
  },
  {
    title: 'The Mirror | Integrity and Anti-Corruption PSA',
    meta: 'YouTube • Code With Govind',
    summary:
      'Educational short film exploring ethics, accountability, and anti-corruption.',
    href: 'https://youtu.be/gFkxA4UciGg?si=uWYGAzSQQPa4Va5g',
  },
  {
    title: 'Tree Plantation Program, Tokha Ward-3',
    meta: 'LinkedIn Post',
    summary: 'Community reforestation recap and field documentation.',
    href: 'https://www.linkedin.com/posts/govind-chand-batala-494539321_tree-plantation-program-at-tokha-ward-3-ugcPost-7492068396902248448-aFdu/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFqPnAB4rX94aE7wHI0TUUEGL_MRTnF6yk',
  },
];

const BLOG_POSTS = [
  {
    id: 'tree-plantation',
    date: 'August 7, 2026',
    tag: 'Community',
    title:
      'Planting Change in Kathmandu: Inside Our Community Tree Plantation Initiative',
    author: 'By Govind Chand Batala',
    image: '/gallery/blog-tree.jpeg',
    imageAlt: 'Students and community members at the Tokha tree plantation',
    imageCaption: 'Students and community partners planting for a greener Tokha.',
    paragraphs: [
      'As an IT student in Kathmandu, most of my days are spent staring at screens—building web applications, wiring up sensors, and debugging code. But on August 7, 2026, my classmates and I stepped away from our laptops to take on a very different kind of project: putting roots into the ground under the Nature Conservation Project in Bagmati Province.',
      'What started as a student-led initiative at Padmashree College quickly grew into a real, hands-on community effort in Kathmandu. Here is a look at how we made it happen, the support that made it possible, and what we learned along the way.',
    ],
    subheading: 'From Planning to Planting',
    body: [
      'Organizing a tree plantation drive sounds simple until you actually start coordinating logistics. Alongside my teammates Ayush Saud, Krishna KC, Nishan Sunuwar, and Sagar Gautam, we had to balance academic deadlines—including our April–May 2026 exams—while securing saplings, locking down locations, and coordinating with our sponsor.',
      'We started by securing sapling allocations from the Division Forest Office Kathmandu. Most importantly, we were sponsored and supported by Clean Up Nepal, who played a huge role in helping us turn this idea into reality. Their guidance, backing, and flexibility—even when our exams forced us to reschedule our offline coordination meeting to May 10, 2026—kept our momentum alive and helped us carry the project across the finish line.',
      'On August 7, 2026, once the planning phase wrapped up, the real work began on the ground at Saraswoti High School, Tokha. Together with around 25 participants—including 3 ward chairpersons, the school principal and teachers, Clean Up Nepal staff, our 5-person team, and school students—we planted 75 to 85 saplings, turning open school grounds into a greener space for students.',
      'Seeing those saplings in the soil—after weeks of emails, meetings, and scheduling—felt completely different from finishing a coding assignment. It was tangible, immediate, and something that will keep growing long after we graduate.',
    ],
    takeaways: [
      'Coordination matters as much as effort. Getting saplings, permissions, and volunteers aligned in the right place at the right time requires patience and teamwork.',
      'Start small, but act locally. Planting 75 to 85 saplings won’t solve climate change overnight, but it directly improves the spaces where our community lives and studies.',
      'Technology and conservation aren’t separate worlds. Balancing a BIT degree with community work reminded me that building a better future takes both innovation on screens and action on the ground.',
    ],
    closing:
      'A huge thank you goes to our sponsor, Clean Up Nepal, for supporting us more than anyone else throughout this journey. I am also deeply grateful to Ayush, Krishna, Nishan, and Sagar, the 3 ward chairpersons, the school principal, teachers, and students of Saraswoti High School, and the Division Forest Office Kathmandu.',
  },
  {
    id: 'iot-workshop',
    date: 'November 20, 2026',
    tag: 'IoT Workshop',
    title:
      'Bringing IoT to Life: Teaching Grade 9 Students Through a Smart Community Garden Workshop',
    author: 'By Govind Chand Batala',
    image: '/gallery/iot-demo.jpg',
    imageAlt: 'Govind demonstrating a sensor-powered IoT project to students',
    imageCaption: 'A live sensor demonstration at the Smart Community Garden workshop.',
    paragraphs: [
      'As an IT student at Padmashree College, my days are usually spent debugging code and building web apps. But on November 20, 2026, I stepped into the role of a workshop facilitator. Along with my teammates Bishal Bista, Prabhav Kumar, and Shiva Sharan Dahal, I delivered a live, hands-on Internet of Things (IoT) workshop for Grade 9 students titled "Smart Community Garden & Environmental Safety Hub."',
      'Our goal was simple: take concepts like sensors, microcontrollers, and automation—things that often feel abstract in textbooks—and show how they actually work in the real world.',
    ],
    subheading: 'What We Built & Demonstrated',
    body: [
      'Climate Monitoring: Tracking environmental conditions to help manage a garden space.',
      'Intruder Detection: Demonstrating automated alerts when unexpected movement is detected.',
      'Fire Safety: Highlighting early detection systems that spot hazards quickly and trigger warnings.',
      'Water-Level Monitoring: Explaining how smart systems track water levels to prevent overflow or shortage.',
      'Seeing the students’ reactions when a live sensor responded immediately to a change in front of them was easily the best part of the day. Introducing Grade 9 students to IoT helps bridge the gap between software and the physical world.',
    ],
    takeaways: [
      'Clarity beats complexity. Explaining technical systems to younger students forces you to strip away jargon and focus on how things actually work.',
      'Teamwork makes live demos smooth. Working with Bishal, Prabhav, and Shiva kept every part of the demonstration organized and engaging.',
      'Curiosity is contagious. When students see that tech can solve everyday problems, they immediately start imagining what they could build next.',
    ],
    closing:
      'A big thank you to Bishal Bista, Prabhav Kumar, and Shiva Sharan Dahal for putting this workshop together, and to the Grade 9 students for their energy and questions.',
  },
  {
    id: 'smart-kitchen',
    date: 'December 14, 2026',
    tag: 'IoT & Home Safety',
    title: 'Building an IoT-Based Kitchen Smoke & Exhaust Fan System',
    author: 'By Govind Chand Batala',
    image: '/gallery/Kitchen.jpeg',
    imageAlt:
      'Nexus Group presenting its model kitchen smoke and exhaust fan system',
    imageCaption:
      'The Nexus Group with its kitchen safety prototype at Padmashree College.',
    sections: [
      {
        id: 'introduction',
        title: 'Introduction: Why Automate Kitchen Safety?',
        paragraphs: [
          'The kitchen is the heart of a home, but smoke, combustible gases, and accidental flames can become dangerous before anyone notices. A traditional exhaust fan depends on someone being nearby to switch it on.',
          'For our Internet of Things course, our team built a connected kitchen-safety prototype that monitors smoke and flame conditions, reacts locally, and shares status updates through Blynk IoT and Firebase.',
        ],
      },
      {
        id: 'the-problem',
        title: 'The Problem with Traditional Kitchen Ventilation',
        items: [
          {
            label: 'Delayed response.',
            description:
              'Smoke or gas may build up if nobody is available to start the fan.',
          },
          {
            label: 'Limited alerts.',
            description:
              'A standard fan does not detect flames or sound an integrated warning.',
          },
          {
            label: 'No remote visibility.',
            description:
              'Without a connected monitor, there is no way to check the system status from a phone.',
          },
        ],
      },
      {
        id: 'architecture',
        title: 'Project Overview & System Architecture',
        paragraphs: [
          'An ESP8266 NodeMCU sits at the centre of the prototype. It reads the sensors and makes the response decisions locally; relays switch the higher-current devices, while Wi-Fi carries monitoring data to the cloud.',
        ],
        items: [
          {
            label: 'Inputs.',
            description: 'MQ-2 smoke and gas sensor, plus an infrared flame sensor.',
          },
          {
            label: 'Controller.',
            description:
              'ESP8266 NodeMCU, programmed in Arduino IDE, evaluates sensor readings against configured conditions.',
          },
          {
            label: 'Local response.',
            description:
              'Exhaust fan, buzzer, prototype water pump, LCD, and indicator lights.',
          },
          {
            label: 'Connected monitoring.',
            description:
              'Wi-Fi links the prototype to Blynk IoT and Firebase Realtime Database.',
          },
        ],
      },
      {
        id: 'hardware',
        title: 'Hardware Components & Pin Configuration',
        paragraphs: [
          'The sensor and display connect to the NodeMCU GPIO pins. Active-LOW relay modules isolate the fan and pump loads from the controller.',
        ],
        table: {
          headers: ['Component', 'ESP8266 pin', 'Role'],
          rows: [
            ['MQ-2 smoke & gas sensor', 'A0 (analog)', 'Reads smoke/gas level; project threshold is 500.'],
            ['Flame sensor', 'D6 (digital)', 'LOW indicates flame detected.'],
            ['Exhaust fan relay', 'D7 (digital)', 'Active-LOW; runs on smoke alert or manual override.'],
            ['Water pump relay', 'D3 (digital)', 'Active-LOW; prototype fire-response output.'],
            ['Emergency buzzer', 'D5 (digital)', 'Sounds when the flame sensor detects a fire condition.'],
            ['16×2 I2C LCD', 'D2 (SDA), D1 (SCL)', 'Local readings and status; I2C address 0x27.'],
            ['LED lights', 'Power rail', 'Illuminate the kitchen model.'],
          ],
        },
        note:
          'The MQ-2 threshold is a prototype analog reading, not a certified gas concentration in ppm. D3 is an ESP8266 boot-configuration pin, so check relay behaviour during startup. Use suitably rated isolated relays and external supplies for higher-current loads; never connect mains loads directly to the NodeMCU.',
      },
      {
        id: 'software',
        title: 'Software Stack & Cloud Integration',
        items: [
          {
            label: 'Arduino IDE.',
            description: 'Used to develop and flash the NodeMCU firmware.',
          },
          {
            label: 'Blynk IoT.',
            description:
              'Shows live readings and status, offers a manual fan override, and sends hazard notifications with a three-second cooldown.',
          },
          {
            label: 'Firebase Realtime Database.',
            description:
              'Stores structured updates under /KitchenSafety, including sensor values, alert states, fan mode, relay, and buzzer status.',
          },
          {
            label: 'Wi-Fi.',
            description:
              'The ESP8266 uses its built-in 2.4 GHz Wi-Fi to connect directly to the cloud without a separate gateway.',
          },
        ],
      },
      {
        id: 'response',
        title: 'How It Works: Smoke vs. Fire Response',
        paragraphs: [
          'The controller separates ventilation from the fire response so each sensor condition can trigger its own local action without waiting for a cloud round-trip.',
        ],
        items: [
          {
            label: 'Smoke or gas.',
            description:
              'At an MQ-2 reading of 500 or above, the fan turns on, the LCD shows a smoke alert, and Blynk sends a notification.',
          },
          {
            label: 'Flame.',
            description:
              'When the flame sensor reads LOW, the buzzer and prototype pump activate together, the LCD displays a fire alert, and a mobile notification is sent.',
          },
          {
            label: 'Network interruption.',
            description:
              'Sensor decisions and local outputs run on the NodeMCU, so those responses do not depend on a live cloud connection.',
          },
        ],
      },
      {
        id: 'testing',
        title: 'Testing & Real-World Results',
        paragraphs: [
          'We tested the prototype under controlled conditions, checking both its local responses and cloud updates.',
        ],
        table: {
          headers: ['Test', 'Observed result'],
          rows: [
            ['MQ-2 smoke detection', 'Smoke detection demonstrated.'],
            ['Automatic exhaust fan', 'Fan activated without manual input.'],
            ['Flame detection', 'Flame condition detected by the sensor.'],
            ['Buzzer & water pump', 'Both activated together during the demonstration.'],
            ['LCD display', 'Readings and alert states appeared locally.'],
            ['Blynk & Firebase', 'Dashboard data synced and mobile alerts were received.'],
          ],
        },
      },
      {
        id: 'challenges',
        title: 'Challenges Faced & Engineering Solutions',
        items: [
          {
            label: 'Sensor accuracy.',
            description:
              'MQ-2 readings vary with warm-up time and surrounding conditions, so we calibrated the project threshold through repeated tests.',
          },
          {
            label: 'Power stability.',
            description:
              'The fan and pump can draw more current than the controller; relays and appropriate separate power arrangements help isolate those loads.',
          },
          {
            label: 'Cloud integration.',
            description:
              'We tested sensors, actuators, and each cloud endpoint individually before combining Blynk and Firebase in the full build.',
          },
        ],
      },
      {
        id: 'conclusion',
        title: 'Conclusion & Future Scope',
        paragraphs: [
          'This project brought sensing, local automation, and cloud monitoring together in an affordable academic prototype. It also showed why decisions that affect immediate safety should continue to work at the device, even when a network is unavailable.',
          'Future improvements could include higher-precision gas sensors, temperature and humidity monitoring, backup battery power, MQTT support, and stronger end-to-end data security.',
        ],
        note:
          'Safety notice: This is an academic demonstration. The MQ-2 sensor and prototype water pump are not certified gas-detection or fire-extinguishing equipment and must not replace approved safety devices.',
      },
      {
        id: 'credits',
        title: 'Project Credits & Demo Video',
        paragraphs: [
          'Course: EC3276 — Internet of Things, Bachelor of Information Technology (Hons).',
          'Institution: Padmashree College, Department of Information Technology. Supervisor: Er. Saroj Chaudhary.',
          'Nexus Group: Biplav Adhikari, Bibek Basnet, Govind Batala, and Samikshya Thapa.',
        ],
        links: [
          {
            label: 'Watch the project demo',
            href: 'https://youtu.be/hoOHPn_iNxw?si=Bl8I-Zc-MKF-h2Mq',
          },
        ],
      },
    ],
  },
];

function App() {
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activePostId, setActivePostId] = useState(BLOG_POSTS[0].id);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [contactBusy, setContactBusy] = useState(false);
  const [contactError, setContactError] = useState('');
  const [assistantMessages, setAssistantMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! Ask about Govind’s profile or a general topic. Profile questions can work offline; general answers need the Gemini service.',
    },
  ]);
  const [assistantInput, setAssistantInput] = useState('');
  const [assistantBusy, setAssistantBusy] = useState(false);
  const [assistantError, setAssistantError] = useState('');
  const [assistantNotice, setAssistantNotice] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);
  const recognitionRef = useRef(null);
  const assistantControlRef = useRef(null);
  const assistantLauncherRef = useRef(null);

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const sections = document.querySelectorAll('.section-block');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0 },
    );

    document.documentElement.classList.add('motion-ready');
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('motion-ready');
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return undefined;
    }

    const sections = document.querySelectorAll('.main-content > section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              Math.abs(first.boundingClientRect.top) -
              Math.abs(second.boundingClientRect.top),
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!assistantOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (
        event.target instanceof Node &&
        !assistantControlRef.current?.contains(event.target)
      ) {
        setAssistantOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setAssistantOpen(false);
        assistantLauncherRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [assistantOpen]);

  useEffect(
    () => () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.abort();
    },
    [],
  );

  const filteredGallery =
    galleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const activePost =
    BLOG_POSTS.find((post) => post.id === activePostId) || BLOG_POSTS[0];
  const articleSections = activePost.sections || [
    {
      id: 'overview',
      title: 'Overview',
      paragraphs: activePost.paragraphs,
    },
    {
      id: 'story',
      title: activePost.subheading,
      paragraphs: activePost.body,
    },
    {
      id: 'takeaways',
      title: 'Key Takeaways',
      items: activePost.takeaways,
    },
    {
      id: 'closing',
      title: 'Final Thoughts',
      paragraphs: [activePost.closing],
      tone: 'closing',
    },
  ];
  const blogSections = articleSections.map((section) => ({
    id: `${activePost.id}-${section.id}`,
    label: section.title,
  }));

  const emailDraftHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Portfolio message from ${formState.name.trim() || 'visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`,
  )}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(false);
    setContactError('');
    setContactBusy(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
        signal: controller.signal,
      });

      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error(
          'Email delivery is unavailable on this host. Use the prefilled email link below instead.',
        );
      }

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('The email service returned an unreadable response.');
      }

      if (!response.ok) {
        throw new Error(result.error || 'Your message could not be sent.');
      }

      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    } catch (error) {
      setContactError(
        error instanceof Error && error.name === 'AbortError'
          ? 'Sending timed out. Please try again or use the prefilled email link below.'
          : error instanceof Error
            ? error.message
            : 'Your message could not be sent. Please try again or use the prefilled email link below.',
      );
    } finally {
      window.clearTimeout(timeoutId);
      setContactBusy(false);
    }
  };

  const speakAnswer = (text) => {
    if (!('speechSynthesis' in window)) {
      setAssistantError(
        'Speech output is not supported in this browser. You can still read the assistant’s replies.',
      );
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    utterance.voice =
      voices.find(
        (voice) =>
          /^en-US/i.test(voice.lang) &&
          /\b(david|mark|guy|alex|daniel|oliver|george|ryan|aaron|fred)\b/i.test(
            voice.name,
          ),
      ) ||
      voices.find((voice) => /^en-US/i.test(voice.lang)) ||
      voices.find((voice) => /^en/i.test(voice.lang)) ||
      null;
    utterance.lang = 'en-US';
    utterance.pitch = 0.92;
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoiceOutput = () => {
    if (!('speechSynthesis' in window)) {
      setAssistantError(
        'Speech output is not supported in this browser. You can still read the assistant’s replies.',
      );
      return;
    }

    setAssistantError('');
    setVoiceEnabled((enabled) => !enabled);
  };

  const replyFromOfflineProfile = (message, unavailableReason) => {
    const reply = answerFromProfile(message);
    setAssistantNotice(
      `${unavailableReason} Govind profile answers are still available locally.`,
    );
    if (!reply) {
      setAssistantInput(message);
      setAssistantError(
        'This question needs the general AI service. Deploy the /api/chat endpoint and configure the Gemini API key on its server to answer general questions.',
      );
      return;
    }

    setAssistantMessages((current) =>
      [...current, { role: 'assistant', content: reply }].slice(-12),
    );
    if (voiceEnabled) {
      speakAnswer(reply);
    }
  };

  const sendAssistantMessage = async (rawMessage) => {
    const message = rawMessage.trim();
    if (!message || assistantBusy) {
      return;
    }

    const conversation = [
      ...assistantMessages,
      { role: 'user', content: message },
    ].slice(-12);
    setAssistantMessages(conversation);
    setAssistantInput('');
    setAssistantError('');
    setAssistantBusy(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation }),
        signal: controller.signal,
      });

      if (response.status === 404 || response.status === 503) {
        const reason =
          response.status === 503
            ? 'The Gemini service is not configured on the server.'
            : 'The Gemini API route is not available on this host.';
        replyFromOfflineProfile(message, reason);
        return;
      }

      if (!response.headers.get('content-type')?.includes('application/json')) {
        replyFromOfflineProfile(
          message,
          'The chat endpoint returned a webpage instead of JSON. It may not be available on this host.',
        );
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `Assistant request failed (${response.status}).`);
      }
      if (typeof result.reply !== 'string' || !result.reply.trim()) {
        throw new Error('The assistant returned an empty reply. Please try again.');
      }

      setAssistantMessages((current) =>
        [...current, { role: 'assistant', content: result.reply }].slice(-12),
      );
      setAssistantNotice('Live AI is connected and ready.');
      if (voiceEnabled) {
        speakAnswer(result.reply);
      }
    } catch (error) {
      if (
        error instanceof TypeError ||
        (error instanceof DOMException && error.name === 'AbortError')
      ) {
        const reason =
          error instanceof DOMException && error.name === 'AbortError'
            ? 'The Gemini request timed out.'
            : 'The Gemini service could not be reached.';
        replyFromOfflineProfile(message, reason);
        return;
      }
      setAssistantInput(message);
      setAssistantError(
        error instanceof Error ? error.message : 'Unable to reach the assistant.',
      );
    } finally {
      window.clearTimeout(timeoutId);
      setAssistantBusy(false);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAssistantError(
        'Voice input is not supported in this browser. You can still type your question.',
      );
      return;
    }

    setAssistantError('');
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const spokenQuestion = event.results[0][0].transcript;
      setAssistantInput(spokenQuestion);
      void sendAssistantMessage(spokenQuestion);
    };
    recognition.onerror = (event) => {
      setAssistantError(`Voice input could not start: ${event.error}.`);
    };
    recognition.onend = () => {
      setVoiceListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    setVoiceListening(true);
    try {
      recognition.start();
    } catch (error) {
      recognitionRef.current = null;
      setVoiceListening(false);
      setAssistantError(
        error instanceof Error
          ? `Voice input could not start: ${error.message}`
          : 'Voice input could not start. You can type your question instead.',
      );
    }
  };

  return (
    <div className="portfolio-wrapper">
      {/* Sticky Header */}
      <header className="sticky-header">
        <div className="nav-container">
          <a href="#home" className="brand-name">
            Govind Chand Batala
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <nav
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {[
              ['home', 'Home'],
              ['journey', 'Journey'],
              ['projects', 'Projects'],
              ['resume', 'Resume'],
              ['blog', 'Blog'],
              ['gallery', 'Gallery'],
              ['contact', 'Contact'],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? 'active' : ''}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={() => setActiveSection(id)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="assistant-control" ref={assistantControlRef}>
            <button
              ref={assistantLauncherRef}
              type="button"
              className={`copilot-launcher ${assistantOpen ? 'is-open' : ''}`}
              aria-label={assistantOpen ? 'Close Copilot' : 'Open Copilot'}
              aria-haspopup="dialog"
              aria-expanded={assistantOpen}
              aria-controls="copilot-popover"
              title="Copilot"
              onClick={() => setAssistantOpen((open) => !open)}
            >
              <span aria-hidden="true">✦</span>
              <span className="copilot-label">Copilot</span>
            </button>

            {assistantOpen && (
              <aside
                className="assistant-popover"
                id="copilot-popover"
                role="dialog"
                aria-label="Copilot assistant"
              >
                <div className="assistant-panel-header">
                  <div>
                    <span className="assistant-status-dot" aria-hidden="true" />
                    <strong>Copilot</strong>
                    <p>Ask about Govind’s work and projects.</p>
                  </div>
                  <div className="assistant-popover-actions">
                    <button
                      type="button"
                      className={`voice-toggle ${voiceEnabled ? 'is-active' : ''}`}
                      aria-pressed={voiceEnabled}
                      onClick={toggleVoiceOutput}
                    >
                      {voiceEnabled ? 'Voice on' : 'Enable voice'}
                    </button>
                    <button
                      type="button"
                      className="assistant-close"
                      aria-label="Close Copilot"
                      onClick={() => {
                        setAssistantOpen(false);
                        assistantLauncherRef.current?.focus();
                      }}
                    >
                      ×
                    </button>
                  </div>
                </div>

                <div className="assistant-messages" role="log" aria-live="polite">
                  {assistantMessages.map((message, index) => (
                    <p
                      key={`${message.role}-${index}`}
                      className={`assistant-message ${message.role}`}
                    >
                      {message.content}
                    </p>
                  ))}
                  {assistantBusy && (
                    <p className="assistant-message assistant" role="status">
                      Thinking…
                    </p>
                  )}
                </div>

                <div
                  className="assistant-suggestions"
                  aria-label="Suggested questions"
                >
                  {[
                    'What do you study?',
                    'Tell me about your IoT projects.',
                    'What workshops have you led?',
                  ].map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={assistantBusy}
                      onClick={(event) => {
                        void sendAssistantMessage(question);
                        event.currentTarget.blur();
                      }}
                    >
                      {question}
                    </button>
                  ))}
                </div>

                <form
                  className="assistant-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    void sendAssistantMessage(assistantInput);
                    event.currentTarget
                      .querySelector('button[type="submit"]')
                      .blur();
                  }}
                >
                  <label className="sr-only" htmlFor="assistant-question">
                    Ask a question about Govind
                  </label>
                  <textarea
                    id="assistant-question"
                    rows="2"
                    maxLength="1200"
                    value={assistantInput}
                    onChange={(event) => setAssistantInput(event.target.value)}
                    placeholder="Ask a question about Govind…"
                    disabled={assistantBusy}
                  />
                  <div className="assistant-actions">
                    <button
                      type="button"
                      className="voice-input-btn"
                      onClick={startVoiceInput}
                      disabled={assistantBusy || voiceListening}
                      aria-label="Ask by voice"
                      aria-pressed={voiceListening}
                    >
                      {voiceListening ? 'Listening…' : 'Use microphone'}
                    </button>
                    <button
                      type="submit"
                      className="primary-btn"
                      disabled={assistantBusy || !assistantInput.trim()}
                    >
                      {assistantBusy ? 'Thinking…' : 'Ask'}
                    </button>
                  </div>
                </form>

                {assistantError && (
                  <p className="assistant-error" role="alert">
                    {assistantError}
                  </p>
                )}
                {assistantNotice && (
                  <p className="assistant-mode-notice" role="status">
                    {assistantNotice}
                  </p>
                )}
              </aside>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Home / Hero */}
        <section id="home" className="hero-section">
          <div className="hero-text">
            <span className="eyebrow">BIT STUDENT • WEB &amp; IOT EXPLORER</span>
            <h1>Bridging digital experiences with physical IoT Systems.</h1>
            <p>
              I am Govind Chand Batala, a Bachelor in Information Technology (BIT)
              student at Padmashree College in Kathmandu. My work spans responsive
              frontend builds, microcontroller prototyping, and community tech
              workshops.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore Projects
              </a>
              <a href="#contact" className="secondary-btn">
                Get in Touch
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="profile-frame">
              <img
                src="/gallery/profile.jpeg"
                alt="Govind Chand Batala"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="profile-fallback">Add /gallery/profile.jpeg</div>
            </div>
            <div className="hero-card-footer">
              <span className="role-tag">Hey there!</span>
              <a
                href="https://www.linkedin.com/in/govind-chand-batala-494539321"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile
              </a>
            </div>
          </aside>
        </section>

        {/* Journey */}
        <section id="journey" className="section-block">
          <div className="section-heading">
            <h2>Journey</h2>
            <p>Education, hands-on engineering, and civic initiatives.</p>
          </div>
          <div className="cards-two-col">
            <article className="card">
              <h3>Education &amp; Focus</h3>
              <div className="timeline-item">
                <span className="date">
                  2024 – Ongoing (Bachelor in Information Technology)
                </span>
                <h4>Padmashree International College/Nilai University</h4>
              </div>
              <div className="timeline-item">
                <span className="date">2023 – N.E.B (Higher Secondary School)</span>
                <h4>Birendra Vidhya Mandir Secondary School</h4>
              </div>
              <div className="timeline-item">
                <span className="date">2021 – S.E.E (Secondary School)</span>
                <h4>Saraswati Secondary School</h4>
              </div>
            </article>
            <article className="card">
              <h3>Workshops &amp; Impact</h3>
                           <div className="timeline-item">
                <span className="date">Aug 2026</span>
                <h4>Tree Plantation, Tokha Ward-3</h4>
                <p>
                  Collaborative plantation initiative with Padmashree College
                  &amp; Clean up Nepal.
                </p>
              </div>
              <div className="timeline-item">
                <span className="date">Nov 2026</span>
                <h4>Grade 9 IoT Workshop</h4>
                <p>
                  Smart Community Garden &amp; Environmental Safety Hub live
                  demonstrations.
                </p>
              </div>
              <div className="timeline-item">
                <span className="date">Dec 2026</span>
                <h4>Kitchen Smoke & Exhaust Fan System</h4>
                <p>
                  An IOT safety system designed for home kitchen.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Skills */}
        <section className="section-block">
          <h2>Skills</h2>
          <div className="services-grid">
            <article className="service-card">
              <h3>Frontend &amp; UI</h3>
              <p>
                HTML5, CSS3, JavaScript, ,MYSQL, and GitHub.
              </p>
            </article>
            <article className="service-card">
              <h3>IoT &amp; Embedded</h3>
              <p>
                ESP8266 NodeMCU, Arduino, sensors.
              </p>
            </article>
            <article className="service-card">
              <h3>Cloud &amp; Media</h3>
              <p>
                Firebase Realtime Database, Blynk IoT and Video editing, Photography.
              </p>
            </article>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section-block">
          <div className="section-heading">
            <h2>Projects</h2>
            <p>Live web builds, IoT Projects, and community highlights.</p>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article key={project.title} className="project-card">
                <span className="pill">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  {project.linkLabel} →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="resume" className="section-block resume-section">
          <div className="section-heading">
            <h2>Resume</h2>
          </div>
          <div className="resume-card">
            <div>
              <span className="resume-kicker">PDF DOWNLOAD</span>
              <h3>Govind Chand Batala</h3>
              <p className="resume-description">
                Download the Resume PDF to see my education, projects, and technical skills in detail.
              </p>
            </div>
            <a className="primary-btn resume-download" href="/Govind_Resume.pdf" download>
              Download Resume <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* Blog */}
        <section id="blog" className="section-block">
          <div className="section-heading">
            <h2>Blog</h2>
            <p>Full write-ups from fieldwork, workshops, and hardware builds.</p>
          </div>

          <div className="blog-layout">
            <article className="blog-reader">
              <figure className="blog-cover">
                <img
                  src={activePost.image}
                  alt={activePost.imageAlt}
                  loading="lazy"
                />
                <figcaption>{activePost.imageCaption}</figcaption>
              </figure>

              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-tag">{activePost.tag}</span>
                  <span>{activePost.date}</span>
                </div>
                <h3>{activePost.title}</h3>
                <p className="blog-author">{activePost.author}</p>

                {articleSections.map((section) => {
                  const sectionId = `${activePost.id}-${section.id}`;

                  return (
                    <section
                      key={sectionId}
                      id={sectionId}
                      className={`blog-article-section${section.tone ? ` blog-${section.tone}` : ''}`}
                      aria-labelledby={`${sectionId}-heading`}
                    >
                      <h4 id={`${sectionId}-heading`}>{section.title}</h4>
                      {section.paragraphs?.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                      {section.items && (
                        <ul className="blog-list">
                          {section.items.map((item) => (
                            <li
                              key={typeof item === 'string' ? item : item.label}
                            >
                              {typeof item === 'string' ? (
                                item
                              ) : (
                                <>
                                  <strong>{item.label}</strong>{' '}
                                  {item.description}
                                </>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.table && (
                        <div
                          className="blog-table-wrap"
                          role="region"
                          aria-label={`${section.title} table`}
                          tabIndex={0}
                        >
                          <table>
                            <caption className="sr-only">
                              {section.title}
                            </caption>
                            <thead>
                              <tr>
                                {section.table.headers.map((header) => (
                                  <th key={header} scope="col">
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row) => (
                                <tr key={row[0]}>
                                  {row.map((cell, index) => (
                                    <td key={`${row[0]}-${index}`}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {section.note && (
                        <p className="blog-note">{section.note}</p>
                      )}
                      {section.links?.map((link) => (
                        <a
                          key={link.href}
                          className="blog-inline-link"
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </section>
                  );
                })}
              </div>
            </article>

            <aside className="blog-sidebar" aria-label="Blog navigation">
              <nav className="blog-toc" aria-labelledby="blog-toc-title">
                <h3 id="blog-toc-title">Table of Contents</h3>
                <ol>
                  {blogSections.map((section, index) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="blog-recent">
                <h3>Recent Stories</h3>
                <div className="blog-recent-list">
                  {BLOG_POSTS.map((post) => (
                    <button
                      key={post.id}
                      type="button"
                      className={
                        post.id === activePost.id
                          ? 'blog-recent-item active'
                          : 'blog-recent-item'
                      }
                      aria-current={
                        post.id === activePost.id ? 'page' : undefined
                      }
                      onClick={() => setActivePostId(post.id)}
                    >
                      <span>{post.tag}</span>
                      <strong>{post.title}</strong>
                      <span className="blog-recent-date">{post.date}</span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="section-block">
          <div className="gallery-top">
            <div>
              <h2>Gallery</h2>
            </div>
            <div className="filter-bar" role="tablist" aria-label="Gallery filters">
              <button
                type="button"
                className={galleryFilter === 'all' ? 'active' : ''}
                onClick={() => setGalleryFilter('all')}
              >
                All ({GALLERY_ITEMS.length})
              </button>
              <button
                type="button"
                className={galleryFilter === 'iot' ? 'active' : ''}
                onClick={() => setGalleryFilter('iot')}
              >
                IoT Workshop (5)
              </button>

              <button
                type="button"
                className={galleryFilter === 'iot-kitchen' ? 'active' : ''}
                onClick={() => setGalleryFilter('iot-kitchen')}
              >
                IoT Project (4)
              </button>

              <button
                type="button"
                className={galleryFilter === 'plant' ? 'active' : ''}
                onClick={() => setGalleryFilter('plant')}
              >
                Tree Plantation (7)
              </button>
            </div>
          </div>

          <div className="gallery-grid">
            {filteredGallery.map((item) => (
              <figure key={item.id} className="gallery-card">
                <div className="gallery-img-wrap">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="gallery-fallback">{item.src}</div>
                </div>
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="media-strip">
            <h3>Videos &amp; Posts</h3>
            <div className="media-grid">
              {MEDIA_HIGHLIGHTS.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="media-card"
                >
                  <span className="media-meta">{item.meta}</span>
                  <h4>{item.title}</h4>
                  <p>{item.summary}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-block contact-section">
          <div className="section-heading">
            <h2>Contact</h2>
          </div>

          <div className="contact-grid">
            <aside className="contact-details-card">
              <span className="contact-availability">
                <span aria-hidden="true" />
                Open to new conversations
              </span>
              <h3>Let’s make something meaningful.</h3>
              <p>
                Whether it’s a web build, an IoT experiment, or a community
                workshop, feel free to get in touch.
              </p>
              <ul className="contact-list">
                <li>
                  <span>Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
                <li>
                  <span>Phone</span>
                  <a href="tel:+977-986-024-8822">+977 9766991716</a>
                </li>
              </ul>
              <div className="social-links">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </aside>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="contact-form-heading">
                <h3>Send a message</h3>
              </div>

              <label htmlFor="contact-name">
                Name
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={formState.name}
                  onChange={(event) =>
                    setFormState({ ...formState, name: event.target.value })
                  }
                  placeholder="Your name"
                />
              </label>
              <label htmlFor="contact-email">
                Email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={formState.email}
                  onChange={(event) =>
                    setFormState({ ...formState, email: event.target.value })
                  }
                  placeholder="you@example.com"
                />
              </label>
              <label htmlFor="contact-message">
                Message
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  maxLength={5000}
                  required
                  value={formState.message}
                  onChange={(event) =>
                    setFormState({ ...formState, message: event.target.value })
                  }
                  placeholder="Tell me about your project or idea..."
                />
              </label>

              <button
                type="submit"
                className="primary-btn"
                disabled={contactBusy}
              >
                {contactBusy ? 'Sending…' : 'Send Message'}
                {!contactBusy && <span aria-hidden="true">↗</span>}
              </button>

              {submitted && (
                <p className="contact-feedback success" role="status">
                  Thanks! Your message was sent successfully.
                </p>
              )}
              {contactError && (
                <div className="contact-feedback error" role="alert">
                  <p>{contactError}</p>
                  <a href={emailDraftHref}>Open a prefilled email instead</a>
                </div>
              )}
              <p className="contact-email-fallback">
                Prefer your email app?{' '}
                <a href={emailDraftHref}>Open a prefilled email</a>.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Govind Chandbatala. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
