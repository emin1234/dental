export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  image: string;
  email?: string;
  linkedin?: string;
  order: number;
}

import Eferhatbegovic from '../public/assets/Eferhatbegovic.png';
import AnelaK from '../public/assets/AnelaK.png';

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Meliha Selimović",
    role: "Glavni stomatolog",
    specialization: "Specijalizacija: Estetska stomatologija i fiksna protetika",
    bio: "Dr. Selimović je osnivač Dental Centra Ferhatbegović, prepoznatljiv po primjeni najsavremenijih digitalnih tehnologija u stomatologiji. Specijalizovan je za estetske rekonstrukcije osmijeha koristeći Emax keramiku i digitalno planiranje (3Shape TRIOS). Kao bivši vrhunski sportista, u svoj rad unosi disciplinu i posvećenost postizanju vrhunskih rezultata za svakog pacijenta.",
    image: "https://readdy.ai/api/search-image?query=professional%20female%20dental%20assistant%20in%20medical%20scrubs%20smiling%20warmly%20dental%20clinic%20background%20healthcare%20worker%20portrait%20friendly%20approachable%20medical%20professional%20clean%20bright%20environment&width=400&height=500&seq=team-assistant-004&orientation=portrait",
    email: "info@dentalcentarferhatbegovic.ba",
    linkedin: "linkedin.com",
    order: 1
  },
{
  id: "2",
  name: "Dr. Anela Mehić",
  role: "Stomatolog specijalista",
  specialization: "Specijalizacija: Estetska stomatologija",
  bio: "Dr. Anela Mehić je stomatolog specijalista iz oblasti estetske stomatologije, s posebnim fokusom na prirodan izgled i dugotrajna rješenja. Kontinuirano se usavršava kroz domaće i međunarodne edukacije te u svom radu primjenjuje savremene tehnike i materijale kako bi svakom pacijentu osigurala vrhunski estetski rezultat.",
  image: "https://readdy.ai/api/search-image?query=young%20female%20dental%20assistant%20in%20colorful%20medical%20scrubs%20cheerful%20smile%20pediatric%20dental%20office%20background%20caring%20healthcare%20professional%20portrait%20bright%20friendly%20medical%20environment&width=400&height=500&seq=team-assistant-005&orientation=portrait",
  email: "dr.anela@dentalcentarferhatbegovic.ba",
  linkedin: "https://linkedin.com/in/anelakovac",
  order: 2
},
  {
    id: "3",
    name: "Dr. Emir Kovačević",
    role: "Stomatolog",
    specialization: "Specijalizacija: Protetika i endodoncija",
    bio: "Dr. Emir se specijalizovao za protetske radove i endodonciju. Sa pažnjom prema detaljima i preciznosti, osigurava da svaki pacijent dobije najbolje moguće rješenje za svoje stomatološke potrebe.",
    image: "https://readdy.ai/api/search-image?query=young%20male%20dentist%20professional%20medical%20attire%20standing%20in%20dental%20clinic%20friendly%20approachable%20smile%20healthcare%20specialist%20portrait%20modern%20clean%20white%20medical%20office%20environment&width=400&height=500&seq=team-doctor-003&orientation=portrait",
    email: "dr.emir@drferhatbegovic.ba",
    order: 3
  },
  {
    id: "4",
    name: "Lejla Softić",
    role: "Dentalna asistentica",
    specialization: "Certificirana dentalna higijeničarka",
    bio: "Lejla je iskusna dentalna asistentica sa 8 godina rada u stomatologiji. Njena brižnost i profesionalnost čine svaku posjetu ugodnom i opuštenom za pacijente.",
    image: "https://readdy.ai/api/search-image?query=professional%20female%20dental%20assistant%20in%20medical%20scrubs%20smiling%20warmly%20dental%20clinic%20background%20healthcare%20worker%20portrait%20friendly%20approachable%20medical%20professional%20clean%20bright%20environment&width=400&height=500&seq=team-assistant-004&orientation=portrait",
    email: "lejla@drferhatbegovic.ba",
    order: 4
  },
  {
    id: "5",
    name: "Merima Husić",
    role: "Dentalna asistentica",
    specialization: "Specijalizovana za rad sa djecom",
    bio: "Merima je specijalizovana za rad sa najmlađim pacijentima. Njen nježan pristup i strpljenje pomažu djeci da se osjećaju sigurno i opušteno tokom stomatoloških tretmana.",
    image: "https://readdy.ai/api/search-image?query=young%20female%20dental%20assistant%20in%20colorful%20medical%20scrubs%20cheerful%20smile%20pediatric%20dental%20office%20background%20caring%20healthcare%20professional%20portrait%20bright%20friendly%20medical%20environment&width=400&height=500&seq=team-assistant-005&orientation=portrait",
    email: "merima@drferhatbegovic.ba",
    order: 5
  },
  {
    id: "6",
    name: "Aida Mehmedović",
    role: "Recepcioner",
    specialization: "Koordinator pacijenata",
    bio: "Aida je prvo lice koje ćete sresti u našoj ordinaciji. Sa osmijehom i profesionalnošću, brine se da svaki pacijent dobije najbolju moguću uslugu od trenutka kada uđe u ordinaciju.",
    image: "https://readdy.ai/api/search-image?query=professional%20female%20receptionist%20in%20business%20casual%20attire%20smiling%20at%20modern%20dental%20clinic%20reception%20desk%20welcoming%20friendly%20healthcare%20administrator%20portrait%20clean%20bright%20office%20environment&width=400&height=500&seq=team-receptionist-006&orientation=portrait",
    email: "info@drferhatbegovic.ba",
    order: 6
  }
];

export const getTeamByRole = (role: string) => team.filter(member => member.role === role);
