
export const BOARD_MEMBERS = [
  { name: "Dr. Dayan Rajapakse", position: "Chairman", company: "ESOFT" },
  { name: "Mr. Channa De Silva", position: "Senior Vice Chairman", company: "LankaPay" },
  { name: "Mr. Thariq Sanoon", position: "Vice Chairman", company: "Gennext" },
  { name: "Mr. Indika De Zoysa", position: "Past Chairman", company: "Browns Group" },
  { name: "Mr. Abbas Kamrudeen", position: "Advisor", company: "Debug Computer Peripherals" }
];

export const CHAPTERS_DATA = {
  infrastructure: {
    id: "infrastructure",
    title: "ICT Infrastructure",
    subtitle: "Hardware Foundations",
    objectives: [
      "To create, foster & promote recognition of the intrinsic intellectual, commercial, economic value of software amongst the public at large and users in specific.",
      "To promote & disseminate useful experience on ICT in particular on the Hardware industry so as to enhance the contribution of these to the growth & development of the Sri Lankan National Economy."
    ],
    committee: [
      { name: "Mr. Shanaka Fernando", pos: "President", company: "Sala Enterprises (Pvt) Ltd", tier: "primary" },
      { name: "Mr. Hasalaka De Silva", pos: "Vice-President", company: "Trident Corporation (Pvt) Ltd", tier: "primary" },
      { name: "Mr. Waruna Godagedara", pos: "Secretary", company: "Sense Micro (Pvt) Ltd", tier: "secondary" },
      { name: "Mr. Akram Badurdeen", pos: "Treasurer", company: "Technocity (Pvt) Ltd", tier: "secondary" },
      { name: "Mr. Gayan De Silva", pos: "Asst. Secretary", company: "ICT Distribution (Pvt) Ltd", tier: "secondary" },
      { name: "Mr. Trushan Handy", pos: "Asst. Treasurer", company: "Cube Networks Lanka (Pvt) Ltd", tier: "secondary" },
      { name: "Mr. Gnanam Sellathurrai", pos: "Immediate Past President", company: "Forttune Channels (Pvt) Ltd", tier: "secondary" }
    ],
    members: [
      { name: "Mr. Sameera De Silva", company: "Adapt Information Technologies (Pvt) Ltd." },
      { name: "Mr. Kaushala Lankadhikara", company: "V S Information Systems (Pvt) Ltd" },
      { name: "Mr. Pradeep Aberathna", company: "ABC Trade and Investments (Pvt) Ltd" },
      { name: "Mr. Niranjan Nissanka", company: "Data Management Systems (Pvt) Ltd" },
      { name: "Mr. Praveen Samarakone", company: "Metropolitan Technologies (Pvt) Ltd" }
    ],
    advisory: [
      { name: "Mr. Roshan Rasool", company: "Softlogic (Pvt) Ltd" },
      { name: "Mr. Chinthaka Wijewickrama", company: "Sala Enterprises (Pvt) Ltd" },
      { name: "Mr. Wasantha Weerakoon", company: "Techone Global (Pvt) Ltd" },
      { name: "Mr. Thariq Sanoon", company: "Gennext (Pvt) Ltd" },
      { name: "Mr. Amalrajah Jayaseelan", company: "ABC Trade and Investments (Pvt) Ltd" },
      { name: "Mr. Fazloon Sheriff", company: "Office Networks (Pvt) Ltd" },
      { name: "Mr. Prabath Wickramarachchi", company: "Amicis holdings (Pvt) Ltd" }
    ]
  },
  software: {
    id: "software",
    title: "Software",
    subtitle: "Innovation in Code",
    objectives: [
      "Promote software exports to achieve 2030 digital economy targets.",
      "Recognition of the commercial value of home-grown IP.",
      "Disseminate technical knowledge to empower the local developer community.",
      "Establish Sri Lanka as a global hub for niche vertical software markets."
    ],
    committee: [
      { name: "Mr. Kalinga Ihalagedara", pos: "President", company: "Orel IT", tier: "primary" },
      { name: "Mr. Rikaz Moin", pos: "Vice-President", company: "Seven Media", tier: "primary" }
    ],
    members: [],
    advisory: []
  },
  education: {
      id: "education",
      title: "Education & Training",
      subtitle: "The Digital Workforce",
      objectives: [
          "Bridge the skill gap between academia and industry requirements.",
          "Empower youth through the HDDT digital technology program.",
          "Expand ICT literacy to secondary and tertiary levels nationwide.",
          "Facilitate career guidance for the next 100,000 tech professionals."
      ],
      committee: [
          { name: "Mr. Christie Samuel", pos: "President", company: "Infinity Centre", tier: "primary" },
          { name: "Mr. Chaminda Ranasinghe", pos: "Vice-President", company: "OpenArc", tier: "primary" }
      ],
      members: [],
      advisory: []
  },
  digital: {
      id: "digital",
      title: "Digital Services",
      subtitle: "The Startup Ecosystem",
      objectives: [
          "Promote local digital platforms to international standards.",
          "Represent tech startups in national policy negotiations.",
          "Develop manpower skills for the platform economy.",
          "Create ethical frameworks for digital service providers."
      ],
      committee: [
          { name: "Mr. Mangala Rodrigo", pos: "President", company: "Sampath IT", tier: "primary" }
      ],
      members: [],
      advisory: []
  },
  isaca: {
    id: "isaca",
    title: "Professional (ISACA)",
    subtitle: "Governance & Security",
    objectives: [
      "Enhance IT governance and cybersecurity standards in Sri Lanka.",
      "Promote professional certifications and continuous learning.",
      "Collaborate with global ISACA chapters for knowledge exchange."
    ],
    committee: [
      { name: "Mr. Ashane Jayasekara", pos: "President", company: "BDO Partners", tier: "primary" },
      { name: "Mr. Indika Rajakaruna", pos: "Vice-President", company: "Kanrich Finance", tier: "primary" }
    ],
    members: [],
    advisory: []
  },
  office: {
    id: "office",
    title: "Office Automation",
    subtitle: "Workplace Efficiency",
    objectives: [
      "Drive adoption of modern office automation technologies.",
      "Support businesses in digital transformation of workflows.",
      "Standardize office automation practices across industries."
    ],
    committee: [
      { name: "Mr. Chanaka Hapuarachchi", pos: "President", company: "Metropolitan", tier: "primary" }
    ],
    members: [],
    advisory: []
  },
  consultants: {
    id: "consultants",
    title: "Professional Consultants",
    subtitle: "Expert Guidance",
    objectives: [
      "Establish a framework for professional ICT consultancy in Sri Lanka.",
      "Provide expert advice on national digital projects.",
      "Maintain high ethical standards in ICT consulting."
    ],
    committee: [
      { name: "Mr. Subash Chandra Bowse", pos: "President", company: "Independent", tier: "primary" }
    ],
    members: [],
    advisory: []
  },
  communication: {
    id: "communication",
    title: "Communication",
    subtitle: "Connecting the Nation",
    objectives: [
      "Advocate for robust communication infrastructure policies.",
      "Support the expansion of broadband access nationwide.",
      "Foster innovation in communication technologies."
    ],
    committee: [
      { name: "Mr. Prabath Gamage", pos: "President", company: "SLT Mobitel", tier: "primary" }
    ],
    members: [],
    advisory: []
  }
};
