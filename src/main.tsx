import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  Layers,
  ClipboardList,
  ChartNoAxesColumn,
  Star,
  Scale,
  ShieldCheck,
  Search,
  Plus,
  Check,
  ArrowUp,
  ArrowDown,
  Trash2,
  ArrowRight,
  MessagesSquare,
  Users,
  Flag,
  Shuffle,
  Puzzle,
  Handshake,
  CalendarDays,
  GitFork,
  LayoutGrid,
  X,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/source-serif-4";
import "./style.css";
import { bank, competencies, types, type Question } from "./bank.ts";
import {
  initial,
  search,
  criterion,
  scale,
  documentFor,
  type Criterion,
} from "./model.ts";
import { Resources } from "./Resources.tsx";
const nav = [
  "Question bank",
  "Interview builder",
  "Scorecard",
  "STAR method",
  "Bias awareness",
];
const titles = [
  "Interview question bank",
  "Interview builder",
  "Interview scorecard",
  "The STAR method",
  "Interview bias awareness",
];
const intro = [
  "Explore 104 questions across 8 competencies. Add your picks to the builder.",
  "Set the role, agree on criteria and arrange your questions.",
  "Record observed behavior against each agreed criterion.",
  "Explore the context, individual contribution and impact of a past experience.",
  "Recognize common judgment errors and build safeguards into your interviews.",
];
const icons = [BookOpen, Layers, ClipboardList, Star, Scale];
const skills = [
  LayoutGrid,
  MessagesSquare,
  Users,
  Flag,
  Shuffle,
  Puzzle,
  Handshake,
  CalendarDays,
  GitFork,
];
function App() {
  const [page, setPage] = useState(0),
    [p, set] = useState(initial),
    [query, Q] = useState(""),
    [skill, S] = useState(""),
    [type, T] = useState(""),
    [limit, L] = useState(10),
    [custom, C] = useState(""),
    [customSkill, K] = useState(competencies[0]),
    [extra, E] = useState(""),
    [notice, N] = useState(""),
    [copied, B] = useState("");
  const modal = useRef<HTMLDialogElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const card = page === 2,
    questions = p.questions,
    criteria = p.criteria;
  const filtered = search(query, skill, type),
    doc = documentFor(p, card);
  function go(i: number) {
    setPage(i);
    N("");
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  function reset() {
    if (
      !confirm(
        "Clear this entire interview, including questions, scores and notes?",
      )
    )
      return;
    set(initial());
    C("");
    E("");
    K(competencies[0]);
    Q("");
    S("");
    T("");
    L(10);
    go(0);
  }
  function add(x: Question) {
    set({
      ...p,
      questions: [...questions, x],
      criteria: criteria.some((c) => c.skill === x.skill)
        ? criteria
        : [...criteria, criterion(x.skill)],
    });
    N("Added to builder. " + (questions.length + 1) + " questions.");
  }
  function update(i: number, values: Partial<Criterion>) {
    set({
      ...p,
      criteria: criteria.map((c, j) => (i === j ? { ...c, ...values } : c)),
    });
  }
  function remove(i: number) {
    if (
      confirm(
        "Remove this criterion and any associated rating and notes? Questions will stay in the guide.",
      )
    ) {
      if (customSkill === criteria[i].skill) K(competencies[0]);
      set({ ...p, criteria: criteria.filter((_, j) => i !== j) });
    }
  }
  function move(i: number, d: number) {
    const a = [...questions];
    a.splice(i + d, 0, ...a.splice(i, 1));
    set({ ...p, questions: a });
    N("Moved to position " + (i + d + 1));
  }
  function field(
    key: "title" | "department" | "level" | "candidate" | "interviewer",
    label: string,
    hint: string,
  ) {
    return (
      <label>
        {label}
        <input
          value={p[key]}
          placeholder={hint}
          onChange={(e) => set({ ...p, [key]: e.target.value })}
        />
      </label>
    );
  }
  function download(format: "text" | "csv") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([doc[format]], {
        type:
          format === "csv"
            ? "text/csv;charset=utf-8"
            : "text/plain;charset=utf-8",
      }),
    );
    a.download =
      (card ? "scorecard" : "interview-guide") +
      (format === "csv" ? ".csv" : ".txt");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  const criteriaAdder = (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        if (
          !extra.trim() ||
          criteria.some(
            (c) => c.skill.toLowerCase() === extra.trim().toLowerCase(),
          )
        )
          return;
        const name =
          competencies.find(
            (s) => s.toLowerCase() === extra.trim().toLowerCase(),
          ) ?? extra.trim();
        set({ ...p, criteria: [...criteria, criterion(name)] });
        E("");
      }}
    >
      <label>
        Required competency
        <input
          list="skills"
          placeholder="Choose or enter a competency"
          value={extra}
          onChange={(e) => E(e.target.value)}
        />
      </label>
      <datalist id="skills">
        {competencies.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </datalist>
      <button
        disabled={
          !extra.trim() ||
          criteria.some(
            (c) => c.skill.toLowerCase() === extra.trim().toLowerCase(),
          )
        }
      >
        <Plus /> Add criterion
      </button>
    </form>
  );
  const valid = card
    ? criteria.length > 0 && criteria.every((c) => c.behavior.trim())
    : questions.length > 0 &&
      questions.every((x) => x.text.trim()) &&
      criteria.every((c) => c.behavior.trim());
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap top">
          <div className="brand">
            <span>
              <Layers />
            </span>
            Interview Toolkit
          </div>
          <div className="session">
            <ShieldCheck /> Session only
          </div>
          <button className="reset" onClick={reset}>
            <RotateCcw /> Reset
          </button>
        </div>
        <nav aria-label="Toolkit">
          <div className="wrap tabs">
            {nav.map((v, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={v}
                  aria-current={page === i ? "page" : undefined}
                  onClick={() => go(i)}
                >
                  <Icon />
                  {v}
                  {i === 1 && <b>{questions.length}</b>}
                </button>
              );
            })}
          </div>
        </nav>
      </header>
      <main id="main" className="wrap">
        <section className="hero">
          <div>
            <small>Structured Interview &amp; Hiring Toolkit</small>
            <h1 ref={heading} tabIndex={-1}>
              {titles[page]}
            </h1>
            <p>{intro[page]}</p>
          </div>
          <img src="./interview.svg" alt="" />
        </section>
        <div className="sr" role="status">
          {notice}
        </div>
        {page === 0 ? (
          <div className="bank">
            <aside aria-label="Filter by competency">
              <h2>Competencies</h2>
              {["", ...competencies].map((x, i) => {
                const Icon = skills[i];
                return (
                  <button
                    key={x}
                    aria-pressed={skill === x}
                    onClick={() => {
                      S(x);
                      L(10);
                    }}
                  >
                    <Icon />
                    {x || "All competencies"}
                    <span>
                      {x
                        ? bank.filter((q) => q.skill === x).length
                        : bank.length}
                    </span>
                  </button>
                );
              })}
            </aside>
            <section>
              <div className="tools">
                <label className="search">
                  <Search />
                  <input
                    type="search"
                    aria-label="Search questions"
                    placeholder="Search questions..."
                    value={query}
                    onChange={(e) => {
                      Q(e.target.value);
                      L(10);
                    }}
                  />
                </label>
                <label className="select">
                  <select
                    aria-label="Question type"
                    value={type}
                    onChange={(e) => {
                      T(e.target.value);
                      L(10);
                    }}
                  >
                    <option value="">All question types</option>
                    {types.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  <ChevronDown />
                </label>
              </div>
              <div className="count">
                <strong aria-live="polite">
                  {filtered.length}{" "}
                  {filtered.length === 1 ? "question" : "questions"}
                </strong>
                {(type || skill || query) && (
                  <button
                    onClick={() => {
                      S("");
                      Q("");
                      T("");
                      L(10);
                    }}
                  >
                    Clear filters
                  </button>
                )}
                <button onClick={() => go(1)}>
                  Open builder <ArrowRight />
                </button>
              </div>
              {!filtered.length && (
                <article>
                  No matches. Try a broader search or clear the filters.
                </article>
              )}
              {filtered.slice(0, limit).map((x) => {
                const added = questions.some((q) => q.id === x.id);
                return (
                  <article className="question" key={x.id}>
                    <div>
                      <div className="meta">
                        <span className={"tag t" + types.indexOf(x.type)}>
                          {x.type}
                        </span>
                        {x.skill}
                      </div>
                      <h3>{x.text}</h3>
                    </div>
                    <button
                      aria-pressed={added}
                      onClick={() => {
                        if (added) {
                          set({
                            ...p,
                            questions: questions.filter((q) => q.id !== x.id),
                          });
                          N("Removed from builder. Criteria retained.");
                        } else add(x);
                      }}
                    >
                      {added ? (
                        <>
                          <Check />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus />
                          Add
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
              {filtered.length > limit && (
                <button className="more" onClick={() => L(limit + 10)}>
                  Show more questions <ChevronDown />
                </button>
              )}
            </section>
          </div>
        ) : page >= 3 ? (
          <Resources star={page === 3} />
        ) : (
          <div className="work">
            <article>
              <h2>{card ? p.title || "Interview details" : "Role details"}</h2>
              <div className="fields">
                {card ? (
                  <>
                    {field(
                      "candidate",
                      "Candidate ID",
                      "Use a reference, not a name",
                    )}
                    {field("interviewer", "Interviewer", "Initials")}
                  </>
                ) : (
                  <>
                    {field(
                      "title",
                      "Job title",
                      "Talent Acquisition Specialist",
                    )}
                    {field("department", "Department", "People & Culture")}
                    {field("level", "Seniority", "Mid-level")}
                  </>
                )}
              </div>
              {card && (
                <p>
                  Use one scorecard per candidate. Export it before clearing
                  scores. Leave a rating blank when evidence is insufficient.
                </p>
              )}
            </article>
            <article>
              <h2>Evaluation criteria</h2>
              <p>
                Adding a question also adds its competency. Criteria stay until
                explicitly removed. Define observable actions before
                interviewing. Clear scores and notes to edit a rated criterion.
              </p>
              {criteriaAdder}
              {criteria.map((c, i) => (
                <section className="criterion" key={c.skill}>
                  <div className="line">
                    <h3>{c.skill}</h3>
                    <button
                      aria-label={"Remove " + c.skill}
                      onClick={() => remove(i)}
                    >
                      <X />
                    </button>
                  </div>
                  <label>
                    Expected behavior · start with a verb
                    <input
                      value={c.behavior}
                      placeholder="verify a report against source data"
                      disabled={!!c.rating || !!c.evidence || !!c.notes}
                      onChange={(e) => update(i, { behavior: e.target.value })}
                    />
                  </label>
                  {card && (
                    <>
                      <fieldset>
                        <legend>{c.skill} rating</legend>
                        {scale(
                          c.behavior || "meet the defined requirement",
                        ).map((a, j) => (
                          <label className="choice" key={j}>
                            <input
                              type="radio"
                              name={"rating" + i}
                              checked={c.rating === j + 1}
                              onChange={() => update(i, { rating: j + 1 })}
                            />
                            <strong>{j + 1}</strong>
                            {a}
                          </label>
                        ))}
                      </fieldset>
                      <button onClick={() => update(i, { rating: 0 })}>
                        Clear rating
                      </button>
                      <div className="fields">
                        <label>
                          Supporting evidence
                          <textarea
                            value={c.evidence}
                            onChange={(e) =>
                              update(i, { evidence: e.target.value })
                            }
                          />
                        </label>
                        <label>
                          Interviewer notes
                          <textarea
                            value={c.notes}
                            onChange={(e) =>
                              update(i, { notes: e.target.value })
                            }
                          />
                        </label>
                      </div>
                    </>
                  )}
                </section>
              ))}
            </article>
            {!card ? (
              <>
                <div className="line">
                  <h2>Questions ({questions.length})</h2>
                  <button onClick={() => go(0)}>Browse bank</button>
                </div>
                {questions.map((x, i) => (
                  <article key={x.id}>
                    <label>
                      {i + 1}. {x.skill}
                      <textarea
                        value={x.text}
                        onChange={(e) =>
                          set({
                            ...p,
                            questions: questions.map((q) =>
                              q.id === x.id
                                ? { ...q, text: e.target.value }
                                : q,
                            ),
                          })
                        }
                      />
                    </label>
                    <div className="line">
                      <button disabled={!i} onClick={() => move(i, -1)}>
                        <ArrowUp />
                        Up
                      </button>
                      <button
                        disabled={i === questions.length - 1}
                        onClick={() => move(i, 1)}
                      >
                        <ArrowDown />
                        Down
                      </button>
                      <button
                        onClick={() =>
                          set({
                            ...p,
                            questions: questions.filter((q) => q.id !== x.id),
                          })
                        }
                      >
                        <Trash2 />
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
                <article>
                  <label>
                    Custom question
                    <textarea
                      value={custom}
                      onChange={(e) => C(e.target.value)}
                      placeholder="Describe a time you…"
                    />
                  </label>
                  <div className="row">
                    <label>
                      Competency
                      <select
                        value={customSkill}
                        onChange={(e) => K(e.target.value)}
                      >
                        {Array.from(
                          new Set([
                            ...competencies,
                            ...criteria.map((c) => c.skill),
                          ]),
                        ).map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <button
                      disabled={!custom.trim()}
                      onClick={() => {
                        add({
                          text: custom.trim(),
                          id: crypto.randomUUID(),
                          type: "Custom",
                          skill: customSkill,
                        });
                        C("");
                      }}
                    >
                      Add question
                    </button>
                  </div>
                </article>
              </>
            ) : (
              <button
                onClick={() => {
                  if (
                    confirm(
                      "Clear candidate, interviewer, ratings, evidence and notes?",
                    )
                  )
                    set({
                      ...p,
                      candidate: "",
                      interviewer: "",
                      criteria: criteria.map((c) => ({
                        ...criterion(c.skill),
                        behavior: c.behavior,
                      })),
                    });
                }}
              >
                Clear scorecard
              </button>
            )}
            <div className="line">
              <button
                className="primary"
                disabled={!valid}
                onClick={() => {
                  B("");
                  modal.current?.showModal();
                }}
              >
                {card ? "Preview scorecard" : "Generate guide"}
                <ArrowRight />
              </button>
              {!valid && (
                <span>
                  {card
                    ? "Add a criterion and complete its behavior."
                    : "Add questions and complete all question and behavior fields."}
                </span>
              )}
            </div>
          </div>
        )}
      </main>
      <footer className="wrap">
        Supports human judgment. This is not a validated psychometric
        assessment. Use job-related evidence only.
        <br />
        Session data is lost on reload. Store exports securely.
      </footer>
      <dialog ref={modal} aria-label="Document preview">
        <div className="line">
          <button onClick={() => window.print()}>Print / PDF</button>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(doc.text);
                B("Copied");
              } catch {
                B("Select the document text and copy manually.");
              }
            }}
          >
            Copy
          </button>
          <button onClick={() => download("text")}>TXT</button>
          <button onClick={() => download("csv")}>CSV</button>
          <button
            aria-label="Close preview"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <span role="status">{copied}</span>
        <pre>{doc.text}</pre>
      </dialog>
      <pre className="print">{doc.text}</pre>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
