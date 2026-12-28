import Link from "next/link";

const members = [
  { name: "Amr Zayed", role: "Team leader · AI and pose tracking" },
  { name: "Mohey", role: "Front-end developer" },
  { name: "Abdo Ismail", role: "UI and UX design" },
  { name: "Mahmoud Tarek", role: "Team member" },
  { name: "Mohamed Ahmed Mokheimer", role: "Team member" },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function TeamPage() {
  return (
    <>
      <Link href="/" className="back">
        ← Back to home
      </Link>

      <div className="page-head">
        <h1>The team</h1>
        <p>
          Five students from the Faculty of Computers and Information, building
          Smart Rehab as the graduation project for the 2026 / 2027 year.
        </p>
      </div>

      <ul className="team">
        {members.map((member) => (
          <li key={member.name}>
            <div className="avatar">{initials(member.name)}</div>
            <div>
              <span className="name">{member.name}</span>
              <span className="role">{member.role}</span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
