"use client";

import { motion } from "framer-motion";

const roles = [
  {
    title: "Automation & CRM Specialist",
    company: "Electric Future",
    place: "Australia (remote)",
    dates: "Aug 2026 – Present",
    summary:
      "Clean energy company selling and installing EV chargers, bidirectional (BiDi) chargers, home batteries (BESS) and Tesla warranty services.",
    groups: [
      {
        name: "EV chargers (EVSE)",
        points: [
          "Built and maintain the end-to-end EV charger automation: survey, HubSpot deal, fixed-price quote, payment, Xero invoice, Cypher dispatch, JumpTech fulfilment and installer payout.",
          "Connected 6 systems across 19 tracked project stages, so chargers ship as soon as payment lands.",
        ],
      },
      {
        name: "Tesla warranty program",
        points: [
          "Built the Tesla Wall Connector warranty flow end to end in HubSpot, Zapier and JumpTech, from Tesla's job email to the closed ticket.",
          "Email intake checks missing details, duplicate cases and postcode coverage, and replies to Tesla automatically.",
        ],
      },
      {
        name: "BiDi and BESS",
        points: [
          "Redesigned the partner approval Zap (Monday.com to HubSpot) with a Google Sheets log and an automatic duplicate check.",
          "Documented all 14 production BESS Zaps on Miro and Confluence, from survey to Closed Won.",
        ],
      },
    ],
  },
  {
    title: "AI Automation Intern",
    company: "ZMES Globals",
    place: "Lahore, Pakistan",
    dates: "Jun 2026 – Aug 2026",
    summary: "",
    groups: [
      {
        name: "",
        points: [
          "Built a Shopify operations automation in n8n covering support, inventory, delivery tracking and payment records.",
          "Developed an AI content dashboard that turns a link, PDF or screenshot into a blog post with charts and social captions.",
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section className="relative py-20 px-6 md:px-20 bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold">Experience</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-4">
            Automation work running in production for real teams
          </p>
        </div>

        <div className="space-y-8">
          {roles.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-semibold">{r.title}</h2>
                <span className="text-sm text-blue-600 dark:text-blue-400">{r.dates}</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {r.company} · {r.place}
              </p>
              {r.summary && (
                <p className="text-gray-500 text-sm mt-3">{r.summary}</p>
              )}

              <div className="grid md:grid-cols-3 gap-6 mt-6">
                {r.groups.map((g, j) => (
                  <div key={j} className={r.groups.length === 1 ? "md:col-span-3" : ""}>
                    {g.name && <h3 className="font-semibold">{g.name}</h3>}
                    <ul className="mt-2 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      {g.points.map((pt, k) => (
                        <li key={k} className="flex gap-2">
                          <span className="text-blue-500">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
