import {
  Flame, Fuel, Recycle, Leaf, Sprout, FileText, BadgeIndianRupee,
  ClipboardList, Globe2, Wrench, Tractor, Building2, Factory,
  UtensilsCrossed, Wheat, Milk, Hotel, Landmark,
} from "lucide-react";

export const services = [
  { slug: "compressed-bio-gas", icon: Flame, title: "Compressed Bio Gas (CBG)",
    excerpt: "End-to-end advisory for CBG plants under the SATAT scheme — from feedstock assessment to commissioning.",
    body: "We guide developers through the full CBG lifecycle: feedstock mapping, technology selection, DPR preparation, OMC off-take agreements under SATAT, and commissioning support. Our team has structured plants processing agricultural residue, press mud, and municipal organic waste into pipeline-grade bio-methane." },
  { slug: "bio-cng", icon: Fuel, title: "Bio-CNG Plant Consultancy",
    excerpt: "Design, sizing, and upgradation consulting for Bio-CNG facilities and dispensing infrastructure.",
    body: "From raw biogas to 95%+ methane Bio-CNG, we advise on scrubbing technology (water, amine, membrane, PSA), compression, cascade storage, and dispensing. We help operators hit BIS 16087 specifications and connect with city gas distribution networks." },
  { slug: "waste-to-energy", icon: Recycle, title: "Waste to Energy",
    excerpt: "Feasibility and engineering advisory for converting municipal and industrial waste into clean energy.",
    body: "We evaluate calorific value, moisture, and segregation realities of Indian waste streams, then recommend the right pathway — anaerobic digestion, RDF, or hybrid. Our reports satisfy ULB tender requirements and CPCB norms." },
  { slug: "organic-waste-management", icon: Leaf, title: "Organic Waste Management",
    excerpt: "Decentralised and centralised organic waste solutions for cities, campuses, and food processors.",
    body: "We design segregation, collection, and processing systems that turn wet waste into biogas and digestate. Solutions scale from 500 kg/day campus units to 200+ TPD municipal plants, fully aligned with SWM Rules 2016." },
  { slug: "napier-grass", icon: Sprout, title: "Napier Grass Consultancy",
    excerpt: "Energy-crop cultivation planning to secure reliable, high-yield feedstock for biogas plants.",
    body: "Napier grass delivers dependable biomass where crop residue is seasonal. We advise on variety selection, land assessment, buy-back farming models, and harvest logistics to guarantee year-round feedstock security for your CBG plant." },
  { slug: "feasibility-reports", icon: FileText, title: "Plant Feasibility Reports",
    excerpt: "Bankable feasibility studies covering feedstock, technology, financials, and risk.",
    body: "Our feasibility reports are built to convince lenders and investors: verified feedstock catchment, mass-energy balance, capex/opex modelling, IRR sensitivity, and a clear risk register. Accepted by leading Indian banks and NBFCs." },
  { slug: "government-subsidy", icon: BadgeIndianRupee, title: "Government Subsidy Consulting",
    excerpt: "Navigate MNRE, SATAT, GOBARdhan, and state incentives to maximise project funding.",
    body: "We identify every applicable central and state incentive, prepare CFA applications, and manage documentation through disbursal. Clients have unlocked capital subsidies, VGF, and interest subvention across multiple schemes." },
  { slug: "project-reports", icon: ClipboardList, title: "Detailed Project Reports (DPR)",
    excerpt: "Investor-ready DPRs engineered for approvals, funding, and execution.",
    body: "A complete DPR package: technical design, PFD, equipment specifications, layout, financial model, implementation schedule, and statutory clearances roadmap — everything a sanctioning authority needs." },
  { slug: "carbon-credit", icon: Globe2, title: "Carbon Credit Consulting",
    excerpt: "Monetise emission reductions through Verra, Gold Standard, and India's carbon market.",
    body: "We handle methodology selection, baseline setting, MRV frameworks, and registry listing so your biogas project earns verified carbon credits — adding a durable revenue stream to plant economics." },
  { slug: "technical-consultancy", icon: Wrench, title: "Technical Consultancy",
    excerpt: "On-call engineering support for troubleshooting, optimisation, and capacity expansion.",
    body: "Existing plant underperforming? We audit digester health, gas yield, and process parameters, then deliver a corrective roadmap. We also plan brownfield expansions and technology retrofits." },
];

