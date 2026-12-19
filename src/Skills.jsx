import React, { useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  Brain,
  Database,
  Boxes,
  Workflow,
  LayoutGrid,
  Play,
  Network,
} from "lucide-react";
import {
  siJavascript,
  siReact,
  siRedux,
  siMongodb,
  siExpress,
  siNodedotjs,
  siPostman,
  siTailwindcss,
  siCss,
  siHtml5,
  siGithub,
  siGit,
  siSocketdotio,
  siVercel,
  siRender,
  siMongoose,
  siJsonwebtokens,
} from "simple-icons";

const rows = [
  [
    ["React", siReact],
    ["Node.js", siNodedotjs],
    ["JavaScript", siJavascript],
    ["MongoDB", siMongodb],
    ["Express.js", siExpress],
    ["Tailwind CSS", siTailwindcss],
    ["Redux Toolkit", siRedux],
    ["Socket.IO", siSocketdotio],
    ["HTML", siHtml5],
    ["CSS", siCss],
    ["Mongoose", siMongoose],
  ],
  [
    ["Git", siGit],
    ["Postman", siPostman],
    ["RAG", Workflow],
    ["Qdrant", Boxes],
    ["GitHub", siGithub],
    ["REST APIs", Network],
    ["JWT", siJsonwebtokens],
    ["Vercel", siVercel],
    ["SQL", Database],
    ["Render", siRender],
    ["Generative AI", Brain],
  ],
];
function SkillList({ items, copy }) {
  return (
    <ul aria-hidden={copy || undefined}>
      {items.map(([name, Icon]) => (
        <li key={name}>
          {Icon.path ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path d={Icon.path} />
            </svg>
          ) : (
            <Icon aria-hidden="true" strokeWidth={1.65} />
          )}
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
export default function Skills() {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const grid = reduced || expanded;
  return (
    <section
      id="skills"
      className={"block " + (grid ? "expanded" : "")}
      aria-labelledby="skills-title"
    >
      <div className="wrap skills-head">
        <h2 id="skills-title">
          My skills<em>.</em>
        </h2>
        {!reduced && (
          <button
            aria-controls="tech"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {grid ? (
              <>
                <Play />
                Play animation
              </>
            ) : (
              <>
                <LayoutGrid />
                Show all
              </>
            )}
          </button>
        )}
      </div>
      <div id="tech">
        {grid ? (
          <SkillList items={rows.flat()} />
        ) : (
          rows.map((items, i) => (
            <div key={i} className="track">
              <SkillList items={items} />
              <SkillList items={items} copy />
            </div>
          ))
        )}
      </div>
    </section>
  );
}
