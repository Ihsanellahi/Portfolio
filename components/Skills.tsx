"use client";

const groups = [
  {
    title: "CRM & Operations",
    items: ["HubSpot", "JumpTech", "Monday.com", "Zoho", "Airtable"],
  },
  {
    title: "Automation & Integration",
    items: ["Zapier", "n8n", "REST APIs", "Webhooks", "JSON", "Human-in-the-loop approvals"],
  },
  {
    title: "Finance & Logistics",
    items: ["Xero", "Cypher WMS", "Pylon"],
  },
  {
    title: "Documentation & Reporting",
    items: ["Jira", "Confluence", "Miro", "Google Sheets"],
  },
  {
    title: "Code & AI",
    items: ["Python", "JavaScript", "Next.js", "Prompt engineering", "RAG", "LangChain"],
  },
  {
    title: "Domain Knowledge",
    items: ["EV charging", "BiDi / V2G", "Battery storage", "Installer operations", "Warranty jobs"],
  },
];

export default function Skills() {
  return (
    <section className="relative py-20 px-6 md:px-20 bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold">Skills & Tools</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-4">
            The platforms I build with every day
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((g, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/40 transition"
            >
              <h3 className="font-semibold">{g.title}</h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {g.items.map((it, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
