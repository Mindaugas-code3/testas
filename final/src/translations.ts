import { Language } from './types';

interface TranslationStructure {
  nav: { [key: string]: string };
  hero: { [key: string]: string };
  about: { 
    subtitle: string; title: string; titleAccent: string; description: string; viewSchedule: string; viewRoute: string;
    features: { title: string; desc: string }[] 
  };
  history: { 
    subtitle: string; title: string; titleAccent: string; exploreLegend: string; heritage: string; liveFeed: string;
    milestones: { year: string; event: string; detail: string }[] 
  };
  maps: { 
    subtitle: string; title: string; titleAccent: string; description: string; openMaps: string; viewParade: string;
    labels: { hub: string; hubDesc: string; uostas13: string; uostas13Desc: string; city: string; cityDesc: string } 
  };
  schedule: { 
    subtitle: string; title: string; titleAccent: string; addToCalendar: string; subjectToChange: string;
    days: { label: string; date: string }[];
    activities: { parade: string; competitions: string; awards: string; breakfast: string; closing: string };
  };
  registration: {
    subtitle: string; title: string; titleAccent: string; description: string; freeEntry: string; freeEntryDesc: string;
    confirmedRiders: string; limitedSlots: string; submit: string;
    labels: { name: string; email: string; location: string; bike: string; group: string; subscribe: string };
    groups: { solo: string; duo: string; small: string; large: string };
    success: { title: string; desc: string; another: string };
  };
  sponsors: {
    returnBtn: string; title: string; titleAccent: string; desc: string; partnerBtn: string;
    labels: { partners: string; meet: string; host: string; become: string; available: string; cta: string };
    marquee: string[];
  };
  legend: { [key: string]: string };
  footer: { desc: string; follow: string; links: string; contact: string; privacy: string; terms: string; rights: string; };
  privacy: { sections: { title: string; content: string }[] };
  terms: { sections: { title: string; content: string }[] };
}

