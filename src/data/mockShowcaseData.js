// High-fidelity Mock Data for MetaPashu Agri-Tech design system
export const farmerProfile = {
  name: "Rameshbhai Patel",
  id: "MP-FARMER-882",
  village: "Anand",
  district: "Kheda, Gujarat",
  weather: "31°C • Partially Cloudy",
  villageRank: 4,
  points: 4850,
  tier: "Gold Farmer",
  streak: 18, // days
  animalsCount: 8,
  verifiedCount: 7,
  milkToday: "94.2 L",
  healthAlerts: 1
};

export const cattleList = [
  {
    id: "MP-COW-001",
    name: "Gauri",
    breed: "Gir Cow",
    age: "4 Years",
    image: "/assets/cattle1.jpg",
    milkToday: "18.6 L",
    peakYield: "24.2 L",
    lactationNumber: 2,
    daysInMilk: 112,
    calvingDate: "2026-02-15",
    nextHeatPrediction: "In 3 Days",
    reproductiveStatus: "Heat Predicted",
    healthStatus: "Healthy",
    healthColor: "emerald", // 'emerald', 'orange', 'red'
    fertilityStatus: "Heat Expected",
    trustScore: 96,
    performanceScore: 92,
    vetVerified: true,
    vetCheckDate: "2026-06-10",
    vetDoctor: "Dr. Aravind Sharma, DVM",
    vetSummary: "Exhibits optimal rumination patterns, clear lung sounds, and excellent teat texture.",
    aiInsight: "Daily yield is 18.6L. Somatic cell counts indicate clean udder health. Insemination window opens in 72 hours.",
    lineage: {
      sire: "Krishna (Gir Bull - MP-BULL-04)",
      dam: "Radha (Lactation Peak: 22L)"
    }
  },
  {
    id: "MP-COW-002",
    name: "Nandini",
    breed: "Sahiwal",
    age: "5 Years",
    image: "/assets/cattle2.jpg",
    milkToday: "16.4 L",
    peakYield: "21.0 L",
    lactationNumber: 3,
    daysInMilk: 154,
    calvingDate: "2026-01-08",
    nextHeatPrediction: "Pregnant (Confirmed)",
    reproductiveStatus: "Pregnant",
    healthStatus: "Healthy",
    healthColor: "emerald",
    fertilityStatus: "Pregnant",
    trustScore: 94,
    performanceScore: 89,
    vetVerified: true,
    vetCheckDate: "2026-06-08",
    vetDoctor: "Dr. Aravind Sharma, DVM",
    vetSummary: "Glossy coat. Active chewing index. Normal fetal ultrasound check.",
    aiInsight: "Confirmed pregnant. Yield holds stable at 16.4L. Preg-feed schedule has been activated.",
    lineage: {
      sire: "Virat (Sahiwal Bull)",
      dam: "Ganga (Peak: 19L)"
    }
  },
  {
    id: "MP-COW-003",
    name: "Lakshmi",
    breed: "Red Sindhi",
    age: "6 Years",
    image: "/assets/cattle3.jpg",
    milkToday: "14.9 L",
    peakYield: "18.5 L",
    lactationNumber: 4,
    daysInMilk: 88,
    calvingDate: "2026-03-12",
    nextHeatPrediction: "Open",
    reproductiveStatus: "Open",
    healthStatus: "Monitor",
    healthColor: "orange",
    fertilityStatus: "Breedable",
    trustScore: 95,
    performanceScore: 88,
    vetVerified: true,
    vetCheckDate: "2026-06-05",
    vetDoctor: "Dr. Rajesh K. Vyas",
    vetSummary: "Hoof-trimming complete. Rumination is normal, but body condition score is 3.2.",
    aiInsight: "Increase concentrates by 400g/day to improve body score before next insemination schedule.",
    lineage: {
      sire: "Raja (Red Sindhi Bull)",
      dam: "Jamuna"
    }
  },
  {
    id: "MP-COW-004",
    name: "Kamdhenu",
    breed: "Tharparkar",
    age: "5.5 Years",
    image: "/assets/cattle4.jpg",
    milkToday: "13.8 L",
    peakYield: "17.2 L",
    lactationNumber: 3,
    daysInMilk: 210,
    calvingDate: "2025-11-10",
    nextHeatPrediction: "AI Overdue",
    reproductiveStatus: "Heat Past (Open)",
    healthStatus: "Attention",
    healthColor: "orange",
    fertilityStatus: "AI Due",
    trustScore: 91,
    performanceScore: 85,
    vetVerified: false,
    vetCheckDate: "2026-06-01",
    vetDoctor: "Dr. Rajesh K. Vyas",
    vetSummary: "Teat canals clear but minor somatic cell count rise. Recommend daily antiseptic washes.",
    aiInsight: "Borderline somatic score. AI service is overdue by 12 days. FMD vaccine due.",
    lineage: {
      sire: "Balaram (Tharparkar)",
      dam: "Saraswati"
    }
  }
];