export const industries = [
  { icon: Tractor, title: "Agriculture", desc: "Crop residue, paddy straw, and press mud converted into revenue instead of stubble burning." },
  { icon: Building2, title: "Municipal Waste", desc: "Turnkey advisory for ULBs handling segregated wet waste at city scale." },
  { icon: Factory, title: "Industrial Waste", desc: "Process effluent and organic sludge valorised into energy and compliance." },
  { icon: UtensilsCrossed, title: "Food Processing", desc: "High-strength organic waste from plants transformed into on-site energy." },
  { icon: Wheat, title: "Sugar Mills", desc: "Press mud and spent wash monetised through integrated biogas systems." },
  { icon: Milk, title: "Dairy Farms", desc: "Cattle dung to Bio-CNG and enriched organic manure under GOBARdhan." },
  { icon: Hotel, title: "Hotels & Resorts", desc: "Decentralised digesters that cut waste costs and carbon footprint." },
  { icon: Landmark, title: "Municipal Corporations", desc: "Bankable DPRs and PPP structuring for large civic energy projects." },
];

export const processSteps = [
  { n: "01", title: "Feedstock & Site Assessment", desc: "We map available biomass, test samples, and validate catchment viability before anything is committed." },
  { n: "02", title: "Feasibility & DPR", desc: "Mass-energy balance, technology selection, and a bankable financial model tuned to your project." },
  { n: "03", title: "Approvals & Subsidy", desc: "We manage statutory clearances and unlock every eligible central and state incentive." },
  { n: "04", title: "Execution Support", desc: "Vendor evaluation, EPC oversight, and commissioning guidance through to first gas." },
  { n: "05", title: "Optimise & Monetise", desc: "Post-commissioning tuning, carbon credit listing, and long-term performance advisory." },
];

export const benefits = [
  { stat: "120+", label: "Projects advised across India" },
  { stat: "₹1,800 Cr", label: "Investment enabled" },
  { stat: "45", label: "SATAT off-take agreements structured" },
  { stat: "15+", label: "Years of renewable energy expertise" },
];

export const testimonials = [
  { quote: "Their feasibility report was the reason our lender sanctioned the term loan without a single follow-up query. Precise, honest, and deeply technical.", name: "Rajesh Menon", role: "Managing Director, GreenFuel Agro" },
  { quote: "We came in with straw and a hope. They left us with a commissioned CBG plant and a SATAT agreement. Genuine end-to-end partners.", name: "Priya Deshmukh", role: "Founder, Sahyadri Bioenergy" },
  { quote: "The carbon credit stream they set up now covers a meaningful share of our opex. That expertise is rare in this sector.", name: "Anil Kumar", role: "CEO, Deccan Waste Solutions" },
];

export type ProjectSection = { heading: string; body: string };
export type Project = {
  slug: string;
  title: string;
  location: string;
  tag: string;
  img: string;
  summary: string;
  year: string;
  client: string;
  stats: { label: string; value: string }[];
  challenge: string;
  approach: string;
  outcome: string;
  gallery?: string[];
};

