import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"Tech Support Ticket Reporting"}
      intro={"Scheduled reports that show every open ticket on the Tech Support Jira board, its owner, status and age."}
      problem={"Old tickets were easy to lose track of, and owners did not get a regular view of what was still open."}
      solution={"Set up ageing reports that read the board, group tickets by age and owner, and run three times a day."}
      steps={[{"title": "Read the board", "desc": "Pulls every ticket that is not Done, for every assignee."}, {"title": "Work out age", "desc": "Counts each ticket's age in the business's time zone."}, {"title": "Report", "desc": "Builds a clear table of ticket, assignee, status and age."}, {"title": "Schedule", "desc": "Runs automatically at set times each day."}]}
      tools={["Jira", "Confluence", "Scheduled automation"]}
      outcomes={["Every open ticket visible to its owner", "Overdue work spotted early", "No manual report building"]}
    />
  );
}
