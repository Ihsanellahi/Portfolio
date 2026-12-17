import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"EV Charger Automation: Survey to Installer Paid"}
      intro={"An end-to-end automation that takes every home EV charger job from the customer's online survey to the installer being paid, across six connected systems."}
      problem={"Quotes, payments, stock, installers, quality checks and payouts were spread across separate tools, with manual handoffs and status updates between sales, operations and finance."}
      solution={"Connected HubSpot, Zapier, JumpTech, Xero, Cypher WMS and Mailgun so each stage updates the next automatically, with 19 tracked project stages and two payment paths."}
      steps={[{"title": "Lead", "desc": "The survey creates the JumpTech project and HubSpot deal instantly. Edge cases route to manual quoting."}, {"title": "Quote", "desc": "A fixed-price quote with three charger options is built and emailed with smart timing."}, {"title": "Sale", "desc": "Card or bank-transfer payment creates and reconciles the Xero invoice."}, {"title": "Dispatch", "desc": "The charger order goes to Cypher as soon as payment lands, in parallel with installer assignment."}, {"title": "Fulfil", "desc": "The installer accepts, schedules in the app and uploads photos for quality check."}, {"title": "Complete", "desc": "The customer rates the install and installers are paid in a weekly batch."}]}
      tools={["HubSpot", "Zapier", "JumpTech", "Xero", "Cypher WMS", "Mailgun"]}
      outcomes={["One source of truth for every job", "Chargers ship as soon as payment lands", "Stage updates happen without manual edits"]}
    />
  );
}
