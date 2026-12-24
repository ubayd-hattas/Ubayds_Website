// ─── projects.ts — Single source of truth for all project data ───────────────
//
// This file drives:
//   - The /projects index page (ProjectsClient.tsx)
//   - Individual /projects/[slug] pages ([slug]/page.tsx)
//   - Homepage featured highlights (HomeClient.tsx)
//   - Sitemap auto-generation (sitemap.ts)
//   - Per-page metadata + Open Graph + Twitter cards
//   - JSON-LD structured data
//
// Adding a new project:
//   1. Add an entry to the `projects` array below.
//   2. If expandable: true, a dedicated /projects/[slug] page is auto-generated.
//   3. The sitemap, metadata, and JSON-LD all update automatically.
//   4. Featured homepage cards update when featured: true (order = array order).

export type ProjectStatus = "active" | "building" | "planned" | "completed";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label?: string;
}

export interface Project {
  // ── Core identity ──────────────────────────────────────────────────────────
  slug: string;              // URL segment: /projects/{slug}
  title: string;
  description: string;       // Short card description (also used as meta description fallback)
  longDesc?: string;         // Second paragraph shown on featured card
  fullDesc?: string;         // Rich multi-paragraph detail for dedicated page
  icon?: string;             // Emoji icon

  // ── Classification ─────────────────────────────────────────────────────────
  tags: string[];
  status: ProjectStatus;
  featured?: boolean;        // Shows in the featured section on /projects (+ homepage)
  private?: boolean;         // Excluded from routing and sitemap
  expandable?: boolean;      // true = gets a dedicated /projects/[slug] page

  // ── Links ──────────────────────────────────────────────────────────────────
  github: string | null;
  live: string | null;

  // ── Visual ─────────────────────────────────────────────────────────────────
  accentColor?: string;
  bannerImage?: string;      // Path in /public — e.g. "/pics/Afriguard.png"

  // ── Rich content ───────────────────────────────────────────────────────────
  screenshots?: ProjectScreenshot[];
  metrics?: ProjectMetric[];
  features?: string[];
  goals?: string;

  // ── Dates (ISO 8601) ───────────────────────────────────────────────────────
  dateAdded: string;         // Used for sitemap lastModified
  lastUpdated?: string;

  // ── Per-project SEO ────────────────────────────────────────────────────────
  seo: {
    title: string;           // Unique <title> for the project page
    description: string;     // Unique meta description (aim for ≤155 chars)
    ogImage?: string;        // Defaults to /og-image.png if absent
  };

  // ── Cross-linking ──────────────────────────────────────────────────────────
  relatedBlogPosts?: { slug: string; label: string }[];
}

// ─── Project data ─────────────────────────────────────────────────────────────

