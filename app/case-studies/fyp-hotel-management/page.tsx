import WorkCaseStudy from "../../../components/WorkCaseStudy";

export default function Page() {
  return (
    <WorkCaseStudy
      title={"AI-Powered Hotel Management System (Final Year Project)"}
      eyebrow={"FINAL YEAR PROJECT · CASE STUDY"}
      intro={
        "A full-stack hotel management platform built as my Final Year Project — a guest-facing booking and AI chat experience paired with a role-based staff and admin dashboard, live on Vercel."
      }
      problem={
        "Hotels juggle bookings, complaints and emergencies across disconnected tools, with no single real-time view for front-desk and admin staff, and no self-service channel for guests to book a room, raise an issue or get help without calling the desk."
      }
      solution={
        "Built a React, TypeScript and Tailwind CSS application covering both sides of the operation: a customer area with an AI-style chat assistant, live room availability and service requests, and a protected staff/admin dashboard with bookings, an availability calendar, complaint and emergency queues, staff management and analytics — all driven by React Context and React Router."
      }
      steps={[
        {
          title: "Landing & AI chat",
          desc: "Guests land on a hero page and an interactive chat assistant that uses quick actions to route them to booking, complaints or emergency reporting.",
        },
        {
          title: "Room booking",
          desc: "Live room availability, a full booking form and an instant confirmation page for each reservation.",
        },
        {
          title: "Service requests",
          desc: "Dedicated flows for complaints, emergencies and feedback, each moving through a clear status workflow from submission to resolution.",
        },
        {
          title: "Staff authentication",
          desc: "Role-based login for admin and staff accounts, gating every dashboard route behind auth.",
        },
        {
          title: "Operations dashboard",
          desc: "KPI cards, a filterable bookings list, an availability calendar, and complaint/emergency queues with staff assignment.",
        },
        {
          title: "Analytics",
          desc: "Interactive Recharts dashboards covering bookings, revenue, complaints and emergencies at a glance.",
        },
      ]}
      tools={["React 18", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Recharts"]}
      outcomes={[
        "Two complete experiences — guest self-service and staff operations — in one app",
        "Full booking, complaint and emergency workflows from submission to resolution",
        "Live analytics dashboard with real-time KPI and chart views",
        "Built, deployed and demoed live on Vercel",
      ]}
      liveUrl={"https://fyp-updated-2qsf.vercel.app"}
      repoUrl={"https://github.com/hariscreatives/FYP-Updated"}
    />
  );
}
