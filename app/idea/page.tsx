import Link from "next/link";

const steps = [
  {
    title: "The patient opens the camera",
    text: "They pick today's exercise and start the session in the browser. There is nothing to install and no extra device to buy.",
  },
  {
    title: "The body is tracked",
    text: "The camera reads 33 body points in real time, so the system knows where every joint is at every moment.",
  },
  {
    title: "Repetitions are counted",
    text: "The angle of the joint tells the app when one repetition is finished, so the count is measured instead of guessed.",
  },
  {
    title: "Form is corrected live",
    text: "If the knee bends too little or the back leans too far, the patient hears a short voice correction in the middle of the movement, not after it.",
  },
  {
    title: "A report is created",
    text: "The session ends with repetitions, a form score and progress across sessions. The patient can send that report to the doctor in one step.",
  },
];

export default function IdeaPage() {
  return (
    <>
      <Link href="/" className="back">
        ← Back to home
      </Link>

      <div className="page-head">
        <h1>The idea</h1>
        <p>What Smart Rehab solves, and how one session actually works.</p>
      </div>

      <div className="block">
        <h2>The problem</h2>
        <p>
          Rehabilitation does not end when the patient leaves the clinic. Most home
          programmes are a printed sheet of movements repeated alone for weeks, and
          three things go wrong. The patient is not sure the movement is correct, the
          number of repetitions is guessed, and the doctor only finds out how it went
          at the next visit, sometimes weeks later.
        </p>
      </div>

      <div className="block">
        <h2>Our solution</h2>
        <p>
          Smart Rehab turns the laptop or phone camera into a lightweight movement
          coach. The patient opens the page and exercises in front of the camera. The
          system tracks the body, counts the repetitions, scores the form and speaks a
          correction when the movement drifts. At the end of the session the patient
          has real numbers instead of a guess, and the doctor gets a report instead of
          a memory. The video itself never leaves the device, only the numbers travel.
        </p>
      </div>

      <h2 style={{ marginTop: "34px" }}>How one session works</h2>
      <ol className="steps">
        {steps.map((step, index) => (
          <li key={step.title}>
            <div className="step-num">{index + 1}</div>
            <div>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
