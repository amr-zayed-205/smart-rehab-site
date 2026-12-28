import Link from "next/link";

const steps = [
  {
    title: "Track",
    text: "The camera reads 33 body points in real time.",
  },
  {
    title: "Correct",
    text: "Reps are counted and form is corrected while the patient moves.",
  },
  {
    title: "Report",
    text: "Every session becomes numbers the doctor can read.",
  },
];

function PoseFigure() {
  return (
    <svg
      className="pose-svg"
      viewBox="0 0 260 340"
      role="img"
      aria-label="Body landmarks tracked by the camera"
    >
      <g stroke="#12b981" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.95">
        <line x1="130" y1="72" x2="130" y2="178" />
        <line x1="130" y1="96" x2="96" y2="104" />
        <line x1="130" y1="96" x2="164" y2="104" />
        <line x1="96" y1="104" x2="80" y2="152" />
        <line x1="80" y1="152" x2="72" y2="200" />
        <line x1="164" y1="104" x2="180" y2="152" />
        <line x1="180" y1="152" x2="188" y2="200" />
        <line x1="130" y1="178" x2="108" y2="182" />
        <line x1="130" y1="178" x2="152" y2="182" />
        <line x1="108" y1="182" x2="102" y2="252" />
        <line x1="102" y1="252" x2="98" y2="314" />
        <line x1="152" y1="182" x2="158" y2="252" />
        <line x1="158" y1="252" x2="162" y2="314" />
      </g>
      <g fill="#0c1f19" stroke="#12b981" strokeWidth="2.5">
        <circle cx="130" cy="48" r="19" />
        <circle cx="130" cy="96" r="6" />
        <circle cx="96" cy="104" r="6" />
        <circle cx="164" cy="104" r="6" />
        <circle cx="80" cy="152" r="6" />
        <circle cx="180" cy="152" r="6" />
        <circle cx="72" cy="200" r="6" />
        <circle cx="188" cy="200" r="6" />
        <circle cx="130" cy="178" r="6" />
        <circle cx="108" cy="182" r="6" />
        <circle cx="152" cy="182" r="6" />
        <circle cx="102" cy="252" r="6" />
        <circle cx="158" cy="252" r="6" />
        <circle cx="98" cy="314" r="6" />
        <circle cx="162" cy="314" r="6" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <span className="dot" />
            Graduation Project
          </p>
          <h1>Smart Rehab</h1>
          <p className="lead">
            A camera-based home rehabilitation app that watches the patient
            exercise, corrects their form while they move, and turns every session
            into a clear progress report the doctor can read.
          </p>
          <div className="actions">
            <Link href="/idea" className="button">
              Read the idea
            </Link>
            <Link href="/team" className="button ghost">
              Meet the team
            </Link>
          </div>
        </div>

        <div className="pose-card">
          <div className="pose-frame">
            <PoseFigure />
          </div>
          <div className="chip chip-top">
            Reps 8 <span>/ 10</span>
          </div>
          <div className="chip chip-bottom">
            Form <span>92%</span>
          </div>
        </div>
      </section>

      <div className="strip">
        {steps.map((step, index) => (
          <div className="strip-item" key={step.title}>
            <div className="strip-num">{index + 1}</div>
            <div>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
