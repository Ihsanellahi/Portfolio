"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaStore,
  FaBolt,
  FaCarBattery,
  FaHandshake,
  FaBatteryFull,
  FaClipboardList,
  FaBrain,
  FaRocket,
  FaPlane,
  FaUserMd,
  FaChartLine,
  FaHeadset,
  FaSearchDollar,
  FaHotel,
  FaNewspaper,
} from "react-icons/fa";
import React from "react";

/* ================= DATA ================= */

type CaseStudyEntry = {
  id: string;
  icon: React.ReactNode;
  title: string;
  category: "Electric Future" | "AI & Business Automation" | "Final Year Project";
  problem: string;
  result: string;
  tools: string[];
};

const caseStudies: CaseStudyEntry[] = [
  // Final Year Project
  {
    id: "fyp-hotel-management",
    icon: <FaHotel />,
    title: "AI-Powered Hotel Management System (FYP)",
    category: "Final Year Project",
    problem: "Hotels juggle bookings, complaints and emergencies across disconnected tools, with no self-service channel for guests.",
    result: "A complete guest booking + AI chat experience and a staff/admin dashboard with live analytics, deployed on Vercel.",
    tools: ["React", "TypeScript", "Tailwind CSS"],
  },

  // Electric Future automations
  {
    id: "evse-automation",
    icon: <FaBolt />,
    title: "EV Charger Automation: Survey to Installer Paid",
    category: "Electric Future",
    problem: "Quotes, payments, stock, installers and payouts spread across six disconnected tools.",
    result: "One source of truth across 19 tracked stages — chargers ship as soon as payment lands.",
    tools: ["HubSpot", "Zapier", "JumpTech"],
  },
  {
    id: "tesla-warranty",
    icon: <FaCarBattery />,
    title: "Tesla Warranty Replacement Program",
    category: "Electric Future",
    problem: "Each Tesla job needed manual checking, replies, ticketing and dispatch inside a tight service window.",
    result: "Every job tracked in one HubSpot pipeline, tested end to end against the service deadline.",
    tools: ["HubSpot", "Zapier", "JumpTech"],
  },
  {
    id: "partner-approval",
    icon: <FaHandshake />,
    title: "Partner Approval Automation",
    category: "Electric Future",
    problem: "Partner-channel orders sat in a manual review queue, with duplicate customers slipping through.",
    result: "Manual review queue removed and duplicate submissions stopped automatically.",
    tools: ["Monday.com", "Zapier", "HubSpot"],
  },
  {
    id: "bess-workflows",
    icon: <FaBatteryFull />,
    title: "BESS Workflow Mapping & Documentation",
    category: "Electric Future",
    problem: "14 production Zaps ran the battery sales journey with no single view of what each one did.",
    result: "First end-to-end map of the journey, built for faster troubleshooting and change planning.",
    tools: ["Zapier", "Pylon", "Miro"],
  },
  {
    id: "ops-reporting",
    icon: <FaClipboardList />,
    title: "Tech Support Ticket Reporting",
    category: "Electric Future",
    problem: "Open Jira tickets were easy to lose track of, with no regular ageing view for owners.",
    result: "Ageing reports three times a day — overdue work gets spotted early.",
    tools: ["Jira", "Confluence"],
  },

  // AI & business automation systems
  {
    id: "triton-content-automation",
    icon: <FaNewspaper />,
    title: "Triton — AI Content Automation System",
    category: "AI & Business Automation",
    problem: "Turning a market report into an eblast, blog post and social slides meant drafting three versions by hand and hoping KPIs and style stayed consistent.",
    result: "One upload now produces all three, auto-validated and auto-retried up to 4 times before a human ever sees it.",
    tools: ["FastAPI", "OpenAI Vision", "Playwright"],
  },
  {
    id: "mr-electronics-automation",
    icon: <FaStore />,
    title: "MR Electronics — Shopify Store Automation & AI Support Agent",
    category: "AI & Business Automation",
    problem: "Manual order entry, lost abandoned-cart revenue, and no retention or support automation.",
    result: "An estimated 4-6 hours saved daily, 24/7 AI WhatsApp support, one real-time dashboard.",
    tools: ["Shopify", "n8n", "WhatsApp API"],
  },
  {
    id: "rag-chatbot",
    icon: <FaBrain />,
    title: "RAG Based ChatBot System",
    category: "AI & Business Automation",
    problem: "Repetitive policy, pricing and product questions consumed hours of support time.",
    result: "Up to 95% fewer repetitive queries, with every answer grounded in company data.",
    tools: ["n8n", "OpenAI", "Pinecone"],
  },
  {
    id: "bizpilot",
    icon: <FaRocket />,
    title: "BizPilot AI — Business Operating System",
    category: "AI & Business Automation",
    problem: "Small businesses can't afford enterprise-grade automation software.",
    result: "Four automation modules running live on one platform, built at zero licensing cost.",
    tools: ["n8n", "Gemini AI", "Vercel"],
  },
  {
    id: "travel-ai",
    icon: <FaPlane />,
    title: "AI Travel Package Automation System",
    category: "AI & Business Automation",
    problem: "Manual itinerary building and pricing slowed down travel agents handling multiple clients.",
    result: "Planning time cut by over 95%, with instant delivery via Email and WhatsApp.",
    tools: ["n8n", "Gemini AI", "Twilio"],
  },
  {
    id: "medical",
    icon: <FaUserMd />,
    title: "AI Medical Intake System",
    category: "AI & Business Automation",
    problem: "Manual patient intake delayed triage and overloaded clinic staff.",
    result: "Faster, AI-prioritized intake with instant doctor notifications.",
    tools: ["n8n", "OpenAI"],
  },
  {
    id: "lead",
    icon: <FaChartLine />,
    title: "Smart Lead Capture System",
    category: "AI & Business Automation",
    problem: "Leads tracked in spreadsheets led to missed and delayed follow-ups.",
    result: "Manual workload cut by up to 75%, with 60% more response opportunities captured.",
    tools: ["n8n", "CRM", "WhatsApp API"],
  },
  {
    id: "support",
    icon: <FaHeadset />,
    title: "AI Support Ticket System",
    category: "AI & Business Automation",
    problem: "Support teams manually classified and replied to every incoming ticket.",
    result: "Faster responses with 24/7 AI-classified, priority-based ticket handling.",
    tools: ["n8n", "OpenAI"],
  },
  {
    id: "business-lead",
    icon: <FaSearchDollar />,
    title: "Business Lead Generation & Intelligence Agent",
    category: "AI & Business Automation",
    problem: "Sourcing verified business leads by hand was slow and did not scale.",
    result: "Manual research time cut by over 90%, with structured leads produced at scale.",
    tools: ["n8n", "OpenAI", "Google Sheets"],
  },
];

