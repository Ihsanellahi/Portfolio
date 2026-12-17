import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"Tesla Warranty Replacement Program"}
      intro={"A full automation for Tesla Wall Connector warranty replacements, from Tesla's job email to the closed ticket, built in HubSpot, Zapier and JumpTech."}
      problem={"Each Tesla job arrived by email and needed checking, replying, ticketing, dispatch, installer assignment and customer updates within a tight service window."}
      solution={"Built an email intake system and a chain of Zaps that validate the job, reply to Tesla, create linked records, order the replacement charger and sync every status back to HubSpot."}
      steps={[{"title": "Email intake", "desc": "Reads each Tesla job email and checks missing details, duplicate case numbers and postcode coverage."}, {"title": "Automatic replies", "desc": "Tesla gets an acceptance, a request for details, a duplicate notice or an out-of-area reply."}, {"title": "Records", "desc": "Creates and links the HubSpot contact, the Tesla Warranty ticket and the JumpTech project."}, {"title": "Charger order", "desc": "Creates the replacement order in Cypher and saves tracking and delivery on the ticket."}, {"title": "Installer", "desc": "Installer acceptance and visit booking sync from JumpTech, with emails to the customer."}, {"title": "Close", "desc": "The ticket closes as replaced or not replaced, with the reason sent to the customer and Tesla."}]}
      tools={["HubSpot", "Zapier", "JumpTech", "Cypher WMS", "Email templates"]}
      outcomes={["Every job tracked in one HubSpot pipeline", "Tesla and customers updated at each stage", "Tested end to end against the service deadline"]}
    />
  );
}
