"use client";
import { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, Phone, ExternalLink, ChevronDown,
  Database, BarChart2, Code2, FileSpreadsheet, Cloud, TrendingUp,
  Briefcase, GraduationCap, Award, Terminal, Menu, X, ArrowUpRight,
  Download, MessageCircle,
} from "lucide-react";

// ── DATA ──────────────────────────────────────────────────────

const SKILLS = [
  { category: "Languages & Analysis", color: "#22d3ee", items: [
    { name: "Python", level: 85 }, { name: "SQL", level: 90 },
    { name: "Pandas / NumPy", level: 82 }, { name: "Matplotlib / Seaborn", level: 78 },
  ]},
  { category: "BI & Visualisation", color: "#34d399", items: [
    { name: "Power BI", level: 85 }, { name: "Microsoft Excel (Adv.)", level: 90 },
    { name: "DAX", level: 75 }, { name: "Power Query", level: 80 },
  ]},
  { category: "Databases", color: "#a78bfa", items: [
    { name: "MySQL", level: 88 }, { name: "PostgreSQL", level: 80 },
    { name: "Data Cleaning", level: 85 }, { name: "AWS RDS", level: 65 },
  ]},
  { category: "Business Analysis", color: "#fb923c", items: [
    { name: "Requirements Gathering", level: 80 }, { name: "KPI Reporting", level: 85 },
    { name: "Gap Analysis", level: 75 }, { name: "Stakeholder Mgmt", level: 78 },
  ]},
];

const TOOLS = [
  { name: "Python",        icon: Code2,          color: "#22d3ee" },
  { name: "SQL",           icon: Database,       color: "#34d399" },
  { name: "Power BI",      icon: BarChart2,      color: "#a78bfa" },
  { name: "Excel",         icon: FileSpreadsheet,color: "#fb923c" },
  { name: "Jupyter",       icon: Terminal,       color: "#f472b6" },
  { name: "Git / GitHub",  icon: Code2,          color: "#22d3ee" },
  { name: "AWS RDS",       icon: Cloud,          color: "#34d399" },
  { name: "PostgreSQL",    icon: Database,       color: "#a78bfa" },
];

