import logo from '../public/assets/FerhLogo.png';

export const clinicData = {
name: "Stomatološka ordinacija Ferhatbegović",
shortName: "Stomatološka ordinacija Ferhatbegović",
slogan: "Profesionalna briga o vašem osmijehu",
description:
  "Stomatološka ordinacija Ferhatbegović pruža savremene stomatološke usluge u Sarajevu, uz fokus na kvalitet, stručnost i individualan pristup svakom pacijentu.",

address: {
  street: "Braće Begić 3",
  city: "Sarajevo",
  postalCode: "71000",
  country: "Bosna i Hercegovina",
  full: "Braće Begić 3, Sarajevo 71000, Bosna i Hercegovina",
},

contact: {
  phone: "+387 33 223-123",
  email: "ferhatbegovic@gmail.com",
  website: "",
},
workingHours: [
  { day: "Ponedjeljak", hours: "08:30 – 13:00, 15:30 – 19:00", isOpen: true },
  { day: "Utorak", hours: "08:30 – 13:00, 15:30 – 19:00", isOpen: true },
  { day: "Srijeda", hours: "08:30 – 13:00, 15:30 – 19:00", isOpen: true },
  { day: "Četvrtak", hours: "08:30 – 16:30", isOpen: true },
  { day: "Petak", hours: "08:30 – 13:00", isOpen: true },
  { day: "Subota", hours: "Zatvoreno", isOpen: false },
  { day: "Nedjelja", hours: "Zatvoreno", isOpen: false },
],

    haveLogo: true,
    logo: logo,
    showLogoDescription: false,
    doctorName: "Dr. Ferhatbegović",
  socialMedia: {
    facebook: "",
    instagram: "",
    linkedin: ""
  },
  stats: {
    rating: 5.0,
    totalPatients: "1300",
    yearsOfExperience: "10",
    successRate: "99%"
  },
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2876.3395983183796!2d18.4066956!3d43.86951500000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758c9e15ce4c111%3A0x4e16fb212cb4178e!2sStomatoloska%20ordinacija%20Ferhatbegovic!5e0!3m2!1shr!2sba!4v1768764888325!5m2!1shr!2sba"

}

// Export as clinicInfo for backward compatibility
export const clinicInfo = clinicData;