export const projects: Project[] = [
  {
    slug: "punjab-straw-cbg",
    title: "12 TPD Paddy Straw CBG Plant",
    location: "Sangrur, Punjab",
    tag: "Compressed Bio Gas",
    img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&q=80",
    summary: "A straw-fed CBG plant supplying pipeline-grade bio-methane under a SATAT off-take, displacing large-scale stubble burning.",
    year: "2023",
    client: "GreenFuel Agro Pvt. Ltd.",
    stats: [
      { label: "CBG output", value: "12 TPD" },
      { label: "Feedstock", value: "Paddy straw" },
      { label: "Investment", value: "₹42 Cr" },
      { label: "Commissioning", value: "18 months" },
    ],
    challenge:
      "Punjab burns millions of tonnes of paddy straw each season, choking the region's air. Our client held land and ambition but needed to prove that straw — a notoriously difficult, silica-heavy, low-density feedstock — could reliably feed a bankable CBG plant. Lenders were sceptical of feedstock availability across a full year and of the straw handling economics.",
    approach:
      "We ran a season-long feedstock catchment study across a 25 km radius, mapping straw volumes, baling capacity, and farmer buy-in. From there we structured a straw aggregation model with local balers, selected a digester technology proven on high-fibre biomass, and built a mass-energy balance that lenders could stress-test. We prepared the full DPR, secured the SATAT off-take agreement with the oil marketing company, and unlocked the applicable central capital subsidy.",
    outcome:
      "The plant commissioned in 18 months and now delivers 12 tonnes per day of pipeline-grade CBG under a guaranteed SATAT off-take. It diverts tens of thousands of tonnes of straw from open burning annually, returns bio-manure to participating farms, and reached its designed output within the first operating season. The lender sanctioned the term loan on the strength of the feasibility report alone.",
    gallery: [
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    ],
  },
  {
    slug: "maharashtra-pressmud",
    title: "Sugar Mill Press Mud Bio-CNG",
    location: "Kolhapur, Maharashtra",
    tag: "Bio-CNG",
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80",
    summary: "Integrated press-mud digester delivering Bio-CNG for the mill's fleet, with digestate returned as bio-fertiliser.",
    year: "2023",
    client: "Sahyadri Bioenergy",
    stats: [
      { label: "Bio-CNG output", value: "8 TPD" },
      { label: "Feedstock", value: "Press mud + spent wash" },
      { label: "Methane purity", value: "95%+" },
      { label: "Payback", value: "~4.5 years" },
    ],
    challenge:
      "A sugar mill was paying to dispose of press mud and spent wash while separately spending on fossil fuel for its vehicle fleet and boilers. The by-products were an environmental liability rather than an asset, and the mill lacked in-house expertise to evaluate anaerobic digestion at scale.",
    approach:
      "We characterised both waste streams, modelled co-digestion yields, and sized an integrated plant that fit within the mill's existing footprint and off-season schedule. We specified water-scrubbing upgradation to reach BIS 16087 Bio-CNG specifications, designed a cascade storage and dispensing setup for the mill's fleet, and structured the digestate as a saleable bio-fertiliser to add a second revenue line.",
    outcome:
      "The mill now produces around 8 tonnes per day of Bio-CNG at over 95% methane, fuelling its own fleet and cutting fossil fuel spend. Press mud disposal costs turned into an energy asset, digestate is sold back to cane farmers, and the project is on track for a payback of roughly four and a half years.",
    gallery: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80",
    ],
  },
  {
    slug: "gujarat-municipal-w2e",
    title: "200 TPD Municipal Waste to Energy",
    location: "Rajkot, Gujarat",
    tag: "Waste to Energy",
    img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&q=80",
    summary: "City-scale wet-waste plant structured as a PPP, converting segregated organic waste into gas and compost.",
    year: "2022",
    client: "Rajkot Municipal Corporation (PPP)",
    stats: [
      { label: "Waste processed", value: "200 TPD" },
      { label: "Model", value: "PPP / DBFOT" },
      { label: "Outputs", value: "CBG + compost" },
      { label: "CPCB", value: "Fully compliant" },
    ],
    challenge:
      "The municipal corporation needed to process 200 tonnes per day of segregated wet waste, but Indian municipal waste is variable, contaminated, and seasonal. The project had to be bankable enough to attract a private operator while satisfying CPCB norms and surviving public procurement scrutiny.",
    approach:
      "We built a bankable DPR that accounted for real-world segregation and moisture, structured the project as a public-private partnership with clear risk allocation, and designed an anaerobic digestion plant with a compost line for the reject stream. We supported the tender process, evaluated bidders, and mapped the statutory clearance roadmap.",
    outcome:
      "The plant processes 200 TPD of the city's wet waste, producing CBG and compost while meeting CPCB norms. The PPP structure attracted a credible operator, and the corporation converted a growing disposal liability into a self-sustaining civic energy asset.",
    gallery: [
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&q=80",
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80",
    ],
  },
  {
    slug: "tn-napier-farm",
    title: "Napier Grass Feedstock Programme",
    location: "Erode, Tamil Nadu",
    tag: "Napier Grass",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
    summary: "A 400-acre contract-farming model securing year-round energy-crop feedstock for a regional biogas cluster.",
    year: "2024",
    client: "Deccan Waste Solutions",
    stats: [
      { label: "Land under crop", value: "400 acres" },
      { label: "Crop", value: "Napier grass" },
      { label: "Harvests", value: "5-6 / year" },
      { label: "Supply", value: "Year-round" },
    ],
    challenge:
      "A regional biogas cluster relied on seasonal crop residue and ran short of feedstock for months at a time, forcing plants to operate below capacity. The client needed a dependable, high-yield biomass source that did not compete with food crops or collapse in the off-season.",
    approach:
      "We assessed land, soil, and water availability, selected high-yield Napier grass varieties suited to the region, and designed a contract-farming buy-back model that gave farmers a guaranteed offtake and price. We planned harvest logistics and staggered planting so biomass arrives continuously rather than in a single glut.",
    outcome:
      "Four hundred acres now supply the cluster with year-round energy-crop feedstock across five to six harvests annually. Plants run closer to designed capacity, farmers gain a stable income line, and the cluster's feedstock risk is materially reduced.",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80",
    ],
  },
  {
    slug: "up-dairy-gobardhan",
    title: "Dairy Cluster GOBARdhan Project",
    location: "Mathura, Uttar Pradesh",
    tag: "Organic Waste",
    img: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1200&q=80",
    summary: "Cattle-dung Bio-CNG plant serving a dairy cluster, with enriched organic manure sold back to farmers.",
    year: "2024",
    client: "Braj Dairy Cooperative",
    stats: [
      { label: "Feedstock", value: "Cattle dung" },
      { label: "Scheme", value: "GOBARdhan" },
      { label: "Model", value: "Cluster pooling" },
      { label: "Co-product", value: "Enriched manure" },
    ],
    challenge:
      "Individual dairy farms produced too little dung to justify a standalone plant, and untreated dung was polluting local water sources. The cooperative wanted a GOBARdhan-aligned solution that pooled feedstock across farms into a single viable facility.",
    approach:
      "We designed a cluster model that aggregates dung from multiple farms, sized a Bio-CNG plant to the pooled volume, and structured collection logistics. We prepared the GOBARdhan documentation, unlocked the applicable scheme support, and set up the enriched organic manure as a farmer-facing product.",
    outcome:
      "The cluster plant converts cattle dung into Bio-CNG and enriched manure, giving farms a clean disposal route, a fuel source, and a soil-improving co-product. Pooling made the economics work where no single farm could have justified a plant.",
    gallery: [
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    ],
  },
  {
    slug: "karnataka-food-processing",
    title: "Food Processing Effluent Digester",
    location: "Hubli, Karnataka",
    tag: "Industrial Waste",
    img: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&q=80",
    summary: "On-site anaerobic digestion turning high-strength process waste into captive energy and compliance.",
    year: "2022",
    client: "Confidential (food processor)",
    stats: [
      { label: "Waste type", value: "High-strength effluent" },
      { label: "Solution", value: "On-site digester" },
      { label: "Benefit", value: "Captive energy" },
      { label: "Compliance", value: "Achieved" },
    ],
    challenge:
      "A food processing plant generated high-strength organic effluent that was expensive to treat and created a standing compliance risk. Energy costs were rising, and the two problems were being managed separately at significant cost.",
    approach:
      "We tested the effluent's organic load, confirmed its suitability for anaerobic digestion, and designed an on-site digester sized to the plant's daily waste. The system was integrated so that the biogas produced offsets the plant's own energy demand, turning a treatment cost into an energy saving.",
    outcome:
      "The processor now treats its own effluent on-site, generates captive energy from the biogas, and has removed a persistent compliance headache. Waste handling and energy — previously two separate cost centres — were solved with a single system.",
    gallery: [
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80",
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&q=80",
    ],
  },
];

