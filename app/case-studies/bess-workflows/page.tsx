import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"BESS Workflow Mapping & Documentation"}
      intro={"A complete map and reference of the 14 production Zaps that run the home battery (BESS) sales and fulfilment journey."}
      problem={"The battery journey ran across many Zaps with no single view of what each one did, which made changes and troubleshooting slow."}
      solution={"Read every Zap step by step, then built an end-to-end Miro board and a Confluence reference with each Zap's trigger, conditions and steps."}
      steps={[{"title": "Survey", "desc": "The survey creates the HubSpot contact and deal and sends the info pack."}, {"title": "Proposal", "desc": "A Pylon project is created and the deal moves when the proposal is shared or signed."}, {"title": "Payment", "desc": "Brighte finance and direct-payment paths move the deal to Payment Received."}, {"title": "DNSP and fulfilment", "desc": "DNSP approval and deposits move the deal to Fulfilment; JumpTech statuses sync back."}, {"title": "Closed Won", "desc": "QC, handover and final payment close the deal."}]}
      tools={["Zapier", "HubSpot", "Pylon", "JumpTech", "Miro", "Confluence"]}
      outcomes={["First single view of the battery journey", "Faster troubleshooting and change planning", "Reference the whole team can use"]}
    />
  );
}