const EXPERIENCE = [
  {
    role: "Business Analyst Intern",
    company: "Unacademy",
    location: "Bengaluru",
    period: "March 2026 – August 2026",
    color: "#22d3ee",
    points: [
      "Developed Python scripts to automate YouTube data collection and streamline reporting workflows, reducing manual effort significantly.",
      "Queried and analysed content performance, revenue, views, and engagement data using SQL and Python to generate actionable insights.",
      "Built structured KPI reports and analytical workflows to evaluate content performance, identify growth opportunities, and support data-driven decision-making.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "JRD Nimbus Hyundai",
    location: "On-site",
    period: "May 2025 – July 2025",
    color: "#34d399",
    points: [
      "Analysed 2025 Hyundai sales data to identify top-performing models, regional sales trends, and seasonal demand patterns.",
      "Developed interactive Power BI dashboards to monitor sales KPIs, revenue contribution, and dealership performance.",
      "Cleaned, transformed, and validated 1,000+ Excel records to improve data quality and reporting accuracy.",
      "Wrote SQL queries to extract, aggregate, and analyse transactional data for management reporting and business insights.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Employee Trends Analysis",
    subtitle: "HR Analytics with MySQL & Python",
    link: "https://github.com/thesayambatra/Employee-Trends-Analysis-SQL",
    color: "#22d3ee",
    tags: ["Python", "MySQL", "Pandas", "SQL", "ETL"],
    description: "Analysed 1,470 employee records using MySQL and Python to uncover attrition patterns, job satisfaction trends, and workforce distribution. Built an ETL pipeline to load CSV data into MySQL, then wrote complex SQL queries to identify high-risk demographics. Key finding: employees under 35 account for 21–38% turnover.",
    icon: Database,
  },
  {
    title: "Business Performance Analysis",
    subtitle: "Executive Power BI Dashboard",
    link: "https://github.com/thesayambatra/Business-Performance-Analysis",
    color: "#a78bfa",
    tags: ["Power BI", "DAX", "SQL", "Power Query", "Excel"],
    description: "Executive-level Power BI dashboard on a 200,000-row dataset monitoring revenue, client satisfaction, and project performance across regions and departments. Identified that 33% of projects were at-risk and North America led in both revenue and satisfaction scores.",
    icon: BarChart2,
  },
  {
    title: "Customer Churn Classification",
    subtitle: "End-to-End ML + Power BI",
    link: "https://github.com/thesayambatra/Customer-Churn-Classification",
    color: "#34d399",
    tags: ["Python", "scikit-learn", "Pandas", "Seaborn", "Power BI"],
    description: "End-to-end churn prediction for a telecom company. Performed EDA identifying contract type and tenure as strongest churn drivers, trained multiple classification models with scikit-learn, and complemented the ML model with a Power BI dashboard for stakeholders to monitor at-risk customers in real time.",
    icon: TrendingUp,
  },
  {
    title: "Customer Churn Analysis",
    subtitle: "Predictive Power BI Dashboard",
    link: "https://github.com/thesayambatra/Customer-Churn-PowerBI",
    color: "#fb923c",
    tags: ["Power BI", "Excel", "DAX", "Customer Analytics"],
    description: "Predictive customer analytics dashboard in Power BI that segments customers by churn risk and enables proactive retention strategies. Includes a customer risk analysis view and stakeholder communication report summarising key findings and recommended next steps.",
    icon: BarChart2,
  },
  {
    title: "House Price Prediction",
    subtitle: "ML Regression — 87.16% R²",
    link: "https://github.com/thesayambatra/House-Price-Prediction",
    color: "#f472b6",
    tags: ["Python", "scikit-learn", "XGBoost", "Pandas", "Seaborn"],
    description: "Machine learning regression model predicting house prices using the Kaggle dataset. Evaluated 9 models through cross-validation and selected GradientBoostingRegressor as best performer, achieving 87.16% R². Includes full EDA, feature engineering, one-hot encoding, and standardisation pipeline.",
    icon: Code2,
  },
  {
    title: "Pizza Sales Analysis",
    subtitle: "Interactive Power BI Sales Dashboard",
    link: "https://github.com/thesayambatra/Pizza-Sales-Analysis",
    color: "#facc15",
    tags: ["Power BI", "Excel", "CSV", "Sales Analytics"],
    description: "Interactive Power BI dashboard analysing pizza sales to identify revenue trends, top-selling products, and peak order periods. Found Classic pizzas and Large size drive the most revenue, with Friday and Saturday evenings being the busiest. Designed with a custom PowerPoint background for a polished presentation.",
    icon: TrendingUp,
  },
];

const CERTS = [
  { title: "Full Stack Developer Certification", issuer: "Ducat India",           color: "#22d3ee" },
  { title: "Exploring Internet of Things",       issuer: "Cisco Networking Academy", color: "#34d399" },
  { title: "AI & Machine Learning",              issuer: "Intel Unnati · Christ University", color: "#a78bfa" },
  { title: "AWS Academy Graduate",               issuer: "Amazon Web Services",    color: "#fb923c" },
  { title: "Data Science Foundations L1",        issuer: "IBM · Google",           color: "#f472b6" },
];

const NAV = ["About", "Skills", "Experience", "Projects", "Certifications", "Contact"];

// ── NAVBAR ────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ background: scrolled || menuOpen ? "rgba(5,8,16,0.97)" : "transparent", backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none", borderBottom: scrolled || menuOpen ? "1px solid #1e2d3d" : "none" }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        <div className="font-mono text-sm font-semibold" style={{ color: "#22d3ee" }}>
          <span style={{ color: "#64748b" }}>~/</span>sayam<span style={{ color: "#a78bfa" }}>.py</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {NAV.map((item) => (
            <button key={item} onClick={() => scrollTo(item)}
              className="text-sm font-medium transition-colors hover:text-cyan-400"
              style={{ color: "rgba(241,245,249,0.6)", fontFamily: "JetBrains Mono, monospace" }}>
              {item}
            </button>
          ))}
          <a href="https://github.com/thesayambatra" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg transition-all hover:scale-110" style={{ color: "rgba(241,245,249,0.6)" }}>
            <Github size={18} />
          </a>
        </div>
        <button className="md:hidden p-2 -mr-2" aria-label={menuOpen ? "Close menu" : "Open menu"} style={{ color: "rgba(241,245,249,0.8)" }} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t px-5 py-2" style={{ background: "rgba(5,8,16,0.98)", borderColor: "#1e2d3d" }}>
          {NAV.map((item, i) => (
            <button key={item} onClick={() => scrollTo(item)}
              className="flex items-center gap-3 w-full text-left text-base font-medium py-3.5 border-b last:border-b-0"
              style={{ color: "rgba(241,245,249,0.85)", fontFamily: "JetBrains Mono, monospace", borderColor: "#1e2d3d" }}>
              <span className="text-xs" style={{ color: "#22d3ee" }}>0{i + 1}</span>
              {item}
            </button>
          ))}
          <div className="flex gap-3 py-4">
            <a href="https://github.com/thesayambatra" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #1e2d3d", color: "#94a3b8" }}>
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/sayam-batra-98253a269" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #1e2d3d", color: "#94a3b8" }}>
              <Linkedin size={18} />
            </a>
            <a href="/portfolio/Resume-Sayam-Batra.pdf" download="Resume-Sayam-Batra.pdf"
              className="flex-1 h-11 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold" style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)", color: "#34d399" }}>
              <Download size={16} /> Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────
