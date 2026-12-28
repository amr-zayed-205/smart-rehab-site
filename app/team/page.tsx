import Link from "next/link";

const members = [
  { name: "Amr Zayed", role: "Team leader · AI and pose tracking" },
  { name: "Mohey", role: "Front-end developer" },
  { name: "Abdo Ismail", role: "UI and UX design" },
  { name: "Mahmoud Tarek", role: "Team member" },
  { name: "Mohamed Ahmed Mokheimer", role: "Team member" },
];

export default function TeamPage() {
  return (
    <>
      <Link href="/" className="back">
        ← Back to home
      </Link>

      <h1>The team</h1>
      <p>
        Five students from the Faculty of Computers and Information, building Smart
        Rehab as the graduation project for the 2026 / 2027 year.
      </p>

      <ul className="team">
        {members.map((member) => (
          <li key={member.name}>
            <span className="name">{member.name}</span>
            <span className="role">{member.role}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
