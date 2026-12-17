import { bank, competencies, type Question } from "./bank.ts";
export const behaviors = [
  "clarify the message and check understanding",
  "coordinate responsibilities and follow up on shared work",
  "set direction and support others in delivery",
  "revise the approach and check quality after a change",
  "test possible causes and verify the solution",
  "clarify competing needs and follow up on agreements",
  "sequence tasks and track dependencies",
  "compare alternatives against explicit criteria and risks",
];
export const criterion = (skill: string) => ({
  skill,
  behavior: behaviors[competencies.indexOf(skill)] || "",
  rating: 0,
  evidence: "",
  notes: "",
});
export type Criterion = ReturnType<typeof criterion>;
const anchors = [
  [
    "Repeats the same explanation after the listener signals confusion.",
    "Gives the main message but leaves the requested action unclear.",
    "Explains the action in familiar terms and checks what the listener understood.",
    "Adapts the explanation to a misunderstanding and confirms the corrected next step.",
    "Reconciles different interpretations across groups and verifies a shared understanding in later work.",
  ],
  [
    "Changes a shared task without telling affected teammates.",
    "Shares progress but leaves the next handoff unassigned.",
    "Agrees on responsibilities and confirms the handoff.",
    "Spots a dependency and negotiates a workable change with the team.",
    "Coordinates interdependent teams and verifies that a revised handoff prevents recurring gaps.",
  ],
  [
    "Assigns conflicting priorities without resolving them.",
    "Sets a goal but leaves ownership unclear.",
    "Explains the goal, delegates responsibility and follows up.",
    "Adjusts support when progress stalls and checks delivery.",
    "Builds independent ownership across the team and verifies sustained delivery under changing constraints.",
  ],
  [
    "Continues an obsolete procedure after a requirement changes.",
    "Changes a task but misses a related dependency.",
    "Updates the work plan and checks the new requirement.",
    "Tests an alternative and corrects quality gaps during transition.",
    "Coordinates several changes, monitors their effects and uses the findings to improve the next transition.",
  ],
  [
    "Repeats an ineffective fix despite contrary evidence.",
    "Suggests a plausible cause without testing it.",
    "Tests a likely cause and checks whether the fix works.",
    "Compares alternative causes and tests for unintended effects.",
    "Isolates interacting causes and tracks whether preventive changes reduce recurrence.",
  ],
  [
    "Dismisses a stated concern and escalates the disagreement.",
    "Hears one perspective and proposes a fix without checking agreement.",
    "Clarifies both needs and agrees on a next step.",
    "Finds common ground despite competing constraints and checks the agreement later.",
    "Resolves a recurring dispute and verifies that a shared process prevents similar breakdowns.",
  ],
  [
    "Ignores a known dependency and misses a critical handoff.",
    "Lists tasks but leaves deadlines or owners unspecified.",
    "Sequences tasks, assigns owners and checks progress.",
    "Reschedules around a bottleneck and confirms revised commitments.",
    "Anticipates competing dependencies and verifies that contingency plans protect critical work.",
  ],
  [
    "Disregards a known critical risk without justification.",
    "Names an option without explaining the trade-offs.",
    "Compares options against explicit job requirements and explains the choice.",
    "Weighs conflicting evidence and sets a trigger for review.",
    "Tests assumptions, limits downside risk and revises a decision in light of measured outcomes.",
  ],
];
export const scale = (b: string) =>
  anchors[behaviors.indexOf(b)] ?? [
    "Describes actions that undermine the goal to " + b + ".",
    "Describes a partial attempt to " +
      b +
      " but leaves an essential step unresolved.",
    "Describes concrete steps to " + b + " in a routine situation.",
    "Shows how to " + b + " under constraints and checks the outcome.",
    "Shows how to " +
      b +
      " under competing constraints, verifies impact and applies learning.",
  ];
export const initial = () => ({
  title: "",
  department: "",
  level: "",
  candidate: "",
  interviewer: "",
  questions: [] as Question[],
  criteria: [] as Criterion[],
});
export type Plan = ReturnType<typeof initial>;
export function search(q: string, skill: string, type: string) {
  return bank.filter(
    (x) =>
      (!skill || skill === x.skill) &&
      (!type || type === x.type) &&
      [x.skill, x.type, x.text]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
}
export function csv(rows: (string | number)[][]) {
  return rows
    .map((row) =>
      row
        .map((v) => {
          let s = String(v);
          if (/^\s*[=+@\-＝＋＠－]|^[\t\r\n]/u.test(s)) s = "'" + s;
          return '"' + s.replaceAll('"', '""') + '"';
        })
        .join(","),
    )
    .join("\r\n");
}
export const probes = [
  "What was your specific responsibility?",
  "What did you do, and why?",
  "What changed, and how did you know?",
];
export function documentFor(p: Plan, card: boolean) {
  const meta = [p.title, p.department, p.level];
  const rows = card
    ? [
        [
          "Job title",
          "Department",
          "Seniority",
          "Candidate ID",
          "Interviewer",
          "Competency",
          "Behavior",
          "Rating",
          "Evidence",
          "Notes",
          "1",
          "2",
          "3",
          "4",
          "5",
        ],
        ...p.criteria.map((c) => [
          ...meta,
          p.candidate,
          p.interviewer,
          c.skill,
          c.behavior,
          c.rating || "Unrated",
          c.evidence,
          c.notes,
          ...scale(c.behavior),
        ]),
      ]
    : [
        [
          "Job title",
          "Department",
          "Seniority",
          "Order",
          "Competency",
          "Type",
          "Question",
          "Required criteria",
          "Probes",
        ],
        ...p.questions.map((q, i) => [
          ...meta,
          i + 1,
          q.skill,
          q.type,
          q.text,
          p.criteria.map((c) => c.skill + ": " + c.behavior).join("; "),
          probes.join(" "),
        ]),
      ];
  const criteria = p.criteria
    .map((c) =>
      [
        c.skill + " — " + c.behavior,
        ...(card
          ? [
              ...scale(c.behavior).map((a, i) => i + 1 + ". " + a),
              "Rating: " + (c.rating || "Unrated"),
              "Evidence: " + c.evidence,
              "Notes: " + c.notes,
            ]
          : []),
      ].join("\n"),
    )
    .join("\n\n");
  return {
    csv: csv(rows),
    text: [
      card ? "INTERVIEW SCORECARD" : "STRUCTURED INTERVIEW GUIDE",
      meta.filter(Boolean).join(" · ") || "Untitled role",
      ...(card
        ? [
            "Candidate ID: " + p.candidate + "\nInterviewer: " + p.interviewer,
            "Rate independently against the agreed behaviors. Leave missing evidence unrated.",
            criteria,
          ]
        : [
            "Introduce the role and explain the format. Ask the same core questions in order. Offer agreed accommodations.",
            criteria,
            ...p.questions.map(
              (q, i) =>
                i +
                1 +
                ". " +
                q.skill +
                " · " +
                q.type +
                "\n" +
                q.text +
                "\nEvidence: ________________________",
            ),
            "Neutral probes for past examples\n" + probes.join("\n"),
            "Invite questions and explain next steps.",
          ]),
      "For human judgment only. Not a validated psychometric assessment.",
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}
