const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#details", label: "Details" },
  { href: "#schedule", label: "Schedule" },
  { href: "#rsvp", label: "RSVP" },
];

export default function Navbar() {
  return (
    <nav className="w-full bg-ivory border-b border-sage/10">
      <div className="max-w-4xl mx-auto px-6 py-3">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-charcoal/70 hover:text-charcoal transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
