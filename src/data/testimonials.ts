export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  date: string;
  rating: number;
  text: string;
  verified: boolean;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    name: "Amira Softić",
    initials: "AS",
    date: "15. Januar 2024",
    rating: 5,
    text: "Odlično iskustvo! Dr. Ferhatbegović i njegov tim su izuzetno profesionalni i brižni. Konačno sam pronašla stomatologa kojem mogu potpuno vjerovati. Ordinacija je moderna i čista, a osoblje je uvijek ljubazno.",
    verified: true
  },
  {
    id: "2",
    name: "Edin Mahmutović",
    initials: "EM",
    date: "8. Januar 2024",
    rating: 5,
    text: "Nakon godina izbjegavanja stomatologa, konačno sam našao mjesto gdje se osjećam opušteno. Dr. Kovač je bila izuzetno strpljiva i objasnila mi je svaki korak procedure. Preporučujem svima!",
    verified: true
  },
  {
    id: "3",
    name: "Selma Hadžić",
    initials: "SH",
    date: "22. Decembar 2023",
    rating: 5,
    text: "Moja kćerka je imala strah od stomatologa, ali zahvaljući Merimi i njenom nježnom pristupu, sada se raduje svakoj posjeti. Hvala vam na strpljenju i brizi!",
    verified: true
  },
];

// Add default export for easier imports
export const testimonials = testimonialsData;
export default testimonialsData;
