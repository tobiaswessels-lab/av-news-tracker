// ── Trucking & Bus Company Logos ──
const truckingLogoSVGs = {
    daimler: `<svg viewBox="0 0 200 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="18" font-weight="800" fill="#00CFFF" letter-spacing="1">DAIMLER TRUCK</text></svg>`,

    traton: `<svg viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Arial Black,Arial,sans-serif" font-size="20" font-weight="900" fill="#66B2FF" letter-spacing="1.5">TRATON</text></svg>`,

    paccar: `<svg viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="20" font-weight="800" fill="#C8102E" letter-spacing="1">PACCAR</text></svg>`,

    tata: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="18" font-weight="700" fill="#486AAE" letter-spacing="0.5">TATA</text><text x="52" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="18" font-weight="400" fill="#486AAE" letter-spacing="0.5">Motors</text></svg>`,

    volvo: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="15" r="10" fill="none" stroke="#FFFFFF" stroke-width="2"/><line x1="4" y1="15" x2="24" y2="15" stroke="#FFFFFF" stroke-width="1.5"/><path d="M9 10 L19 10" stroke="#FFFFFF" stroke-width="1.5"/><text x="30" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="17" font-weight="700" fill="#FFFFFF" letter-spacing="1">VOLVO</text></svg>`
};

