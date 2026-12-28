import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">Graduation Project</p>
      <h1>Smart Rehab</h1>
      <p className="lead">
        A camera-based home rehabilitation app that watches the patient exercise,
        corrects their form while they move, and turns every session into a clear
        progress report the doctor can read.
      </p>
      <div className="actions">
        <Link href="/idea" className="button">
          Read the idea
        </Link>
        <Link href="/team" className="button ghost">
          Meet the team
        </Link>
      </div>
    </section>
  );
}