export const translations: Record<Language, TranslationStructure> = {
  en: {
    nav: { home: "Home", about: "About", history: "History", schedule: "Schedule", location: "Location", contacts: "Contacts", register: "Register" },
    hero: {
      location: "Lithuania", subLocation: "Palanga / Šventoji", title: "Beach Bike", titleAccent: "Fest 2026",
      days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
      description: "Join thousands of riders for the 11th Anniversary of the Baltic's loudest motorcycle festival. Sun, sand, chrome, and rock 'n' roll.",
      ctaPrimary: "Register Free", ctaSecondary: "Learn More", share: "Share Event"
    },
    about: {
      subtitle: "The Experience", title: "More Than Just", titleAccent: "A Ride",
      description: "A 4-day celebration of motorcycle culture on the golden coast of the Baltic Sea.",
      viewSchedule: "View Schedule", viewRoute: "View Parade Route",
      features: [
        { title: "Live Concerts", desc: "Top rock and blues bands performing live on the main harbor stage." },
        { title: "Custom Show", desc: "Showcase of the finest custom builds from across Europe." },
        { title: "Beach Party", desc: "Sunset gatherings and night festivities right on the sand." },
        { title: "Grand Parade", desc: "The legendary column of thousands of bikes riding from Šventoji to Palanga." }
      ]
    },
    history: {
      subtitle: "Our Legacy", title: "10 Years of", titleAccent: "Thunder", exploreLegend: "Read the Legend", heritage: "Heritage", liveFeed: "Live Feed",
      milestones: [
        { year: "2016", event: "The Beginning", detail: "It started with 500 bikes and a dream. The first gathering at the old pier." },
        { year: "2019", event: "The Expansion", detail: "Reached 3,000 attendees. International recognition." },
        { year: "2022", event: "Post-Pandemic", detail: "The roaring return. Largest parade in history." },
        { year: "2023", event: "New Heights", detail: "Added the stunt arena and custom bike championship." },
        { year: "2025", event: "10th Anniversary", detail: "A decade of dominance. Record breaking attendance." },
        { year: "2026", event: "Year 11", detail: "Writing the next chapter of the legend." }
      ]
    },
    maps: {
      subtitle: "Navigation", title: "Find Your", titleAccent: "Way",
      description: "The festival takes over the entire port town of Šventoji and the main streets of Palanga.",
      openMaps: "Open Google Maps", viewParade: "View Parade Map",
      labels: {
        hub: "Festival Hub", hubDesc: "Main Stage, Registration, Vendor Village",
        uostas13: "Clubhouse", uostas13Desc: "VIP Area & Afterparties",
        city: "Palanga Stop", cityDesc: "Parade destination and photo op"
      }
    },
    schedule: {
      subtitle: "Timeline", title: "Event", titleAccent: "Schedule", addToCalendar: "Add to Calendar", subjectToChange: "Events and times are subject to change.",
      days: [
        { label: "Day 1", date: "Aug 20, Thu" },
        { label: "Day 2", date: "Aug 21, Fri" },
        { label: "Day 3", date: "Aug 22, Sat" },
        { label: "Day 4", date: "Aug 23, Sun" }
      ],
      activities: { parade: "Grand Parade", competitions: "Biker Games", awards: "Awards Ceremony", breakfast: "Farewell Breakfast", closing: "Official Closing" }
    },
    registration: {
      subtitle: "Join Us", title: "Secure Your", titleAccent: "Spot",
      description: "Registration is free but mandatory for parade participation and campsite access.",
      freeEntry: "Free Entry", freeEntryDesc: "No ticket required for bikers.",
      confirmedRiders: "Confirmed Riders", limitedSlots: "Filling Fast", submit: "Complete Registration",
      labels: { name: "Full Name", email: "Email Address", location: "From (City/Country)", bike: "Motorcycle Model", group: "Group Size", subscribe: "Subscribe to newsletter" },
      groups: { solo: "Solo Rider", duo: "Riding with Passenger", small: "Small Group (3-5)", large: "Club / Large Group (5+)" },
      success: { title: "See You There!", desc: "Your registration has been confirmed. Check your email for details.", another: "Register Another" }
    },
    sponsors: {
      returnBtn: "Back to Home", title: "Our", titleAccent: "Partners", desc: "Supported by the best in the industry.", partnerBtn: "Become a Partner",
      labels: { partners: "Partners", meet: "Meet the Sponsors", host: "Host City", become: "Your Logo Here", available: "Available Spot", cta: "Join the legacy" },
      marquee: ["PALANGA CITY", "HARLEY-DAVIDSON LIETUVA", "UOSTAS 13", "ŠVYTURYS", "RED BULL", "MOTOBROLIJA"]
    },
    legend: {
      back: "Back", title: "The Legend", titleAccent: "Returns", subtitle: "Ten years of thunder, sand, and brotherhood.",
      sparkTitle: "The Spark", sparkQuote: "It started with a roar.",
      sparkP1: "In 2016, a group of enthusiasts gathered...", sparkP2: "What began as a small meet has become a movement.",
      riseTitle: "The Rise", riseQuote: "We ride as one.",
      riseP1: "Growing every year, the festival embraces the coast.", riseP2: "From the pier to the dunes, the spirit is undeniable.",
      memoriamTitle: "In Memoriam", memoriamSubtitle: "Gone but not forgotten",
      memoriamP1: "We honor those who have ridden their last mile.", memoriamQuote1: "Ride in Paradise.", memoriamQuote2: "We ride for them.", memoriamP2: "Their memory fuels our engines.",
      jubileeTitle: "The Jubilee", jubileeP1: "Celebrating 10 years of freedom.", jubileeP2: "2026 marks our 11th year, continuing the legacy.",
      finalQuote: "See you on the road.", cta: "Register Now"
    },
    footer: {
      desc: "The largest free biker festival in the Baltics.", follow: "Follow Us", links: "Quick Links", contact: "Contact Us",
      privacy: "Privacy Policy", terms: "Terms of Service", rights: "All rights reserved."
    },
    privacy: { sections: [{ title: "Data Collection", content: "We collect minimal data for registration." }] },
    terms: { sections: [{ title: "Liability", content: "Ride at your own risk." }] }
  },
  lt: {
    nav: { home: "Pradžia", about: "Apie", history: "Istorija", schedule: "Programa", location: "Vieta", contacts: "Kontaktai", register: "Registracija" },
    hero: {
      location: "Lietuva", subLocation: "Palanga / Šventoji", title: "Beach Bike", titleAccent: "Fest 2026",
      days: "Dienos", hours: "Val", mins: "Min", secs: "Sek",
      description: "Prisijunk prie tūkstančių baikerių 11-ajame garsiausiame Baltijos šalių motociklų festivalyje. Saulė, smėlis, chromas ir rokenrolas.",
      ctaPrimary: "Registruotis Nemokamai", ctaSecondary: "Sužinoti Daugiau", share: "Dalintis"
    },
    about: {
      subtitle: "Patirtis", title: "Daugiau Nei", titleAccent: "Kelionė",
      description: "4 dienų motociklų kultūros šventė auksiniame Baltijos pajūryje.",
      viewSchedule: "Žiūrėti Programą", viewRoute: "Parado Maršrutas",
      features: [
        { title: "Gyva Muzika", desc: "Geriausios roko ir bliuzo grupės pagrindinėje uosto scenoje." },
        { title: "Custom Show", desc: "Įspūdingiausių motociklų paroda iš visos Europos." },
        { title: "Paplūdimio Vakarėlis", desc: "Saulėlydžio susibūrimai ir šventė ant smėlio." },
        { title: "Didysis Paradas", desc: "Legendinė tūkstančių motociklų kolona iš Šventosios į Palangą." }
      ]
    },
    history: {
      subtitle: "Mūsų Palikimas", title: "10 Metų", titleAccent: "Griausmo", exploreLegend: "Skaityti Legendą", heritage: "Paveldas", liveFeed: "Tiesiogiai",
      milestones: [
        { year: "2016", event: "Pradžia", detail: "Viskas prasidėjo nuo 500 motociklų ir svajonės senajame mole." },
        { year: "2019", event: "Plėtra", detail: "Pasiekta 3000 dalyvių. Tarptautinis pripažinimas." },
        { year: "2022", event: "Sugrįžimas", detail: "Griausmingas sugrįžimas po pandemijos. Didžiausias paradas istorijoje." },
        { year: "2023", event: "Naujos Aukštumos", detail: "Pridėta stunt arena ir custom motociklų čempionatas." },
        { year: "2025", event: "10-as Jubiliejus", detail: "Dominavimo dešimtmetis. Rekordinis lankomumas." },
        { year: "2026", event: "11 Metai", detail: "Rašome kitą legendos skyrių." }
      ]
    },
    maps: {
      subtitle: "Navigacija", title: "Raskite", titleAccent: "Kelią",
      description: "Festivalis užima visą Šventosios uostą ir pagrindines Palangos gatves.",
      openMaps: "Atidaryti Žemėlapį", viewParade: "Parado Žemėlapis",
      labels: {
        hub: "Festivalio Centras", hubDesc: "Pagrindinė scena, Registracija, Prekybininkai",
        uostas13: "Klubo Namai", uostas13Desc: "VIP zona ir vakarėliai",
        city: "Palangos Stotelė", cityDesc: "Parado tikslas ir fotosesija"
      }
    },
    schedule: {
      subtitle: "Laikas", title: "Renginio", titleAccent: "Programa", addToCalendar: "Į Kalendorių", subjectToChange: "Renginiai ir laikai gali keistis.",
      days: [
        { label: "Diena 1", date: "Rugpj 20, Ket" },
        { label: "Diena 2", date: "Rugpj 21, Pen" },
        { label: "Diena 3", date: "Rugpj 22, Šeš" },
        { label: "Diena 4", date: "Rugpj 23, Sek" }
      ],
      activities: { parade: "Didysis Paradas", competitions: "Baikerių Varžybos", awards: "Apdovanojimai", breakfast: "Atsisveikinimo Pusryčiai", closing: "Oficialus Uždarymas" }
    },
    registration: {
      subtitle: "Prisijunk", title: "Užsitikrink", titleAccent: "Vietą",
      description: "Registracija nemokama, bet privaloma norint dalyvauti parade ir patekti į kempingą.",
      freeEntry: "Nemokamas Įėjimas", freeEntryDesc: "Bilietų baikeriams nereikia.",
      confirmedRiders: "Užsiregistravo", limitedSlots: "Vietos Tirpsta", submit: "Baigti Registraciją",
      labels: { name: "Vardas Pavardė", email: "El. Paštas", location: "Miestas/Šalis", bike: "Motociklo Modelis", group: "Grupės Dydis", subscribe: "Prenumeruoti naujienlaiškį" },
      groups: { solo: "Vienas", duo: "Su Keleiviu", small: "Maža Grupė (3-5)", large: "Klubas / Didelė Grupė (5+)" },
      success: { title: "Iki Pasimatymo!", desc: "Jūsų registracija patvirtinta. Informaciją gausite el. paštu.", another: "Registruoti Kitą" }
    },
    sponsors: {
      returnBtn: "Grįžti į pradžią", title: "Mūsų", titleAccent: "Partneriai", desc: "Mus palaiko geriausi industrijoje.", partnerBtn: "Tapti Partneriu",
      labels: { partners: "Partneriai", meet: "Susipažinkite", host: "Miestas Šeimininkas", become: "Jūsų Logotipas", available: "Laisva Vieta", cta: "Prisijunk prie legendos" },
      marquee: ["PALANGA CITY", "HARLEY-DAVIDSON LIETUVA", "UOSTAS 13", "ŠVYTURYS", "RED BULL", "MOTOBROLIJA"]
    },
    legend: {
      back: "Atgal", title: "Legenda", titleAccent: "Sugrįžta", subtitle: "Dešimt metų griausmo, smėlio ir brolystės.",
      sparkTitle: "Kibirkštis", sparkQuote: "Viskas prasidėjo nuo griausmo.",
      sparkP1: "2016 metais grupė entuziastų susirinko...", sparkP2: "Tai, kas prasidėjo kaip mažas susitikimas, tapo judėjimu.",
      riseTitle: "Kilimas", riseQuote: "Mes važiuojame kaip vienas.",
      riseP1: "Kasmet augantis festivalis apkabina pakrantę.", riseP2: "Nuo tilto iki kopų, dvasia yra neginčijama.",
      memoriamTitle: "Atminčiai", memoriamSubtitle: "Išėję, bet nepamiršti",
      memoriamP1: "Mes pagerbiame tuos, kurie nuvažiavo savo paskutinį mylią.", memoriamQuote1: "Važiuok rojuje.", memoriamQuote2: "Mes važiuojame už juos.", memoriamP2: "Jų atminimas kursto mūsų variklius.",
      jubileeTitle: "Jubiliejus", jubileeP1: "Švenčiame 10 metų laisvės.", jubileeP2: "2026 metai žymi mūsų 11-uosius metus, tęsiant palikimą.",
      finalQuote: "Iki pasimatymo kelyje.", cta: "Registruotis Dabar"
    },
    footer: {
      desc: "Didžiausias nemokamas baikerių festivalis Baltijos šalyse.", follow: "Sekite Mus", links: "Nuorodos", contact: "Kontaktai",
      privacy: "Privatumo Politika", terms: "Taisyklės", rights: "Visos teisės saugomos."
    },
    privacy: { sections: [{ title: "Duomenų rinkimas", content: "Mes renkame minimalius duomenis registracijai." }] },
    terms: { sections: [{ title: "Atsakomybė", content: "Važiuojate savo rizika." }] }
  }
};