export const recentActivities = [
  { id: 1, type: "milk", text: "Milk record updated for Gauri (18.6 L logged)", time: "2 hours ago" },
  { id: 2, type: "health", text: "Mastitis test result uploaded by Dr. Sharma", time: "1 day ago" },
  { id: 3, type: "vet", text: "Vet verification completed for Lakshmi", time: "2 days ago" },
  { id: 4, type: "breeding", text: "Breeding log added: Nandini pregnancy check positive", time: "4 days ago" }
];

export const dueTasks = [
  { id: 1, type: "alert", text: "Heat check for Gauri", action: "Check mucus discharge" },
  { id: 2, type: "vax", text: "Deworming due for Kamdhenu", action: "Give dewormer tablet" },
  { id: 3, type: "check", text: "Pregnancy check for Lakshmi", action: "Veterinarian visit" },
  { id: 4, type: "milk", text: "Weekly fat & SNF milk test", action: "Take sample to collection center" }
];

export const rewardsData = {
  tier: "Gold Farmer",
  points: 4850,
  nextTierPoints: 6000,
  streak: 18,
  badges: [
    { name: "First Twin", icon: "🧬", desc: "First digital twin created" },
    { name: "Yield Master", icon: "🥛", desc: "Logged milk logs for 30 consecutive days" },
    { name: "Dewormer Pro", icon: "💊", desc: "Deworming records completely updated" },
    { name: "Verified Owner", icon: "🛡️", desc: "Over 5 animals vet verified" }
  ],
  leaderboard: [
    { rank: 1, name: "Sureshbhai Patel", village: "Anand", points: 5980 },
    { rank: 2, name: "Dineshbhai Patel", village: "Anand", points: 5420 },
    { rank: 3, name: "Kantibhai Parmar", village: "Anand", points: 5010 },
    { rank: 4, name: "Rameshbhai Patel", village: "Anand", points: 4850, active: true },
    { rank: 5, name: "Manishbhai Rathod", village: "Anand", points: 4610 }
  ],
  redeemItems: [
    { name: "Veterinarian Consultation", points: 1500, type: "vet", desc: "Full inspection by senior DVM" },
    { name: "AI Insemination Service Discount", points: 1200, type: "discount", desc: "20% off high pedigree Gir semen" },
    { name: "Premium Mineral Mixture (5kg)", points: 800, type: "mixture", desc: "Boost milk yield & reproductive health" },
    { name: "Bovine Deworming Kit", points: 500, type: "dewormer", desc: "Broad-spectrum pack for 3 cattle" },
    { name: "Cattle Insurance Premium Discount", points: 2000, type: "insurance", desc: "Save ₹1,500 on annual plan" }
  ]
};

export const bullIndexList = [
  {
    id: "MP-BULL-001",
    name: "Maharaja",
    breed: "Gir",
    age: "5.2 Years",
    owner: "Vrindavan Semen Station",
    location: "Mehsana, Gujarat",
    indexScore: 98,
    fertilityScore: "96%",
    progenyYield: "+4.8L Avg Dam Lift",
    genomicProfile: "A2A2 Pure Indigeous",
    diseases: "Screened (Negative for FMD, TB, Brucellosis)",
    image: "/assets/cattle5.jpg"
  },
  {
    id: "MP-BULL-002",
    name: "Arjun",
    breed: "Sahiwal",
    age: "4.8 Years",
    owner: "Saraswati Breeding Hub",
    location: "Rohtak, Haryana",
    indexScore: 95,
    fertilityScore: "94%",
    progenyYield: "+3.9L Dam Lift",
    genomicProfile: "A2A2 Certified Pedigree",
    diseases: "Screened (Negative for FMD, Brucellosis)",
    image: "/assets/cattle1.jpg"
  },
  {
    id: "MP-BULL-003",
    name: "Tejas",
    breed: "Tharparkar",
    age: "6.0 Years",
    owner: "Karan Dairy Genetics",
    location: "Bikaner, Rajasthan",
    indexScore: 94,
    fertilityScore: "93%",
    progenyYield: "+3.2L Dam Lift",
    genomicProfile: "A2A2 Extreme Thermal Adaptation",
    diseases: "Screened (Negative for FMD, TB)",
    image: "/assets/cattle3.jpg"
  }
];

export const vetProfile = {
  name: "Dr. Aravind Sharma, DVM",
  qualification: "M.V.Sc (Animal Reproduction & Gynecology)",
  vetId: "MP-VET-3402",
  location: "Anand Clinic, Gujarat",
  status: "Online",
  pendingVerifications: 3,
  healthAlerts: 2,
  visitsToday: 4,
  animalsUnderCare: 42,
  verificationRequests: [
    { id: 1, cowName: "Kamdhenu", breed: "Tharparkar", owner: "Rameshbhai Patel", location: "Anand", requestedOn: "2026-06-11" },
    { id: 2, cowName: "Mangala", breed: "Gir", owner: "Bhupendrabhai Parmar", location: "Nadiad", requestedOn: "2026-06-10" }
  ],
  appointments: [
    { id: 1, time: "10:30 AM", cowName: "Lakshmi (Ultrasound check)", owner: "Rameshbhai Patel", village: "Anand" },
    { id: 2, time: "01:00 PM", cowName: "Mangala (Deworming routine)", owner: "Bhupendrabhai Parmar", village: "Nadiad" }
  ]
};
