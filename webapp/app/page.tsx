import styles from "./page.module.css";

const degrees = [
  {
    name: "Computer Science & Artificial Intelligence",
    shortTermOutlook:
      "Massive digitalization investments across Polish fintech, e-commerce, and public services are fuelling demand for software engineers, data scientists, and AI specialists.",
    futureOutlook:
      "Poland is positioning itself as a Central European AI hub with EU-backed funding and growing deep-tech startups in Warsaw, Kraków, and Wrocław.",
    highlights: [
      "Consistently top-paying graduate field in Poland (PLN 10k+ monthly gross within 3 years).",
      "High remote-work optionality with global employers hiring in Poland.",
      "Strong university pipelines: University of Warsaw (MIM), AGH University of Kraków, Warsaw University of Technology.",
    ],
  },
  {
    name: "Cybersecurity Engineering",
    shortTermOutlook:
      "Banks, energy grids, and government agencies are rapidly scaling security teams to meet EU NIS2 directive compliance by 2025.",
    futureOutlook:
      "Escalating hybrid threats in the region ensure chronic talent shortages—ENISA projects a 200k professional deficit in the EU by 2030.",
    highlights: [
      "Polish CERT and NATO cyber initiatives based in Warsaw create internship-to-career pipelines.",
      "Private sector salaries rival software engineering with strong progression to senior roles.",
      "Top programs: Military University of Technology, Poznań University of Technology, Kozminski University (postgraduate).",
    ],
  },
  {
    name: "Renewable Energy & Sustainable Power Systems",
    shortTermOutlook:
      "Poland plans to triple installed renewable capacity by 2030, accelerating wind, solar, and grid-modernization projects.",
    futureOutlook:
      "EU Green Deal funds guarantee long-term infrastructure programs and create specialist shortages in energy storage and hydrogen.",
    highlights: [
      "Growing demand for engineers who can manage offshore wind (Baltic Sea) and PV mega-parks.",
      "Synergy with Poland's industrial base opens consulting and policy careers.",
      "Leading schools: Gdańsk University of Technology, Wrocław University of Science and Technology, Silesian University of Technology.",
    ],
  },
  {
    name: "Biomedical Engineering & Healthtech",
    shortTermOutlook:
      "Ageing demographics and expanded private healthcare drive adoption of medical devices, telehealth, and hospital automation.",
    futureOutlook:
      "EU medical device regulation and clinical research investments will keep R&D labs in Warsaw and Łódź hiring.",
    highlights: [
      "Demand spans device design, regulatory affairs, and digital health product roles.",
      "Poland is a clinical trials leader in CEE, providing translational research opportunities.",
      "Programs to target: Warsaw University of Technology, Łódź University of Technology, Jagiellonian University (Medical College).",
    ],
  },
  {
    name: "Logistics, Supply Chain & Smart Manufacturing",
    shortTermOutlook:
      "Nearshoring to Poland is accelerating; 3PL giants, automotive OEMs, and e-commerce firms are expanding distribution networks.",
    futureOutlook:
      "Automation, AI-driven planning, and resilient supply-chain design will be critical as Poland cements its role in EU manufacturing.",
    highlights: [
      "High placement rates with companies in Silesia, Poznań, and Łódź logistics corridors.",
      "Blends business analytics with industrial engineering for versatile career paths.",
      "Recommended schools: SGH Warsaw School of Economics, Poznań University of Economics, Silesian University of Technology.",
    ],
  },
];

const factors = [
  {
    title: "Lab & Industry Access",
    detail:
      "Prioritize programs that partner with tech parks, research labs, or multinational employers for practical rotations.",
  },
  {
    title: "Language Strategy",
    detail:
      "Choose English-track programs when aiming for international roles, but invest in Polish for public sector or regulated industries.",
  },
  {
    title: "Funding & Scholarships",
    detail:
      "Leverage EU-funded scholarships (e.g., NAWA, Erasmus+) and industry grants in energy, AI, and cybersecurity.",
  },
  {
    title: "Flexibility & Mobility",
    detail:
      "Hybrid or dual-degree options with European partners future-proof your credentials and enable global mobility post-graduation.",
  },
];

const timelines = [
  {
    horizon: "2024 – 2026",
    focus: "Build fundamentals and stack internships aligned with EU digital and green transition priorities.",
    actions: [
      "Pick a program with strong practical labs; aim for first-year internships or research assistantships.",
      "Join industry competitions (AI hackathons, energy challenges, cyber ranges) to prove applied skills.",
    ],
  },
  {
    horizon: "2027 – 2029",
    focus: "Specialize in niche sub-domains that face the steepest talent shortages.",
    actions: [
      "Pursue postgraduate certificates or exchange semesters in specialized EU hubs (e.g., Berlin for AI safety, Copenhagen for offshore wind).",
      "Accumulate certifications (ISC2, Azure AI, PMI, etc.) tuned to your sector.",
    ],
  },
  {
    horizon: "2030 and beyond",
    focus: "Position yourself for leadership in Poland’s strategic sectors as EU investment rounds mature.",
    actions: [
      "Move towards roles integrating policy, regulation, and technology (e.g., AI compliance, energy market design).",
      "Consider executive MBAs or innovation management programs once you have 5+ years’ experience.",
    ],
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Poland · 2024 Outlook</p>
          <h1>High-Impact Degrees to Future-Proof Your Career in Poland</h1>
          <p className={styles.subtitle}>
            These programs balance immediate hiring demand with long-term
            strategic investment across Poland’s fastest-growing industries.
          </p>
        </div>
        <div className={styles.heroCard}>
          <h2>Fast Facts</h2>
          <ul>
            <li>EU digital & green transitions dominate government strategy.</li>
            <li>STEM grads earn up to 2× the national median within 3 years.</li>
            <li>
              Top cities for innovation: Warsaw, Kraków, Wrocław, Gdańsk, Poznań.
            </li>
          </ul>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.degrees}>
          {degrees.map((degree) => (
            <article key={degree.name} className={styles.degreeCard}>
              <h3>{degree.name}</h3>
              <div className={styles.outlook}>
                <div>
                  <span>Now</span>
                  <p>{degree.shortTermOutlook}</p>
                </div>
                <div>
                  <span>Future</span>
                  <p>{degree.futureOutlook}</p>
                </div>
              </div>
              <ul>
                {degree.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className={styles.factors}>
          <div className={styles.sectionHeader}>
            <h2>How to Choose the Right Program</h2>
            <p>
              Use these filters to evaluate Polish universities and track
              alignment with your goals.
            </p>
          </div>
          <div className={styles.factorsGrid}>
            {factors.map((factor) => (
              <div key={factor.title} className={styles.factorCard}>
                <h3>{factor.title}</h3>
                <p>{factor.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.timeline}>
          <div className={styles.sectionHeader}>
            <h2>Career Roadmap</h2>
            <p>
              Plan your trajectory to stay competitive as Poland’s economy
              accelerates.
            </p>
          </div>
          <div className={styles.timelineGrid}>
            {timelines.map((milestone) => (
              <div key={milestone.horizon} className={styles.timelineCard}>
                <p className={styles.horizon}>{milestone.horizon}</p>
                <h3>{milestone.focus}</h3>
                <ul>
                  {milestone.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          Data synthesized from EU Digital Compass, Poland 2030 Energy Policy,
          ENISA skills forecasts, and current employer hiring patterns across
          Central Europe.
        </p>
      </footer>
    </div>
  );
}