function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Data Analyst", "Business Intelligence Engineer", "SQL Developer", "Python Automation"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) { setTimeout(() => setDeleting(true), 1800); }
        else setCharIdx((c) => c + 1);
      } else {
        setTyped(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) { setDeleting(false); setRoleIdx((i) => (i + 1) % roles.length); setCharIdx(0); }
        else setCharIdx((c) => c - 1);
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section id="about" className="relative md:min-h-screen flex items-center grid-bg pt-16 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-20 left-0 md:left-1/4 w-64 h-64 md:w-96 md:h-96 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(34,211,238,0.06)" }} />
      <div className="absolute bottom-20 right-0 md:right-1/4 w-64 h-64 md:w-96 md:h-96 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(167,139,250,0.06)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-14 md:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="min-w-0">
            {/* Terminal badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md mb-5 md:mb-6 font-mono text-[11px] sm:text-xs"
              style={{ background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.2)", color: "#22d3ee" }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </div>

            <h1 className="text-[2.75rem] leading-[0.95] sm:text-6xl lg:text-7xl font-black tracking-tight mb-3">
              Sayam<br />
              <span style={{ color: "#22d3ee" }}>Batra</span>
            </h1>

            {/* Typewriter */}
            <div className="text-base sm:text-xl font-mono mb-5 md:mb-6 h-7 sm:h-8 whitespace-nowrap overflow-hidden" style={{ color: "#a78bfa" }}>
              {typed}<span className="cursor-blink" style={{ color: "#22d3ee" }}>|</span>
            </div>

            <p className="text-[15px] sm:text-base mb-7 md:mb-8 leading-relaxed max-w-[480px]" style={{ color: "#94a3b8" }}>
              BCA student at Christ University, Delhi NCR with hands-on experience at Unacademy and JRD Nimbus Hyundai.
              I turn messy data into clear decisions using Python, SQL, and Power BI.
            </p>

            {/* Buttons — stacked full-width on phones, inline from sm up */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 mb-7 md:mb-8">
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="col-span-2 sm:col-span-1 px-6 py-3.5 sm:py-3 rounded-lg font-semibold text-sm transition-all active:scale-95 sm:hover:scale-105"
                style={{ background: "linear-gradient(135deg,#22d3ee,#a78bfa)", color: "#050810" }}>
                View Projects
              </button>
              <a href="mailto:sayambatra20@gmail.com"
                className="px-4 sm:px-6 py-3.5 sm:py-3 rounded-lg font-semibold text-sm transition-all active:scale-95 sm:hover:scale-105 flex items-center justify-center gap-2"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #1e2d3d", color: "#f1f5f9" }}>
                <Mail size={15} /> Contact
              </a>
              <a href="/portfolio/Resume-Sayam-Batra.pdf" download="Resume-Sayam-Batra.pdf"
                className="px-4 sm:px-6 py-3.5 sm:py-3 rounded-lg font-semibold text-sm transition-all active:scale-95 sm:hover:scale-105 flex items-center justify-center gap-2"
                style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.3)", color: "#34d399" }}>
                <Download size={15} /> Resume
              </a>
            </div>

            {/* Contact links — icon buttons on phones, labelled pills on larger screens */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {[
                { icon: Mail,           label: "sayambatra20@gmail.com",      short: "Email",    href: "mailto:sayambatra20@gmail.com" },
                { icon: Phone,          label: "+91 7840025266",              short: "Call",     href: "tel:+917840025266" },
                { icon: MessageCircle,  label: "WhatsApp",                    short: "WhatsApp", href: "https://wa.me/7840025266" },
                { icon: Linkedin,       label: "linkedin.com/in/sayam-batra", short: "LinkedIn", href: "https://linkedin.com/in/sayam-batra-98253a269" },
                { icon: Github,         label: "github.com/thesayambatra",    short: "GitHub",   href: "https://github.com/thesayambatra" },
              ].map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" aria-label={c.short}
                  className="flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium transition-all sm:hover:scale-105"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1e2d3d", color: "#94a3b8" }}>
                  <c.icon size={16} className="sm:w-[13px] sm:h-[13px]" />
                  <span className="hidden sm:inline">{c.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Profile card — shown on every device */}
          <div className="min-w-0">
            <div className="rounded-2xl p-5 sm:p-6 gradient-border">
              <div className="font-mono text-[11px] sm:text-xs mb-4" style={{ color: "#64748b" }}>
                <span style={{ color: "#22d3ee" }}>import</span> sayam <span style={{ color: "#22d3ee" }}>from</span>{" "}
                <span style={{ color: "#34d399" }}>'./analyst'</span>
              </div>
              <div className="space-y-2.5 sm:space-y-3 font-mono text-xs sm:text-sm">
                {[
                  { key: "name",       val: '"Sayam Batra"',           c: "#f1f5f9" },
                  { key: "role",       val: '"Data Analyst"',           c: "#34d399" },
                  { key: "location",   val: '"Delhi NCR, India"',       c: "#f1f5f9" },
                  { key: "education",  val: '"BCA · Christ University"', c: "#a78bfa" },
                  { key: "gpa",        val: "8.09",                     c: "#22d3ee" },
                  { key: "tools",      val: '["Python","SQL","PowerBI"]',c: "#fb923c" },
                  { key: "experience", val: '"2 Internships"',           c: "#34d399" },
                  { key: "status",     val: '"Open to Work ✓"',          c: "#22d3ee" },
                ].map((r) => (
                  <div key={r.key} className="flex items-baseline gap-2 sm:gap-3 min-w-0">
                    <span className="w-[5.5rem] sm:w-24 flex-shrink-0" style={{ color: "#a78bfa" }}>{r.key}</span>
                    <span style={{ color: "#64748b" }}>:</span>
                    <span className="min-w-0 break-words" style={{ color: r.c }}>{r.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 animate-bounce" style={{ color: "#1e2d3d" }}>
          <ChevronDown size={20} />
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="mb-8 md:mb-12">
          <div className="font-mono text-xs mb-2" style={{ color: "#22d3ee" }}>// skills.py</div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Technical Stack</h2>
          <div className="w-16 h-1 mt-3 rounded" style={{ background: "linear-gradient(to right,#22d3ee,#a78bfa)" }} />
        </div>

        {/* Tool pills */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 md:mb-12">
          {TOOLS.map((t) => (
            <div key={t.name}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all sm:hover:scale-105"
              style={{ background: `${t.color}10`, border: `1px solid ${t.color}30`, color: t.color }}>
              <t.icon size={15} />
              {t.name}
            </div>
          ))}
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {SKILLS.map((cat) => (
            <div key={cat.category} className="rounded-xl p-5 sm:p-6" style={{ background: "#0d1120", border: "1px solid #1e2d3d" }}>
              <h3 className="font-semibold mb-5 text-sm" style={{ color: cat.color }}>{cat.category}</h3>
              <div className="space-y-4">
                {cat.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-1.5" style={{ color: "rgba(241,245,249,0.7)" }}>
                      <span>{skill.name}</span>
                      <span className="font-mono" style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="rounded-full overflow-hidden h-1.5" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%`, background: `linear-gradient(to right,${cat.color}99,${cat.color})` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── EXPERIENCE ────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24" style={{ background: "#080c18" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="mb-8 md:mb-12">
          <div className="font-mono text-xs mb-2" style={{ color: "#34d399" }}>// experience.sql</div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Work Experience</h2>
          <div className="w-16 h-1 mt-3 rounded" style={{ background: "linear-gradient(to right,#34d399,#22d3ee)" }} />
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="rounded-xl p-5 sm:p-6 transition-all hover:scale-[1.01]"
              style={{ background: "#0d1120", border: `1px solid ${exp.color}30` }}>
              <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap items-start justify-between gap-3 sm:gap-4 mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{exp.role}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-semibold text-sm" style={{ color: exp.color }}>{exp.company}</span>
                    <span className="text-xs" style={{ color: "#64748b" }}>· {exp.location}</span>
                  </div>
                </div>
                <span className="font-mono text-xs px-3 py-1.5 rounded-md flex-shrink-0"
                  style={{ background: `${exp.color}10`, color: exp.color, border: `1px solid ${exp.color}30` }}>
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2">
                {exp.points.map((p, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Education */}
          <div className="rounded-xl p-5 sm:p-6" style={{ background: "#0d1120", border: "1px solid rgba(167,139,250,0.3)" }}>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-start justify-between gap-3 sm:gap-4">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(167,139,250,0.1)" }}>
                  <GraduationCap size={20} style={{ color: "#a78bfa" }} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">Bachelor of Computer Applications (BCA)</h3>
                  <div className="text-sm mt-0.5" style={{ color: "#a78bfa" }}>Christ University, Delhi NCR Campus</div>
                  <div className="font-mono text-xs mt-1" style={{ color: "#64748b" }}>GPA: <span style={{ color: "#34d399" }}>8.09 / 10</span></div>
                </div>
              </div>
              <span className="font-mono text-xs px-3 py-1.5 rounded-md flex-shrink-0"
                style={{ background: "rgba(167,139,250,0.08)", color: "#a78bfa", border: "1px solid rgba(167,139,250,0.2)" }}>
                July 2023 – July 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── PROJECTS ─────────────────────────────────────────────────
function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="mb-8 md:mb-12">
          <div className="font-mono text-xs mb-2" style={{ color: "#a78bfa" }}>// projects.ipynb</div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Projects</h2>
          <div className="w-16 h-1 mt-3 rounded" style={{ background: "linear-gradient(to right,#a78bfa,#22d3ee)" }} />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => (
            <div key={i}
              className="rounded-xl p-5 sm:p-6 flex flex-col transition-all hover:scale-[1.02] group"
              style={{ background: "#0d1120", border: `1px solid ${p.color}25` }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${p.color}12` }}>
                  <p.icon size={20} style={{ color: p.color }} />
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}
                    className="flex items-center gap-1.5 px-3 py-2 -mr-1 rounded-lg text-xs font-mono transition-all sm:hover:scale-105"
                    style={{ color: p.color, background: `${p.color}10`, border: `1px solid ${p.color}25` }}>
                    <Github size={14} /> Code <ArrowUpRight size={13} />
                  </a>
                )}
              </div>

              <h3 className="text-base font-bold text-white mb-0.5">{p.title}</h3>
              <div className="text-xs mb-3 font-mono" style={{ color: p.color }}>{p.subtitle}</div>
              <p className="text-sm flex-1 mb-4 leading-relaxed" style={{ color: "#94a3b8" }}>{p.description}</p>

              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded font-mono"
                    style={{ background: `${p.color}10`, color: p.color, border: `1px solid ${p.color}25` }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm font-mono" style={{ color: "#64748b" }}>
          <a href="https://github.com/thesayambatra" target="_blank" rel="noopener noreferrer" style={{ color: "#22d3ee" }}>github.com/thesayambatra →</a>
        </div>
      </div>
    </section>
  );
}

// ── CERTIFICATIONS ────────────────────────────────────────────
function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24" style={{ background: "#080c18" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="mb-8 md:mb-12">
          <div className="font-mono text-xs mb-2" style={{ color: "#fb923c" }}>// certs.json</div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Certifications</h2>
          <div className="w-16 h-1 mt-3 rounded" style={{ background: "linear-gradient(to right,#fb923c,#f472b6)" }} />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTS.map((c, i) => (
            <div key={i} className="rounded-xl p-5 flex items-start gap-4 transition-all hover:scale-[1.02]"
              style={{ background: "#0d1120", border: `1px solid ${c.color}25` }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${c.color}12` }}>
                <Award size={18} style={{ color: c.color }} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white leading-tight">{c.title}</div>
                <div className="text-xs mt-1" style={{ color: c.color }}>{c.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────────────────
function Contact() {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate — connect to Formspree or similar in production
    setTimeout(() => setStatus("sent"), 1200);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <div className="mb-8 md:mb-12 text-center">
          <div className="font-mono text-xs mb-2" style={{ color: "#22d3ee" }}>// contact.py</div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Get In Touch</h2>
          <p className="mt-3 text-sm sm:text-base" style={{ color: "#94a3b8" }}>
            Open to data analyst roles, internships and collaborations.
          </p>
          <div className="w-16 h-1 mt-4 rounded mx-auto" style={{ background: "linear-gradient(to right,#22d3ee,#a78bfa)" }} />
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {/* Info */}
          <div className="space-y-3 sm:space-y-4">
            {[
              { icon: Mail,          label: "Email",     val: "sayambatra20@gmail.com",      href: "mailto:sayambatra20@gmail.com" },
              { icon: Phone,         label: "Phone",     val: "+91 7840025266",               href: "tel:+917840025266" },
              { icon: MessageCircle, label: "WhatsApp",  val: "wa.me/7840025266",             href: "https://wa.me/7840025266" },
              { icon: Linkedin,      label: "LinkedIn",  val: "linkedin.com/in/sayam-batra", href: "https://linkedin.com/in/sayam-batra-98253a269" },
              { icon: Github,        label: "GitHub",    val: "github.com/thesayambatra",    href: "https://github.com/thesayambatra" },
            ].map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl transition-all sm:hover:scale-[1.02] group"
                style={{ background: "#0d1120", border: "1px solid #1e2d3d" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(34,211,238,0.08)" }}>
                  <item.icon size={18} style={{ color: "#22d3ee" }} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs" style={{ color: "#64748b" }}>{item.label}</div>
                  <div className="text-sm font-medium text-white truncate">{item.val}</div>
                </div>
                <ExternalLink size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#22d3ee" }} />
              </a>
            ))}
          </div>

          {/* Form */}
          {status === "sent" ? (
            <div className="rounded-xl p-8 flex flex-col items-center justify-center text-center"
              style={{ background: "#0d1120", border: "1px solid rgba(52,211,153,0.3)" }}>
              <div className="text-4xl mb-3">✅</div>
              <div className="text-lg font-bold text-white mb-1">Message Sent!</div>
              <div className="text-sm" style={{ color: "#64748b" }}>I'll get back to you soon.</div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {[
                { id: "name",    type: "text",  placeholder: "Your Name" },
                { id: "email",   type: "email", placeholder: "your@email.com" },
              ].map((f) => (
                <input key={f.id} type={f.type} required placeholder={f.placeholder}
                  value={(form as any)[f.id]}
                  onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg text-base sm:text-sm outline-none transition-all"
                  style={{ background: "#0d1120", border: "1px solid #1e2d3d", color: "#f1f5f9" }}
                  onFocus={(e) => e.target.style.borderColor = "#22d3ee"}
                  onBlur={(e) => e.target.style.borderColor = "#1e2d3d"}
                />
              ))}
              <textarea required rows={4} placeholder="Your message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg text-base sm:text-sm outline-none resize-none transition-all"
                style={{ background: "#0d1120", border: "1px solid #1e2d3d", color: "#f1f5f9" }}
                onFocus={(e) => e.target.style.borderColor = "#22d3ee"}
                onBlur={(e) => e.target.style.borderColor = "#1e2d3d"}
              />
              <button type="submit" disabled={status === "sending"}
                className="w-full py-3 rounded-lg font-semibold text-sm transition-all hover:scale-[1.02] disabled:opacity-60"
                style={{ background: "linear-gradient(135deg,#22d3ee,#a78bfa)", color: "#050810" }}>
                {status === "sending" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="pt-10 pb-28 md:pb-10 border-t" style={{ borderColor: "#1e2d3d" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="font-mono text-xs sm:text-sm" style={{ color: "#64748b" }}>
          <span style={{ color: "#22d3ee" }}>sayam</span>.<span style={{ color: "#a78bfa" }}>batra</span>
          <span style={{ color: "#1e2d3d" }}> // </span>
          <span>data analyst · delhi ncr</span>
        </div>
        <div className="flex items-center gap-4">
          {[
            { icon: Github,        href: "https://github.com/thesayambatra" },
            { icon: Linkedin,      href: "https://linkedin.com/in/sayam-batra-98253a269" },
            { icon: MessageCircle, href: "https://wa.me/7840025266" },
            { icon: Mail,          href: "mailto:sayambatra20@gmail.com" },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              className="p-2 rounded-lg transition-all hover:scale-110" style={{ color: "#64748b" }}>
              <s.icon size={18} />
            </a>
          ))}
        </div>
        <div className="font-mono text-xs" style={{ color: "#475569" }}>
          © 2026 Sayam Batra
        </div>
      </div>
    </footer>
  );
}

// ── WHATSAPP FLOAT ───────────────────────────────────────────
function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/7840025266"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all active:scale-95 sm:hover:scale-110"
      style={{
        background: "#25D366",
        boxShadow: "0 0 20px rgba(37,211,102,0.5), 0 0 40px rgba(37,211,102,0.25)",
      }}
      aria-label="Chat on WhatsApp"
    >
      {/* WhatsApp SVG icon */}
      <svg viewBox="0 0 32 32" fill="white" xmlns="http://www.w3.org/2000/svg" className="relative z-10 w-6 h-6 sm:w-7 sm:h-7">
        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.655 4.829 1.797 6.854L2 30l7.348-1.775A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.826-1.594l-.418-.248-4.361 1.054 1.085-4.25-.272-.435A11.46 11.46 0 0 1 4.5 16C4.5 9.596 9.596 4.5 16 4.5S27.5 9.596 27.5 16 22.404 27.5 16 27.5zm6.29-8.61c-.345-.172-2.04-1.006-2.356-1.12-.316-.115-.546-.172-.776.172-.23.345-.89 1.12-1.09 1.35-.2.23-.4.258-.745.086-.345-.172-1.456-.537-2.773-1.71-1.025-.914-1.717-2.043-1.918-2.388-.2-.345-.021-.531.15-.703.155-.155.345-.402.517-.603.172-.2.23-.345.345-.575.115-.23.057-.432-.029-.603-.086-.172-.776-1.87-1.063-2.56-.28-.672-.565-.58-.776-.59l-.66-.011a1.265 1.265 0 0 0-.918.432c-.316.345-1.207 1.179-1.207 2.876 0 1.697 1.235 3.337 1.407 3.567.172.23 2.43 3.71 5.888 5.205.823.355 1.465.567 1.966.726.826.263 1.578.226 2.172.137.663-.099 2.04-.833 2.328-1.638.287-.805.287-1.495.2-1.638-.086-.143-.316-.23-.66-.402z"/>
      </svg>
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping"
        style={{ background: "rgba(37,211,102,0.3)" }}
      />
    </a>
  );
}
export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
