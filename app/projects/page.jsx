"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: "fyp-hotel-management",
    title: "AI-Powered Hotel Management System (FYP)",
    desc: "Final Year Project: a full-stack hotel platform with a guest-facing AI chat and booking experience plus a role-based staff dashboard for bookings, complaints, emergencies and analytics. Live on Vercel.",
    image: "/fyp-hotel-management.png",
    badge: "Final Year Project",
  },
  {
    id: "mr-electronics-automation",
    title: "MR Electronics — Shopify Store Automation & AI Support Agent",
    desc: "End-to-end Shopify automation on n8n: order and CRM capture, abandoned cart recovery, win-back campaigns, review requests, inventory alerts, a 24/7 AI WhatsApp agent and a real-time Next.js dashboard.",
    image: "/mr-electronics-workflow.png",
    badge: "Shopify Automation",
  },
  {
    id: "evse-automation",
    title: "EV Charger Automation: Survey to Installer Paid",
    desc: "End-to-end EV charger journey across HubSpot, Zapier, JumpTech, Xero, Cypher and Mailgun: automatic quotes, two payment paths, dispatch on payment and installer payout.",
    image: null,
    tools: ["HubSpot", "Zapier", "JumpTech", "Xero", "Cypher"],
    badge: "Electric Future",
  },
  {
    id: "tesla-warranty",
    title: "Tesla Warranty Replacement Program",
    desc: "Email intake to closed ticket for Tesla Wall Connector replacements: validation, automatic replies to Tesla, ticket and project creation, charger dispatch and status sync.",
    image: null,
    tools: ["HubSpot", "Zapier", "JumpTech", "Cypher"],
    badge: "Electric Future",
  },
  {
    id: "partner-approval",
    title: "Partner Approval Automation",
    desc: "Replaced manual approval of partner-channel BiDi orders with a Google Sheets log and an automatic duplicate check between Monday.com and HubSpot.",
    image: null,
    tools: ["Monday.com", "Zapier", "HubSpot", "Google Sheets"],
    badge: "Electric Future",
  },
  {
    id: "bess-workflows",
    title: "BESS Workflow Mapping & Documentation",
    desc: "Mapped and documented all 14 production battery storage Zaps, from survey and Pylon proposal to finance, DNSP approval, fulfilment and Closed Won.",
    image: null,
    tools: ["Zapier", "Pylon", "Miro", "Confluence"],
    badge: "Electric Future",
  },
  {
    id: "ops-reporting",
    title: "Tech Support Ticket Reporting",
    desc: "Scheduled ageing reports for the Tech Support Jira board, run three times a day, so owners see every open ticket and its age at a glance.",
    image: null,
    tools: ["Jira", "Confluence", "Scheduling"],
    badge: "Electric Future",
  },
    {
    id: "rag-chatbot",
    title: "RAG Based ChatBot",
    desc: "Retrieval-Augmented Generation chatbot that ingests documents, creates vector embeddings, retrieves relevant knowledge, and generates accurate context-aware AI responses.",
    image: "/retrevial.png",
    badge: null,
  },
  {
    id: "bizpilot",
    title: "BizPilot AI — Business Operating System",
    desc: "All-in-one AI automation platform for US businesses. Lead scoring, support AI, client intake, and proposal generation — 4 modules, 1 platform, $0 cost.",
    image: "/bizpilot.png",
    badge: null,
  },
   {
    id: "travel-ai",
    title: "AI Travel Package Automation System",
    desc: "Generates personalized travel itineraries, calculates trip costs, and delivers plans via Email & WhatsApp instantly.",
    image: "/travelworkflow.png",
    badge: null,
  },
  {
    id: "medical",
    title: "AI Medical Intake System",
    desc: "Automates patient intake, analyzes symptoms, and prioritizes urgent cases instantly.",
    image: "/medical.png",
    badge: null,
  },
  {
    id: "lead",
    title: "Smart Lead Capture System",
    desc: "Captures, filters, and stores leads in CRM with automated follow-ups.",
    image: "/lead.png",
    badge: null,
  },
  {
    id: "support",
    title: "AI Support Ticket System",
    desc: "Automatically categorizes tickets and sends instant AI-powered responses.",
    image: "/support.png",
    badge: null,
  },
  {
    id: "business-lead",
    title: "Business Lead Generation & Intelligence Agent",
    desc: "AI-powered n8n system that extracts, enriches, and classifies business leads automatically.",
    image: "/Business-lead.png",
    badge: null,
  },
 

];

export default function Projects() {
  return (
    <section className="relative py-20 px-6 md:px-20 bg-white text-black dark:bg-black dark:text-white transition-colors duration-500 overflow-hidden">
      
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent dark:from-blue-500/20 dark:via-purple-500/20 blur-3xl" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">Projects</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-4">
            Real-world automation systems built for business efficiency
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`group bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden border transition duration-300 hover:shadow-xl ${
                project.badge
                  ? "border-blue-500/40 hover:border-blue-500/70"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-blue-500/40"
              }`}
            >
              {/* BADGE */}
              {project.badge && (
                <div className="px-4 pt-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-500 dark:text-blue-400 text-xs font-medium">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
                    {project.badge}
                  </span>
                </div>
              )}

              {/* IMAGE */}
              {project.image ? (
                <div className="relative h-48 w-full overflow-hidden mt-2">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              ) : (
                <div className="h-48 w-full mt-2 px-6 flex flex-col justify-center gap-3 bg-gradient-to-br from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900">
                  <span className="text-xs font-semibold tracking-widest text-blue-600 dark:text-blue-400">WORKFLOW</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.tools.map((t, j) => (
                      <span key={j} className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                  {project.desc}
                </p>
                <Link
                  href={`/case-studies/${project.id}`}
                  className="inline-block mt-4 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View Case Study →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}