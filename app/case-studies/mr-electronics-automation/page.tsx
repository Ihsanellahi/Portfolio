import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"MR Electronics — Shopify Store Automation & AI Support Agent"}
      eyebrow={"E-COMMERCE AUTOMATION · CASE STUDY"}
      intro={
        "A complete end-to-end automation system for a Shopify electronics store in Pakistan, built on n8n and connected to WhatsApp, Gmail, Google Sheets, Supabase, Pinecone and OpenAI — plus a real-time Next.js analytics dashboard."
      }
      problem={
        "Orders were entered into a CRM by hand, abandoned carts were never followed up, dormant customers were never re-engaged, reviews were never requested, stock levels had no alerts, and every WhatsApp support query needed a human reply — leaving the owner with no single place to see orders, revenue, stock or tickets."
      }
      solution={
        "Built six n8n workflows that capture every Shopify order into Supabase and Google Sheets, recover abandoned carts with a two-step WhatsApp and email sequence, win back dormant customers daily, request reviews after delivery, monitor inventory in real time, and run an AI WhatsApp agent (Zara, on GPT-4o-mini with a Pinecone knowledge base) for 24/7 support — all surfaced on a Next.js dashboard backed by Supabase."
      }
      steps={[
        {
          title: "Order & customer CRM",
          desc: "Every Shopify order event (created, paid, fulfilled, cancelled) is captured into Google Sheets and Supabase, with customer records created or updated automatically.",
        },
        {
          title: "Abandoned cart recovery",
          desc: "A WhatsApp reminder fires within the hour, a follow-up email after 23 hours, and a 10% discount code for carts over PKR 5,000 — all logged back to Sheets and Supabase.",
        },
        {
          title: "Win-back campaign",
          desc: "A daily 9am job finds customers dormant for 30+ days and sends a WhatsApp and email offer with a win-back discount code.",
        },
        {
          title: "Review requests",
          desc: "Three days after fulfillment, customers get an automatic WhatsApp message and HTML email asking for a review.",
        },
        {
          title: "Inventory monitoring",
          desc: "Stock levels sync from Shopify in real time, with WhatsApp and email alerts to the owner for low stock, out-of-stock and back-in-stock events.",
        },
        {
          title: "AI WhatsApp agent — Zara",
          desc: "A GPT-4o-mini agent with a Pinecone knowledge base and live Shopify/Sheets tools handles order status, cancellations, FAQs and product questions, escalating anything it can't resolve to the owner.",
        },
      ]}
      tools={[
        "Shopify",
        "n8n",
        "WhatsApp Business API",
        "OpenAI GPT-4o-mini",
        "Pinecone",
        "Supabase",
        "Google Sheets",
        "Next.js",
        "Vercel",
      ]}
      outcomes={[
        "An estimated 4-6 hours of manual work removed from every day",
        "Automated recovery flow for abandoned carts and dormant customers",
        "24/7 AI-handled WhatsApp support in place of business-hours-only replies",
        "One real-time dashboard covering orders, customers, inventory and support tickets",
      ]}
    />
  );
}
