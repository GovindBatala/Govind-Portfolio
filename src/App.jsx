import { useEffect, useState } from 'react';
import './App.css';
import './PortfolioRefresh.css';

const CONTACT_EMAIL = 'govindchandbatala@gmail.com';

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/GovindBatala',
    tone: 'github',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/govind_batala/',
    tone: 'instagram',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/govind-chand-batala-494539321',
    tone: 'linkedin',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1BmGCMdYGa/',
    tone: 'facebook',
  },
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
    title: 'Group Photo with Students & our Team',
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
    title: 'Live IoT Project Demonstration & Q&A',
    caption: 'Presenting the Smart Community Garden & Environmental Safety Hub to students',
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
    title: 'Plantation Day at Saraswoti High School, Tokha Ward-3',
    caption: 'Volunteers and community partners gather with saplings at the planting site for photo session.',
    src: '/gallery/tt1.jpg',
  },
  {
    id: 'tree2',
    category: 'plant',
    title: 'Planting Together',
    caption: 'Govind, a teacher, Local person and 2 community partners set a young sapling into the soil.',
    src: '/gallery/tt2.jpg',
  },
  {
    id: 'tree3',
    category: 'plant',
    title: 'Students with Their Saplings',
    caption: 'Two students proudly show the young trees prepared for planting.',
    src: '/gallery/tt4.jpg',
  },
  {
    id: 'tree4',
    category: 'plant',
    title: 'Planting on School Grounds',
    caption: 'A community volunteer,Ward chairperson & a teacher places a sapling into the prepared hillside soil.',
    src: '/gallery/tt3.jpg',
  },
  {
    id: 'tree5',
    category: 'plant',
    title: 'A Volunteer Uncle Plants a Flowering Sapling',
    caption: 'A participant plants a flowering sapling beside the school’s open green space.',
    src: '/gallery/tt6.jpg',
  },
  {
    id: 'tree6',
    category: 'plant',
    title: 'A school teacher plants a sapling',
    caption: 'A Saraswoti school family settles a young tree into the Tokha planting site.',
    src: '/gallery/tt5.jpg',
  },
  {
    id: 'tree7',
    category: 'plant',
    title: 'The Student Team',
    caption: 'Four teammates pause with saplings during the community planting day.',
    src: '/gallery/tt7.jpg',
  },
];