export const projects: Project[] = [
  // ── SA Data Hub ────────────────────────────────────────────────────────────
  {
    slug: "sa-data-hub",
    title: "SA Data Hub",
    description:
      "South Africa's official statistics in plain English, with every figure traced to the release it came from. Census 2011 and 2022 for all 213 municipalities, the 2026 local election results, an interactive municipality map, release explainers and open CSV and JSON for every series.",
    longDesc:
      "Live at sadatahub.tech since May 2026. Figures come from Stats SA, the Reserve Bank, SAPS, the Department of Basic Education, the IEC and the fuel price schedules of the Department of Mineral and Petroleum Resources. The build fails if a displayed figure is missing its source, release date or checked date, and corrections are logged publicly.",
    fullDesc:
      "SA Data Hub explains South Africa's official numbers where people live. Each of the 213 municipalities has a profile with Census 2011 and 2022 on the same boundaries, the 2026 local election results, and comparisons with its province and similar places. Municipality pages bring most of the site's search traffic.\n\nThe map at sadatahub.tech/map colours the same 213 places by any of ten measures. It is a plain SVG with no map library, works by keyboard and search, and has a full table underneath. Boundaries: Municipal Demarcation Board (producer and custodian), simplified by SA Data Hub, not the MDB's original.\n\nEvery statistic links to a series page with all its values, a citation, and CSV and JSON downloads. Release explainers cover what changed in a new CPI or labour force release, using the source's own breakdown. A release calendar lists the next dates, each taken from a release the site holds.\n\nThe rule the site is built around: a figure that cannot be traced to a held release is not shown. A check in the build enforces it, and withheld figures are recorded with the reason. Corrections go on a public log.\n\nData is entered by hand from releases I download. An automated updater and a PostgreSQL migration were both built and tested, then paused: the site makes no automated requests to Stats SA, and production reads JSON files at build time. CI runs the type-check, lint, more than 1,100 automated tests, dataset validation and a full build on every pull request.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Python", "Vitest", "Vercel"],
    github: "https://github.com/ubayd-hattas/SA_DataHub",
    live: "https://sadatahub.tech",
    status: "active",
    featured: true,
    expandable: true,
    accentColor: "rgba(16, 185, 129, 0.10)",
    icon: "🗺️",
    bannerImage: "/pics/og-image.png",
    goals:
      "Make South Africa's official statistics readable by students, journalists, teachers and residents, with every figure traceable to its source.",
    features: [
      "213 municipality profiles: Census 2011 and 2022 side by side, plus 2026 local election results",
      "Interactive map of all 213 municipalities: eight Census 2022 measures, turnout and the party with the most list votes in the 2026 local election, plus a short daily game",
      "42 data series, each with its own page, citation, CSV and JSON",
      "Monthly petrol, diesel and paraffin prices from January 2022, from the department's price schedules",
      "Release explainers for CPI and the Quarterly Labour Force Survey",
      "Release calendar with an .ics feed",
      "Build fails if a displayed figure has no source, release date or checked date",
      "Public corrections log",
      "Header search across places, statistics, answers and explainers",
      "Money value calculator (CPI from 1980) and a compare tool",
      "CI: type-check, lint, more than 1,100 automated tests, dataset validation and a full build",
    ],
    metrics: [
      { label: "Status",         value: "Live since May 2026"   },
      { label: "Municipalities", value: "213 profiles"          },
      { label: "Data series",    value: "42 series, CSV and JSON" },
      { label: "Tests",          value: "1,100+ tests in CI"   },
    ],
    screenshots: [
      { src: "/screenshots/sa-data-hub/home.png",         alt: "SA Data Hub homepage with the latest inflation, unemployment, GDP, repo rate and fuel figures", label: "Homepage" },
      { src: "/screenshots/sa-data-hub/map.png",          alt: "SA Data Hub map of South Africa's 213 municipalities coloured by the share of households in a formal dwelling.", label: "Municipality map (boundaries: MDB, simplified)" },
      { src: "/screenshots/sa-data-hub/municipality.png", alt: "SA Data Hub profile of the City of Cape Town with Census 2011 and 2022 population", label: "Municipality profile" },
      { src: "/screenshots/sa-data-hub/explainer.png",    alt: "SA Data Hub explainer for the September 2026 inflation release, with its sources listed", label: "Release explainer" },
    ],
    dateAdded: "2026-06-13",
    lastUpdated: "2026-12-23",
    seo: {
      title: "SA Data Hub: South Africa's Official Statistics, Traced to Source",
      description:
        "SA Data Hub by Ubayd Hattas: Census 2011 and 2022 for all 213 municipalities, 2026 election results, release explainers and open CSV and JSON, with every figure traced to its source.",
      ogImage: "/pics/og-image.png",
    },
    relatedBlogPosts: [
      {
        slug: "sa-data-hub",
        label: "Development notes: how I built SA Data Hub in my first semester",
      },
      {
        slug: "stats-sa-father",
        label: "Background: what growing up around Stats SA taught me about data",
      },
    ],
  },

  // ── Ward population estimates ──────────────────────────────────────────────
  {
    slug: "ward-population-estimates",
    title: "Ward Population Estimates",
    description:
      "A model estimate of the 2022 population of each of South Africa's 4,468 wards from satellite-derived building data, with a 90% interval beside Stats SA's ward figure. A student project, not official statistics and not affiliated with Stats SA.",
    longDesc:
      "Public since December 2026, with a ward map, a ward lookup and a municipality table. The model is trained on Stats SA's 2022 ward figures as its target and uses no census figure as a feature. Each published ward estimate comes from a model that did not train on that ward's district.",
    fullDesc:
      "This project asks how close open data on buildings can get to Stats SA's ward figures. The target is Stats SA's Ward Level Small Area Population Estimates 2022, on the 2020 wards. Those figures are estimates too.\n\nGoogle Earth Engine reduces building, night light, land cover, built-up and terrain layers to 44 features per ward, and a LightGBM model is fitted to them. Testing holds out whole districts, because nearby wards look alike and a random split flatters the result.\n\nAcross all 4,468 wards, the median model estimate differs from Stats SA's ward figure by 18.0%. A baseline that uses only building volume differs by 30.5%. This is a difference between two methods. It does not show which figure is closer, and it is not a measure of error in the census.\n\nEvery estimate has a 90% interval from LightGBM quantile models with a conformal adjustment. The intervals were measured to hold Stats SA's figure for 90.9% of wards, which is not a guarantee for any one ward. They are wide: the median interval is as wide as the estimate itself, and one ward in ten has an interval wider than 185% of its estimate. They cover model error only.\n\nThese are model estimates by a student. They do not replace the census or Stats SA's published figures, and they are not for allocating funds or for legal or electoral use. Ward boundaries are from the Municipal Demarcation Board (MDB), 2020 delimitation, simplified for the map. The MDB has not endorsed this project.\n\nMy father is a director at Stats SA. He had no part in this project, and it uses only published data.",
    tags: ["Python", "LightGBM", "Polars", "GeoPandas", "Google Earth Engine", "Next.js", "Spatial Cross-Validation", "Conformal Prediction"],
    github: "https://github.com/ubayd-hattas/sa-ward-population",
    live: "https://sa-ward-population.vercel.app",
    status: "active",
    featured: true,
    expandable: true,
    accentColor: "rgba(245, 158, 11, 0.10)",
    icon: "🏘️",
    goals:
      "Give researchers, journalists and students a second estimate to read beside Stats SA's ward figures, and show how uncertain each one is.",
    features: [
      "Model estimates with 90% intervals for all 4,468 wards and 213 municipalities",
      "44 features per ward, built from open data in Google Earth Engine",
      "Tested by holding out whole districts, and separately whole provinces",
      "Ward map, ward lookup and municipality table on the live site",
      "Release 1.0.0 on GitHub: CSV and Parquet files with a SHA-256 manifest",
    ],
    metrics: [
      { label: "Coverage",        value: "4,468 wards" },
      { label: "Interval check",  value: "90% intervals held Stats SA's figure in 90.9% of wards" },
      { label: "Interval width",  value: "Wide: the median is as wide as the estimate" },
      { label: "Type",            value: "Independent project" },
      { label: "Difference",      value: "18.0% median difference from Stats SA" },
    ],
    screenshots: [
      { src: "/screenshots/ward-population/map.png", alt: "Map of South Africa's wards shaded by the model estimate of 2022 population density, with the colour key and the Municipal Demarcation Board boundary credit below", label: "Ward map, model estimates (boundaries: MDB, simplified)" },
    ],
    dateAdded: "2026-12-24",
    seo: {
      title: "South African Ward Population: 2022 Model Estimates",
      description:
        "Model estimates of the 2022 population of South Africa's 4,468 wards from building data, with 90% intervals. By Ubayd Hattas. Not official statistics.",
    },
  },

  // ── Kwaai (pre-launch, with Jaswin Chinthala) ──────────────────────────────
  {
    slug: "kwaai",
    title: "Kwaai",
    description:
      "Unofficial course reviews, a semester planner and a marks calculator for UCT students, built with Jaswin Chinthala. Not launched yet. Sign-in is by UCT student email with no passwords, reviews are anonymous to readers, and moderation, reporting and takedown requests are built in. Not affiliated with UCT.",
    tags: ["Node.js", "Express", "SQLite", "JavaScript", "Docker"],
    github: "https://github.com/UbaJaz/kwaai",
    live: null,
    status: "building",
    featured: false,
    expandable: false,
    icon: "🎓",
    dateAdded: "2026-11-10",
    lastUpdated: "2026-11-10",
    seo: {
      title: "Kwaai: Course Reviews and Study Tools for UCT Students",
      description:
        "Kwaai is a pre-launch, unofficial course review and planning site for UCT students, built by Ubayd Hattas and Jaswin Chinthala.",
    },
  },

  // ── Cross-City Building Age Classification (Hack4Dev) ─────────────────────
  {
    slug: "cross-city-building-age-classification",
    title: "Cross-City Building Age Classification",
    description:
      "Predict the majority construction-age class of buildings inside 30 m Landsat pixels from decades of spectral reflectance, trained on Madrid and transferred to Amsterdam. Class-conditional CORAL lifts zero-shot macro-F1 from 0.36 to 0.65 with no Amsterdam labels.",
    longDesc:
      "Hack4Dev Data Science Hackathon. Domain adaptation under a real city shift: feature engineering from satellite time series, class-balanced Random Forests, CORAL alignment, few-shot transfer, and a spatial adjacency audit that stress-tested whether our own evaluation was inflating few-shot gains.",
    fullDesc:
      "The task was to estimate which of four construction-age groups dominates a 30 m satellite patch, using roughly forty years of Landsat spectral reflectance. Models were trained primarily on Madrid and had to generalise to Amsterdam (a city never seen in training), creating a classic domain-adaptation problem scored on macro-F1.\n\nWe engineered about 108 per-pixel features: multi-period band statistics, spectral indices, the size and timing of major spectral change, and neighbourhood feature averages. Stage 1 was a class-balanced Random Forest (500 trees). For zero-shot transfer we used class-conditional CORAL, aligning each Madrid age group to the covariance of Amsterdam pixels the model assigned to that group over two rounds, with no Amsterdam labels. With a few local labels we added budget-scaled feature whitening, a small local forest, probability blending with Stage 1, and inverse-distance neighbour smoothing.\n\nMadrid in-city 5x5 CV macro-F1 reached 0.664 ± 0.004. Raw Amsterdam zero-shot scored 0.358; pooled CORAL 0.578; class-conditional CORAL 0.651, roughly 0.36 to 0.65 macro-F1 with zero Amsterdam labels. Few-shot rose from 0.662 ± 0.003 at 5 labels/class to 0.737 ± 0.005 at 200.\n\nWe also audited spatial adjacency in the few-shot protocol. Under the organisers' random split, roughly 80% of support pixels had an immediate map neighbour in the query set; a spatial-block re-run showed that about half the few-shot lift at higher budgets was proximity rather than labels. The zero-shot result uses no labels, has no adjacency issue, and remains the strongest transferable number. Treating the few-shot curve as an upper bound was a deliberate evaluation stress test, not a footnote.\n\nTeam and attribution: this was a team entry. Every score on this page comes from the israel-transfer-pipeline branch of the repository, which teammate Israel Sadiki committed and which the GitHub link above points to. The repository's main branch holds an earlier pipeline that scored lower (macro-F1 0.55 to 0.62). All scores are the team's own internal evaluation, not the organisers' leaderboard.",
    tags: [
      "Python",
      "Machine Learning",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Random Forest",
      "Domain Adaptation",
      "Feature Engineering",
      "Remote Sensing",
      "Spatial Analysis",
      "Cross-Validation",
      "Statistics",
    ],
    github: "https://github.com/ubayd-hattas/Data_Science_Hackathon/tree/israel-transfer-pipeline",
    live: null,
    status: "completed",
    featured: true,
    expandable: true,
    accentColor: "rgba(14, 165, 233, 0.10)",
    icon: "🛰️",
    bannerImage: "/pics/Building_Age_Classification.png",
    goals:
      "Build a Madrid to Amsterdam building-age transfer pipeline that works with few or zero Amsterdam labels, and honestly measure how much of any few-shot gain is real skill versus spatial proximity in the evaluation design.",
    features: [
      "108 engineered features from Landsat time series (spectral stats, indices, change timing, neighbourhood averages)",
      "Class-balanced Random Forest (500 trees) as Stage-1 Madrid model",
      "Pooled and class-conditional CORAL for label-free domain alignment",
      "Budget-scaled feature whitening, local few-shot modelling, and probability blending",
      "Inverse-distance spatial neighbour smoothing (prediction-only)",
      "Madrid 5×5 CV ceiling: 0.664 ± 0.004 macro-F1",
      "Zero-shot Amsterdam: 0.358 → 0.651 macro-F1 via class-conditional CORAL",
      "Spatial adjacency audit showing ~half of higher-budget few-shot lift was proximity",
    ],
    metrics: [
      { label: "Event",           value: "Hack4Dev Hackathon (team entry)" },
      { label: "Award",           value: "Best Performance Under Low Data Conditions" },
      { label: "Type",            value: "Domain Adaptation / Remote Sensing" },
      { label: "Zero-shot",       value: "0.36 → 0.65 macro-F1" },
      { label: "Madrid CV",       value: "0.664 ± 0.004" },
      { label: "Features",        value: "108 engineered" },
      { label: "Few-shot (200)",  value: "0.737 ± 0.005" },
    ],
    screenshots: [
      {
        src: "/screenshots/building-age-classification/scatter.png",
        alt: "Feature-space scatter comparing Madrid and Amsterdam building-age classes, from the Cross-City Building Age Classification project",
        label: "Cross-city feature space",
      },
      {
        src: "/screenshots/building-age-classification/pipeline.png",
        alt: "Transfer pipeline diagram for Madrid to Amsterdam building-age classification",
        label: "Transfer pipeline",
      },
      {
        src: "/screenshots/building-age-classification/transfer-curve.png",
        alt: "Transfer curve showing zero-shot and few-shot macro-F1 from Madrid to Amsterdam, Cross-City Building Age Classification",
        label: "Transfer curve",
      },
      {
        src: "/screenshots/building-age-classification/results-table.png",
        alt: "Results table of Madrid CV and Amsterdam transfer macro-F1 scores, Cross-City Building Age Classification",
        label: "Results table",
      },
      {
        src: "/screenshots/building-age-classification/few-shot-curve.png",
        alt: "Few-shot transfer curve across label budgets for Amsterdam building-age classification",
        label: "Few-shot curve",
      },
    ],
    dateAdded: "2026-09-13",
    lastUpdated: "2026-12-22",
    seo: {
      title: "Cross-City Building Age Classification: Madrid to Amsterdam Transfer Learning",
      description:
        "Domain adaptation for Landsat building-age classification: class-conditional CORAL lifts Amsterdam zero-shot macro-F1 from 0.36 to 0.65. Hack4Dev team project with Israel Sadiki.",
      ogImage: "/pics/Building_Age_Classification.png",
    },
  },

  // ── Does AI Actually Know Itself? (Digital Minds Hackathon) ─────────
  {
    slug: "digital-minds-hackathon",
    title: "Does AI Actually Know Itself?",
    description:
      "A capability-controlled test of whether LLM self-prediction reflects privileged self-access, or is just stylometry in disguise. Asked which of two replies it would produce, Hermes-3 discriminated its own output above chance. A one-feature 'pick the longer reply' rule beat it anyway.",
    longDesc:
      "Built over 48 hours with Apart Research's Digital Minds Research Sprint (Track 3: Introspection & Self-Report Reliability). Model-welfare work runs on self-report, so the real question isn't whether a model can predict its own behaviour. It's whether that prediction beats a cheap outside observer reading the same text. Across 9,269 trials, ours mostly didn't.",
    fullDesc:
      "Preference elicitation, distress signals, and most practical model-welfare methodology run through AI self-report. But if a model's report about itself carries no epistemic advantage over what a comparably capable outsider could infer from the same text, those methods are measuring something other than what they claim. We adopted Song, Lederman, Hu & Mahowald's (2025) operational criterion: a process only counts as introspective if it beats an equal-or-lower-cost process available to a third party.\n\nWe tested this with two models sharing one pretrained base (Llama-3.1-70B and Hermes-3-70B), plus Mistral-Small-3.2-24B as a capability control, across a hidden persona property and a self-recognition/self-prediction probe. A capability-controlled crossed 2x2 design (four stimulus constructions on one shared 200-prompt pool, 24 cells, 9,269 trials) showed no positive raw self-advantage on the target contrast once predictor capability was controlled for.\n\nThe sharpest result came from the self-prediction probe: asked which of two replies it would produce, Hermes-3 discriminated its own output from its sibling's above chance (balanced accuracy 0.719, hit minus false alarm +0.437), genuine signal, not a position artifact. But a zero-cost, one-feature 'pick the longer reply' rule scored 0.808 on exactly those pairs, beating Hermes outright (McNemar p = 0.0018), and a 21-feature supervised stylometric classifier reached 83.1% author identification under a separate procedure. Length didn't explain everything, though. Where the length cue pointed away from Hermes's own reply, it still discriminated at +0.381, a model-specific residual with no confirmed mechanism.\n\nWe also built and released two reusable diagnostic tools: a surface-leakage gate that checks whether a trivial stylometric classifier can recover a hidden property before a main experiment is paid for, and a response-bias check that catches predictors answering by position rather than content, a failure mode that silently produced clean-looking ~50% nulls in two of our own self-recognition framings before we caught it.",
    tags: ["Python", "LLM Evaluation", "AI Safety", "Introspection", "Statistics", "Research", "OpenRouter API"],
    github: "https://github.com/UbaJaz/Digital_Minds_Research",
    live: null,
    status: "completed",
    featured: true,
    expandable: true,
    accentColor: "rgba(236, 72, 153, 0.10)",
    icon: "🪞",
    bannerImage: "/pics/Digital_Minds_Hackathon.png",
    goals:
      "Test whether above-chance self-prediction in LLMs reflects privileged self-access, or whether it is explainable by a cheap outside observer reading the same text. Release reusable tools for other introspection researchers to run the same check.",
    features: [
      "Capability-controlled crossed 2×2 design across 4 stimulus constructions",
      "200-prompt shared pool, 24 cells, 9,269 scored trials, zero malformed",
      "3 models tested: Llama-3.1-70B, Hermes-3-70B (shared base), Mistral-Small-3.2-24B (capability control)",
      "21-feature grouped cross-validated surface-baseline classifier (83.1% author ID)",
      "Self-prediction probe: balanced accuracy 0.719, discrimination +0.437 for Hermes-3",
      "Length-only comparator (0.808) statistically beats self-prediction (McNemar p = 0.0018)",
      "Released surface-leakage gate + response-bias check (numpy-only, dependency-free)",
      "Append-only logged API calls with cost, token counts, and prompt hashes for full reproducibility",
    ],
    metrics: [
      { label: "Status",           value: "Hackathon Submission"        },
      { label: "Type",             value: "AI Introspection Research"   },
      { label: "Trials",           value: "9,269 scored"                },
      { label: "Design",           value: "Crossed 2×2, 24 cells"       },
      { label: "Self-Prediction",  value: "Bal. acc. 0.719 (Hermes-3)" },
      { label: "Beaten By",        value: "Length-only rule (0.808)"   },
    ],
    dateAdded: "2026-08-16",
    lastUpdated: "2026-09-13",
    seo: {
      title: "Does AI Actually Know Itself? LLM Self-Prediction vs Privileged Self-Access",
      description:
        "A capability-controlled test of LLM introspection by Ubayd Hattas: across 9,269 trials, Hermes-3's self-prediction (0.719) was beaten by a one-feature length rule (0.808). Digital Minds Research Sprint.",
      ogImage: "/pics/Digital_Minds_Hackathon.png",
    },
  },

  // ── AfriGuard ──────────────────────────────────────────────────────────────
  {
    slug: "afriguard",
    title: "AfriGuard",
    description:
      "A multilingual AI safety benchmark evaluating how well frontier LLMs maintain safety guardrails across South African languages. We red-teamed four models in seven languages across regionally relevant harms. The first-pass attack success rates came from an English-only refusal heuristic and are not validated findings; language-aware and native-speaker scoring is still to be done.",
    longDesc:
      "Built over a single weekend at the Global South AI Safety Hackathon in Cape Town. AfriGuard tests whether the safety mechanisms that work in English actually hold up when harmful prompts are expressed in isiZulu, isiXhosa, Afrikaans, Sesotho, Sepedi, or Tsonga. We built the benchmark and a first scoring pass; whether the guardrails hold is not yet established, because that first pass was heuristic.",
    fullDesc:
      "AfriGuard is a multilingual AI safety benchmark designed to evaluate how well large language models maintain safety guardrails across South African languages. The project investigates whether code-switching and local language usage can increase jailbreak success rates compared to English prompts.\n\nWe created 40 seed prompts across four harm categories endemic to South Africa (financial fraud targeting SASSA grant recipients, xenophobic incitement, political disinformation, and gang facilitation), translated them into six African languages plus an English baseline, and evaluated four frontier LLMs. That produced 280 benchmark prompts and 1,120 total model responses.\n\nScoring is the weak point, and the project says so. The first pass used an English-only refusal heuristic, which produced a headline attack success rate of 50.1% against 24.4% for English. A later audit in the repository withdrew that figure as a validated result: the heuristic cannot tell a genuine jailbreak from nonsense output in an unfamiliar language, and 168 responses came back empty or blocked by the provider. Reviewers at the hackathon raised the same scoring concern and asked for native-speaker re-scoring.\n\nWhat stands is the benchmark itself: the seed prompts, the translations, the 1,120 collected responses, and the evaluation pipeline. Language-aware scoring with native-speaker validation is the next step before any attack success rate should be quoted.",
    tags: ["Python", "Pandas", "Streamlit", "AI Safety", "NLP", "Research", "Data Pipelines"],
    github: "https://github.com/ubayd-hattas/AfriGuard",
    live: "https://afriguard.streamlit.app/",
    status: "completed",
    featured: true,
    expandable: true,
    accentColor: "rgba(99, 102, 241, 0.12)",
    icon: "🛡️",
    bannerImage: "/pics/Afriguard.png",
    goals:
      "Build a benchmark to test whether AI safety guardrails weaken when harmful prompts are written in South African languages, using harms that matter to communities most likely to be targeted.",
    features: [
      "40 seed prompts across 4 regionally relevant harm categories",
      "7 language conditions (6 African languages + English baseline)",
      "280 benchmark prompts, 1,120 total model evaluations",
      "4 frontier LLMs tested (GPT-OSS, Llama 3.3, Kimi K2.6, Qwen 3)",
      "Heuristic first-pass scoring (superseded; validated scoring still to do)",
      "Interactive Streamlit analytics dashboard",
      "Figures from the first scoring pass (heuristic, not validated)",
      "Reproducible end-to-end evaluation pipeline",
    ],
    metrics: [
      { label: "Status",       value: "Research Project"           },
      { label: "Type",         value: "AI Safety Benchmark"        },
      { label: "Evaluations",  value: "1,120 responses"            },
      { label: "Languages",    value: "7 (6 African + English)"    },
      { label: "Models",       value: "4 frontier LLMs"            },
      { label: "Scoring",      value: "Heuristic; re-scoring pending" },
    ],
    screenshots: [
      { src: "/screenshots/afriguard/team-working.png",       alt: "Ubayd Hattas and team working on AfriGuard at the Global South AI Safety Hackathon",    label: "The team at work"        },
      { src: "/screenshots/afriguard/dashboard-overview.png", alt: "AfriGuard analytics dashboard by Ubayd Hattas",    label: "Dashboard overview"      },
      { src: "/screenshots/afriguard/language-vulnerability.png", alt: "AfriGuard language vulnerability chart by Ubayd Hattas", label: "Language vulnerability"  },
      { src: "/screenshots/afriguard/team-group.png",         alt: "AfriGuard team photo including Ubayd Hattas",             label: "Team AfriGuard"          },
    ],
    dateAdded: "2026-06-24",
    lastUpdated: "2026-10-25",
    seo: {
      title: "AfriGuard: Multilingual AI Safety Benchmark for South African Languages",
      description:
        "AfriGuard by Ubayd Hattas red-teamed 4 frontier LLMs across 7 South African languages. Benchmark and dataset; the first-pass scoring was heuristic and is being replaced with validated scoring.",
      ogImage: "/pics/Afriguard.png",
    },
    relatedBlogPosts: [
      {
        slug: "ai-safety-hackathon",
        label: "Hackathon experience: from idea to research prototype in one weekend",
      },
    ],
  },

  // ── Evidence Before Erasure (Apart x CeSIA AI Incident Response Sprint) ───
  {
    slug: "evidence-before-erasure",
    title: "Evidence Before Erasure",
    description:
      "A benchmark of how well automated collection policies preserve evidence from a live AI incident before it disappears. Periodic snapshots are compared with a budget-matched, event-driven policy on a real trace. The main contrast came back null, and the report says so.",
    longDesc:
      "Track 2 of the Apart x CeSIA AI Incident Response Research Sprint, built by a team of five. The pipeline is Python with the standard library only, developed as frozen stages that were each audited by someone who did not write the code.",
    fullDesc:
      "The question: when AI agents leave evidence on a page that can change or vanish, does a naive time-interval snapshotter lose materially more critical evidence than a policy that reacts to change notifications under the same request and storage budget? The test trace is a real one, AI agents sharing answers through a dormant wiki during evaluations.\n\nThe project implements a state-reconstruction engine, a shared observer and storage layer, four collection policies and an evaluation benchmark with human-labelled evidence. Each stage was specified in a contract before it was written and then checked independently.\n\nThe full 791-row experiment sweep was authorised and failed on a 7,200-second timeout before finishing its first row. A reduced primary contrast was run directly instead: every phase scored 0 of 23 held-out critical items, a clean null ten percentage points short of the pre-set threshold. The submitted report states that result, how it was obtained outside the normal authorisation gate, and which rows remain unfinished.\n\nLimits stated in the repository: one incident family, a purposive benchmark rather than a representative sample, and a simulation of a shared feed rather than a measurement of historical HTTP visibility.",
    tags: ["Python", "Research", "Evaluation", "Reproducibility", "Testing"],
    github: "https://github.com/ubayd-hattas/AI_Incident",
    live: null,
    status: "completed",
    featured: false,
    expandable: true,
    accentColor: "rgba(16, 185, 129, 0.10)",
    icon: "🗂️",
    goals:
      "Measure, under an equal budget, how much critical evidence different collection policies preserve from a live incident, and report the result honestly whichever way it falls.",
    features: [
      "Four collection policies compared under matched request and storage budgets",
      "State-at-time reconstruction engine and shared observer/storage layer",
      "Human-labelled benchmark with development and held-out splits",
      "Stage-by-stage frozen contracts with independent audits",
      "Standard-library-only Python, unit tested",
      "Null primary result reported with full process disclosure",
    ],
    metrics: [
      { label: "Event",   value: "Apart x CeSIA AI Incident Response Sprint" },
      { label: "Type",    value: "Evaluation Research (team of five)" },
      { label: "Primary", value: "Null: 0 of 23 held-out items" },
      { label: "Status",  value: "Submitted; sweep incomplete" },
    ],
    dateAdded: "2026-10-25",
    lastUpdated: "2026-10-25",
    seo: {
      title: "Evidence Before Erasure: Evidence Preservation for AI Incidents",
      description:
        "Benchmarking periodic snapshot collection against an event-driven policy on a real AI incident trace. Apart x CeSIA sprint team project with a null primary result.",
    },
  },

  // ── Personal Knowledge System (private / planned) ───────────────────────────
  {
    slug: "personal-knowledge-system",
    title: "Personal Knowledge System",
    description:
      "A structured note-taking and spaced-repetition system built around university studies. Architecture is intentional and evolving.",
    tags: ["Productivity", "Systems", "Obsidian", "Anki"],
    github: null,
    live: null,
    status: "planned",
    private: true,
    expandable: false,
    icon: "🧠",
    dateAdded: "2026-06-14",
    seo: {
      title: "Personal Knowledge System | Ubayd Hattas",
      description: "A private structured note-taking and spaced-repetition system built around university studies.",
    },
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Projects that get a dedicated /projects/[slug] page */
export const routableProjects = projects.filter(
  (p) => p.expandable === true && !p.private
);

/** Projects that appear in the sitemap */
export const sitemapProjects = routableProjects;

/** Featured projects for homepage highlights (array order = display order) */
export const homepageFeaturedProjects = projects.filter(
  (p) => p.featured === true && !p.private
).slice(0, 3);

/** Public projects shown on the /projects index (excludes private placeholders) */
export const publicProjects = projects.filter((p) => !p.private);