export const faqs = [
  { q: "What is Compressed Bio Gas (CBG) and how is it different from Bio-CNG?", a: "CBG is purified biogas compressed to pipeline-grade methane (over 90%), produced under India's SATAT scheme for sale to oil marketing companies. Bio-CNG is the same purified, compressed product used as an automotive and industrial fuel. In practice the terms overlap; the distinction is mostly about the end market and off-take route." },
  { q: "How much feedstock do I need to run a viable CBG plant?", a: "It depends on feedstock type and moisture, but a common starting point is a plant processing 50 to 100 tonnes per day of biomass, yielding a few tonnes of CBG daily. We run a precise mass-energy balance during feasibility so your plant is sized to real, verified feedstock availability." },
  { q: "What government subsidies are available for biogas projects?", a: "Central schemes include MNRE's Waste to Energy Programme, SATAT off-take support, and GOBARdhan, alongside various state capital subsidies, VGF, and interest subvention. We identify every incentive you qualify for and manage the applications end to end." },
  { q: "Can I earn carbon credits from a biogas plant?", a: "Yes. Biogas projects displace fossil fuels and avoid methane emissions, making them strong candidates for verified carbon credits under Verra or Gold Standard. We handle methodology, MRV, and registry listing so it becomes a real revenue line." },
  { q: "How long does it take to commission a CBG plant?", a: "From feasibility to first gas typically runs 12 to 24 months, depending on approvals, financing, and construction scale. A clean DPR and proactive subsidy work, both areas we lead, meaningfully shorten the timeline." },
  { q: "Do you provide support after the plant is commissioned?", a: "Yes. We offer ongoing technical consultancy covering process optimisation, yield troubleshooting, capacity expansion, and carbon credit monetisation, so your plant performs at its designed potential for years." },
];

