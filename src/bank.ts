export const types = ["Behavioral", "Situational", "Role-specific"];
export const competencies = [
  "Communication",
  "Teamwork",
  "Leadership",
  "Adaptability",
  "Problem-solving",
  "Conflict management",
  "Organization",
  "Decision-making",
];
export type Question = {
  id: string;
  skill: string;
  type: string;
  text: string;
};
const sets = [
  `Tell me about a time you explained a complex idea to someone outside your field. How did you check their understanding?
Describe a time you had to deliver unwelcome news to a stakeholder. What did you say, and what happened next?
Walk me through a written update that changed how a group approached its work.
Tell me about a misunderstanding you uncovered by listening. What did you do differently afterward?
Describe a presentation you adjusted in response to your audience. Which cues prompted the change?
A project sponsor asks for a one-minute update on a delayed launch. What would you include?
Two colleagues leave a briefing with different interpretations of the deadline. How would you clarify the agreement?
A customer keeps asking the same question despite your detailed replies. How would you approach the next conversation?
You learn that a report you circulated contains an error. How would you communicate the correction?
As a recruiter, how would you explain a change in interview format to a candidate who has already prepared?
As a data analyst, how would you explain the uncertainty in a sales forecast to a store manager?
As a support specialist, how would you describe a service outage when the cause is still unknown?
As a designer, how would you present usability findings that challenge a client’s preferred layout?`,
  `Tell me about a time you helped a teammate meet a shared deadline. How did you balance your own commitments?
Describe a project where success depended on another department. How did you coordinate the work?
Tell me about a time a colleague’s feedback changed your contribution to a project.
Walk me through a handover that went particularly well. What did you do to make it work?
Give an example of a group decision where you made space for a perspective that had been overlooked.
A teammate has completed work that duplicates yours. How would you agree on the next steps?
Two teams use different definitions of a finished task. How would you help them deliver together?
You join a distributed project midway through delivery. How would you establish a working relationship with the team?
A colleague volunteers for every task while others have capacity. How would you address the imbalance?
As a nurse coordinating a shift change, how would you confirm that outstanding care tasks have owners?
As a software engineer, how would you work with a tester to reproduce an intermittent defect?
As an event coordinator, how would you align venue staff and suppliers before guests arrive?
As a recruiter, how would you agree on interview responsibilities with a new hiring panel?`,
  `Tell me about a time you led a project without formal authority. How did you secure commitments?
Describe an assignment you delegated that stretched a colleague’s skills. How did you support them?
Give an example of setting direction when the team had competing priorities.
Tell me about a time you took responsibility for a team mistake. What changed as a result?
Describe how you coached someone through a recurring work challenge. How did you assess progress?
A team has missed two milestones and is reluctant to discuss why. How would you lead the next review?
A new team member asks you to approve every minor decision. How would you clarify their authority?
Your team is about to adopt a process you helped design. How would you invite critical feedback?
A project loses its sponsor just before a key milestone. How would you maintain direction?
As a retail supervisor, how would you brief a team before an unexpectedly busy shift?
As an engineering lead, how would you delegate responsibility for a service migration?
As a training manager, how would you help a facilitator improve learner participation?
As a warehouse lead, how would you reinforce a safety procedure when throughput targets are under pressure?`,
  `Describe a time your project brief changed after work had begun. How did you revise your approach?
Tell me about learning an unfamiliar tool under time pressure. How did you verify your work?
Give an example of changing a routine in response to customer feedback.
Tell me about a time an assumption you relied on proved wrong. What did you change first?
Describe a transition to a new team process. What helped you maintain quality during the change?
Your usual reporting tool becomes unavailable on deadline day. How would you adapt?
Halfway through a pilot, participants request a different delivery format. How would you respond?
A supplier changes its lead time without warning. What would you revise in your plan?
Your manager introduces a new quality standard a week before delivery. How would you approach the remaining work?
As a trainer, how would you adapt a workshop if the demonstration environment failed?
As a recruiter, how would you revise a search after the role’s essential responsibilities change?
As a chef, how would you adjust service when a key ingredient is unavailable?
As a project coordinator, how would you adapt an onboarding plan to a new start date?`,
  `Walk me through a recurring problem you investigated. How did you distinguish the cause from the symptoms?
Describe a time a small experiment helped you solve a larger issue.
Tell me about a solution that failed initially. What evidence informed your second attempt?
Give an example of using incomplete records to investigate a service problem.
Describe how you checked whether a process improvement actually resolved the original issue.
Customer complaints have doubled while service metrics look unchanged. What would you investigate first?
A report gives different totals depending on who runs it. How would you isolate the discrepancy?
A workaround saves time today but creates rework next week. How would you investigate alternatives?
A process works well in one location and poorly in another. How would you compare them?
As a QA analyst, how would you narrow down a defect reported only on older devices?
As a payroll specialist, how would you investigate a discrepancy affecting one pay period?
As a recruiter, how would you investigate an increase in withdrawals after the first interview?
As an operations analyst, how would you find the bottleneck in a returns process?`,
  `Tell me about a disagreement over how to complete a task. How did you work toward a resolution?
Describe a time you helped two colleagues clarify their competing needs.
Give an example of responding to a criticism you initially disagreed with.
Tell me about a dispute where you decided to involve someone else. What informed that choice?
Describe a working agreement you revisited after a conflict. How did you check whether it held up?
A colleague challenges your proposal sharply in a meeting. How would you respond during and after the meeting?
Two stakeholders each insist their request should take priority. How would you structure the discussion?
A teammate says that your handovers create extra work. How would you explore their concern?
A disagreement over responsibilities keeps resurfacing despite a verbal agreement. What would you try next?
As a product manager, how would you address a dispute between design and engineering over launch scope?
As a customer service lead, how would you handle conflicting accounts of a promised refund?
As a recruiter, how would you facilitate a panel discussion when interviewers disagree about the evidence?
As a site supervisor, how would you address a disagreement about who is responsible for a safety check?`,
  `Walk me through a week when several deadlines competed for your attention. How did you plan the work?
Describe a system you used to keep track of commitments across projects. How did you keep it current?
Tell me about a time you spotted a scheduling dependency before it caused a delay.
Give an example of managing a high volume of requests without losing important details.
Describe a time you reorganized documentation so someone else could use it independently.
Three urgent requests arrive while you are preparing a scheduled deliverable. How would you organize the next hour?
A project has a fixed end date but several uncertain dependencies. How would you plan checkpoints?
Your team is losing track of decisions across multiple channels. What would you put in place?
You need to hand over several unfinished tasks tomorrow. How would you prepare?
As an executive assistant, how would you resolve overlapping commitments involving external partners?
As a recruiter, how would you schedule a panel interview across three time zones and confirm availability?
As a logistics coordinator, how would you track deliveries that require different acceptance checks?
As a bookkeeper, how would you organize month-end reconciliations to make outstanding items visible?`,
  `Tell me about a decision you made before all the information was available. Which risks did you accept?
Describe a time you chose between two credible options. Which criteria determined your choice?
Give an example of reversing a decision after receiving new evidence.
Tell me about a decision where you sought input from people affected by the outcome.
Describe how you reviewed a past decision to improve a later one.
You can meet a deadline by reducing scope or request an extension. How would you decide?
A trusted colleague recommends an option that conflicts with the available data. How would you weigh the evidence?
You discover a low-probability risk with a potentially serious impact. How would you decide whether to escalate it?
Two pilot projects show similar benefits but different ongoing costs. What would guide your choice?
As a purchasing specialist, how would you compare a lower bid with a supplier’s less reliable delivery record?
As a hiring manager, how would you decide whether a proposed qualification is essential to performing the job?
As a release manager, how would you decide whether to postpone a rollout after an unexpected test result?
As a service manager, how would you choose which customer issue to address first during a backlog?`,
];
const grouped: Question[] = sets.flatMap((set, i) =>
  set
    .split("\n")
    .map((text, j) => ({
      id: i + "-" + j,
      skill: competencies[i],
      text,
      type: types[j < 5 ? 0 : j < 9 ? 1 : 2],
    })),
);

// Rotate the opening competency and mix question types while keeping filters stable.
export const bank = Array.from({ length: 13 }, (_, round) =>
  competencies.map((_, i) => {
    const index = (round + i) % competencies.length;
    return grouped[
      index * 13 + ((round + [0, 5, 9, 1, 6, 10, 2, 7][index]) % 13)
    ];
  }),
).flat();
