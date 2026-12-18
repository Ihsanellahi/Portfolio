import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"Triton — AI Content Automation System"}
      eyebrow={"AI & BUSINESS AUTOMATION · CASE STUDY"}
      intro={
        "An end-to-end content pipeline for a real-estate market-intelligence newsletter: upload PDFs, URLs, screenshots or notes once, and get back a validated eblast, website blog post and a full set of social media slides — ready to publish."
      }
      heroImage={"/triton-workflow.png"}
      heroImageAlt={"Triton pipeline: input sources, extraction, AI generation, validation loop, rendering and publishing"}
      problem={
        "Turning a market report into a newsletter, a blog post and a set of on-brand social slides meant manually reading PDFs and screenshots, drafting three different versions of the same story, building charts by hand, and hoping the KPIs, tone and formatting stayed consistent across all three — every single time a new report came in."
      }
      solution={
        "Built a FastAPI + Next.js system where a batch of sources (PDFs, screenshots, URLs or manual notes) gets extracted with PyMuPDF and GPT-4o-mini Vision (or the Jina Reader API for URLs), then passed to OpenAI to generate structured JSON for all three outputs at once. A strict schema validator checks KPI counts, chart data integrity, bullet-length rules and style constraints (no em dashes, no mismatched chart scales) and automatically retries the generation up to 4 times until it's clean — before Jinja2 renders the HTML and Playwright captures the social slides as PNGs."
      }
      steps={[
        {
          title: "Multi-source intake",
          desc: "A batch accepts any mix of PDFs, source URLs, screenshots and manual notes through a Next.js dashboard.",
        },
        {
          title: "Vision-based extraction",
          desc: "PDFs and screenshots are converted to images and read by GPT-4o-mini Vision so tables and charts aren't lost; URLs are cleaned via the Jina Reader API.",
        },
        {
          title: "Structured AI generation",
          desc: "OpenAI drafts the eblast, blog and social captions together as structured JSON, grounded in a fact ledger extracted from the sources.",
        },
        {
          title: "Automatic validation & retry",
          desc: "A rule-based validator enforces exact KPI card counts, chart scale/color consistency, bullet limits and house style — re-prompting the model up to 4 times on failure.",
        },
        {
          title: "Template rendering",
          desc: "Jinja2 renders the validated JSON into the eblast and blog HTML templates; Playwright screenshots each social slide to PNG.",
        },
        {
          title: "Review & publish",
          desc: "The blog goes to GoHighLevel as a draft; once a human publishes it, the live URL is pasted back in and the eblast's CTA re-renders automatically — no re-generation needed.",
        },
      ]}
      tools={[
        "FastAPI",
        "Next.js",
        "OpenAI GPT-4o-mini (Vision + generation)",
        "PyMuPDF",
        "Jina Reader API",
        "Jinja2",
        "Playwright",
        "SQLAlchemy / SQLite",
        "GoHighLevel API",
      ]}
      outcomes={[
        "One upload produces three ready-to-publish formats (eblast, blog, social slides) instead of three separate manual drafts",
        "A 4-attempt auto-validation loop catches KPI, chart and style mistakes before a human ever sees the draft",
        "Vision-based PDF/screenshot extraction preserves tables and charts that plain text parsers lose",
        "Draft-first GoHighLevel publishing keeps a human in the loop before anything goes live",
      ]}
    />
  );
}