export type PostSection = { heading: string; body: string[] };
export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  img: string;
  excerpt: string;
  readTime: string;
  author: string;
  intro: string;
  sections: PostSection[];
  takeaway: string;
};

export const posts: Post[] = [
  {
    slug: "satat-scheme-explained",
    title: "The SATAT Scheme Explained: A Developer's Guide to CBG Off-Take",
    date: "2025-01-14",
    category: "Policy",
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80",
    excerpt: "How the SATAT framework guarantees a market for your Compressed Bio Gas, and what developers must get right to secure an off-take agreement.",
    readTime: "6 min read",
    author: "CBG Consultant",
    intro:
      "For most people building a Compressed Bio Gas plant in India, the single biggest question is not how to make the gas — it is who will buy it. SATAT is the answer the government designed, and understanding it properly is the difference between a bankable project and a stranded one.",
    sections: [
      {
        heading: "What SATAT actually is",
        body: [
          "SATAT stands for Sustainable Alternative Towards Affordable Transportation. It is an initiative under which India's oil marketing companies commit to purchasing Compressed Bio Gas from producers and selling it through their retail fuel networks.",
          "The core promise is a guaranteed buyer at a defined price for a defined period. For a plant developer, that off-take certainty is what makes a project financeable: lenders want to see a committed revenue stream before they sanction a term loan, and SATAT provides exactly that.",
        ],
      },
      {
        heading: "Why the off-take agreement matters so much",
        body: [
          "A CBG plant is a capital-heavy asset. Without a firm buyer, a bank sees an unhedged commodity risk and prices the loan accordingly, or declines it. With a SATAT off-take agreement in hand, the revenue side of the model becomes predictable, and the whole financing conversation changes.",
          "This is why we treat securing the off-take agreement as a core deliverable, not an afterthought. The feasibility study, the plant sizing, and the financial model are all built around the terms of that agreement.",
        ],
      },
      {
        heading: "What developers must get right",
        body: [
          "First, feedstock. The off-take assumes you can actually produce the committed volume, consistently, for years. A feedstock catchment study that survives scrutiny is non-negotiable.",
          "Second, gas quality. CBG sold under SATAT must meet the required specifications for methane purity and contaminants. Your upgradation technology has to be specified to hit that standard reliably.",
          "Third, logistics. Getting the gas from plant to the oil marketing company's network is part of the economics. Cascade storage, transport, and dispensing all need to be designed in from the start, not bolted on later.",
        ],
      },
    ],
    takeaway:
      "SATAT turns CBG from a speculative product into a bankable one, but only if the feedstock, gas quality, and logistics behind the off-take commitment are genuinely solid. Get those right and the financing follows.",
  },
  {
    slug: "napier-grass-feedstock-security",
    title: "Why Napier Grass Is the Feedstock Security Play for Indian Biogas",
    date: "2025-01-06",
    category: "Feedstock",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
    excerpt: "Seasonal crop residue leaves plants hungry for months. Energy-crop cultivation changes the math on year-round supply.",
    readTime: "5 min read",
    author: "CBG Consultant",
    intro:
      "The quiet killer of biogas plant economics in India is not technology — it is feedstock that shows up for three months and vanishes for the rest of the year. Napier grass is increasingly how serious developers solve that problem.",
    sections: [
      {
        heading: "The seasonality problem",
        body: [
          "Crop residue is cheap and abundant, but only right after harvest. For the months in between, a plant built to run on residue alone sits underfed, operating below its designed capacity and bleeding the returns the financial model promised.",
          "A plant that runs at 60% of capacity because it ran out of feedstock is a very different investment from the one that was underwritten. Feedstock seasonality is a financial risk, not just an operational inconvenience.",
        ],
      },
      {
        heading: "Why Napier grass fits",
        body: [
          "Napier grass is a fast-growing, high-yield energy crop that can be harvested multiple times a year. Unlike seasonal residue, it can be planted in staggered cycles so biomass arrives continuously.",
          "It grows on land that may not suit food crops, and with the right variety selection and agronomy it delivers dependable tonnage per acre. That predictability is exactly what a biogas plant's mass-energy balance needs.",
        ],
      },
      {
        heading: "Making the farming model work",
        body: [
          "The crop is only half the answer. The other half is a contract-farming or buy-back model that gives farmers a guaranteed price and offtake, so they plant with confidence and the plant secures its supply.",
          "Harvest logistics matter too. Staggered planting, harvest scheduling, and transport all have to be designed so biomass flows in steadily rather than arriving as one unmanageable glut.",
        ],
      },
    ],
    takeaway:
      "Napier grass does not replace crop residue — it complements it, filling the off-season gap that quietly wrecks plant economics. Paired with a fair farming model, it turns feedstock from a risk into a controllable input.",
  },
  {
    slug: "carbon-credits-biogas",
    title: "Turning Methane into Money: Carbon Credits for Biogas Plants",
    date: "2024-12-20",
    category: "Carbon",
    img: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&q=80",
    excerpt: "A practical walkthrough of methodology, MRV, and registry listing to add a durable carbon revenue stream to plant economics.",
    readTime: "7 min read",
    author: "CBG Consultant",
    intro:
      "A biogas plant does two climate-positive things at once: it avoids methane emissions from rotting waste, and it displaces fossil fuel. Both can be turned into verified carbon credits — a revenue line most developers leave on the table.",
    sections: [
      {
        heading: "Why biogas is a strong carbon project",
        body: [
          "Methane is a far more potent greenhouse gas than carbon dioxide over the near term. Capturing it before it escapes, and burning cleaner fuel instead of diesel or coal, produces genuine, measurable emission reductions.",
          "That combination makes biogas plants strong candidates under the major voluntary carbon standards. The environmental benefit is real and, crucially, quantifiable — which is what a carbon registry requires.",
        ],
      },
      {
        heading: "Methodology and baseline",
        body: [
          "Every carbon project starts with choosing an approved methodology and establishing a baseline: what emissions would have happened without your plant. This is the reference point against which your reductions are measured.",
          "Getting the methodology and baseline right is technical work, and errors here undermine the whole credit stream. It pays to set this up carefully from the beginning rather than retrofitting it later.",
        ],
      },
      {
        heading: "MRV and registry listing",
        body: [
          "MRV — monitoring, reporting, and verification — is the ongoing discipline of proving your reductions are real. It requires data systems and periodic third-party verification.",
          "Once verified, the credits are listed on a registry such as Verra or Gold Standard and can be sold. Done well, this becomes a durable revenue stream that meaningfully improves plant economics year after year.",
        ],
      },
    ],
    takeaway:
      "Carbon credits are not a gimmick bolted onto a biogas plant — they are a legitimate second revenue line rooted in the plant's real climate impact. The value is in setting up the methodology and MRV properly so the credits hold up to verification.",
  },
  {
    slug: "waste-to-energy-india-reality",
    title: "Waste to Energy in India: Separating the Hype from the Engineering",
    date: "2024-12-08",
    category: "Technology",
    img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&q=80",
    excerpt: "Indian waste is wet, mixed, and seasonal. Here is how to choose a pathway that survives contact with reality.",
    readTime: "6 min read",
    author: "CBG Consultant",
    intro:
      "Waste to energy sounds simple until you meet actual Indian municipal waste: wet, mixed, contaminated, and different from one city to the next. The pathway that works is the one chosen for the waste you really have, not the waste on a brochure.",
    sections: [
      {
        heading: "Know your waste before your technology",
        body: [
          "The single most common mistake is selecting a technology first and forcing the waste to fit it. Indian waste has high moisture and inconsistent segregation, which rules out or complicates approaches that assume dry, sorted feedstock.",
          "Before any technology decision, the calorific value, moisture content, and segregation reality of the specific waste stream have to be measured. That data drives everything downstream.",
        ],
      },
      {
        heading: "Matching pathway to feedstock",
        body: [
          "For high-moisture organic waste, anaerobic digestion into biogas is usually the sound path. For drier, mixed streams, refuse-derived fuel or a hybrid approach may fit better.",
          "There is no single right answer — only the right answer for a given waste profile. A feasibility study that honestly characterises the waste is what separates a plant that runs from one that stalls.",
        ],
      },
      {
        heading: "Designing for compliance and reality",
        body: [
          "Whatever the pathway, the plant has to meet CPCB norms and survive the messiness of real-world operation: contamination, seasonal swings, and variable volumes.",
          "Designing in that resilience from the start — rather than assuming ideal inputs — is what keeps a waste-to-energy project viable years after commissioning.",
        ],
      },
    ],
    takeaway:
      "Waste to energy in India works when the engineering starts from the waste, not the technology. Measure the feedstock honestly, match the pathway to it, and design for real-world conditions — that is the whole game.",
  },
];