/* ================= CARD ================= */

function CaseStudyCard({ entry, index }: { entry: CaseStudyEntry; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.08 }}
      className="group p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 transition flex flex-col"
    >
      <div className="flex items-center gap-3">
        <span className="text-xl text-blue-500">{entry.icon}</span>
        <h3 className="text-lg font-semibold leading-snug">{entry.title}</h3>
      </div>

      <div className="mt-4 space-y-3 flex-1">
        <p className="text-sm text-gray-400">
          <span className="text-red-400 font-medium">Problem — </span>
          {entry.problem}
        </p>
        <p className="text-sm text-gray-400">
          <span className="text-green-400 font-medium">Result — </span>
          {entry.result}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-5">
        {entry.tools.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-full text-xs bg-white/5 text-gray-300 border border-white/10"
          >
            {t}
          </span>
        ))}
      </div>

      <Link
        href={`/case-studies/${entry.id}`}
        className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-blue-400 group-hover:text-blue-300 transition"
      >
        Read case study
        <span className="transition group-hover:translate-x-1">→</span>
      </Link>
    </motion.div>
  );
}

/* ================= PAGE ================= */

export default function CaseStudies() {
  const fyp = caseStudies.filter((c) => c.category === "Final Year Project");
  const electricFuture = caseStudies.filter((c) => c.category === "Electric Future");
  const aiAutomation = caseStudies.filter((c) => c.category === "AI & Business Automation");

  return (
    <section className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-all duration-700">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent dark:from-blue-500/20 dark:via-purple-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-5xl font-bold">Case Studies</h1>
          <p className="text-gray-400 mt-4">
            Real automation systems delivering real results
          </p>
        </div>

        {/* FINAL YEAR PROJECT */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <h2 className="text-sm font-semibold tracking-widest text-amber-400 uppercase">
              Final Year Project
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fyp.map((entry, i) => (
              <CaseStudyCard key={entry.id} entry={entry} index={i} />
            ))}
          </div>
        </div>

        {/* ELECTRIC FUTURE */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <h2 className="text-sm font-semibold tracking-widest text-blue-400 uppercase">
              Electric Future
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {electricFuture.map((entry, i) => (
              <CaseStudyCard key={entry.id} entry={entry} index={i} />
            ))}
          </div>
        </div>

        {/* AI & BUSINESS AUTOMATION */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            <h2 className="text-sm font-semibold tracking-widest text-purple-400 uppercase">
              AI & Business Automation
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiAutomation.map((entry, i) => (
              <CaseStudyCard key={entry.id} entry={entry} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
