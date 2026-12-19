import React from "react";
import {
  Brain,
  Users,
  ChartNoAxesCombined,
  Search,
  House,
  Briefcase,
  MessageCircle,
  FileText,
  Video,
  Lightbulb,
  Sparkles,
  BookOpen,
} from "lucide-react";
export const projects = [
  {
    title: "Work-Trace",
    type: "Attendance management",
    Icon: ChartNoAxesCombined,
    url: "https://attendance-tracer-frontend.vercel.app/",
    desc: "Employees can check in, check out and manage leave. Automated emails flag late arrivals and keep employees informed about leave requests.",
    idea: "I built REST APIs with JWT authentication and role-based access. I deployed the frontend on Vercel and the backend on Render.",
  },
  {
    title: "Connect",
    type: "Social network & job portal",
    Icon: Users,
    url: "https://connect-app-nine.vercel.app/",
    desc: "Job seekers can apply for roles and message recruiters. Recruiters can manage applicants and track engagement from a dashboard.",
    idea: "I built the app with the MERN stack, used Socket.IO for live messages and notifications, and secured user and recruiter features with JWT and role-based access.",
  },
  {
    title: "Recall_it",
    type: "AI knowledge assistant",
    Icon: Brain,
    url: "https://recallitfrontend.vercel.app/",
    desc: "Ask a question about your saved notes, PDFs or YouTube videos. Each answer points back to the source, including clickable video timestamps.",
    idea: "I split extracted text into chunks and indexed their embeddings in Qdrant. The retrieval pipeline finds relevant passages for the language model to cite. I also integrated summaries and topic extraction.",
  },
];
function Dashboard() {
  return (
    <div className="panel dashboard">
      <aside>
        ◆ Work-Trace<p>Overview</p>Attendance
        <br />
        Leave
        <br />
        Team
        <br />
        Reports
      </aside>
      <div>
        Team overview <small> This week ⌄</small>
        <section>
          {["Employees", "Present", "On leave"].map((x, i) => (
            <span key={x}>
              {x}
              <strong>{[48, 45, 3][i]}</strong>
            </span>
          ))}
        </section>
        Attendance trends
        <br />
        <div className="bars">
          {[5, 8, 6, 9, 5, 7, 4, 8, 6, 9, 7, 8].map((h, i) => (
            <i key={i} style={{ height: h + "cqw" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
function Network() {
  return (
    <div className="panel network">
      <div>
        <b>✤ Connect</b>
        <Search /> Search <House />
        <Users />
        <MessageCircle />
        <Briefcase />
      </div>
      <aside>
        <i />
        Aarav Shah<p>UI Designer</p>My network
        <br />
        Saved jobs
      </aside>
      <article>
        Share an update…
        <hr />
        <b>🧑🏽‍💻 &nbsp; Rahul Kumar</b>
        <p>Excited to share my new design!</p>
        <div>Design meetup ↗</div>
      </article>
    </div>
  );
}
export default function Art({ id }) {
  const { title, Icon } = projects[id];
  return (
    <div aria-hidden className={"art art" + id}>
      <div className="wordmark">
        <Icon />
        {title}
      </div>
      {id === 0 ? (
        <Dashboard />
      ) : id === 1 ? (
        <Network />
      ) : (
        <div className="graph">
          <Brain />
          {[Video, FileText, Search, Lightbulb, Sparkles, BookOpen].map(
            (Item, i) => (
              <span key={i} style={{ "--a": i * 60 + "deg" }}>
                <Item />
              </span>
            ),
          )}
        </div>
      )}
    </div>
  );
}
