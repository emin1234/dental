export interface PricingItem {
  id: string;
  category: string;
  service: string;
  price: string;
  note?: string;
}

export const pricingData: PricingItem[] = [
  {
    id: "1",
    category: "Opća stomatologija",
    service: "Pregled i konsultacija",
    price: "30 KM"
  },
  {
    id: "2",
    category: "Opća stomatologija",
    service: "Plomba (kompozit)",
    price: "80-150 KM",
    note: "Cijena zavisi od veličine kaviteta"
  },
  {
    id: "3",
    category: "Opća stomatologija",
    service: "Profesionalno čišćenje zuba",
    price: "100 KM"
  },
  {
    id: "4",
    category: "Opća stomatologija",
    service: "Vađenje zuba",
    price: "50-150 KM",
    note: "Cijena zavisi od složenosti zahvata"
  },
  {
    id: "5",
    category: "Estetska stomatologija",
    service: "Bijeljenje zuba (profesionalno)",
    price: "400-600 KM"
  },
  {
    id: "6",
    category: "Estetska stomatologija",
    service: "Faseta (veneer) - po zubu",
    price: "600-900 KM"
  },
  {
    id: "7",
    category: "Estetska stomatologija",
    service: "Estetska rekonstrukcija osmijeha",
    price: "Od 3000 KM",
    note: "Cijena zavisi od broja zuba i materijala"
  },
  {
    id: "8",
    category: "Oralna hirurgija",
    service: "Vađenje umnjaka",
    price: "150-300 KM",
    note: "Cijena zavisi od pozicije zuba"
  },
  {
    id: "9",
    category: "Oralna hirurgija",
    service: "Postavljanje implantata",
    price: "1200-1800 KM",
    note: "Cijena po implantatu"
  },
  {
    id: "10",
    category: "Oralna hirurgija",
    service: "Augmentacija kosti",
    price: "500-1000 KM",
    note: "Cijena zavisi od količine materijala"
  },
  {
    id: "11",
    category: "Protetski radovi",
    service: "Keramička krunica",
    price: "500-800 KM",
    note: "Cijena po krunici"
  },
  {
    id: "12",
    category: "Protetski radovi",
    service: "Cirkonijumska krunica",
    price: "700-1000 KM",
    note: "Cijena po krunici"
  },
  {
    id: "13",
    category: "Protetski radovi",
    service: "Most (3 člana)",
    price: "1500-2400 KM"
  },
  {
    id: "14",
    category: "Protetski radovi",
    service: "Totalna proteza",
    price: "1200-2000 KM",
    note: "Cijena po čeljusti"
  },
  {
    id: "15",
    category: "Preventivni pregledi",
    service: "Kontrolni pregled",
    price: "30 KM"
  },
  {
    id: "16",
    category: "Preventivni pregledi",
    service: "Fluoridacija zuba",
    price: "50 KM"
  },
  {
    id: "17",
    category: "Dječija stomatologija",
    service: "Pregled djeteta",
    price: "25 KM"
  },
  {
    id: "18",
    category: "Dječija stomatologija",
    service: "Plomba mliječnog zuba",
    price: "60-100 KM"
  },
  {
    id: "19",
    category: "Dječija stomatologija",
    service: "Fisurna zaštita",
    price: "40 KM",
    note: "Cijena po zubu"
  }
];

export interface PricingCategory {
  id: string;
  name: string;
  icon: string;
  items: PricingItem[];
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "opca",
    name: "Opća stomatologija",
    icon: "ri-shield-cross-line",
    items: pricingData.filter(item => item.category === "Opća stomatologija")
  },
  {
    id: "estetska",
    name: "Estetska stomatologija",
    icon: "ri-star-smile-line",
    items: pricingData.filter(item => item.category === "Estetska stomatologija")
  },
  {
    id: "hirurgija",
    name: "Oralna hirurgija",
    icon: "ri-surgical-mask-line",
    items: pricingData.filter(item => item.category === "Oralna hirurgija")
  },
  {
    id: "protetski",
    name: "Protetski radovi",
    icon: "ri-vip-crown-line",
    items: pricingData.filter(item => item.category === "Protetski radovi")
  },
  {
    id: "preventivni",
    name: "Preventivni pregledi",
    icon: "ri-search-eye-line",
    items: pricingData.filter(item => item.category === "Preventivni pregledi")
  },
  {
    id: "djecija",
    name: "Dječija stomatologija",
    icon: "ri-bear-smile-line",
    items: pricingData.filter(item => item.category === "Dječija stomatologija")
  }
];

export const getPricingByCategory = (category: string) => 
  pricingData.filter(item => item.category === category);

export const getAllCategories = () => 
  Array.from(new Set(pricingData.map(item => item.category)));