// ── Trucking & Bus Companies with VERIFIED news ──
const truckingCompanies = [
    {
        id: "daimler",
        name: "Daimler Truck",
        color: "#00ADEF",
        news: [
            {
                date: "2026-10-08",
                title: "Daimler Truck accelerates, but leaves EVs on the sidelines",
                body: "Daimler Truck's Q3 sales jumped 26%, driven by a rebound in the North American market. An encouraging recovery for the German manufacturer, which nevertheless contrasts with a 28% drop in electric...",
                category: "tech",
                tags: ["Daimler","Truck","accelerates"],
                url: "https://www.marketscreener.com/news/daimler-truck-accelerates-but-leaves-evs-on-the-sidelines-ce785ddfdb8bf52d"
            },
            {
                date: "2026-10-02",
                title: "Daimler Truck maps what it takes to scale electric trucks",
                body: "Daimler Truck says Europe needs megawatt chargers, hydrogen stations built for trucks and CO2 tolls to scale e-trucks. Dachser details its grid limits.",
                category: "tech",
                tags: ["Daimler","Truck","maps"],
                url: "https://www.freightwaves.com/news/daimler-truck-scale-electric-trucks-europe"
            },
            {
                date: "2026-09-30",
                title: "Daimler Truck’s bet on owning the entire autonomous truck system",
                body: "Daimler Truck CEO Karin Rådström says owning the truck, the sensor integration and Torc's virtual driver sets it apart ahead of driver-out runs this year",
                category: "safety",
                tags: ["Daimler","Trucks","owning"],
                url: "https://www.freightwaves.com/news/daimler-truck-torc-autonomous-system"
            },
            {
                date: "2026-09-16",
                title: "Karin Rådström is steering Daimler Truck in a new direction as the world’s biggest truckmaker faces a growing challenge from China",
                body: "Chinese rivals are gaining ground as Europe’s shift to electric trucks accelerates.",
                category: "tech",
                tags: ["Karin","Rdstrm","steering"],
                url: "https://fortune.com/2026/09/16/karin-radstrom-daimler-truck-worlds-biggest-truckmaker-growing-challenge-china/"
            },
            {
                date: "2026-03-04",
                title: "Torc Robotics takes autonomous trucks into Michigan’s snow and ice",
                body: "Torc Robotics is taking autonomous trucks into Michigan’s snow and ice for the first time. The Daimler Truck subsidiary expands public-road testing with its latest Freightliner Cascadia AV 3.0 chassis near Ann Arbor, moving beyond Sun Belt corridors on the path to 2027 commercialization.",
                category: "launch",
                tags: ["Torc","Robotics","takes"],
                url: "https://www.freightwaves.com/news/torc-robotics-michigan-snow-ice-autonomous-trucks"
            },
            {
                date: "2026-03-12",
                title: "Mercedes-Benz Trucks Expands eActros 600 Electric Portfolio",
                body: "Mercedes-Benz Trucks announced an expanded portfolio of battery-electric trucks based on the eActros 600 platform, adding new configurations for distribution, construction, and long-haul applications across Europe.",
                category: "tech",
                tags: ["eActros 600", "Electric", "Portfolio"],
                url: "https://www.daimlertruck.com/en/newsroom/pressrelease/mercedes-benz-trucks-expands-portfolio-of-battery-electric-trucks-based-on-the-eactros-600-53071802"
            },
            {
                date: "2026-02-18",
                title: "Daimler Truck Reveals Autonomous EV Tech Demo Truck at ACT Expo",
                body: "Daimler Truck introduced a battery-electric autonomous Freightliner eCascadia technology demonstrator equipped with Torc Robotics' Level 4 autonomous driving software and sensor technology, combining electric and autonomous capabilities.",
                category: "tech",
                tags: ["eCascadia", "Autonomous EV", "Demo"],
                url: "https://www.actexpo.com/announcement/daimler-truck-reveals-autonomous-ev-tech-demo-truck/"
            },
            {
                date: "2025-10-15",
                title: "Daimler Delivers 5th-Gen Autonomous Freightliner Cascadia to Torc",
                body: "Daimler Truck North America delivered its latest autonomous-ready Fifth Generation Freightliner Cascadia trucks to Torc Robotics for testing on routes in New Mexico, Texas, and Arizona, with a new lane between Laredo and Dallas.",
                category: "launch",
                tags: ["5th-Gen Cascadia", "Torc", "Autonomous"],
                url: "https://northamerica.daimlertruck.com/news-stories/2025/autonomous-driving-daimler-truck-delivers-latest-iteration-of-autonomous-ready-truck-platform-to-torc"
            },
            {
                date: "2025-07-01",
                title: "Daimler, NextEra, and BlackRock to Build U.S. Truck Charging Network",
                body: "Daimler Truck North America, NextEra Energy Resources, and BlackRock Renewable Power announced plans to build a network of public charging sites on critical freight routes along the east and west coasts and in Texas by 2026.",
                category: "partnership",
                tags: ["Charging", "BlackRock", "NextEra"],
                url: "https://www.daimlertruck.com/en/newsroom/pressrelease/daimler-truck-north-america-nextera-energy-resources-and-blackrock-renewable-power-announce-plans-to-accelerate-public-charging-infrastructure-for-commercial-vehicles-across-the-us-51874160"
            },
            {
                date: "2025-03-10",
                title: "Daimler Truck Sustains Class 8 Market Dominance Despite Weak Demand",
                body: "Daimler Truck maintained its position as the leading Class 8 truck manufacturer in North America despite a challenging demand environment, with its Freightliner brand continuing to lead retail market share.",
                category: "funding",
                tags: ["Market Leader", "Class 8", "Freightliner"],
                url: "https://www.truckingdive.com/news/daimler-truck-q42025-earnings/814714/"
            }
        ]
    },
    {
        id: "traton",
        name: "TRATON",
        color: "#003366",
        news: [
            {
                date: "2026-10-05",
                title: "EU rejects €26 million state aid to MAN truck manufacturer",
                body: "Read more about EU rejects €26 million state aid to MAN truck manufacturer on Devdiscourse",
                category: "tech",
                tags: ["rejects","million","state"],
                url: "https://www.devdiscourse.com/article/international/3987143-eu-rejects-26-million-state-aid-to-man-truck-manufacturer"
            },
            {
                date: "2026-10-05",
                title: "Ames PD recovers 77-year-old man, truck from pond near El Patio",
                body: "The body of Ames resident Zondai Muyengwa, 77, was pulled from a pond near Perfect Games on Sunday after his truck was found fully submerged.",
                category: "tech",
                tags: ["Ames","recovers","77yearold"],
                url: "https://www.amestrib.com/story/news/accident/2026/10/05/investigation-underway-after-police-pull-ames-man-truck-from-pond/92101618007/"
            },
            {
                date: "2026-10-01",
                title: "PlusAI targets year-end close on $800M Texas Ventures SPAC",
                body: "PlusAI expects its $800M Texas Ventures SPAC to close by year-end, bringing up to $300M as it targets a 2027 launch of driverless trucks with TRATON.",
                category: "launch",
                tags: ["PlusAI","targets","yearend"],
                url: "https://www.freightwaves.com/news/plusai-texas-ventures-spac-close"
            },
            {
                date: "2026-09-14",
                title: "Jefferies Sticks to Its Hold Rating for TRATON SE (8TRA)",
                body: "Jefferies analyst Michael Aspinall maintained a Hold rating on TRATON SE today and set a price target of €35.00. According to TipRanks, Aspinall...",
                category: "tech",
                tags: ["Jefferies","Sticks","Hold"],
                url: "https://markets.businessinsider.com/news/stocks/jefferies-sticks-to-its-hold-rating-for-traton-se-8tra-1036545109"
            },
            {
                date: "2026-08-11",
                title: "Poland to build 45 heavy recovery vehicles for Sweden on Scania chassis",
                body: "What new recovery vehicle can do",
                category: "tech",
                tags: ["Poland","build","heavy"],
                url: "https://www.europesays.com/3187701/"
            },
            {
                date: "2026-07-25",
                title: "Man, 21, dies after horror crash between car and lorry in Moray as police launch probe",
                body: "The driver of a Renault Clio was killed in the collision with a Scania lorry in Aberlour.",
                category: "launch",
                tags: ["dies","horror","crash"],
                url: "https://www.dailyrecord.co.uk/news/scottish-news/man-21-dies-after-horror-37476240"
            },
            {
                date: "2026-07-06",
                title: "TRATON SE (8TRA) Receives a Hold from J.P. Morgan",
                body: "J.P. Morgan analyst Jose Asumendi maintained a Hold rating on TRATON SE today and set a price target of €30.00.4th of July Sale - 70% Off Unlock...",
                category: "tech",
                tags: ["TRATON","8TRA","Receives"],
                url: "https://markets.businessinsider.com/news/stocks/traton-se-8tra-receives-a-hold-from-j-p-morgan-1036301467"
            },
            {
                date: "2026-06-27",
                title: "Jefferies Sticks to Their Hold Rating for TRATON SE (8TRA)",
                body: "Jefferies analyst Michael Aspinall maintained a Hold rating on TRATON SE yesterday. The company’s shares closed yesterday at €31.94.TipRanks' Pr...",
                category: "tech",
                tags: ["Jefferies","Sticks","Their"],
                url: "https://markets.businessinsider.com/news/stocks/jefferies-sticks-to-their-hold-rating-for-traton-se-8tra-1036280855"
            },
            {
                date: "2026-05-25",
                title: "I happily pay 40% tax in Sweden and after 7 years here’s why I don’t want to return to India",
                body: "She moved to Sweden as a dependent spouse with no network, no Swedish language skills and no job. Seven years later, Chandrika is a Solution Architect at Scania and a mother of two raising her family in Stockholm.",
                category: "tech",
                tags: ["happily","Sweden","years"],
                url: "https://www.financialexpress.com/world-news/nri/i-happily-pay-40-tax-in-sweden-and-after-7-years-heres-why-i-dont-want-to-return-to-india/4247457/"
            },
            {
                date: "2026-04-29",
                title: "Truckmaker Traton sees increase in first quarter orders",
                body: "Volkswagen's truck unit Traton\non Wednesday reported an 18% rise in first-quarter\norders to 87,400 vehicles as demand in the United States\nrecovered.\nCEO Christian Levin cited an 80%...",
                category: "tech",
                tags: ["Truckmaker","Traton","sees"],
                url: "https://www.marketscreener.com/news/truckmaker-traton-sees-increase-in-first-quarter-orders-ce7f59d3dc8ff020"
            },
            {
                date: "2026-04-29",
                title: "Truckmaker Traton sees increase in first quarter orders",
                body: "Volkswagen's truck unit Traton on Wednesday reported an 18% rise in first-quarter orders to 87,400 vehicles as demand in the United States recovered. \nAdjusted operating profit fell by...",
                category: "funding",
                tags: ["Truckmaker","Traton","sees"],
                url: "https://www.marketscreener.com/news/truckmaker-traton-sees-increase-in-first-quarter-orders-ce7f59d3dd88f723"
            },
            {
                date: "2026-04-18",
                title: "Kepler Capital Keeps Their Sell Rating on TRATON SE (8TRA)",
                body: "In a report released on April 16, Michael Raab from Kepler Capital maintained a Sell rating on TRATON SE, with a price target of €25.00. The co...",
                category: "tech",
                tags: ["Kepler","Capital","Keeps"],
                url: "https://markets.businessinsider.com/news/stocks/kepler-capital-keeps-their-sell-rating-on-traton-se-8tra-1036035127"
            },
            {
                date: "2026-04-17",
                title: "Scania Commercial Vehicles opens corporate office in Bengaluru",
                body: "Narasapura Regional Product Centre continues to operate with full capabilities as Swedish firm strengthens customer support and talent pool in India",
                category: "launch",
                tags: ["Scania","Commercial","Vehicles"],
                url: "https://www.thehindubusinessline.com/companies/scania-commercial-vehicles-opens-corporate-office-in-bengaluru/article70874663.ece"
            },
            {
                date: "2026-04-13",
                title: "Traton truck deliveries fall 6% in first quarter as US weakness persists",
                body: "German truck manufacturer Traton reported a 6% drop ​in vehicle sales for the first quarter of ‌2026 on Monday, driven by a 21% decline in its U.S.-based International Motors brand.",
                category: "tech",
                tags: ["Traton","truck","deliveries"],
                url: "https://www.reuters.com/business/traton-vehicle-sales-fall-6-first-quarter-2026-04-13/"
            },
            {
                date: "2026-04-12",
                title: "Kepler Capital Remains a Sell on TRATON SE (8TRA)",
                body: "In a report released on April 10, Michael Raab from Kepler Capital maintained a Sell rating on TRATON SE, with a price target of €27.00. The co...",
                category: "tech",
                tags: ["Kepler","Capital","Remains"],
                url: "https://markets.businessinsider.com/news/stocks/kepler-capital-remains-a-sell-on-traton-se-8tra-1036013355"
            },
            {
                date: "2026-04-10",
                title: "J.P. Morgan Reaffirms Their Hold Rating on TRATON SE (8TRA)",
                body: "In a report released yesterday, Jose Asumendi from J.P. Morgan maintained a Hold rating on TRATON SE, with a price target of €30.00.Easter Sale ...",
                category: "tech",
                tags: ["Morgan","Reaffirms","Their"],
                url: "https://markets.businessinsider.com/news/stocks/j-p-morgan-reaffirms-their-hold-rating-on-traton-se-8tra-1036009993"
            },
            {
                date: "2026-03-31",
                title: "The TRATON GROUP and Applied Intuition Announce TRATON ONE OS, a Unified Software Platform for Improved Fleet Uptime Across TRATON's Four Global Brands",
                body: "MUNICH and SUNNYVALE, Calif., April 1, 2026 /PRNewswire/ -- The TRATON GROUP and Applied Intuition, Inc., the leading physical AI company, today announced TRATON ONE OS, a next-generation software-defined vehicle platform that will power all new vehicles across TRATON's four brands: Scania, MAN, International and Volkswagen Truck & Bus. Building on more than a year of co-development, the two companies are deploying a single unified platform that's at the forefront of innovation to deliver benefi",
                category: "launch",
                tags: ["TRATON","GROUP","Applied"],
                url: "https://www.manilatimes.net/2026/04/01/tmt-newswire/pr-newswire/the-traton-group-and-applied-intuition-announce-traton-one-os-a-unified-software-platform-for-improved-fleet-uptime-across-tratons-four-global-brands/2311932"
            },
            {
                date: "2026-03-31",
                title: "The TRATON GROUP and Applied Intuition Announce TRATON ONE OS, a Unified Software Platform for Improved Fleet Uptime Across TRATON's Four Global Brands",
                body: "/PRNewswire/ -- The TRATON GROUP and Applied Intuition, Inc., the leading physical AI company, today announced TRATON ONE OS, a next-generation...",
                category: "tech",
                tags: ["TRATON","GROUP","Applied"],
                url: "https://www.prnewswire.co.uk/news-releases/the-traton-group-and-applied-intuition-announce-traton-one-os-a-unified-software-platform-for-improved-fleet-uptime-across-tratons-four-global-brands-302729425.html"
            },
            {
                date: "2026-03-11",
                title: "TRATON SE (8TRA) Receives a Hold from Jefferies",
                body: "Jefferies analyst Michael Aspinall maintained a Hold rating on TRATON SE yesterday and set a price target of €33.00.Claim 70% Off TipRanks Premi...",
                category: "tech",
                tags: ["TRATON","8TRA","Receives"],
                url: "https://markets.businessinsider.com/news/stocks/traton-se-8tra-receives-a-hold-from-jefferies-1035917810"
            },
            {
                date: "2026-03-05",
                title: "TRATON GROUP Sees Robust Incoming Orders in Europe for 2025",
                body: "Despite a weak market environment with total unit sales of 305,500 vehicles (down 9% YoY), TRATON reported robust incoming orders in Europe and an 86% increase in all-electric vehicle sales to 3,230 units.",
                category: "funding",
                tags: ["305K Units", "EV +86%", "Europe Orders"],
                url: "https://traton.com/en/newsroom/press-releases/pm-traton-group-in-2025-with-robust-incoming-orders-in-europe.html"
            },
            {
                date: "2025-10-20",
                title: "MAN Lion's Coach E Wins 'Sustainable Bus of the Year 2026' Award",
                body: "MAN's all-electric Lion's Coach E became the first European manufacturer's electric coach to win the 'Sustainable Bus of the Year' award, validating TRATON's push into zero-emission passenger transport.",
                category: "tech",
                tags: ["MAN", "Electric Coach", "Award"],
                url: "https://traton.com/en/newsroom/press-releases/traton-group-records-total-unit-sales-of-around-vehicles-in-a-weak-market-environment.html"
            },
            {
                date: "2025-07-01",
                title: "TRATON Launches Group-Wide R&D Organization with 9,000 Engineers",
                body: "TRATON's new Group-wide research and development function started operations, consolidating 9,000 R&D employees from Scania, MAN, International, and Volkswagen Truck & Bus into a unified organization.",
                category: "expansion",
                tags: ["R&D Merge", "9000 Engineers", "Scania+MAN"],
                url: "https://traton.com/en/newsroom/press-releases/traton-group-writes-a-new-chapter-in-the-companys-history-with-the-joint-group-research-and-development-organization.html"
            },
            {
                date: "2025-06-15",
                title: "MAN Starts Series Production of Electric Heavy-Duty Trucks in Munich",
                body: "MAN began series production of battery-electric heavy-duty trucks at its original Munich plant, with both electric and diesel trucks produced on the same line in a fully integrated mixed production process.",
                category: "launch",
                tags: ["MAN", "Munich", "EV Production"],
                url: "https://traton.com/en/newsroom/press-releases/traton-group-records-total-unit-sales-of-around-vehicles-in-a-weak-market-environment.html"
            },
            {
                date: "2025-04-10",
                title: "TRATON and Plus Expand Autonomous Truck Partnership Globally",
                body: "TRATON GROUP and PlusAI expanded their global partnership to accelerate autonomous truck commercialization, including fleet trials in Texas, NVIDIA-powered Level 4 development, and driverless safety maneuver validation.",
                category: "partnership",
                tags: ["PlusAI", "L4 Autonomy", "Global"],
                url: "https://traton.com/en/newsroom/press-releases/traton-group-and-plusai-expand-global-partnership-to-accelerate-autonomous-truck-on-highway-commercialization.html"
            }
        ]
    },
    {
        id: "paccar",
        name: "PACCAR",
        color: "#C8102E",
        news: [
            {
                date: "2026-12-29",
                title: "Two Hurt In SUV And Logging Truck Crash On Highway 10",
                body: "Two hurt in Highway 10 logging truck crash in Morrison County: an SUV and a Peterbilt collided at 1st Street Monday at noon.",
                category: "safety",
                tags: ["Hurt","Logging","Truck"],
                url: "https://kdhlradio.com/ixp/67/p/morrison-county-crash-injures-two/"
            },
            {
                date: "2026-12-16",
                title: "Dana, PACCAR form axle joint venture for Kenworth, Peterbilt",
                body: "Dana will own 51% of a joint venture with PACCAR to build axles and drivelines for Kenworth and Peterbilt trucks in Escobedo, Mexico, starting mid-2027.",
                category: "partnership",
                tags: ["Dana","PACCAR","form"],
                url: "https://www.freightwaves.com/news/dana-paccar-axle-joint-venture"
            },
            {
                date: "2026-12-15",
                title: "Jasper man killed in early morning crash with tractor-trailer in Winston County",
                body: "Rick Holiday, 48, of Jasper, died Monday after his Hyundai Tucson collided with a Kenworth tractor-trailer in Winston County at 5:40 a.m.",
                category: "safety",
                tags: ["Jasper","killed","early"],
                url: "https://www.al.com/news/2026/12/jasper-man-killed-in-early-morning-crash-with-tractor-trailer-in-winston-county.html"
            },
            {
                date: "2026-12-04",
                title: "Unifor welcomes project to build sleeper trucks at PACCAR's Sainte-Thérèse plant",
                body: "SAINTE-THÉRÈSE, QC, Dec. 4, 2026 /CNW/ -- Unifor Quebec welcomes today's announcement of a project that will allow PACCAR's Sainte-Thérèse plant to",
                category: "tech",
                tags: ["Unifor","welcomes","project"],
                url: "https://www.brantfordexpositor.ca/press-releases/pr-newswire/unifor-welcomes-project-to-build-sleeper-trucks-at-paccars-sainte-therese-plant/"
            },
            {
                date: "2026-12-04",
                title: "Unifor welcomes project to build sleeper trucks at PACCAR's Sainte-Thérèse plant",
                body: "SAINTE-THÉRÈSE, QC, Dec. 4, 2026 /CNW/ -- Unifor Quebec welcomes today's announcement of a project that will allow PACCAR's Sainte-Thérèse plant to",
                category: "tech",
                tags: ["Unifor","welcomes","project"],
                url: "https://www.nugget.ca/press-releases/pr-newswire/unifor-welcomes-project-to-build-sleeper-trucks-at-paccars-sainte-therese-plant/"
            },
            {
                date: "2026-12-04",
                title: "Unifor welcomes project to build sleeper trucks at PACCAR's Sainte-Thérèse plant",
                body: "SAINTE-THÉRÈSE, QC, Dec. 4, 2026 /CNW/ -- Unifor Quebec welcomes today's announcement of a project that will allow PACCAR's Sainte-Thérèse plant to",
                category: "tech",
                tags: ["Unifor","welcomes","project"],
                url: "https://lfpress.com/press-releases/pr-newswire/unifor-welcomes-project-to-build-sleeper-trucks-at-paccars-sainte-therese-plant/"
            },
            {
                date: "2026-11-19",
                title: "PACCAR recalls 6,185 trucks over radar braking fault",
                body: "PACCAR is recalling 6,185 new Kenworth and Peterbilt trucks whose radar can trigger braking for slow left-lane traffic. Owner letters go out Jan. 10, 2027.",
                category: "safety",
                tags: ["PACCAR","recalls","6185"],
                url: "https://www.freightwaves.com/news/paccar-kenworth-peterbilt-radar-braking-recall"
            },
            {
                date: "2026-11-10",
                title: "Public input meeting set for Kenworth sidewalk project",
                body: "Hickory and NCDOT will host a Nov. 18 open house for the Kenworth sidewalk project, offering residents details, discussion with staff, and accessibility support.",
                category: "tech",
                tags: ["Public","input","meeting"],
                url: "https://journalnow.com/news/community/article_b59503a5-b17e-546f-b26b-d80bf0155ca5.html"
            },
            {
                date: "2026-11-05",
                title: "Behind The Capitol Christmas Tree Is A Kenworth, Four Drivers, And A 2,000 Mile Haul Only Trucking Can Pull Off",
                body: "Every December a towering evergreen rises on the West Lawn of the U.S. Capitol and gets called the People's Tree, but before a child from its home state",
                category: "tech",
                tags: ["Behind","Capitol","Christmas"],
                url: "https://www.freightwaves.com/news/behind-the-capitol-christmas-tree-is-a-kenworth-four-drivers-and-a-2000-mile-haul-only-trucking-can-pull-off"
            },
            {
                date: "2026-11-04",
                title: "Overpass strike shuts Highway 99 southbound at Ladner Trunk Road",
                body: "A Kenworth tractor-trailer unit caused 'visible damage' and forced the shutdown of lanes on the highway and the overpass itself.",
                category: "tech",
                tags: ["Overpass","strike","shuts"],
                url: "https://theprovince.com/news/overpass-strike-shuts-highway-99-southbound-at-ladner-trunk-road/wcm/a88db467-00be-4e3d-985e-91d9ed183661"
            },
            {
                date: "2026-11-04",
                title: "Overpass strike shuts Highway 99 southbound at Ladner Trunk Road",
                body: "A Kenworth tractor-trailer unit caused 'visible damage' and forced the shutdown of lanes on the highway and the overpass itself.",
                category: "tech",
                tags: ["Overpass","strike","shuts"],
                url: "https://vancouversun.com/news/overpass-strike-shuts-highway-99-southbound-at-ladner-trunk-road"
            },
            {
                date: "2026-11-04",
                title: "Overpass strike shuts Highway 99 southbound at Ladner Trunk Road",
                body: "A Kenworth tractor-trailer unit caused 'visible damage' and forced the shutdown of lanes on the highway and the overpass itself.",
                category: "tech",
                tags: ["Overpass","strike","shuts"],
                url: "https://theprovince.com/news/overpass-strike-shuts-highway-99-southbound-at-ladner-trunk-road"
            },
            {
                date: "2026-10-20",
                title: "PACCAR builds a fleet app platform into Kenworth, Peterbilt",
                body: "PACCAR Connect brings factory touchscreens, remote diagnostics and Platform Science's app marketplace to Kenworth and Peterbilt trucks in early 2027.",
                category: "tech",
                tags: ["PACCAR","builds","fleet"],
                url: "https://www.freightwaves.com/news/paccar-connect-kenworth-peterbilt-launch"
            },
            {
                date: "2026-10-20",
                title: "Bernstein Keeps Their Buy Rating on Paccar (PCAR)",
                body: "In a report released today, from Bernstein maintained a Buy rating on Paccar, with a price target of $121.00. In addition to Bernstein, Paccar...",
                category: "tech",
                tags: ["Bernstein","Keeps","Their"],
                url: "https://markets.businessinsider.com/news/stocks/bernstein-keeps-their-buy-rating-on-paccar-pcar-1036642085"
            },
            {
                date: "2026-10-02",
                title: "Trump touts truck tariffs at Peterbilt plant in Texas",
                body: "President Donald Trump told Peterbilt workers in Denton on Thursday that tariffs and regulatory rollbacks are helping reverse years of heavy-truck manufacturing moving outside the U.S.",
                category: "regulation",
                tags: ["Trump","touts","truck"],
                url: "https://www.freightwaves.com/news/trump-touts-truck-tariffs-at-peterbilt-plant-in-texas"
            },
            {
                date: "2026-10-02",
                title: "Trump boasts about his mobility at rally: ‘I can go ramp, I can go stair’",
                body: "President Trump claimed that former President Biden ‘could never find the stairs’ during speech at the Peterbilt Motors Company plant in Denton, Texas",
                category: "tech",
                tags: ["Trump","boasts","mobility"],
                url: "https://www.independent.co.uk/news/world/americas/us-politics/trump-stair-ramp-obama-biden-mobility-b3060446.html"
            },
            {
                date: "2026-10-02",
                title: "Trump says tariffs bringing factories back to US",
                body: "US President Donald Trump credited his tariff policies with reviving American manufacturing and boosting exports during a visit to Texas. He highlighted job growth at Peterbilt and argued that regulatory rollbacks further lower truck production costs.",
                category: "expansion",
                tags: ["Trump","says","tariffs"],
                url: "https://www.devdiscourse.com/article/international/3985439-trump-says-tariffs-bringing-factories-back-to-us"
            },
            {
                date: "2026-09-01",
                title: "Greensboro NC crash leaves 4-year-old critically injured",
                body: "The driver of the Kenworth sustained a minor injury and did not go to the hospital.",
                category: "safety",
                tags: ["Greensboro","crash","leaves"],
                url: "https://greensboro.com/news/local/crime-courts/article_192e3f8a-35d8-4832-8c7d-025927299cb3.html"
            },
            {
                date: "2026-08-11",
                title: "CBP finds $1.17M in cocaine after inspecting bell pepper truck at Texas border",
                body: "A Kenworth hauling bell peppers drew additional scrutiny at a Texas border crossing, where CBP officers uncovered 16 packages of cocaine.",
                category: "tech",
                tags: ["finds","117M","cocaine"],
                url: "https://www.freightwaves.com/news/cbp-finds-1-17m-in-cocaine-after-inspecting-bell-pepper-truck-at-texas-border"
            },
            {
                date: "2026-08-06",
                title: "PACCAR recalls 5,919 trucks over electrical defect",
                body: "Oil in a fuse box triggered a PACCAR truck recall of 5,919 new Kenworths and Peterbilts. See which models, what can fail, and how to get the free fix.",
                category: "safety",
                tags: ["PACCAR","recalls","5919"],
                url: "https://www.freightwaves.com/news/paccar-truck-recall-electrical-defect"
            },
            {
                date: "2026-08-05",
                title: "PACCAR Stock: Is Wall Street Bullish or Bearish?",
                body: "Despite its strong outperformance over the past year, analysts remain moderately optimistic about PACCAR's future growth prospects.",
                category: "expansion",
                tags: ["PACCAR","Stock","Wall"],
                url: "https://www.barchart.com/story/news/3664112/paccar-stock-is-wall-street-bullish-or-bearish"
            },
            {
                date: "2026-07-29",
                title: "PACCAR Q2 profit climbs as class 8 truck demand firms",
                body: "PACCAR delivered fewer trucks in the second quarter and still earned more money. Constrained freight capacity, firmer rates, and an aging fleet explain the math.",
                category: "funding",
                tags: ["PACCAR","profit","climbs"],
                url: "https://www.freightwaves.com/news/paccar-class-8-truck-demand"
            },
            {
                date: "2026-07-28",
                title: "PACCAR (PCAR) Earnings Beat Q2 Estimates Despite Revenue Miss",
                body: "PACCAR (NASDAQ: PCAR) reported Q2 earnings of $1.43 per stock, beating consensus estimates, while quarterly sales reached $6.997 billion.",
                category: "funding",
                tags: ["PACCAR","PCAR","Earnings"],
                url: "https://www.benzinga.com/markets/earnings/26/07/60731847/paccar-pcar-earnings-beat-q2-estimates-despite-revenue-miss"
            },
            {
                date: "2026-07-28",
                title: "Paccar Rolls Out of Class 8 Downturn as Parts Provides Steady Growth",
                body: "Morningstar is an investment research company offering mutual fund, ETF, and stock analysis, ratings, and data, and portfolio tools. Discover actionable insights today.",
                category: "funding",
                tags: ["Paccar","Rolls","Class"],
                url: "https://www.morningstar.com/company-reports/1490790-paccar-rolls-out-of-class-8-downturn-as-parts-provides-steady-growth"
            },
            {
                date: "2026-07-27",
                title: "Harrisburg student’s mother files wrongful death lawsuit against father's employer",
                body: "COLUMBIA, Mo. (KMIZ) The mother of a Harrisburg student who was killed in a crash last month in Iowa has filed a lawsuit against the youth’s father’s employer. Robert Orton, 14, was killed on June 3 when a 2015 Kenworth truck driven by Michael Orton, 38, of Palmyra, Missouri, crossed tracks in front of a",
                category: "safety",
                tags: ["Harrisburg","students","mother"],
                url: "https://abc17news.com/news/boone/2026/07/27/harrisburg-students-mother-files-wrongful-death-lawsuit-against-fathers-employer/"
            },
            {
                date: "2026-07-09",
                title: "PACCAR Is Raising the DEF Limp-Mode Speed From 5 MPH to 25 MPH. It Is Part of the Biggest Rollback of Diesel Emissions Enforcement in Years.",
                body: "For any owner-operator who has ever been stranded on the shoulder of an interstate at 5 miles per hour because a sensor decided the diesel exhaust fluid",
                category: "tech",
                tags: ["PACCAR","Raising","LimpMode"],
                url: "https://www.freightwaves.com/news/paccar-is-raising-the-def-limp-mode-speed-from-5-mph-to-25-mph-it-is-part-of-the-biggest-rollback-of-diesel-emissions-enforcement-in-years"
            },
            {
                date: "2026-07-07",
                title: "Truist Financial Reaffirms Their Hold Rating on Paccar (PCAR)",
                body: "Truist Financial analyst Jamie Cook maintained a Hold rating on Paccar yesterday and set a price target of $131.00.4th of July Sale - 70% Off Un...",
                category: "tech",
                tags: ["Truist","Financial","Reaffirms"],
                url: "https://markets.businessinsider.com/news/stocks/truist-financial-reaffirms-their-hold-rating-on-paccar-pcar-1036302493"
            },
            {
                date: "2026-07-03",
                title: "What to Expect From PACCAR’s Q2 2026 Earnings Report",
                body: "PACCAR is scheduled to report its second-quarter results later this month, with analysts expecting a modest single-digit decline in earnings.",
                category: "funding",
                tags: ["What","Expect","PACCARs"],
                url: "https://www.barchart.com/story/news/3113950/what-to-expect-from-paccars-q2-2026-earnings-report"
            },
            {
                date: "2026-06-29",
                title: "Bernstein Sticks to Its Buy Rating for Paccar (PCAR)",
                body: "In a report released today, Chad Dillard from Bernstein maintained a Buy rating on Paccar, with a price target of $138.00.End of Quarter Sale - ...",
                category: "tech",
                tags: ["Bernstein","Sticks","Rating"],
                url: "https://markets.businessinsider.com/news/stocks/bernstein-sticks-to-its-buy-rating-for-paccar-pcar-1036281627"
            },
            {
                date: "2026-06-17",
                title: "Ashland woman seriously hurt in Boone County crash",
                body: "COLUMBIA, Mo. (KMIZ) A 38-year-old Ashland woman was seriously hurt in a crash, south of Ashland in Boone County, just after 3:30 p.m. Tuesday. According to a Missouri State Highway Patrol crash report, the crash happened on Highway 63, just north of Gilmore Lane. A 2025 Peterbilt 548, driven by a 25-year-old Columbia man, had",
                category: "safety",
                tags: ["Ashland","woman","seriously"],
                url: "https://abc17news.com/news/top-stories/2026/06/17/ashland-woman-seriously-hurt-in-boone-county-crash/"
            },
            {
                date: "2026-06-14",
                title: "Mack Vs Peterbilt: What's The Difference Between These Semi-Trucks?",
                body: "Mack trucks are primarily designed for jobs in the logging and trash collection industries, while Peterbilts are more geared towards long-haul cargo transport.",
                category: "partnership",
                tags: ["Mack","Peterbilt","Whats"],
                url: "https://www.slashgear.com/2191423/mack-vs-peterbilt-semi-truck-whats-the-difference-how-they-compare/"
            },
            {
                date: "2026-06-12",
                title: "Two taken to hospital after five-vehicle pileup in Boone County",
                body: "COLUMBIA, Mo. (KMIZ) A five-vehicle crash on Interstate 70 in Boone County caused traffic backups late Thursday. According to a Missouri State Highway Patrol crash report, the crash happened around 9:30 p.m. at the 121-mile marker in the westbound lanes. Four cars were stuck in traffic due to a lane closure when a 2026 Peterbilt",
                category: "safety",
                tags: ["taken","hospital","fivevehicle"],
                url: "https://abc17news.com/news/top-stories/2026/06/12/two-taken-to-hospital-after-five-vehicle-pileup-in-boone-county/"
            },
            {
                date: "2026-05-17",
                title: "Bank of America Securities Remains a Buy on Paccar (PCAR)",
                body: "Bank of America Securities analyst Michael Feniger maintained a Buy rating on Paccar on May 15. The company’s shares closed last Friday at $110....",
                category: "tech",
                tags: ["Bank","America","Securities"],
                url: "https://markets.businessinsider.com/news/stocks/bank-of-america-securities-remains-a-buy-on-paccar-pcar-1036166579"
            },
            {
                date: "2026-05-15",
                title: "Man seriously hurt in Boone County semi-truck crash",
                body: "COLUMBIA, Mo. (KMIZ) A 47-year-old Mountain View man was seriously hurt after a semi-truck crash in Boone County just before 6 p.m. Thursday. According to a crash report from the Missouri State Highway Patrol, the man was driving a 2007 Kenworth W900 on Route UU and Gillespie Bridge Road when he failed to navigate a",
                category: "safety",
                tags: ["seriously","hurt","Boone"],
                url: "https://abc17news.com/news/top-stories/2026/05/15/man-seriously-hurt-in-boone-county-semi-truck-crash/"
            },
            {
                date: "2026-05-07",
                title: "PACCAR Stock: Analyst Estimates & Ratings",
                body: "PACCAR has underperformed the broader market over the past year, yet Wall Street analysts maintain a moderately optimistic outlook about the stock’s prospects.",
                category: "tech",
                tags: ["PACCAR","Stock","Analyst"],
                url: "https://www.barchart.com/story/news/1771508/paccar-stock-analyst-estimates-ratings"
            },
            {
                date: "2026-04-28",
                title: "Paccar raises quarterly dividend to 35c per share from 33c",
                body: "Paccar’s (PCAR) board of directors approved an increase in the regular quarterly cash dividend from 33c per share to 35c per share. The dividend...",
                category: "funding",
                tags: ["Paccar","raises","quarterly"],
                url: "https://markets.businessinsider.com/news/stocks/paccar-raises-quarterly-dividend-to-35c-per-share-from-33c-1036075034"
            },
            {
                date: "2026-04-28",
                title: "PACCAR's revenue falls on tepid demand for new trucks",
                body: "April 28 - PACCAR posted a decline in first-quarter revenue on Tuesday, weighed by soft demand for new trucks as the industry struggles to emerge from a prolonged period of over-capacity.\n...",
                category: "funding",
                tags: ["PACCARs","revenue","falls"],
                url: "https://www.marketscreener.com/news/paccar-s-revenue-falls-on-tepid-demand-for-new-trucks-ce7f59d2dd8cf222"
            },
            {
                date: "2026-04-12",
                title: "Here's What to Expect From PACCAR’s Next Earnings Report",
                body: "PACCAR is set to release its first-quarter results later this month, with analysts projecting a double-digit decline in earnings.",
                category: "funding",
                tags: ["Heres","What","Expect"],
                url: "https://www.barchart.com/story/news/1262383/here-s-what-to-expect-from-paccars-next-earnings-report"
            },
            {
                date: "2026-04-11",
                title: "Two teens seriously injured in Montgomery County crash",
                body: "COLUMBIA, Mo. (KMIZ) Two teenagers were hurt Friday night after a crash on Interstate 70 in Montgomery County. According to a Missouri State Highway Patrol crash report, a 22-year-old man from Grandview, Missouri, was driving a 2022 Kenworth T680 eastbound on I-70 and merged into the left lane shortly after 4 p.m. The tractor-trailer's towed",
                category: "safety",
                tags: ["teens","seriously","injured"],
                url: "https://abc17news.com/news/montgomery/2026/04/11/two-teens-seriously-injured-in-montgomery-county-crash/"
            },
            {
                date: "2026-03-25",
                title: "Houtzdale woman killed in 2-vehicle crash in Clearfield County",
                body: "A 47-year-old Houtzdale woman was killed in a two-vehicle accident Wednesday in Clearfield County. According to state police, the victim was driving a 2005 Ford Escape south on Route 53, Crooked Sewer Road, about 1:57 p.m. when the vehicle crossed into the northbound lane of travel and struck a 2020 Peterbilt operated by a 39-year-old […]",
                category: "safety",
                tags: ["Houtzdale","woman","killed"],
                url: "https://www.altoonamirror.com/news/local-news/2026/03/houtzdale-woman-killed-in-2-vehicle-crash-in-clearfield-county/"
            },
            {
                date: "2026-03-15",
                title: "Decisiv, PACCAR, Isuzu, Hino and KPIT Launch the SRM Alliance",
                body: "Industry-wide initiative to collaborate on developing the next generation of service management technology",
                category: "partnership",
                tags: ["Decisiv","PACCAR","Isuzu"],
                url: "https://www.manilatimes.net/2026/03/16/tmt-newswire/globenewswire/decisiv-paccar-isuzu-hino-and-kpit-launch-the-srm-alliance/2300333"
            },
            {
                date: "2026-03-12",
                title: "St. Maries man dies in crash",
                body: "According to the Idaho State Police, the 65-year-old man was northbound in a 2025 Toyota Tacoma northbound when he failed to negotiate a curve and drove left of center. The vehicle struck a southbound 1990 Peterbilt semi-truck driven by a 48-year-old male from St. Regis, Mont.",
                category: "safety",
                tags: ["Maries","dies","crash"],
                url: "https://cdapress.com/news/2026/mar/12/st-maries-man-dies-in-crash/"
            },
            {
                date: "2026-01-28",
                title: "PACCAR Achieves Very Good Annual Revenues and Net Income",
                body: "PACCAR reported strong full-year 2025 results with Peterbilt and Kenworth brands winning a combined 30.3% share of the Class 8 truck retail market. The company targets 35% North American heavy-duty market share.",
                category: "funding",
                tags: ["30.3% Share", "Revenue", "Target 35%"],
                url: "https://www.paccar.com/news/current-news/2026/paccar-achieves-very-good-annual-revenues-and-net-income/"
            },
            {
                date: "2025-12-10",
                title: "Kenworth and Peterbilt Launch New Electric Trucks for North America",
                body: "Kenworth launched the T280E, T380E and T480E as its first conventional medium-duty BEVs, while Peterbilt debuted the 536EV, 537EV and 548EV models. Orders are open with production starting in 2026.",
                category: "tech",
                tags: ["BEV Trucks", "Medium-Duty", "2026 Production"],
                url: "https://www.electrive.com/2025/12/10/kenworth-and-peterbilt-launch-new-electric-trucks-for-north-america/"
            },
            {
                date: "2025-09-15",
                title: "PACCAR Drops Tariff Surcharges Thanks to U.S. Manufacturing Shift",
                body: "PACCAR eliminated tariff surcharges in 2026 after shifting production of Class 8 refuse trucks from Mexico to Denton, Texas, and medium-duty trucks from Quebec to Chillicothe, Ohio, gaining a pricing advantage.",
                category: "expansion",
                tags: ["Tariff-Free", "U.S. Manufacturing", "Pricing"],
                url: "https://www.truckingdive.com/news/pcccar-q4-2025-earnings-market-rebound/811481/"
            },
            {
                date: "2025-06-20",
                title: "DAF XD and XF Electric Win International Truck of the Year 2026",
                body: "PACCAR subsidiary DAF received the International Truck of the Year 2026 award for both the XD and XF Electric trucks, recognizing their contribution to zero-emission heavy transport in Europe.",
                category: "tech",
                tags: ["DAF", "Truck of Year", "Electric"],
                url: "https://www.truckinginfo.com/news/kenworth-and-peterbilt-announce-new-ev-truck-models"
            },
            {
                date: "2025-03-01",
                title: "PACCAR and Aurora Advance Autonomous Kenworth and Peterbilt Tractors",
                body: "PACCAR and Aurora continued development of autonomous Peterbilt 579 and Kenworth T680 trucks, with Aurora's Virtual Driver fully integrated into PACCAR's redundant chassis platform targeting commercial driverless launch.",
                category: "partnership",
                tags: ["Aurora", "Autonomous", "Peterbilt 579"],
                url: "https://www.freightwaves.com/news/paccar-taps-aurora-to-help-develop-autonomous-kenworth-peterbilt-tractors"
            }
        ]
    },
    {
        id: "tata",
        name: "Tata Motors",
        color: "#486AAE",
        news: [
            {
                date: "2026-12-22",
                title: "MoRTH overhauls bus-body rules; Tata Motors, Ashok Leyland gain greater oversight",
                body: "MoRTH overhauls bus-body rules, increasing OEM oversight, upgrading safety, and tying accreditation to vehicle registration.",
                category: "safety",
                tags: ["MoRTH","overhauls","busbody"],
                url: "https://www.thehindubusinessline.com/companies/morth-overhauls-bus-body-rules-tata-motors-ashok-leyland-gain-greater-oversight/article71835271.ece"
            },
            {
                date: "2026-12-01",
                title: "Tata Motors CV sales rise 18% to 42,028 units in November, exports jump 128%",
                body: "Tata Motors reported an 18% year-on-year increase in commercial vehicle sales to 42,028 units in November 2026, compared with 35,539 units a year earlier. International business volumes surged 128% to 6,362 units, while domestic sales rose 9%. HCV truck sales grew 19%, even as passenger carrier volumes declined 8%.",
                category: "launch",
                tags: ["Tata","Motors","sales"],
                url: "https://economictimes.indiatimes.com/industry/auto/auto-news/tata-motors-cv-sales-rise-18-to-42028-units-in-november-exports-jump-128/articleshow/136317427.cms"
            },
            {
                date: "2026-11-26",
                title: "Singur's 997 acres: Said Tata to Nano 20 years ago, will welcome Ashok Leyland now",
                body: "Singur was where then West Bengal CM Buddhadeb Bhattacharya's ambitious industrialisation drive unravelled in 2006, forcing Tata Motors to abandon its Nano factory. Two decades later, CM Suvendu Adhikari is looking to turn the same 997 acres in Singur into an industrial hub, starting with an Ashok Leyland truck-manufacturing factory.",
                category: "launch",
                tags: ["Singurs","acres","Said"],
                url: "https://www.indiatoday.in/india/story/west-bengal-news-suvendu-adhikari-singur-ashok-leyland-buddhadeb-bhattacharjee-and-ratan-tata-nandigram-itspc-3046644-2026-11-26"
            },
            {
                date: "2026-11-25",
                title: "Ashok Leyland may set up a truck plant in Singur, where Tata wanted to make Nano",
                body: "Ashok Leyland is likely to set up a new truck plant in Singur, West Bengal, where Tata Motors once started building a factory for the Nano, but couldn't finish.",
                category: "launch",
                tags: ["Ashok","Leyland","truck"],
                url: "https://www.hindustantimes.com/car-bike/ashok-leyland-may-set-up-a-truck-plant-in-singur-where-tata-wanted-to-make-nano-101795578933428.html"
            },
            {
                date: "2026-11-23",
                title: "With Ashok Leyland truck unit in Singur, BJP-led West Bengal says it's ready for business",
                body: "West Bengal News: Nearly 20 years after the Left Front's Tata Motors project collapsed in Singur amid Trinamool Congress-backed farmer protests, the BJP-led government is looking to bring industry back in the same town. CM Suvendu Adhikari said the Bengal government was negotiating to acquire 997 acres for an Ashok Leyland truck-manufacturing plant in Singur.",
                category: "tech",
                tags: ["Ashok","Leyland","truck"],
                url: "https://www.indiatoday.in/india/story/west-bengal-news-ashok-leyland-singur-suvendu-adhikari-sukanta-majumdar-tata-motors-lefy-front-itspc-3044879-2026-11-23"
            },
            {
                date: "2026-11-21",
                title: "Indore Car Fire: Container Truck Carrying Cars Hits High-Tension Line, 3 Tata Motors Cars Gutted | VIDEO",
                body: "Three Tata Motors cars were gutted after a container truck carrying vehicles from Haryana caught fire near President Hotel on Indore",
                category: "tech",
                tags: ["Indore","Fire","Container"],
                url: "https://www.freepressjournal.in/indore/indore-car-fire-container-truck-carrying-cars-hits-high-tension-line-3-tata-motors-cars-gutted-video"
            },
            {
                date: "2026-11-20",
                title: "45 Organizations Recognized by Arogya World as its 2026 Healthy Workplaces",
                body: "• Tata Motors Enters Hall of Fame • Companies from India, Malaysia, Singapore, Thailand, and Bangladesh participate Bengaluru, November 20, 2026 – Tata Motors was inducted today into Arogya World's Healthy Workplace Hall of Fame. Daimler Truck Innovation Center India,...",
                category: "tech",
                tags: ["Organizations","Recognized","Arogya"],
                url: "https://www.tribuneindia.com/news/business/45-organizations-recognized-by-arogya-world-as-its-2026-healthy-workplaces/"
            },
            {
                date: "2026-11-03",
                title: "Tata Motors, Iveco to explore bringing select European truck models to India through CKD route",
                body: "Tata Motors plans to bring select Iveco commercial vehicle models to India through local assembly while exploring opportunities to deploy its own products in overseas markets, alongside collaboration in batteries, components and vehicle technology",
                category: "partnership",
                tags: ["Tata","Motors","Iveco"],
                url: "https://www.moneycontrol.com/automobile/tata-motors-iveco-to-explore-bringing-select-european-truck-models-to-india-through-ckd-route-article-14067866.html"
            },
            {
                date: "2026-10-27",
                title: "Tata Motors, Amazon join forces to expand electric truck fleet in India",
                body: "‘I congratulate Tata Motors and Amazon on this significant collaboration to deploy 3,000 electric trucks across Amazon's transportation network in India,’ says heavy industries minister Kumaraswamy",
                category: "partnership",
                tags: ["Tata","Motors","Amazon"],
                url: "https://www.telegraphindia.com/business/tata-motors-amazon-join-forces-to-expand-electric-truck-fleet-in-india/cid/2186495"
            },
            {
                date: "2026-10-27",
                title: "Tata Motors partners with Amazon to deploy 3,000 electric trucks",
                body: "Tata Motors and Amazon to deploy 3,000 electric trucks in India. Largest EV truck deployment by an e-commerce company in the country. Plan includes electrifying the 2,800-km Delhi–Bengaluru–Chennai corridor. Initial rollout begins in Delhi during the festive season. Carrier partners will own and operate the vehicles supplied by Tata Motors.",
                category: "partnership",
                tags: ["Tata","Motors","partners"],
                url: "https://scanx.trade/stock-market-news/companies/amazon-tata-motors-partner-deploy-around-3-500-electric-trucks/54630093"
            },
            {
                date: "2026-10-27",
                title: "Tata Motors takes control of Iveco in €3.9 bn deal, eyes global truck market",
                body: "Tata Group’s second biggest acquisition will create the world’s fourth largest CV maker, with analysts betting on a JLR-style turnaround in trucks",
                category: "partnership",
                tags: ["Tata","Motors","takes"],
                url: "https://www.forbesindia.com/article/business/automobile/tata-motors-takes-control-of-iveco-in-e3-9-bn-deal-eyes-global-truck-market/2999867/1"
            },
            {
                date: "2026-10-24",
                title: "Tata Motors stands firm on ₹1,531-per-share Iveco bid as investor questions valuation: All you need to know",
                body: "Tata Motors has refused to raise its offer to buy Italian truck maker Iveco while investor who owns 3.8% of Iveco claims the price is too low. Tata Motors is expected to buy more than 80% of the company's shares by the deadline.",
                category: "funding",
                tags: ["Tata","Motors","stands"],
                url: "https://www.livemint.com/companies/tata-motors-stands-firm-on-1-531-per-share-iveco-bid-as-investor-questions-valuation-all-you-need-to-know-11792865438375.html"
            },
            {
                date: "2026-10-10",
                title: "Tata Motors raises Iveco takeover offer price to 14.40 euro per share",
                body: "NEW DELHI, Oct 10:  Tata Motors Ltd said it has increased the takeover offer price for Italian truck maker Iveco Group NV by 0.30 euro per share to 14.40 euro per share, citing delay in authorisation process. In 2025, Tata...",
                category: "funding",
                tags: ["Tata","Motors","raises"],
                url: "https://www.dailyexcelsior.com/tata-motors-raises-iveco-takeover-offer-price-to-14-40-euro-per-share/"
            },
            {
                date: "2026-10-01",
                title: "41% revenue growth, 30.8% ROCE: This Tata-backed smallcap could be a backdoor EV play",
                body: "What if India’s electric-bus opportunity has a backdoor play? One Tata Motors-backed bus-body maker grew revenue 41% in FY26, sold a record 9,328 buses and lifted operating margins to around 9%, while ROCE rose to 30.8%. Higher-tonnage buses, more capacity and electric-bus development could drive the next phase of growth, but heavy dependence on Tata Motors and a sharp fall in Q1 FY27 margins make volumes, mix and profitability key to watch.",
                category: "funding",
                tags: ["revenue","growth","ROCE"],
                url: "https://www.financialexpress.com/market/stock-insights/41-revenue-growth-30-8-roce-this-tata-backed-smallcap-could-be-a-backdoor-ev-play/4351859/"
            },
            {
                date: "2026-09-29",
                title: "Tata Motors CV arm acquires 26% stake in Hyderabad-based e-mobility company, stock in red",
                body: "Tata Motors has acquired a 26% stake in Mateshwari E-Smart Mobility for ₹2,60,000, making it an associate company. This investment aims to enhance Tata Motors' operations in electric bus tenders, reflecting a strategic expansion in the electric mobility sector.",
                category: "funding",
                tags: ["Tata","Motors","acquires"],
                url: "https://www.livemint.com/market/stock-market-news/ata-motors-cv-arm-acquires-26-stake-in-hyderabad-based-e-mobility-company-stock-in-red-check-details-11790667389617.html"
            },
            {
                date: "2026-09-29",
                title: "Tata Motors subsidiary acquires 26% stake in e-mobility company for Rs 2.6 lakh",
                body: "The investment will support Tata Motors’ electric bus operations and maintenance business in Telangana",
                category: "funding",
                tags: ["Tata","Motors","subsidiary"],
                url: "https://www.moneycontrol.com/automobile/tata-motors-subsidiary-acquires-26-stake-in-e-mobility-company-for-rs-2-6-lakh-article-14040790.html"
            },
            {
                date: "2026-09-13",
                title: "MSRTC to bolster Mumbai lifeline with 5,000 new ‘Lal Pari’ buses; tendering complete",
                body: "MSRTC completes tender for 5,000 new ‘Lal Pari’ buses to replace ageing fleet across Maharashtra, including Mumbai; Tata Motors lowest bidder; e-bus shift next.",
                category: "tech",
                tags: ["MSRTC","bolster","Mumbai"],
                url: "https://timesofindia.indiatimes.com/city/mumbai/msrtc-to-bolster-mumbai-lifeline-with-5000-new-lal-pari-buses-tendering-complete/articleshow/134215519.cms"
            },
            {
                date: "2026-09-10",
                title: "Indore Experts, Bus Operators Come Under One Roof For Better Service",
                body: "The summit will gather private bus operators, policymakers, transport experts, state transport undertakings (STUs), and tech leaders. Participating industry players include Tata Motors, EKA Mobility, Volvo-Eicher, Switch Mobility, Greencell Mobility, Rapido, Chalo Mobility, Amnex, IOCL, and SBI.",
                category: "tech",
                tags: ["Indore","Experts","Operators"],
                url: "https://www.freepressjournal.in/bhopal/indore-experts-bus-operators-come-under-one-roof-for-better-service"
            },
            {
                date: "2026-09-04",
                title: "Chinese truckmakers are charging ahead in India’s EV race. Indian rivals want the rules changed",
                body: "Chinese truckmakers Sany and Foton are gaining ground in India’s electric heavy truck market, helped by low import duties, prompting Tata Motors and other local players to seek a tariff rethink.",
                category: "tech",
                tags: ["Chinese","truckmakers","charging"],
                url: "https://www.livemint.com/auto-news/sany-foton-tata-motors-ashok-leyland-montra-electric-energy-in-motion-eim-electric-trucks-electric-truck-tractor-11788450603818.html"
            },
            {
                date: "2026-09-01",
                title: "Tata Motors CV sales rise 49% in August, beat estimates",
                body: "Total CV sales reached 44,411 units in August 2026, a 49% YoY increase. Performance beat market estimates of 38,800 units by a significant margin. International business surged 227% YoY to 7,792 units. Domestic sales grew 33% YoY to 36,619 units. HCV truck sales rose 42% while ILMCV trucks grew 20%.",
                category: "partnership",
                tags: ["Tata","Motors","sales"],
                url: "https://scanx.trade/stock-market-news/companies/tata-motors-commercial-vehicle-sales-rise-49-august-2026/49789677"
            },
            {
                date: "2026-08-17",
                title: "India’s truck market is defying the odds. 2 stocks to watch",
                body: "The quarterly results of Tata Motors and Ashok Leyland highlight strong commercial vehicle sales growth and profitability despite rising input costs and global economic challenges, signaling sector resilience.",
                category: "funding",
                tags: ["Indias","truck","market"],
                url: "https://www.financialexpress.com/market/stock-insights/indias-truck-market-is-defying-the-odds-2-stocks-to-watch/4319841/"
            },
            {
                date: "2026-08-14",
                title: "Mahindra looks to plug gaps in its commercial vehicle push",
                body: "Mahindra is using the merged SML Mahindra entity and two new truck engines to break into heavier commercial vehicle segments and challenge Tata Motors and Ashok Leyland. The company is targeting 20% CV market share within a decade while treading carefully on subsidised electric buses.",
                category: "launch",
                tags: ["Mahindra","looks","plug"],
                url: "https://www.livemint.com/companies/mahindra-looks-to-plug-gaps-in-its-commercial-vehicle-push-11786706958796.html"
            },
            {
                date: "2026-08-12",
                title: "Tata Motors beats West Asia blues as Q1 profit surges 83% to ₹2,556 crore",
                body: "Consolidated revenue jumped 19% to ₹20,667 crore as robust truck demand and market share gains helped the automaker offset rising input costs and a delayed $4.4-billion Iveco deal.",
                category: "funding",
                tags: ["Tata","Motors","beats"],
                url: "https://www.livemint.com/auto-news/tata-motors-beats-west-asia-blues-as-q1-profit-surges-commercial-vehicle-maker-11786543128668.html"
            },
            {
                date: "2026-08-10",
                title: "Maharashtra Showcases 55-Tonne Electric Trucks, Pushes Green Commercial Transport",
                body: "Maharashtra showcased Tata Motors’ battery-electric truck range from 7 to 55 tonnes, with Transport Minister Pratap Sarnaik calling it a step towards sustainable commercial transport. The trucks, developed by Indian engineers in Pune, offer up to around 350 km range and fast charging. The state said EV adoption could reduce emissions and operating costs.",
                category: "launch",
                tags: ["Maharashtra","Showcases","55Tonne"],
                url: "https://www.freepressjournal.in/mumbai/maharashtra-showcases-55-tonne-electric-trucks-pushes-green-commercial-transport"
            },
            {
                date: "2026-07-07",
                title: "E-bus efficiency drops by nearly 40% within 3 years",
                body: "as city continues its ambitious transition toward sustainable green urban mobility, the performance lifecycle of early-generation electric buses has come under close technical scrutiny. a section of the city’s eco-friendly fleet delivered by tata motors limited, consisting of 40 smart electric buses during the 2022-23 fiscal period, is currently experiencing nearly 40 per cent efficiency drop with in just three years of its operation, prompting calls for comprehensive engineering reviews. tata m",
                category: "tech",
                tags: ["Ebus","efficiency","drops"],
                url: "https://www.thehitavada.com/Encyc/2026/7/7/e-bus-efficiency-drops-by-nearly-40-within-3-years.html"
            },
            {
                date: "2026-07-07",
                title: "E-bus efficiency drops by nearly 40% within 3 years",
                body: "as city continues its ambitious transition toward sustainable green urban mobility, the performance lifecycle of early-generation electric buses has come under close technical scrutiny. a section of the city’s eco-friendly fleet delivered by tata motors limited, consisting of 40 smart electric buses during the 2022-23 fiscal period, is currently experiencing nearly 40 per cent efficiency drop with in just three years of its operation, prompting calls for comprehensive engineering reviews. tata m",
                category: "tech",
                tags: ["Ebus","efficiency","drops"],
                url: "https://www.thehitavada.com//Encyc/2026/7/7/e-bus-efficiency-drops-by-nearly-40-within-3-years.html"
            },
            {
                date: "2026-06-18",
                title: "Tata’s latest CV price hike tests industry discipline as fleet operators turn cautious",
                body: "Tata Motors’ recent commercial vehicle price hike pressures the truck industry, prompting cautious responses from fleet operators and competitors.",
                category: "launch",
                tags: ["Tatas","latest","price"],
                url: "https://www.thehindubusinessline.com/companies/tatas-latest-cv-price-hike-tests-industry-discipline-as-fleet-operators-turn-cautious/article71117727.ece"
            },
            {
                date: "2026-06-18",
                title: "Tata Motors signs MoU with government for Delhi",
                body: "Tata Motors has signed an MoU with the Ministry of Road Transport and Highways to participate in the Government of India’s truck and bus replacement scheme for Delhi-NCR. The company will offer an 8% discount on eligible vehicles under the programme, while beneficiaries will also receive a 5% interest subvention, fuel vouchers for five years, motor vehicle tax concessions of up to 100% for 10 years, and registration fee waivers.",
                category: "partnership",
                tags: ["Tata","Motors","signs"],
                url: "https://www.cnbctv18.com/market/stocks/tata-motors-share-price-signs-mou-with-government-for-delhi-ncr-truck-bus-replacement-scheme-19928203.htm"
            },
            {
                date: "2026-06-18",
                title: "Tata Motors joins Centre's ₹9,585 crore Delhi NCR fleet modernisation scheme, offers 8% discount on new CVs",
                body: "Earlier this week, Ashok Leyland and Switch Mobility also signed agreements with the government to participate in the programme. According to the government, the three manufacturers together account for around half of India's truck and bus market.",
                category: "partnership",
                tags: ["Tata","Motors","joins"],
                url: "https://www.businesstoday.in/auto/story/tata-motors-joins-centres-rs9585-crore-delhi-ncr-fleet-modernisation-scheme-offers-8-discount-on-new-cvs-537911-2026-06-18"
            },
            {
                date: "2026-06-10",
                title: "Nomura sees 5% boost in truck demand from Rs 9,590 cr Delhi-NCR scrappage scheme",
                body: "The Centre approves a Rs 9,590 crore Delhi-NCR vehicle scrappage scheme to reduce pollution, boost truck demand by up to 5%, and benefit makers like Tata Motors, Ashok Leyland, and Eicher Motors.",
                category: "regulation",
                tags: ["Nomura","sees","boost"],
                url: "https://www.financialexpress.com/business/industry-nomura-sees-5-boost-in-truck-demand-from-rs-9590-cr-delhi-ncr-scrappage-scheme-4263838/"
            },
            {
                date: "2026-06-07",
                title: "Clean-air push puts Tata Motors’ scrappage network in the spotlight",
                body: "Clean-air push boosts Tata Motors’ Re.Wi.Re scrappage network: 11 RVSFs across 10 states, 1.9 lakh vehicles/year capacity, as NCR truck-bus scheme expands.",
                category: "expansion",
                tags: ["Cleanair","push","puts"],
                url: "https://timesofindia.indiatimes.com/city/chennai/clean-air-push-puts-tata-motors-scrappage-network-in-the-spotlight/articleshow/131573078.cms"
            },
            {
                date: "2026-06-07",
                title: "Tata Motors CV redraws strategy to reduce dependence on truck cycle: Chandrasekaran",
                body: "Tata Motors CV revamps strategy, focusing on software, services, and clean mobility to reduce truck cycle dependency amid global disruptions.",
                category: "tech",
                tags: ["Tata","Motors","redraws"],
                url: "https://www.thehindubusinessline.com/companies/tata-motors-cv-redraws-strategy-to-reduce-dependence-on-truck-cycle-chandrasekaran/article71072841.ece"
            },
            {
                date: "2026-06-03",
                title: "Tata Intra V40 CNG pickup launched: Gets 110-litre CNG tank!",
                body: "News News: Tata Motors commercial vehicles today announced the launch of the new Intra V40 pickup truck. The latest addition to the company’s small commercial ve.",
                category: "launch",
                tags: ["Tata","Intra","pickup"],
                url: "https://timesofindia.indiatimes.com/auto/news/tata-intra-v40-cng-pickup-launched-gets-110-litre-cng-tank/articleshow/131480488.cms"
            },
            {
                date: "2026-06-03",
                title: "Tata Intra V40 CNG pickup launched: Gets 110-litre CNG tank!",
                body: "Cars News: Tata Motors commercial vehicles today announced the launch of the new Intra V40 pickup truck. The latest addition to the company’s small commercial ve.",
                category: "launch",
                tags: ["Tata","Intra","pickup"],
                url: "https://timesofindia.indiatimes.com/auto/cars/tata-intra-v40-cng-pickup-launched-gets-110-litre-cng-tank/articleshow/131480536.cms"
            },
            {
                date: "2026-05-31",
                title: "Commercial vehicle makers strengthen non-core business to ride out 'cyclical' bumps",
                body: "India's commercial vehicle makers are diversifying beyond truck sales to stabilize revenue. Companies like Tata Motors, Ashok Leyland, and VECV are seeing significant growth in spare parts, financing, and fleet services. This strategic shift aims to create recurring income streams, mitigating the impact of the market's cyclical nature and economic fluctuations.",
                category: "funding",
                tags: ["Commercial","vehicle","makers"],
                url: "https://economictimes.indiatimes.com/industry/auto/lcv-hcv/commercial-vehicle-makers-strengthen-non-core-business-to-ride-out-cyclical-bumps/articleshow/131428972.cms"
            },
            {
                date: "2026-05-13",
                title: "Tata Motors holds back truck price hikes despite surge in input costs",
                body: "Tata Motors decides to absorb rising commodity costs, maintaining truck prices to support growth amid inflationary pressures.",
                category: "expansion",
                tags: ["Tata","Motors","holds"],
                url: "https://www.thehindubusinessline.com/companies/tata-motors-holds-back-truck-price-hikes-despite-surge-in-input-costs/article70974526.ece"
            },
            {
                date: "2026-05-13",
                title: "Eka, PMI outpace incumbents Tata Motors, Ashok Leyland in e-bus tender yet again",
                body: "Startups Eka Mobility and PMI Electro Mobility are beating giants like Tata Motors and Ashok Leyland in India’s e-bus tenders, riding the government’s electrification push and rising demand for electric public transport.",
                category: "launch",
                tags: ["outpace","incumbents","Tata"],
                url: "https://www.livemint.com/auto-news/eka-mobility-pmi-outpace-tata-motors-ashok-leyland-in-e-bus-tender-11778671302099.html"
            },
            {
                date: "2026-05-12",
                title: "Can Tata Motors' CV business deliver a profit surprise in Q4 as truck demand picks up?",
                body: "Tata Motors' commercial vehicle business is poised for a strong March quarter, with analysts anticipating healthy volume growth and margin expansion. This recovery is driven by a significant pickup in fleet replacement demand and improved freight activity, reflecting a broader upturn in the domestic trucking cycle.",
                category: "funding",
                tags: ["Tata","Motors","business"],
                url: "https://economictimes.indiatimes.com/markets/stocks/news/can-tata-motors-cv-business-deliver-a-profit-surprise-in-q4-as-truck-demand-picks-up/articleshow/131027658.cms"
            },
            {
                date: "2026-04-15",
                title: "Tata Motors bets on flexible powertrain production lines even as EV bus momentum grows",
                body: "Tata Motors is avoiding dedicated EV bus production lines, opting for flexible manufacturing to respond to shifting demand across diesel, CNG and electric buses in a tender-driven market.",
                category: "tech",
                tags: ["Tata","Motors","bets"],
                url: "https://www.livemint.com/companies/news/tata-motors-flexible-powertrain-production-lines-ev-bus-11776255452172.html"
            },
            {
                date: "2026-04-15",
                title: "Tata Group To Double Presence In Uttar Pradesh As State Emerges Manufacturing Hub",
                body: "Tata Group Chairman N Chandrasekaran said the conglomerate will more than double its presence in Uttar Pradesh, citing strong policy support and infrastructure growth. Speaking at Tata Motors’ one-millionth bus rollout in Lucknow, he said the plant could reach 20 lakh vehicles in 5 years, as UP emerges a key manufacturing and export hub.",
                category: "expansion",
                tags: ["Tata","Group","Double"],
                url: "https://www.freepressjournal.in/business/tata-group-to-double-presence-in-uttar-pradesh-as-state-emerges-manufacturing-hub"
            },
            {
                date: "2026-04-15",
                title: "External elements should not interfere in companies’ internal matters: Yogi Adityanath",
                body: "While participating at an event of Tata Motors’ Lucknow where he flagged off the one-millionth bus from the Tata Motors' facility, CM Yogi stressed over the int",
                category: "tech",
                tags: ["External","elements","should"],
                url: "https://www.newindianexpress.com/states/uttar-pradesh/2026/Apr/15/external-elements-should-not-interfere-in-companies-internal-matters-yogi-adityanath"
            },
            {
                date: "2026-04-10",
                title: "Tata Motors starts delivery of e-truck Prima E.55S to BillionE Mobility",
                body: "Tata Motors has begun delivering its heavy-duty electric trucks, the Prima E.55S, to BillionE Mobility. The company also secured an order for 250 more electric prime movers. These trucks will support long-haul freight movement across several Indian states. This partnership aims to accelerate the adoption of electric logistics solutions for inter-city routes.",
                category: "partnership",
                tags: ["Tata","Motors","starts"],
                url: "https://economictimes.indiatimes.com/industry/auto/lcv-hcv/tata-motors-starts-delivery-of-e-truck-prima-e-55s-to-billione-mobility/articleshow/130173392.cms"
            },
            {
                date: "2026-04-10",
                title: "Tata Motors starts delivery of e-truck Prima E.55S to BillionE Mobility",
                body: "Tata Motors starts delivery of e-truck Prima E.55S to BillionE Mobility",
                category: "launch",
                tags: ["Tata","Motors","starts"],
                url: "https://www.news18.com/agency-feeds/tata-motors-starts-delivery-of-e-truck-prima-e-55s-to-billione-mobility-10026568.html"
            },
            {
                date: "2026-04-10",
                title: "Tata Motors Revamps Freight with Electric Truck Rollout",
                body: "Tata Motors has started delivering its Prima E.55S electric trucks to BillionE Mobility. With plans to supply 250 more, these trucks will operate across India's key freight corridors. The 450kWh battery-powered trucks feature a range of up to 350 km, supporting long-haul industrial goods transport.",
                category: "launch",
                tags: ["Tata","Motors","Revamps"],
                url: "https://www.devdiscourse.com/article/business/3869549-tata-motors-revamps-freight-with-electric-truck-rollout"
            },
            {
                date: "2026-03-31",
                title: "How Tata Motors CV is transforming truck safety in India with ECE R29.03 compliance",
                body: "Truck Safety Tata Motors CV India: Tata Motors CV is redefining truck safety in India by upgrading its entire lineup to ECE R29.03 standards. This global benchmark ensures stronger cabins and better crash protection, helping reduce accidents, protect drivers, and improve fleet efficiency on high-risk Indian highways.",
                category: "safety",
                tags: ["Tata","Motors","transforming"],
                url: "https://zeenews.india.com/consumer-connect/how-tata-motors-cv-is-transforming-truck-safety-in-india-with-ece-r29-03-compliance-3032390.html"
            },
            {
                date: "2026-03-30",
                title: "Switch Mobility dethrones Tata Motors to top FY26 e",
                body: "India's e-bus market grows 44%, with Switch and PMI leading as traditional manufacturers lose market share.",
                category: "tech",
                tags: ["Switch","Mobility","dethrones"],
                url: "https://www.thehindubusinessline.com/companies/indias-e-bus-market-jumps-44-switch-pmi-lead/article70802571.ece"
            },
            {
                date: "2026-03-14",
                title: "Tata Motors CV bags orders for 5,000 buses across India",
                body: "MUMBAI, March 14 : Auto major Tata Motors Commercial Vehicles Ltd has informed in a regulatory filing to the stock exchanges that it has won a cumulative pan-India order of over 5,000 buses from multiple state transport undertakings. However, Tata Motors has not disclosed the exact value of these cumulative orders. These orders pertain to the delivery of more than 5,000 buses and bus chassis, spanning across various states in India. Each of the tenders was won through a competitive […]",
                category: "launch",
                tags: ["Tata","Motors","bags"],
                url: "https://www.dailyexcelsior.com/tata-motors-cv-bags-orders-for-5000-buses-across-india/"
            },
            {
                date: "2026-03-13",
                title: "Tata Motors Secures 5000-Bus Supply Orders Across Indian States",
                body: "Tata Motors has won orders to supply over 5000 buses from various state transport undertakings in India. The orders cover a range of passenger mobility solutions and were secured through competitive e-bidding. These buses will cater to both intercity and intracity transport needs.",
                category: "tech",
                tags: ["Tata","Motors","Secures"],
                url: "https://www.devdiscourse.com/article/business/3837208-tata-motors-secures-5000-bus-supply-orders-across-indian-states"
            },
            {
                date: "2026-03-13",
                title: "Tata Motors Wins Orders For Over 5,000 Buses From State Transport Undertakings Across India",
                body: "Tata Motors Limited has secured cumulative orders for more than 5,000 buses and bus chassis from several State Transport Undertakings across India. The vehicles will be supplied in phases following competitive e-bidding under the government procurement system.",
                category: "tech",
                tags: ["Tata","Motors","Wins"],
                url: "https://www.freepressjournal.in/business/tata-motors-wins-orders-for-over-5000-buses-from-state-transport-undertakings-across-india"
            },
            {
                date: "2025-12-05",
                title: "Tata Motors Launches 17 Next-Gen Trucks Across Diesel and Electric",
                body: "Tata Motors announced the launch of a new portfolio of 17 trucks across the 7-55 tonne range, marking one of its largest product introductions in the Indian commercial vehicle segment with growing focus on electrification.",
                category: "launch",
                tags: ["17 Trucks", "7-55 Tonne", "India"],
                url: "https://www.motorindiaonline.in/tata-motors-launches-17-next-generation-trucks-across-diesel-and-electric-platforms/"
            },
            {
                date: "2025-08-20",
                title: "148 Tata Electric Buses Delivered to Bengaluru Transit",
                body: "Tata Motors delivered 148 electric buses to Bengaluru Metropolitan Transport Corporation, bringing BMTC's total electric fleet to 1,436 e-buses — one of the largest electric bus deployments in India.",
                category: "expansion",
                tags: ["Bengaluru", "148 Buses", "1436 Fleet"],
                url: "https://www.sustainable-bus.com/electric-bus/bengaluru-tata-electric-buses-148/"
            },
            {
                date: "2025-01-30",
                title: "Tata Motors Unveils Six Electric CVs at Auto Expo 2025",
                body: "Tata Motors showcased six new electric commercial vehicles at Auto Expo 2025, including the Prima E.55S electric prime mover (55-tonne, 470kW), Ace Pro EV mini truck, Ultra EV 9 city bus, and Intercity EV 2.0 coach with 400km range.",
                category: "tech",
                tags: ["Auto Expo", "6 EVs", "Prima E.55S"],
                url: "https://www.electrive.com/2025/01/30/tata-motors-unveils-six-electric-cvs-at-auto-expo-2025/"
            },
            {
                date: "2024-11-15",
                title: "Tata Motors Targets 50% Electric Bus Market Share in India",
                body: "Tata Motors set an ambitious target to capture 50% of India's rapidly growing electric bus market, leveraging its strong relationships with state transport corporations and expanding manufacturing capacity for electric commercial vehicles.",
                category: "expansion",
                tags: ["50% Target", "India", "E-Bus Market"],
                url: "https://www.tata.com/newsroom/business/tata-motors-electric-mass-mobility"
            },
            {
                date: "2024-09-10",
                title: "Tata Motors Partners with State Governments on EV Bus Fleet Transition",
                body: "Tata Motors signed agreements with multiple Indian state governments to supply and operate electric bus fleets under the FAME II subsidy scheme, accelerating India's transition from diesel to electric public transport.",
                category: "partnership",
                tags: ["FAME II", "State Govts", "E-Bus Fleet"],
                url: "https://www.tatamotors.com/electric-vehicles/"
            }
        ]
    },
    {
        id: "volvo",
        name: "Volvo Trucks",
        color: "#003057",
        news: [
            {
                date: "2026-10-06",
                title: "Waabi takes its autonomous truck pitch beyond truckload",
                body: "Volvo and Waabi start their first customer hauls for Warp's LTL network in Texas. Waabi COO Lior Ron says driverless Volvo trucks are on track for 2027",
                category: "launch",
                tags: ["Waabi","takes","autonomous"],
                url: "https://www.freightwaves.com/news/waabi-volvo-warp-autonomous-ltl-customer-operations"
            },
            {
                date: "2026-09-15",
                title: "Volvo Trucks electric range wins 'International Truck of the Year 2027' award",
                body: "/PRNewswire/ -- Volvo Trucks has received the prestigious industry award for its full electric range. This is the company's eighth win, and the second time...",
                category: "tech",
                tags: ["Volvo","Trucks","electric"],
                url: "https://www.prnewswire.co.uk/news-releases/volvo-trucks-electric-range-wins-international-truck-of-the-year-2027-award-302878563.html"
            },
            {
                date: "2026-09-14",
                title: "Volvo Trucks launches new 80-tonne electric truck with longer range",
                body: "/PRNewswire/ -- Volvo Trucks is once again raising the bar for electric truck transport. The company launches an electric truck with longer range that can...",
                category: "launch",
                tags: ["Volvo","Trucks","launches"],
                url: "https://www.prnewswire.co.uk/news-releases/volvo-trucks-launches-new-80-tonne-electric-truck-with-longer-range-302877434.html"
            },
            {
                date: "2026-05-12",
                title: "Volvo Trucks announces global product launch",
                body: "GOTHENBURG, Sweden, May 12, 2026 /PRNewswire/ -- Volvo Trucks is launching the results of a multi-billion SEK investment in technologies that will strengthen its global product offers and competitiveness for years to come.   Volvo Trucks has launched a new heavy-duty electric truck with a range of up to 700 km on one charge. It recharges its batteries from 20%-80% in 50 minutes. Volvo is also introducing an upgraded range of electric truck models that will enable more transport segments and oper",
                category: "funding",
                tags: ["Volvo","Trucks","announces"],
                url: "https://www.manilatimes.net/2026/05/12/tmt-newswire/pr-newswire/volvo-trucks-announces-global-product-launch-a-range-of-new-powertrains-to-reduce-co2-emissions-and-accelerate-decarbonization/2341367"
            },
            {
                date: "2026-04-19",
                title: "Volvo launches new electric trucks",
                body: "Volvo Trucks keeps pushing the boundaries for electric truck transport. With the launch of its new electric trucks with improved performance, flexibil...",
                category: "launch",
                tags: ["Volvo","launches","electric"],
                url: "https://itwire.com/science-news/automotive/volvo-launches-new-electric-trucks-%e2%80%93-with-ranges-up-to-700-km.html"
            },
            {
                date: "2026-04-14",
                title: "Volvo launches new electric trucks",
                body: "/PRNewswire/ -- Volvo Trucks is a global leader in the electric segment with one of the largest electric truck line-ups in the industry. The company can now...",
                category: "launch",
                tags: ["Volvo","launches","electric"],
                url: "https://www.prnewswire.co.uk/news-releases/volvo-launches-new-electric-trucks--with-ranges-up-to-700-km-302741395.html"
            },
            {
                date: "2026-04-14",
                title: "Volvo launches electric truck with 700 km range",
                body: "Volvo Trucks is launching the FH Aero Electric featuring an e-axle and a range of up to 700 km, alongside updated FH, FM, and FMX Electric models offering ranges of up to 470 km, according to a press...",
                category: "launch",
                tags: ["Volvo","launches","electric"],
                url: "https://www.marketscreener.com/news/volvo-launches-electric-truck-with-700-km-range-ce7e50ded181f72c"
            },
            {
                date: "2026-01-15",
                title: "Volvo Repeats as Europe's Heavy-Truck Market Leader in 2025",
                body: "Volvo Trucks maintained its position as the market leader for heavy trucks in Europe throughout 2025, with strong demand for both diesel and electric models across the continent.",
                category: "funding",
                tags: ["Europe #1", "Market Leader", "Heavy Trucks"],
                url: "https://www.truckinginfo.com/news/volvo-repeats-as-europes-heavy-truck-market-leader-in-2025"
            },
            {
                date: "2025-10-08",
                title: "Volvo Electric Trucks Reach 250 Million Kilometers Milestone",
                body: "Volvo Trucks announced its electric truck fleet has collectively driven 250 million kilometers across 50 countries, with more than 5,700 electric vehicles delivered since 2019 — including 700+ VNR Electric trucks in North America.",
                category: "launch",
                tags: ["250M km", "5700 EVs", "50 Countries"],
                url: "https://www.volvotrucks.com/en-en/news-stories/press-releases/2025/oct/milestone--volvo-s-electric-trucks-reach-250-million-kilometers.html"
            },
            {
                date: "2025-05-15",
                title: "Volvo Unveils 600km-Range FH Aero Electric with Megawatt Charging",
                body: "Volvo Trucks announced the FH Aero Electric with e-axle, offering 600km range and adapted for the new MCS (Megawatt Charging System) standard. Orders open Q2 2026 for the long-distance electric flagship.",
                category: "tech",
                tags: ["FH Aero Electric", "600km", "MCS Charging"],
                url: "https://www.volvotrucks.com/en-en/news-stories/press-releases/2025/may/600-km-range-and-superfast-charging-meet-volvo-s-new-electric1.html"
            },
            {
                date: "2025-03-20",
                title: "Volvo Trucks Unveils All-New VNR in North America",
                body: "Volvo Trucks introduced the all-new Volvo VNR for the North American market, a completely redesigned regional haul truck with advanced aerodynamics, improved fuel efficiency, and electric powertrain options.",
                category: "launch",
                tags: ["New VNR", "North America", "Redesign"],
                url: "https://www.volvotrucks.com/en-en/news-stories/press-releases/2025/mar/volvo-trucks-unveils-the-all-new-volvo-vnr-in-north-america.html"
            },
            {
                date: "2025-01-10",
                title: "Volvo VNL Autonomous Enters Commercial Service with Waabi in Texas",
                body: "Volvo Autonomous Solutions integrated the Waabi Driver with the Volvo VNL Autonomous redundant truck platform, with the self-driving truck entering commercial freight service on Texas highways.",
                category: "partnership",
                tags: ["Waabi", "VNL Autonomous", "Texas"],
                url: "https://www.volvogroup.com/en/news-and-media/news/2025/oct/volvo-trucks-leads-heavy-duty-electrification.html"
            }
        ]
    }
];