const MEDIA_HIGHLIGHTS = [
  {
    title: 'Smart Community Garden & Environmental Safety Hub',
    meta: 'YouTube • Code With Govind | Click to Watch',
    summary:
      'Hands-on walkthrough of sensors and automated response from the Grade 9 workshop.',
    href: 'https://youtu.be/75Zf5k6f3E4?si=BN9GiyK7zPHSfjCV',
  },
  {
    title: 'The Mirror | Integrity and Anti-Corruption PSA',
    meta: 'YouTube • Code With Govind | Click to Watch',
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
      'As an IT student in Kathmandu, most of my days are spent on screens, building web applications, wiring up sensors, and debugging code. But on August 7, 2026, my classmates and I stepped away from our laptops to take on a very different kind of project: putting roots into the ground under the Nature Conservation Project in Bagmati Province.',
      'What started as a student-led initiative at Padmashree College quickly grew into a real, hands-on community effort in Kathmandu. Here is a look at how we made it happen, the support that made it possible, and what we learned along the way.',
    ],
    subheading: 'From Planning to Planting',
    body: [
      'Organizing a tree plantation drive sounds simple until you actually start coordinating logistics. Alongside my teammates Ayush Saud, Krishna KC, Nishan Sunuwar, and Sagar Gautam, we had to balance academic deadlines, including our April and May 2026 exams, while securing saplings, locking down locations, and coordinating with our sponsor.',
      'We started by securing sapling allocations from the Division Forest Office Kathmandu. Most importantly, we were sponsored and supported by Clean Up Nepal, who played a huge role in helping us turn this idea into reality. Their guidance, backing, and flexibility helped us keep momentum, even when exams forced us to reschedule our offline coordination meeting to May 10, 2026.',
      'On August 7, 2026, once the planning phase wrapped up, the real work began on the ground at Saraswoti High School, Tokha. Together with around 25 participants, including 3 ward chairpersons, the school principal and teachers, Clean Up Nepal staff, our 5-person team, and school students, we planted 75 to 85 saplings, turning open school grounds into a greener space for students.',
      'Seeing those saplings in the soil, after weeks of emails, meetings, and scheduling, felt completely different from finishing a coding assignment. It was tangible, immediate, and something that will keep growing long after we graduate.',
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
    tag: 'IoT Education',
    title: 'Taking IoT Beyond the Textbook: A Hands-on Workshop for Grade 9',
    author: 'By Govind Chand Batala',
    image: '/gallery/iot-demo.jpg',
    imageAlt: 'Govind demonstrating a sensor-powered IoT project to students',
    imageCaption:
      'A live demonstration during the Smart Community Garden & Environmental Safety Hub workshop.',
    sections: [
      {
        id: 'overview',
        title: 'Workshop Overview & Learning Objectives',
        paragraphs: [
          'On 20 November 2026, our four-member team, IoT Innovators, delivered the Smart Community Garden & Environmental Safety Hub workshop for 21 Grade 9 students from Apple International School. The 90-minute session was hosted at Padmashree College’s Rara Hall in Tinkune, Kathmandu.',
          'The goal was to make the basic IoT cycle of sensing, processing, and action visible through working prototypes. Rather than teach circuit design in a single session, we connected familiar situations such as dry soil, household hazards, and room conditions to sensors, a microcontroller, and real outputs.',
        ],
      },
      {
        id: 'demonstrations',
        title: 'Three Demonstrations: From Sensor to Response',
        paragraphs: [
          'Each demonstration used an ESP8266 NodeMCU programmed with the Arduino IDE. Students could observe how a sensor reading reached the controller and how the system responded.',
        ],
        items: [
          {
            label: 'Smart plant watering.',
            description:
              'A soil-moisture sensor monitored the soil. When it became dry, the NodeMCU switched a relay to run a 5V water pump; the pump stopped when the soil reached the desired moisture level. This showed a simple feedback loop for plant care and water use.',
          },
          {
            label: 'Home fire and gas safety.',
            description:
              'An MQ-2 gas sensor and a flame sensor demonstrated household hazard detection. A 16×2 I2C LCD displayed the system status and alert messages.',
          },
          {
            label: 'Room climate and intruder monitoring.',
            description:
              'A DHT11 measured temperature and humidity while a PIR sensor detected motion. Students saw how the system could monitor room conditions and signal movement.',
          },
        ],
      },
      {
        id: 'schedule',
        title: 'Workshop Format & Schedule',
        paragraphs: [
          'We planned the session around a short introduction, three focused live demonstrations, and a longer practical segment so students could interact with the systems and ask questions.',
        ],
        table: {
          headers: ['Duration', 'Activity', 'Focus'],
          rows: [
            ['5 minutes', 'Welcome and introduction', 'Meet the team and introduce IoT basics.'],
            ['15 minutes', 'Smart plant watering', 'Soil-moisture sensing and automatic pump control.'],
            ['15 minutes', 'Fire and gas safety', 'MQ-2 and flame sensing with LCD status messages.'],
            ['15 minutes', 'Climate and intruder monitor', 'Temperature, humidity, and motion sensing.'],
            ['40 minutes', 'Hands-on practice and Q&A', 'Explore the demonstrations, test sensors, and ask questions.'],
          ],
        },
      },
      {
        id: 'team',
        title: 'My Contribution & Team Responsibilities',
        paragraphs: [
          'The workshop was a shared project, with each member responsible for a distinct part of the preparation and delivery.',
        ],
        items: [
          {
            label: 'Govind Chand Batala.',
            description:
              'Coordinated the team and school communication, prepared and presented the smart plant-watering demonstration, and edited the three-minute workshop video.',
          },
          {
            label: 'Bishal Bista.',
            description:
              'Documented the event through photography and video, and prepared and presented the room-climate and intruder-monitor demonstration.',
          },
          {
            label: 'Prabhav Kumar.',
            description:
              'Led the fire and gas safety demonstration and its safety arrangements, and handled report documentation and banner design.',
          },
          {
            label: 'Shiva Sharan Dahal.',
            description:
              'Managed the budget and event logistics, including the room setup, projector, banner, and refreshments.',
          },
        ],
      },
      {
        id: 'preparation',
        title: 'Preparation, Resources & Budget',
        paragraphs: [
          'Planning began in September. We assembled and tested the circuits on 18 November, rehearsed the 90-minute session on 19 November, and delivered the workshop the following day. Pre-testing helped us check sensor behavior and prepare backup NodeMCU and jumper wires.',
          'The team self-funded the event and reused IoT components members already owned. The reported cash expenses were NPR 660 in total, shared equally by the four members.',
        ],
        table: {
          headers: ['Expense', 'Cost (NPR)'],
          rows: [
            ['Workshop banner', '400'],
            ['Lighter', '20'],
            ['Snacks', '240'],
            ['Total', '660'],
            ['Contribution per team member', '165'],
          ],
        },
      },
      {
        id: 'challenges',
        title: 'Challenges & How We Managed Them',
        items: [
          {
            label: 'A short session for a beginner audience.',
            description:
              'We assigned presenters, rehearsed the schedule, and explained technical ideas in everyday language rather than assuming prior electronics knowledge.',
          },
          {
            label: 'Sensor behavior during a live demonstration.',
            description:
              'We tested the circuits and set thresholds in advance, allowed sensors time to stabilize, and kept spare NodeMCU and jumper wires available.',
          },
          {
            label: 'Water and flame in a classroom.',
            description:
              'We used low-voltage circuits, kept the water container separate from the electronics, and restricted lighter handling to team members.',
          },
          {
            label: 'Giving 21 students time to participate.',
            description:
              'Students worked in small groups and rotated between demonstration tables during the hands-on portion.',
          },
          {
            label: 'Working within a limited budget.',
            description:
              'We reused components already owned by the team, planned purchases in advance, and split the NPR 660 cash expense equally.',
          },
        ],
        note:
          'These were educational prototypes used for a supervised workshop, not certified home-safety or fire-protection equipment.',
      },
      {
        id: 'outcomes',
        title: 'Outcomes & Lessons',
        paragraphs: [
          'The team delivered all three demonstrations to 21 students and reserved 40 minutes for hands-on exploration and questions. The project report records that the planned session was completed and that students had the opportunity to try the systems in small groups.',
          'For our team, the work extended beyond wiring and code: it involved planning, coordination with a school, budgeting, risk management, presenting technical ideas clearly, and documenting the event. A future session could use a short feedback form to measure learning more formally.',
        ],
      },
      {
        id: 'next-steps',
        title: 'What We Would Improve Next',
        items: [
          {
            label: 'Allow more build time.',
            description:
              'A two- to three-hour session would give students time to assemble a basic sensor-and-output circuit themselves.',
          },
          {
            label: 'Prepare group kits and take-home material.',
            description:
              'Small component kits, circuit guides, and sample code would help students continue experimenting after the workshop.',
          },
          {
            label: 'Reach more students and measure learning.',
            description:
              'Repeat the session for other grade levels and use a short feedback form to improve future workshops.',
          },
          {
            label: 'Seek support for expansion.',
            description:
              'Partnerships or sponsorship could help provide more components and extend the workshop to additional schools.',
          },
        ],
      },
      {
        id: 'credits',
        title: 'Acknowledgements & Workshop Video',
        paragraphs: [
          'Thank you to Apple International School, Padmashree College, our lecturer Mr. Manik Khadka, the participating students, and my teammates Bishal Bista, Prabhav Kumar, and Shiva Sharan Dahal for making the workshop possible.',
        ],
        links: [
          {
            label: 'Watch the workshop recap',
            href: 'https://youtu.be/75Zf5k6f3E4?si=BN9GiyK7zPHSfjCV',
          },
        ],
      },
    ],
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
          'Course: EC3276, Internet of Things, Bachelor of Information Technology (Hons).',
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
  const [activeSection, setActiveSection] = useState('home');
  const [activePostId, setActivePostId] = useState(BLOG_POSTS[0].id);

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
              ['projects', 'Projects'],
              ['journey', 'Journey'],
              ['skills', 'Skills'],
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

        </div>
      </header>

      <main className="main-content">
        {/* Home / Hero */}
        <section id="home" className="hero-section">
          <div className="hero-text">
            <span className="eyebrow">IT STUDENT · WEB DEVELOPMENT · IOT</span>
            <h1>I build useful things for screens and the real world.</h1>
            <p>
              I’m Govind, a BIT student in Kathmandu exploring the space between
              thoughtful web experiences, connected devices, and technology that
              brings people together.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore selected work <span aria-hidden="true">↘</span>
              </a>
              <a href="#contact" className="secondary-btn">
                Let’s talk
              </a>
            </div>
            <div className="hero-proof">
              <span>RECENT WORK</span>
              <p>
                IoT Workshop conducted for Grade 9 Students · Kathmandu, 2026
              </p>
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
              <span className="role-tag">Kathmandu, Nepal</span>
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

        {/* Selected work */}
        <section id="projects" className="section-block">
          <div className="section-heading">
            <span className="section-kicker">A FEW THINGS I’VE MADE</span>
            <h2>Selected work</h2>
            <p>
              A mix of web experiences and hands-on projects connecting software
              to everyday problems.
            </p>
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
                  {project.linkLabel} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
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
                  2024 to present (Bachelor in Information Technology)
                </span>
                <h4>Padmashree International College/Nilai University</h4>
              </div>
              <div className="timeline-item">
                <span className="date">2023 · N.E.B (Higher Secondary School)</span>
                <h4>Birendra Vidhya Mandir Secondary School</h4>
              </div>
              <div className="timeline-item">
                <span className="date">2021 · S.E.E (Secondary School)</span>
                <h4>Saraswati Secondary School</h4>
              </div>
            </article>
            <article className="card">
              <h3>Workshops &amp; Impact</h3>
                           <div className="timeline-item">
                <span className="date">Aug 2026</span>
                <h4>Tree Plantation, Tokha Ward-3</h4>
                <p>
                  Collaborative plantation initiative with Nature Conservation Project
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
                  An IoT Safety system designed for Smart home kitchens.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section-block">
          <div className="section-heading">
            <span className="section-kicker">TOOLS &amp; INTERESTS</span>
            <h2>What I work with</h2>
          </div>
          <div className="services-grid">
            <article className="service-card">
              <h3>Frontend &amp; UI</h3>
              <p>
                HTML, CSS, JavaScript, MySQL, and GitHub.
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
                Firebase Realtime Database, Blynk IoT, video editing, and photography.
              </p>
            </article>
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
          <div className="contact-card">
            <div className="contact-copy">
              <span className="contact-kicker">GET IN TOUCH</span>
              <h2>Open to new conversations</h2>
              <p>
                Have an idea, a project, or a question? Email me or find me on
                social media.
              </p>
              <a className="contact-email-card" href={`mailto:${CONTACT_EMAIL}`}>
                <span className="contact-email-mark" aria-hidden="true">
                  @
                </span>
                <span className="contact-email-text">
                  <span>Email me</span>
                  <strong>{CONTACT_EMAIL}</strong>
                </span>
                <span className="contact-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <div className="contact-socials">
              <h3>Find me online</h3>
              <div className="contact-social-grid">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    className="contact-social-link"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span
                      className={`contact-social-mark ${item.tone}`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" focusable="false">
                        {item.tone === 'github' && (
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0Z" />
                        )}
                        {item.tone === 'instagram' && (
                          <>
                            <rect
                              x="3"
                              y="3"
                              width="18"
                              height="18"
                              rx="5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <circle
                              cx="12"
                              cy="12"
                              r="4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <circle
                              cx="17.5"
                              cy="6.5"
                              r="1.25"
                              fill="currentColor"
                            />
                          </>
                        )}
                        {item.tone === 'linkedin' && (
                          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                        )}
                        {item.tone === 'facebook' && (
                          <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.03 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z" />
                        )}
                      </svg>
                    </span>
                    <span>{item.label}</span>
                    <span className="contact-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Govind Chand Batala. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
