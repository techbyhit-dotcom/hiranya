export interface LocalityProfile {
  citySlug: string;
  slug: string;
  name: string;
  pinCode?: string;
  zoneLabel: string;
  headline: string;
  metaDescription: string;
  intro: string[];
  propertyTypes: string[];
  recommendedServices: string[];
  localFocus: string;
  nearbyLocalities: string[];
}

export const curatedLocalities: LocalityProfile[] = [
  // ---------------- HOSAPETE / HOSPET ----------------
  {
    citySlug: "hosapete",
    slug: "jp-nagar",
    name: "JP Nagar",
    pinCode: "583201",
    zoneLabel: "Hosapete (Hospet) Residential Layout",
    headline: "Safety Nets & Invisible Grills in JP Nagar, Hosapete",
    metaDescription:
      "Balcony safety nets, pigeon nets and SS 316 invisible grills in JP Nagar, Hosapete (Hospet). Custom measurement for flats & independent homes. Call +91 94831 43997.",
    intro: [
      "JP Nagar is one of Hosapete's prominent residential neighbourhoods, featuring newly built multi-storey apartments, duplex homes, and quiet family streets. Homeowners here look for balcony safety nets and sleek invisible grills that keep open balconies bright while guarding against pigeons and height risks.",
      "Hiranya Enterprises visits homes across JP Nagar in Hosapete (Hospet) for on-site measurement, helping families choose between close-spaced SS 316 invisible grills for main balconies and UV-stabilized HDPE or nylon safety nets for utility areas and shafts.",
    ],
    propertyTypes: ["Multi-storey apartments", "Duplex residences", "Independent family houses"],
    recommendedServices: ["balcony-safety-nets", "invisible-grills", "pigeon-safety-nets", "children-safety-nets"],
    localFocus:
      "Main balcony invisible grills, utility balcony pigeon control, and child-friendly window barriers suited to newer residential layouts in JP Nagar.",
    nearbyLocalities: ["Vivekananda Nagar", "Patel Nagar", "Basaveshwara Extension", "Bharathi Nagar"],
  },
  {
    citySlug: "hosapete",
    slug: "vivekananda-nagar",
    name: "Vivekananda Nagar",
    pinCode: "583201",
    zoneLabel: "Hosapete (Hospet)",
    headline: "Safety Nets & Invisible Grills in Vivekananda Nagar, Hosapete",
    metaDescription:
      "Install balcony safety nets, pigeon protection nets and invisible grills in Vivekananda Nagar, Hosapete (Hospet). Request an on-site quote today.",
    intro: [
      "Vivekananda Nagar in Hosapete combines established independent residences with modern apartment blocks. Open terraces, upper-floor balconies, and sit-outs frequently experience pigeon nesting and harsh summer sunlight.",
      "We supply UV-stabilized safety nets and corrosion-resistant stainless steel invisible grills tailored to the beam structure of each house or flat in Vivekananda Nagar, ensuring clean alignment without damaging exterior plastering.",
    ],
    propertyTypes: ["Independent houses", "Family apartments", "Open terrace homes"],
    recommendedServices: ["balcony-safety-nets", "pigeon-safety-nets", "invisible-grills", "terrace-safety-nets"],
    localFocus:
      "Heat-resistant UV-treated netting and SS 316 window/balcony grills for independent houses and mid-rise flats.",
    nearbyLocalities: ["JP Nagar", "Rajeev Nagar", "Nehru Colony", "MVS Area"],
  },
  {
    citySlug: "hosapete",
    slug: "patel-nagar",
    name: "Patel Nagar",
    pinCode: "583201",
    zoneLabel: "Central Hosapete (Hospet)",
    headline: "Safety Nets & Invisible Grills in Patel Nagar, Hosapete",
    metaDescription:
      "Custom balcony safety nets, bird spikes, pigeon nets and invisible grills in Patel Nagar, Hosapete (Hospet). Call Hiranya Enterprises for measurement.",
    intro: [
      "Located near central Hosapete, Patel Nagar includes busy residential streets, mixed-use commercial buildings, and apartments that require dependable pigeon deterrence and clean balcony enclosures.",
      "Our installation team provides invisible grills, fine-mesh anti-bird nets, stainless steel bird spikes for AC ledges, and staircase safety nets across Patel Nagar with clear itemised quotes.",
    ],
    propertyTypes: ["Mixed-use commercial buildings", "Apartments", "Townhouses"],
    recommendedServices: ["pigeon-safety-nets", "bird-spikes-installation", "balcony-invisible-grills", "apartment-safety-nets"],
    localFocus:
      "Pigeon net enclosures for AC units and duct shafts alongside neat balcony protection in central Patel Nagar.",
    nearbyLocalities: ["Station Road", "College Road", "Main Bazaar", "JP Nagar"],
  },
  {
    citySlug: "hosapete",
    slug: "college-road",
    name: "College Road",
    pinCode: "583201",
    zoneLabel: "Hosapete Educational & Residential Corridor",
    headline: "Safety Nets & Invisible Grills on College Road, Hosapete",
    metaDescription:
      "Safety nets for hostels, apartments, staircases and balconies along College Road, Hosapete (Hospet). Invisible grills & bird control installation.",
    intro: [
      "College Road in Hosapete sees heavy residential, hostel, and educational building activity. Multi-floor student accommodations, apartment blocks, and coaching buildings benefit from durable staircase, corridor, and balcony safety nets.",
      "Hiranya Enterprises inspects buildings along College Road to fit close-tensioned HDPE safety nets, window invisible grills, and pleated mosquito mesh frames tailored to institutional and residential layouts.",
    ],
    propertyTypes: ["Student hostels & PG blocks", "Residential apartments", "Educational campuses"],
    recommendedServices: ["apartment-safety-nets", "staircase-safety-nets", "window-invisible-grills", "mosquito-mesh-installation"],
    localFocus:
      "Corridor, hostel balcony, and window safety solutions built for high-occupancy residential and academic buildings.",
    nearbyLocalities: ["Station Road", "Patel Nagar", "Cowlpet", "MVS Area"],
  },
  {
    citySlug: "hosapete",
    slug: "station-road",
    name: "Station Road",
    pinCode: "583201",
    zoneLabel: "Central Hosapete Commercial Belt",
    headline: "Safety Nets & Invisible Grills on Station Road, Hosapete",
    metaDescription:
      "Commercial building safety nets, pigeon nets, bird spikes and invisible grills on Station Road, Hosapete (Hospet). Custom site measurement available.",
    intro: [
      "Station Road connects Hosapete's railway corridor with hotels, lodges, offices, and upper-floor residences. High bird activity around ledges, signage, and utility ducts makes pigeon netting and bird spikes essential for facade hygiene.",
      "We install discreet anti-bird nets, SS 304 bird spikes, and balcony invisible grills across Station Road buildings without obstructing airflow or commercial visibility.",
    ],
    propertyTypes: ["Commercial complexes", "Hotels & lodges", "Upper-floor apartments"],
    recommendedServices: ["commercial-building-safety-nets", "pigeon-safety-nets", "bird-spikes-installation", "invisible-grills"],
    localFocus:
      "Facade pigeon protection, AC ledge bird spikes, and balcony safety installations for commercial and residential properties.",
    nearbyLocalities: ["Patel Nagar", "College Road", "Main Bazaar", "Hampi Road"],
  },
  {
    citySlug: "hosapete",
    slug: "hampi-road",
    name: "Hampi Road",
    pinCode: "583201",
    zoneLabel: "Hosapete – Hampi Corridor",
    headline: "Safety Nets & Invisible Grills on Hampi Road, Hosapete",
    metaDescription:
      "Monkey protection nets, bird nets, balcony safety nets and invisible grills along Hampi Road, Hosapete (Hospet) towards Kamalapura & Hampi.",
    intro: [
      "Properties along Hampi Road enjoy green surroundings and open views, but also encounter frequent bird roosting and monkey visits on terraces and open balconies. Homeowners and hospitality properties require sturdy perimeter barriers that stay neat in appearance.",
      "Hiranya Enterprises installs heavy-duty monkey protection nets, UV-stabilized balcony nets, and marine-grade invisible grills for homes and guest accommodations along Hampi Road.",
    ],
    propertyTypes: ["Independent villas", "Guesthouses & homestays", "Residential apartments"],
    recommendedServices: ["monkey-protection-nets", "balcony-safety-nets", "invisible-grills", "anti-bird-protection-nets"],
    localFocus:
      "Reinforced monkey protection nets, villa balcony invisible grills, and garden/terrace enclosures along the Hampi corridor.",
    nearbyLocalities: ["Station Road", "Malapanagudi", "Kamalapura", "Kaddirampura"],
  },
  {
    citySlug: "hosapete",
    slug: "tungabhadra-dam-area",
    name: "Tungabhadra Dam Area",
    pinCode: "583225",
    zoneLabel: "TB Dam Residential & Open Wind Belt, Hosapete",
    headline: "Safety Nets & Invisible Grills in Tungabhadra Dam Area, Hosapete",
    metaDescription:
      "High-wind SS 316 invisible grills, monkey protection nets and bird safety nets in Tungabhadra Dam Area, Hosapete (Hospet).",
    intro: [
      "The Tungabhadra Dam residential belt around Hosapete experiences brisk open winds, monsoon moisture, and green hillside wildlife including birds and monkeys. Standard mild-steel grills rust quickly in humid air unless properly upgraded.",
      "We install marine-grade SS 316 stainless steel invisible grills and heavy-duty UV-stabilized HDPE nets with stainless steel fasteners designed to hold tension cleanly in open-wind conditions.",
    ],
    propertyTypes: ["Staff quarters & independent bungalows", "Hillside & open-view homes", "Guest houses"],
    recommendedServices: ["stainless-steel-invisible-grills", "monkey-protection-nets", "balcony-safety-nets", "mosquito-mesh-installation"],
    localFocus:
      "Corrosion-resistant SS 316 cables and heavy-duty monkey/bird netting built for windy and moisture-prone surroundings.",
    nearbyLocalities: ["Munirabad", "Hampi Road", "Nagenahalli", "JP Nagar"],
  },
  {
    citySlug: "hosapete",
    slug: "basaveshwara-extension",
    name: "Basaveshwara Extension",
    pinCode: "583201",
    zoneLabel: "Hosapete (Hospet)",
    headline: "Safety Nets & Invisible Grills in Basaveshwara Extension, Hosapete",
    metaDescription:
      "Balcony safety nets, children safety nets, pigeon nets and invisible grills in Basaveshwara Extension, Hosapete (Hospet).",
    intro: [
      "Basaveshwara Extension is a well-settled residential pocket in Hosapete with multi-generational family homes, upper-floor extensions, and open courtyards. Families seek reliable window protection, stair nets, and clean pigeon barriers.",
      "Our team provides site visits across Basaveshwara Extension to take exact measurements for custom balcony nets, vertical or horizontal invisible grills, and ceiling cloth drying hangers.",
    ],
    propertyTypes: ["Family homes", "Upper-floor duplexes", "Mid-rise flats"],
    recommendedServices: ["children-safety-nets", "window-invisible-grills", "pigeon-safety-nets", "cloth-hangers"],
    localFocus:
      "Window safety upgrades, staircase netting, and balcony pigeon control for established residential layouts.",
    nearbyLocalities: ["JP Nagar", "Bharathi Nagar", "Jain Colony", "Chapparadahalli"],
  },

  // ---------------- HUBBALLI / HUBLI ----------------
  {
    citySlug: "hubballi",
    slug: "vidyanagar",
    name: "Vidyanagar",
    pinCode: "580021",
    zoneLabel: "Hubballi (Hubli) Academic & Residential Hub",
    headline: "Safety Nets & Invisible Grills in Vidyanagar, Hubballi",
    metaDescription:
      "Trusted balcony safety nets, invisible grills, pigeon nets & hostel safety netting in Vidyanagar, Hubballi (Hubli) 580021. Book a site visit today.",
    intro: [
      "Vidyanagar (PIN 580021) is one of Hubballi's most vibrant residential and university corridors, home to busy apartment blocks, student hostels around KLE/BVB campuses, clinics, and commercial complexes along PB Road and Shirur Park.",
      "Hiranya Enterprises installs association-friendly SS 316 invisible grills for modern apartments alongside child safety nets, pigeon protection nets, and pleated mosquito mesh across Vidyanagar.",
    ],
    propertyTypes: ["Residential apartments", "Student hostels & PGs", "Clinics & commercial flats"],
    recommendedServices: ["balcony-safety-nets", "invisible-grills", "pigeon-safety-nets", "window-invisible-grills"],
    localFocus:
      "High-rise apartment balcony invisible grills, hostel window safety nets, and AC duct pigeon control in Vidyanagar.",
    nearbyLocalities: ["Shirur Park", "Akshay Colony", "Deshpande Nagar", "Unkal"],
  },
  {
    citySlug: "hubballi",
    slug: "gokul-road",
    name: "Gokul Road",
    pinCode: "580030",
    zoneLabel: "Hubballi Airport & Commercial Corridor",
    headline: "Safety Nets & Invisible Grills on Gokul Road, Hubballi",
    metaDescription:
      "Apartment invisible grills, balcony safety nets, warehouse bird nets & pigeon nets on Gokul Road, Hubballi (Hubli) 580030. Request a free quote.",
    intro: [
      "Gokul Road (PIN 580030) is Hubballi's fast-developing corridor connecting the airport, Urban Oasis Mall, IT parks, gated apartment townships, and commercial warehouses. Residents in new high-rise projects frequently look for invisible grills that keep balcony facades uniform.",
      "From high-rise apartment invisible grills in gated layouts to heavy-duty warehouse bird protection nets near industrial estates, our Hubballi crew handles both residential and commercial measurements along Gokul Road.",
    ],
    propertyTypes: ["New gated apartment townships", "Villas & row houses", "Commercial complexes & godowns"],
    recommendedServices: ["apartment-invisible-grills", "balcony-safety-nets", "warehouse-bird-protection-nets", "pigeon-safety-nets"],
    localFocus:
      "Gated community balcony invisible grills, utility pigeon nets, and commercial/warehouse bird barriers along Gokul Road.",
    nearbyLocalities: ["Akshay Colony", "Airport Road", "Tarihal Industrial Area", "Bairidevarkoppa"],
  },
  {
    citySlug: "hubballi",
    slug: "keshwapur",
    name: "Keshwapur",
    pinCode: "580023",
    zoneLabel: "Prime Residential Hubballi (Hubli)",
    headline: "Safety Nets & Invisible Grills in Keshwapur, Hubballi",
    metaDescription:
      "Balcony safety nets, pigeon nets, child protection invisible grills & mosquito mesh in Keshwapur, Hubballi (Hubli) 580023.",
    intro: [
      "Keshwapur (PIN 580023) features a dense mix of premium apartments, tree-lined residential layouts, and independent bungalows near Kusugal Road and Madhavpur. Open balconies and shaded window ledges often attract pigeons and smaller birds.",
      "We custom-fit near-invisible SS 316 cables, fine transparent pigeon nets, and stainless steel bird spikes across Keshwapur so families enjoy fresh air without pigeon mess or blocked light.",
    ],
    propertyTypes: ["Premium apartments", "Independent houses", "Gated residential blocks"],
    recommendedServices: ["invisible-grills", "balcony-safety-nets", "pigeon-safety-nets", "bird-spikes-installation"],
    localFocus:
      "Clean balcony aesthetics with SS 316 invisible grills, pigeon netting for utility shafts, and pet protection for flats.",
    nearbyLocalities: ["Deshpande Nagar", "Bhavani Nagar", "Kusugal Road", "Gadag Road"],
  },
  {
    citySlug: "hubballi",
    slug: "deshpande-nagar",
    name: "Deshpande Nagar",
    pinCode: "580029",
    zoneLabel: "Central Hubballi (Hubli)",
    headline: "Safety Nets & Invisible Grills in Deshpande Nagar, Hubballi",
    metaDescription:
      "Window invisible grills, balcony safety nets, bird spikes & pigeon nets in Deshpande Nagar, Hubballi (Hubli). Request site inspection.",
    intro: [
      "Deshpande Nagar sits at the commercial and residential heart of Hubballi, combining heritage bungalows, multi-storey residential apartments, hospitals, and busy office buildings.",
      "Hiranya Enterprises delivers quiet, tidy installation of invisible grills, window safety nets, and facade bird protection across Deshpande Nagar with minimal disruption to clinics and households.",
    ],
    propertyTypes: ["Central apartments", "Hospitals & clinics", "Office buildings & houses"],
    recommendedServices: ["window-invisible-grills", "commercial-building-safety-nets", "pigeon-safety-nets", "balcony-safety-nets"],
    localFocus:
      "Precision window invisible grills, clinic/hospital duct nets, and humane bird deterrent spikes in central Hubballi.",
    nearbyLocalities: ["Vidyanagar", "Keshwapur", "Station Road", "Dajiban Peth"],
  },
  {
    citySlug: "hubballi",
    slug: "shirur-park",
    name: "Shirur Park",
    pinCode: "580021",
    zoneLabel: "Hubballi (Hubli) Residential Enclave",
    headline: "Safety Nets & Invisible Grills in Shirur Park, Hubballi",
    metaDescription:
      "Balcony safety nets, cat & pet protection nets, and SS 316 invisible grills in Shirur Park, Hubballi (Hubli).",
    intro: [
      "Shirur Park is a sought-after residential area adjacent to Vidyanagar in Hubballi, known for family apartments, calm internal roads, and leafy surroundings.",
      "Families in Shirur Park commonly request children protection invisible grills, pet safety nets for balconies, and ceiling pulley cloth hangers to maximize compact utility balconies.",
    ],
    propertyTypes: ["Family apartments", "Builder floors", "Independent bungalows"],
    recommendedServices: ["children-protection-invisible-grills", "pet-safety-nets", "balcony-safety-nets", "cloth-hangers"],
    localFocus:
      "Child-safe spacing invisible grills, pet enclosure netting, and space-saving balcony installations.",
    nearbyLocalities: ["Vidyanagar", "Vikas Nagar", "Rajendra Nagar", "Lingaraj Nagar"],
  },
  {
    citySlug: "hubballi",
    slug: "unkal",
    name: "Unkal",
    pinCode: "580031",
    zoneLabel: "Unkal Lake & Unkal Cross Belt, Hubballi",
    headline: "Safety Nets & Invisible Grills in Unkal, Hubballi",
    metaDescription:
      "Invisible grills, balcony safety nets, anti-bird nets & mosquito mesh in Unkal & Unkal Cross, Hubballi (Hubli).",
    intro: [
      "Surrounding Unkal Lake and Unkal Cross along the Hubballi–Dharwad corridor, residential apartments and independent villas enjoy open breezes alongside lake-belt bird and insect activity.",
      "We install marine-grade SS 316 invisible grills that withstand damp lake breezes without rusting, along with anti-bird protection nets and pleated window mosquito mesh.",
    ],
    propertyTypes: ["Lake-view apartments", "Independent villas", "Gated residential layouts"],
    recommendedServices: ["stainless-steel-invisible-grills", "anti-bird-protection-nets", "mosquito-mesh-installation", "balcony-safety-nets"],
    localFocus:
      "Rust-proof SS 316 balcony invisible grills, mosquito mesh, and anti-bird netting around Unkal and Unkal Cross.",
    nearbyLocalities: ["Vidyanagar", "Bairidevarkoppa", "Navanagar", "Sattur"],
  },
  {
    citySlug: "hubballi",
    slug: "navanagar",
    name: "Navanagar",
    pinCode: "580025",
    zoneLabel: "Hubballi – Dharwad BRTS Corridor",
    headline: "Safety Nets & Invisible Grills in Navanagar, Hubballi",
    metaDescription:
      "Balcony safety nets, invisible grills, monkey protection nets & duct area nets in Navanagar, Hubballi (Hubli).",
    intro: [
      "Navanagar is a well-planned residential and institutional hub situated between Hubballi and Dharwad near the APMC market and Cancer Hospital belt. Homes here include spacious plots, duplex residences, and modern apartment projects.",
      "Hiranya Enterprises serves Navanagar with custom balcony safety nets, SS 316 invisible grills, duct area nets, and commercial bird netting.",
    ],
    propertyTypes: ["Planned residential houses", "Apartments", "Institutional & hospital quarters"],
    recommendedServices: ["balcony-safety-nets", "invisible-grills", "duct-area-safety-nets", "pigeon-safety-nets"],
    localFocus:
      "Clean balcony protection, utility duct enclosures, and institutional building safety nets along the BRTS corridor.",
    nearbyLocalities: ["Amargol", "Rayapur", "Sattur", "Unkal"],
  },
  {
    citySlug: "hubballi",
    slug: "tarihal-industrial-area",
    name: "Tarihal Industrial Area",
    pinCode: "580026",
    zoneLabel: "Hubballi Industrial & Warehousing Belt",
    headline: "Warehouse Bird Nets & Industrial Safety Nets in Tarihal, Hubballi",
    metaDescription:
      "Industrial safety nets, warehouse bird protection nets & commercial building safety nets in Tarihal & Tarihal Industrial Area, Hubballi.",
    intro: [
      "Tarihal and Tarihal Industrial Area along Gokul Road host manufacturing units, packaging facilities, godowns, and logistics bays. Open truss ceilings and loading bays often suffer from pigeon and sparrow nesting that affects stored goods and cleanliness.",
      "Hiranya Enterprises supplies heavy-duty UV-stabilized warehouse bird protection nets, industrial safety nets, and nearby residential balcony nets around Tarihal.",
    ],
    propertyTypes: ["Warehouses & godowns", "Factory sheds", "Commercial logistics hubs"],
    recommendedServices: ["warehouse-bird-protection-nets", "industrial-safety-nets", "commercial-building-safety-nets", "bird-spikes-installation"],
    localFocus:
      "High-span warehouse bird netting, factory truss blocking, and heavy-duty safety barriers in Tarihal Industrial Area.",
    nearbyLocalities: ["Gokul Road", "Airport Road", "Gokul", "Gabbur"],
  },
  {
    citySlug: "hubballi",
    slug: "kusugal-road",
    name: "Kusugal Road",
    pinCode: "580023",
    zoneLabel: "East Hubballi Residential Expansion",
    headline: "Safety Nets & Invisible Grills on Kusugal Road, Hubballi",
    metaDescription:
      "Balcony invisible grills, safety nets, pigeon nets and cricket practice nets along Kusugal Road, Hubballi (Hubli).",
    intro: [
      "Kusugal Road has emerged as a major residential expansion corridor in East Hubballi, featuring newly handed-over apartment communities, plotted villa developments, and schools.",
      "New homeowners along Kusugal Road choose our balcony invisible grills, child safety nets, and pigeon netting to prepare flats prior to move-in.",
    ],
    propertyTypes: ["New apartment communities", "Villa layouts", "School & sports grounds"],
    recommendedServices: ["balcony-invisible-grills", "apartment-safety-nets", "pigeon-safety-nets", "cricket-practice-nets"],
    localFocus:
      "Move-in ready invisible grills, pigeon netting, and community play-area nets along Kusugal Road.",
    nearbyLocalities: ["Keshwapur", "Adarsh Nagar", "Mayuri Estate", "Gadag Road"],
  },
  {
    citySlug: "hubballi",
    slug: "rajendra-nagar",
    name: "Rajendra Nagar",
    pinCode: "580024",
    zoneLabel: "Hubballi Residential Zone",
    headline: "Safety Nets & Invisible Grills in Rajendra Nagar, Hubballi",
    metaDescription:
      "Balcony safety nets, window invisible grills, pigeon nets and cloth hangers in Rajendra Nagar, Hubballi (Hubli).",
    intro: [
      "Rajendra Nagar and adjoining Lingaraj Nagar are well-connected family neighbourhoods in Hubballi with independent homes and apartment blocks. Open balconies, utility corners, and staircases benefit from discreet protective netting and steel cables.",
      "Our local Hubballi crew offers site measurement in Rajendra Nagar for customized invisible grills, balcony nets, and ceiling cloth hangers.",
    ],
    propertyTypes: ["Family apartments", "Independent houses", "Duplex balconies"],
    recommendedServices: ["balcony-safety-nets", "window-invisible-grills", "pigeon-safety-nets", "cloth-hangers"],
    localFocus:
      "Everyday family balcony safety, pigeon deterrence, and compact utility drying solutions.",
    nearbyLocalities: ["Lingaraj Nagar", "Shirur Park", "Vikas Nagar", "Kalyan Nagar"],
  },

  // ---------------- DHARWAD ----------------
  {
    citySlug: "dharwad",
    slug: "saptapur",
    name: "Saptapur",
    pinCode: "580001",
    zoneLabel: "Prime Central Dharwad",
    headline: "Safety Nets & Invisible Grills in Saptapur, Dharwad",
    metaDescription:
      "Balcony safety nets, SS 316 invisible grills, pigeon nets & monkey protection nets in Saptapur, Dharwad 580001. Book a site inspection.",
    intro: [
      "Saptapur (PIN 580001) is one of Dharwad's most established residential localities, blending heritage independent homes, green avenues, and contemporary mid-rise apartments near Karnatak College and Jubilee Circle.",
      "Because Saptapur's leafy canopy brings both pleasant shade and active birds and monkeys, Hiranya Enterprises provides reinforced monkey protection nets, invisible window grills, and clean balcony safety nets tailored to local architecture.",
    ],
    propertyTypes: ["Independent homes & bungalows", "Mid-rise apartments", "Student residences"],
    recommendedServices: ["balcony-safety-nets", "invisible-grills", "monkey-protection-nets", "pigeon-safety-nets"],
    localFocus:
      "Tree-cover monkey & bird protection alongside clean balcony invisible grills in central Saptapur.",
    nearbyLocalities: ["Malamaddi", "Saraswatpur", "Jubilee Circle", "University Road"],
  },
  {
    citySlug: "dharwad",
    slug: "malmaddi",
    name: "Malmaddi",
    pinCode: "580007",
    zoneLabel: "Dharwad Residential & Academic Belt",
    headline: "Safety Nets & Invisible Grills in Malmaddi, Dharwad",
    metaDescription:
      "Balcony safety nets, window invisible grills, hostel safety nets & pigeon nets in Malmaddi, Dharwad 580007.",
    intro: [
      "Malmaddi is a major residential and educational neighbourhood in Dharwad spanning family apartments, coaching centres, schools, and railway-adjacent homes.",
      "We install child-friendly balcony nets, vertical or horizontal invisible grills, pleated mosquito mesh, and staircase safety nets across Malmaddi with careful attention to wall strength.",
    ],
    propertyTypes: ["Apartments", "Student hostels", "Independent residences", "Schools"],
    recommendedServices: ["balcony-safety-nets", "window-invisible-grills", "staircase-safety-nets", "pigeon-safety-nets"],
    localFocus:
      "Residential and hostel balcony safety, mosquito mesh, and staircase gap protection in Malmaddi.",
    nearbyLocalities: ["Saptapur", "Kalyan Nagar", "Court Circle", "Station Road"],
  },
  {
    citySlug: "dharwad",
    slug: "vidyagiri",
    name: "Vidyagiri",
    pinCode: "580004",
    zoneLabel: "Dharwad Educational & Hostel Hub",
    headline: "Safety Nets & Invisible Grills in Vidyagiri, Dharwad",
    metaDescription:
      "Hostel safety nets, apartment balcony nets, staircase nets & invisible grills in Vidyagiri, Dharwad. Request a site inspection.",
    intro: [
      "Vidyagiri is widely known in Dharwad for JSS campuses, student hostels, faculty quarters, and modern apartment blocks along the PB Road stretch.",
      "Educational managements and apartment owners in Vidyagiri rely on durable building safety nets, staircase nets, window invisible grills, and pigeon control mesh to maintain safe, hygienic multi-floor premises.",
    ],
    propertyTypes: ["Student hostels & PG buildings", "College campuses", "Residential apartments"],
    recommendedServices: ["apartment-safety-nets", "staircase-safety-nets", "window-invisible-grills", "commercial-building-safety-nets"],
    localFocus:
      "Multi-floor student accommodation safety netting, corridor protection, and pigeon control across Vidyagiri.",
    nearbyLocalities: ["Gandhinagar", "Sattur", "Malmaddi", "Rajatgiri"],
  },
  {
    citySlug: "dharwad",
    slug: "kalyan-nagar",
    name: "Kalyan Nagar",
    pinCode: "580007",
    zoneLabel: "Dharwad Modern Residential Layout",
    headline: "Safety Nets & Invisible Grills in Kalyan Nagar, Dharwad",
    metaDescription:
      "SS 316 invisible grills, balcony safety nets, pet protection nets & pigeon nets in Kalyan Nagar, Dharwad.",
    intro: [
      "Kalyan Nagar in Dharwad comprises clean residential streets, modern multi-storey apartments, and independent family villas.",
      "Hiranya Enterprises provides bespoke invisible grill installations, cat/dog balcony safety nets, and transparent pigeon nets designed to match modern balcony elevations in Kalyan Nagar.",
    ],
    propertyTypes: ["Modern flats", "Independent villas", "Gated residential blocks"],
    recommendedServices: ["invisible-grills", "balcony-safety-nets", "pet-safety-nets", "pigeon-safety-nets"],
    localFocus:
      "Modern apartment balcony invisible grills, pet enclosures, and unobtrusive pigeon mesh.",
    nearbyLocalities: ["Malmaddi", "Tejaswi Nagar", "Yalakki Shettar Colony", "Rajatgiri"],
  },
  {
    citySlug: "dharwad",
    slug: "saraswatpur",
    name: "Saraswatpur",
    pinCode: "580002",
    zoneLabel: "Dharwad Heritage Residential Belt",
    headline: "Safety Nets & Invisible Grills in Saraswatpur, Dharwad",
    metaDescription:
      "Balcony safety nets, monkey protection nets, bird nets and window invisible grills in Saraswatpur, Dharwad.",
    intro: [
      "Saraswatpur is one of Dharwad's quietest heritage residential areas, characterized by mature trees, independent houses, and low-to-mid-rise apartment conversions.",
      "We help residents in Saraswatpur protect open verandas, terraces, and windows using UV-stabilized anti-bird and monkey protection nets alongside slim invisible grills.",
    ],
    propertyTypes: ["Independent houses", "Heritage bungalows", "Boutique apartments"],
    recommendedServices: ["monkey-protection-nets", "window-invisible-grills", "anti-bird-protection-nets", "mosquito-mesh-installation"],
    localFocus:
      "Discreet window invisible grills, veranda mosquito mesh, and monkey/bird netting suited to green neighbourhoods.",
    nearbyLocalities: ["Saptapur", "Narayanpur", "University Road", "Jubilee Circle"],
  },
  {
    citySlug: "dharwad",
    slug: "university-road",
    name: "University Road",
    pinCode: "580003",
    zoneLabel: "Karnatak University & Pavate Nagar Corridor, Dharwad",
    headline: "Safety Nets & Invisible Grills on University Road, Dharwad",
    metaDescription:
      "Campus safety nets, hostel balcony nets, monkey protection & invisible grills along University Road, Dharwad.",
    intro: [
      "University Road leading toward Karnatak University features academic blocks, research quarters, residential colonies, and greenery that sees frequent monkey and bird activity.",
      "Hiranya Enterprises installs heavy-duty monkey protection nets, hostel staircase and balcony safety nets, and SS 316 invisible window grills for residences and institutions along University Road.",
    ],
    propertyTypes: ["University quarters & hostels", "Residential homes", "Academic buildings"],
    recommendedServices: ["monkey-protection-nets", "commercial-building-safety-nets", "balcony-safety-nets", "invisible-grills"],
    localFocus:
      "Institutional safety netting, staff-quarter window grills, and reinforced monkey barriers.",
    nearbyLocalities: ["Saptapur", "Saraswatpur", "Kelageri", "Haliyal Road"],
  },
  {
    citySlug: "dharwad",
    slug: "sattur",
    name: "Sattur",
    pinCode: "580009",
    zoneLabel: "Sattur – SDM Hospital & Twin-City Corridor",
    headline: "Safety Nets & Invisible Grills in Sattur, Dharwad",
    metaDescription:
      "Apartment invisible grills, balcony safety nets, hospital building nets & pigeon nets in Sattur, Dharwad.",
    intro: [
      "Sattur sits along the busy Hubballi–Dharwad twin-city highway near SDM Medical College & Hospital, surrounded by multi-storey apartments, medical staff quarters, student hostels, and commercial buildings.",
      "We serve Sattur residential and institutional properties with hospital/hostel safety nets, balcony SS 316 invisible grills, and pigeon control netting.",
    ],
    propertyTypes: ["High-rise apartments", "Hospital & medical quarters", "Student hostels"],
    recommendedServices: ["apartment-invisible-grills", "balcony-safety-nets", "commercial-building-safety-nets", "pigeon-safety-nets"],
    localFocus:
      "High-rise twin-city apartment invisible grills, hospital shaft/duct nets, and pigeon barriers.",
    nearbyLocalities: ["Vidyagiri", "Navalur", "Navanagar", "Unkal"],
  },
  {
    citySlug: "dharwad",
    slug: "kelageri",
    name: "Kelageri",
    pinCode: "580008",
    zoneLabel: "West Dharwad Lake & Residential Belt",
    headline: "Safety Nets & Invisible Grills in Kelageri, Dharwad",
    metaDescription:
      "Mosquito mesh, anti-bird nets, balcony safety nets & invisible grills in Kelageri, Dharwad 580008.",
    intro: [
      "Situated near Kelageri Lake and agricultural university surroundings on the western edge of Dharwad, homes and residential layouts in Kelageri experience open breezes, insects near the water belt, and bird activity.",
      "Hiranya Enterprises fits weather-resistant SS 316 invisible grills, pleated window mosquito mesh, and UV-stabilized balcony safety nets for homes across Kelageri.",
    ],
    propertyTypes: ["Independent villas", "Residential plots & apartments", "Campus housing"],
    recommendedServices: ["mosquito-mesh-installation", "balcony-safety-nets", "invisible-grills", "anti-bird-protection-nets"],
    localFocus:
      "Mosquito mesh, moisture-resistant SS 316 grills, and outdoor bird protection near Kelageri Lake.",
    nearbyLocalities: ["University Road", "Haliyal Road", "Saptapur", "Narayanpur"],
  },

  // ---------------- BALLARI / BELLARY ----------------
  {
    citySlug: "ballari",
    slug: "gandhi-nagar",
    name: "Gandhi Nagar",
    pinCode: "583103",
    zoneLabel: "Prime Residential Ballari (Bellary)",
    headline: "Safety Nets & Invisible Grills in Gandhi Nagar, Ballari",
    metaDescription:
      "Balcony safety nets, SS 316 invisible grills, pigeon nets & children safety nets in Gandhi Nagar, Ballari (Bellary). Book a measurement visit.",
    intro: [
      "Gandhi Nagar is one of Ballari's premier residential neighbourhoods, featuring modern apartments, spacious family villas, clinics, and schools. Families here frequently upgrade balconies and wide windows with clean SS 316 invisible grills and UV-stabilized nets.",
      "Hiranya Enterprises visits Gandhi Nagar homes to measure openings accurately and recommend heat-tested netting and marine-grade steel cables suited to Ballari's dry summer heat and monsoon gusts.",
    ],
    propertyTypes: ["Residential apartments", "Family villas", "Independent houses & clinics"],
    recommendedServices: ["invisible-grills", "balcony-safety-nets", "pigeon-safety-nets", "children-safety-nets"],
    localFocus:
      "Heat-resistant SS 316 balcony invisible grills, children safety barriers, and clean pigeon control in Gandhi Nagar.",
    nearbyLocalities: ["Parvathi Nagar", "Patel Nagar", "Infantry Road", "Vidya Nagar"],
  },
  {
    citySlug: "ballari",
    slug: "cowl-bazaar",
    name: "Cowl Bazaar",
    pinCode: "583102",
    zoneLabel: "Central & Commercial Ballari (Bellary)",
    headline: "Safety Nets & Invisible Grills in Cowl Bazaar, Ballari",
    metaDescription:
      "Pigeon safety nets, balcony safety nets, bird spikes & invisible grills in Cowl Bazaar, Ballari (Bellary) 583102.",
    intro: [
      "Cowl Bazaar (PIN 583102) is a bustling residential and commercial district in Ballari with densely built apartments, upper-floor residences, shops, and market lanes where pigeons commonly nest on AC ledges, shafts, and balconies.",
      "Our Ballari technicians install fine UV-treated pigeon nets, stainless steel bird spikes, and custom balcony safety nets across Cowl Bazaar to keep utility areas clean and hygienic.",
    ],
    propertyTypes: ["Dense residential flats", "Commercial & shop buildings", "Family homes"],
    recommendedServices: ["pigeon-safety-nets", "bird-spikes-installation", "balcony-safety-nets", "window-invisible-grills"],
    localFocus:
      "Effective pigeon deterrence on balconies, AC units, and duct shafts alongside affordable family safety nets.",
    nearbyLocalities: ["Brucepet", "Royal Circle", "Millerpet", "Car Street"],
  },
  {
    citySlug: "ballari",
    slug: "patel-nagar",
    name: "Patel Nagar",
    pinCode: "583101",
    zoneLabel: "Central Ballari (Bellary)",
    headline: "Safety Nets & Invisible Grills in Patel Nagar, Ballari",
    metaDescription:
      "Balcony invisible grills, safety nets, bird protection & cloth hangers in Patel Nagar, Ballari (Bellary) 583101.",
    intro: [
      "Patel Nagar (PIN 583101) combines central Ballari apartments, commercial offices, medical centres, and independent houses around Infantry Road and Royal Circle.",
      "Hiranya Enterprises provides tidy invisible grills, balcony safety nets, and anti-bird netting across Patel Nagar with custom anchoring to concrete, granite, or metal railings.",
    ],
    propertyTypes: ["Central apartments", "Office complexes", "Independent houses"],
    recommendedServices: ["balcony-invisible-grills", "balcony-safety-nets", "anti-bird-protection-nets", "cloth-hangers"],
    localFocus:
      "Balcony invisible grills, clean window grilles, and pigeon control for central Ballari homes and offices.",
    nearbyLocalities: ["Gandhi Nagar", "Infantry Road", "Royal Circle", "Satyanarayanapet"],
  },
  {
    citySlug: "ballari",
    slug: "cantonment",
    name: "Cantonment",
    pinCode: "583104",
    zoneLabel: "Ballari (Bellary) Cantonment & Bungalow Belt",
    headline: "Safety Nets & Invisible Grills in Cantonment, Ballari",
    metaDescription:
      "Villa invisible grills, monkey & bird protection nets, mosquito mesh & balcony nets in Cantonment, Ballari (Bellary) 583104.",
    intro: [
      "The Cantonment area (PIN 583104) in Ballari is known for spacious bungalows, tree-lined compounds, institutional buildings, and modern apartments. Open verandas and shaded eaves often face bird roosting and insect intrusion.",
      "We supply discreet veranda and window invisible grills, custom mosquito mesh frames, and UV-stabilized bird and monkey nets tailored to Cantonment homes.",
    ],
    propertyTypes: ["Spacious bungalows", "Institutional quarters", "Modern apartments"],
    recommendedServices: ["invisible-grills", "mosquito-mesh-installation", "anti-bird-protection-nets", "monkey-protection-nets"],
    localFocus:
      "Bungalow veranda protection, pleated mosquito mesh, and discreet bird control in Cantonment.",
    nearbyLocalities: ["Infantry Road", "Parvathi Nagar", "Radio Park", "Raghavendra Colony"],
  },
  {
    citySlug: "ballari",
    slug: "parvathi-nagar",
    name: "Parvathi Nagar",
    pinCode: "583103",
    zoneLabel: "Ballari (Bellary) Residential Hub",
    headline: "Safety Nets & Invisible Grills in Parvathi Nagar, Ballari",
    metaDescription:
      "Apartment balcony safety nets, children protection invisible grills & pigeon nets in Parvathi Nagar, Ballari (Bellary).",
    intro: [
      "Parvathi Nagar is an active residential locality in Ballari with growing apartment complexes, coaching centres, and multi-storey family homes.",
      "Parents and apartment residents in Parvathi Nagar choose our children protection invisible grills, balcony safety nets, and duct area pigeon nets for clean everyday safety.",
    ],
    propertyTypes: ["Residential apartments", "Family homes", "Multi-storey flats"],
    recommendedServices: ["balcony-safety-nets", "children-protection-invisible-grills", "pigeon-safety-nets", "duct-area-safety-nets"],
    localFocus:
      "Apartment balcony protection, duct netting, and child-friendly window barriers in Parvathi Nagar.",
    nearbyLocalities: ["Gandhi Nagar", "Raghavendra Colony", "Shastri Nagar", "Vidya Nagar"],
  },
  {
    citySlug: "ballari",
    slug: "infantry-road",
    name: "Infantry Road",
    pinCode: "583104",
    zoneLabel: "Ballari Commercial & Residential Spine",
    headline: "Safety Nets & Invisible Grills on Infantry Road, Ballari",
    metaDescription:
      "Commercial building safety nets, invisible grills, bird spikes & pigeon nets on Infantry Road, Ballari (Bellary).",
    intro: [
      "Infantry Road connects central Ballari's residential blocks, educational campuses, hospitals, and retail buildings. Facade ledges and multi-storey balconies require durable bird control and neat safety barriers.",
      "Hiranya Enterprises installs commercial building safety nets, SS 304 bird spikes, and SS 316 balcony invisible grills along Infantry Road.",
    ],
    propertyTypes: ["Commercial complexes", "Residential flats", "Hospitals & schools"],
    recommendedServices: ["commercial-building-safety-nets", "invisible-grills", "bird-spikes-installation", "balcony-safety-nets"],
    localFocus:
      "Commercial facade pigeon deterrence and apartment balcony invisible grills along Infantry Road.",
    nearbyLocalities: ["Cantonment", "Patel Nagar", "Gandhi Nagar", "Radio Park"],
  },
  {
    citySlug: "ballari",
    slug: "industrial-estate",
    name: "Industrial Estate",
    pinCode: "583101",
    zoneLabel: "Ballari Industrial & APMC Market Belt",
    headline: "Warehouse Bird Nets & Industrial Safety Nets in Ballari Industrial Estate",
    metaDescription:
      "Heavy-duty warehouse bird protection nets, industrial safety nets & commercial netting in Ballari Industrial Estate & APMC Market Area.",
    intro: [
      "Ballari's Industrial Estate and APMC Market Area house grain godowns, steel fabrication units, commercial sheds, and storage bays where birds can contaminate inventory and damage machinery.",
      "We supply and rig wide-span UV-stabilized warehouse bird protection nets, industrial fall-arrest/debris nets, and commercial bay netting across Ballari's industrial belt.",
    ],
    propertyTypes: ["Warehouses & grain godowns", "APMC market sheds", "Industrial workshops"],
    recommendedServices: ["warehouse-bird-protection-nets", "industrial-safety-nets", "commercial-building-safety-nets", "parking-area-nets"],
    localFocus:
      "Large-span bird exclusion netting for APMC godowns, factory trusses, and industrial sheds in Ballari.",
    nearbyLocalities: ["APMC Market Area", "Bandimot", "Ananthapur Road", "Moka Road"],
  },
  {
    citySlug: "ballari",
    slug: "talur-road",
    name: "Talur Road",
    pinCode: "583103",
    zoneLabel: "Ballari Developing Residential Corridor",
    headline: "Safety Nets & Invisible Grills on Talur Road, Ballari",
    metaDescription:
      "Balcony safety nets, invisible grills, cricket nets & pigeon nets along Talur Road, Ballari (Bellary).",
    intro: [
      "Talur Road has seen steady growth in gated residential layouts, new apartments, and family homes across Ballari. New balconies and open terraces benefit early from protective netting and invisible grills before pigeon nesting begins.",
      "Hiranya Enterprises visits layouts along Talur Road, Havambhavi, and Sanganakal Road for custom measurement of invisible grills, safety nets, and terrace sports enclosures.",
    ],
    propertyTypes: ["New gated layouts", "Residential apartments", "Independent houses"],
    recommendedServices: ["balcony-safety-nets", "invisible-grills", "pigeon-safety-nets", "cricket-practice-nets"],
    localFocus:
      "New-home balcony invisible grills, pigeon barriers, and residential safety netting along Talur Road.",
    nearbyLocalities: ["Havambhavi", "Sanganakal Road", "Siddartha Nagar", "Vidya Nagar"],
  },
];

export function getCuratedLocality(
  citySlug: string,
  localitySlug: string
): LocalityProfile | undefined {
  return curatedLocalities.find(
    (l) => l.citySlug === citySlug && l.slug === localitySlug
  );
}

export function curatedLocalitiesForCity(citySlug: string): LocalityProfile[] {
  return curatedLocalities.filter((l) => l.citySlug === citySlug);
}
