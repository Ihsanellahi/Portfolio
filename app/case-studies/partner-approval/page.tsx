import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"Partner Approval Automation"}
      intro={"An automation that approves partner-channel BiDi charger orders from Monday.com into HubSpot, with a built-in duplicate check."}
      problem={"Each order waited in a manual review queue, and the same customer could be submitted more than once."}
      solution={"Replaced the manual approval step with a Google Sheets log of approved customers and an automatic duplicate check before the HubSpot update."}
      steps={[{"title": "Trigger", "desc": "A partner marks the customer as approved on the Monday.com board."}, {"title": "Duplicate check", "desc": "The Zap looks up the customer in the approval log before going further."}, {"title": "Log", "desc": "New approvals are written to Google Sheets with the date."}, {"title": "HubSpot", "desc": "The matching deal is updated so the order can move forward."}]}
      tools={["Monday.com", "Zapier", "Google Sheets", "HubSpot"]}
      outcomes={["No manual review queue", "Duplicate submissions stopped automatically", "A clear log of every approval"]}
    />
  );
}
