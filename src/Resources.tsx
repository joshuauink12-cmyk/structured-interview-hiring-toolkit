import { probes } from "./model.ts";
const biases = [
  [
    "Halo effect",
    "A polished presentation lifts unrelated scores.",
    "Score each criterion separately. Ask what evidence supports each rating beyond the initial impression.",
  ],
  [
    "Confirmation bias",
    "An early hypothesis shapes which details you pursue.",
    "Use the same neutral probes. Look for evidence that would change your provisional interpretation.",
  ],
  [
    "Affinity bias",
    "A shared work history makes one answer feel more persuasive.",
    "Remove rapport and shared interests from the rubric. Compare the described actions with the agreed anchors.",
  ],
  [
    "Recency bias",
    "The last answer or most recent interview dominates recall.",
    "Record evidence after each response and rate independently before panel discussion.",
  ],
  [
    "Stereotyping",
    "Assumptions about a group replace individual evidence.",
    "Avoid demographic shortcuts and vague culture-fit judgments. Return to job tasks and give everyone equivalent opportunities to demonstrate them.",
  ],
];
export function Resources({ star }: { star: boolean }) {
  return star ? (
    <div className="reading">
      <p>
        Use STAR to explore a specific past event. Ask for the missing details
        without coaching an answer. Evaluate the work described, not
        storytelling fluency.
      </p>
      {[
        [
          "Situation",
          "What was happening?",
          "Our support queue doubled after a product update.",
          "Two interviewers became unavailable a day before a panel.",
        ],
        [
          "Task",
          probes[0],
          "I was responsible for restoring response times without skipping quality checks.",
          "I needed to keep the interview on schedule and preserve coverage of all four criteria.",
        ],
        [
          "Action",
          probes[1],
          "I tagged repeat requests, drafted a troubleshooting note and asked a teammate to review a sample of replies.",
          "I checked the coverage matrix, arranged trained substitutes and briefed them on the agreed questions and scoring anchors.",
        ],
        [
          "Result",
          probes[2],
          "Median response time fell from eight hours to four by Friday. The review found no increase in errors.",
          "The panel ran on time. Every scorecard contained evidence for all four criteria.",
        ],
      ].map(([title, probe, a, b]) => (
        <article key={title}>
          <h2>{title}</h2>
          <p>{probe}</p>
          <strong>Support lead · fictional</strong>
          <p>{a}</p>
          <strong>Recruiter · fictional</strong>
          <p>{b}</p>
        </article>
      ))}
    </div>
  ) : (
    <div className="reading">
      <p>
        Before interviewing, identify essential job tasks with subject experts.
        Agree on observable behaviors, questions and anchors. Calibrate with
        fictional responses. Structure can improve consistency, but cannot
        eliminate bias.
      </p>
      {biases.map(([title, example, action]) => (
        <article key={title}>
          <h2>{title}</h2>
          <p>{example}</p>
          <strong>In practice</strong>
          <p>{action}</p>
        </article>
      ))}
      <article>
        <h2>Further reading</h2>
        <p>
          <a href="https://doi.org/10.1111/peps.12052">
            Levashina et al. (2014). The structured employment interview.
            Personnel Psychology.
          </a>
        </p>
        <p>
          <a href="https://doi.org/10.1037/0021-9010.79.4.599">
            McDaniel et al. (1994). The validity of employment interviews.
            Journal of Applied Psychology.
          </a>
        </p>
        <a href="https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/">
          U.S. Office of Personnel Management · Structured interviews
        </a>
      </article>
    </div>
  );
}
