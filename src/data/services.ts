export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  benefits: string[];
  recommendedFor: string[];
  duration?: string;
  image: string;
  featured: boolean;
}

export const servicesData: Service[] = [
  {
    id: "1",
    slug: "opca-stomatologija",
    name: "Opća stomatologija",
    shortDescription: "Kompletan spektar osnovnih stomatoloških usluga za održavanje zdravlja vaših zuba i desni.",
    fullDescription: "Opća stomatologija obuhvata sve osnovne stomatološke procedure koje su neophodne za održavanje oralnog zdravlja. Naš tim stručnjaka koristi najsavremeniju opremu i tehnike kako bi osigurali da vaši zubi i desni budu zdravi i funkcionalni. Od rutinskih pregleda do liječenja karijesa, pružamo sveobuhvatnu njegu prilagođenu vašim potrebama.",
    icon: "ri-shield-cross-line",
    benefits: [
      "Prevencija ozbiljnijih stomatoloških problema",
      "Rana detekcija i liječenje karijesa",
      "Održavanje zdravlja desni i sprječavanje parodontoze",
      "Redovni pregledi za dugoročno oralno zdravlje",
      "Profesionalno čišćenje i uklanjanje kamenca"
    ],
    recommendedFor: [
      "Sve osobe koje žele održavati zdravlje zuba",
      "Pacijenti sa karijesom ili bolom u zubima",
      "Osobe sa problemima desni ili krvarenjem",
      "Redovni preventivni pregledi (svakih 6 mjeseci)"
    ],
    duration: "30-60 minuta",
    image: "https://readdy.ai/api/search-image?query=modern%20dental%20clinic%20examination%20room%20with%20professional%20dentist%20examining%20patient%20teeth%20using%20advanced%20equipment%20clean%20white%20medical%20environment%20natural%20lighting%20professional%20healthcare%20setting&width=800&height=600&seq=service-general-001&orientation=landscape",
    featured: true
  },
  {
    id: "2",
    slug: "esteticka-stomatologija",
    name: "Estetska stomatologija",
    shortDescription: "Postignite savršen osmijeh uz moderne estetske tretmane i procedure bijeljenja zuba.",
    fullDescription: "Estetska stomatologija fokusira se na poboljšanje izgleda vašeg osmijeha kroz različite kozmetičke procedure. Bilo da želite bjelje zube, ispravljanje oblika ili zatvaranje praznina, naš tim koristi najnovije tehnologije i materijale kako bi vam pružio osmijeh o kojem ste uvijek sanjali. Svaki tretman je personalizovan prema vašim željama i potrebama.",
    icon: "ri-star-smile-line",
    benefits: [
      "Povećanje samopouzdanja kroz lijep osmijeh",
      "Prirodan i estetski izgled zuba",
      "Dugotrajni rezultati uz pravilnu njegu",
      "Bezbolne i moderne procedure",
      "Personalizovani tretmani prema vašim željama"
    ],
    recommendedFor: [
      "Osobe koje žele bjelje zube",
      "Pacijenti sa oštećenim ili nepravilnim zubima",
      "Zatvaranje praznina između zuba",
      "Poboljšanje oblika i veličine zuba",
      "Priprema za posebne događaje (vjenčanja, fotografisanja)"
    ],
    duration: "60-120 minuta",
    image: "https://readdy.ai/api/search-image?query=beautiful%20bright%20white%20smile%20close%20up%20perfect%20teeth%20aesthetic%20dentistry%20result%20professional%20teeth%20whitening%20natural%20looking%20dental%20veneers%20clean%20minimalist%20background&width=800&height=600&seq=service-aesthetic-002&orientation=landscape",
    featured: true
  },
  {
    id: "3",
    slug: "oralna-hirurgija",
    name: "Oralna hirurgija",
    shortDescription: "Stručno izvođenje hirurških zahvata uključujući vađenje zuba i implantologiju.",
    fullDescription: "Oralna hirurgija obuhvata širok spektar hirurških procedura u usnoj šupljini. Naš tim specijalista ima bogato iskustvo u izvođenju kompleksnih zahvata, od vađenja umnjaka do postavljanja dentalnih implantata. Koristimo najsavremenije tehnike i anestetike kako bi svaki zahvat bio što manje stresan i bezbolniji za pacijenta.",
    icon: "ri-surgical-mask-line",
    benefits: [
      "Stručno izvođenje kompleksnih zahvata",
      "Minimalan bol i brzo oporavak",
      "Korištenje najsavremenije opreme",
      "Iskusan tim oralnih hirurga",
      "Sveobuhvatna postoperativna njega"
    ],
    recommendedFor: [
      "Vađenje umnjaka (treći molari)",
      "Postavljanje dentalnih implantata",
      "Ekstrakcija komplikovanih zuba",
      "Korekcija čeljusnih anomalija",
      "Liječenje cista i tumora u usnoj šupljini"
    ],
    duration: "45-90 minuta",
    image: "https://readdy.ai/api/search-image?query=professional%20oral%20surgery%20dental%20implant%20procedure%20modern%20surgical%20equipment%20sterile%20medical%20environment%20dental%20surgeon%20performing%20precise%20operation%20advanced%20healthcare%20technology%20clean%20white%20setting&width=800&height=600&seq=service-surgery-003&orientation=landscape",
    featured: true
  },
  {
    id: "4",
    slug: "protetski-radovi",
    name: "Protetski radovi",
    shortDescription: "Izrada krunica, mostova i proteza za vraćanje funkcionalnosti i estetike vaših zuba.",
    fullDescription: "Protetski radovi predstavljaju rješenje za zamjenu izgubljenih ili oštećenih zuba. Naš protetski tim izrađuje visokokvalitetne krunice, mostove i proteze koristeći najsavremenije materijale i tehnologije. Svaki rad je prilagođen vašoj anatomiji i estetskim zahtjevima, osiguravajući prirodan izgled i optimalnu funkcionalnost.",
    icon: "ri-vip-crown-line",
    benefits: [
      "Vraćanje funkcionalnosti žvakanja",
      "Prirodan izgled i osjećaj",
      "Dugotrajnost i izdržljivost",
      "Poboljšanje govora i samopouzdanja",
      "Sprječavanje daljnjih stomatoloških problema"
    ],
    recommendedFor: [
      "Zamjena izgubljenih zuba",
      "Oštećeni ili slomljeni zubi",
      "Estetsko poboljšanje osmijeha",
      "Jačanje oslabljenih zuba",
      "Kompleksna rekonstrukcija zubnog niza"
    ],
    duration: "Više posjeta (2-4 sedmice)",
    image: "https://readdy.ai/api/search-image?query=dental%20prosthetics%20ceramic%20crowns%20and%20bridges%20high%20quality%20dental%20work%20professional%20prosthodontics%20natural%20looking%20tooth%20restoration%20modern%20dental%20laboratory%20clean%20white%20background&width=800&height=600&seq=service-prosthetics-004&orientation=landscape",
    featured: false
  },
  {
    id: "5",
    slug: "preventivni-pregledi",
    name: "Preventivni pregledi",
    shortDescription: "Redovni pregledi i profesionalno čišćenje za održavanje optimalnog oralnog zdravlja.",
    fullDescription: "Preventivni pregledi su ključni za održavanje zdravlja vaših zuba i desni. Tokom pregleda, naš stomatolog detaljno pregledava stanje vaših zuba, desni i cijele usne šupljine, otkrivajući potencijalne probleme u ranoj fazi. Profesionalno čišćenje uklanja plak i kamenac koji ne mogu biti uklonjeni redovnim pranjem zuba kod kuće.",
    icon: "ri-search-eye-line",
    benefits: [
      "Rana detekcija stomatoloških problema",
      "Prevencija karijesa i bolesti desni",
      "Profesionalno uklanjanje kamenca i plaka",
      "Savjeti za pravilnu oralnu higijenu",
      "Ušteda novca izbjegavanjem skupih tretmana"
    ],
    recommendedFor: [
      "Sve osobe, preporučeno svakih 6 mjeseci",
      "Osobe sa povećanim rizikom od karijesa",
      "Pacijenti sa istorijom bolesti desni",
      "Djeca i adolescenti",
      "Trudnice (posebno važno)"
    ],
    duration: "30-45 minuta",
    image: "https://readdy.ai/api/search-image?query=dental%20preventive%20checkup%20dentist%20examining%20patient%20teeth%20routine%20dental%20examination%20professional%20cleaning%20procedure%20modern%20dental%20clinic%20bright%20clean%20environment%20healthcare%20prevention&width=800&height=600&seq=service-preventive-005&orientation=landscape",
    featured: false
  },
  {
    id: "6",
    slug: "djecija-stomatologija",
    name: "Dječija stomatologija",
    shortDescription: "Specijalizovana njega za najmlađe pacijente u prijatnoj i opuštenoj atmosferi.",
    fullDescription: "Dječija stomatologija zahtijeva poseban pristup i strpljenje. Naš tim je obučen za rad sa djecom, stvarajući prijatno i opušteno okruženje koje pomaže djeci da se osjećaju sigurno tokom posjete stomatologu. Fokusiramo se na preventivnu njegu i edukaciju djece o važnosti oralne higijene od najranijeg uzrasta.",
    icon: "ri-bear-smile-line",
    benefits: [
      "Prijatan i nježan pristup djeci",
      "Stvaranje pozitivnog odnosa prema stomatologu",
      "Rana prevencija stomatoloških problema",
      "Edukacija o pravilnoj oralnoj higijeni",
      "Praćenje razvoja zuba i čeljusti"
    ],
    recommendedFor: [
      "Djeca svih uzrasta (od prve godine)",
      "Prva posjeta stomatologu",
      "Redovni kontrolni pregledi",
      "Liječenje mliječnih zuba",
      "Ortodontska procjena"
    ],
    duration: "20-40 minuta",
    image: "https://readdy.ai/api/search-image?query=pediatric%20dentistry%20child%20patient%20smiling%20at%20dental%20clinic%20friendly%20dentist%20examining%20young%20child%20teeth%20colorful%20cheerful%20dental%20office%20environment%20kid-friendly%20atmosphere%20happy%20healthcare%20experience&width=800&height=600&seq=service-pediatric-006&orientation=landscape",
    featured: false
  }
];

export const getFeaturedServices = () => servicesData.filter(service => service.featured);

export const getServiceBySlug = (slug: string) => servicesData.find(service => service.slug === slug);

export const getAllServiceSlugs = () => servicesData.map(service => service.slug);

// Add default export for easier imports
export const services = servicesData;
export default servicesData;
