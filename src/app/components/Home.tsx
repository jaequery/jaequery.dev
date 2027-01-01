const links = [
  { name: "Schedule a call", href: "https://calendly.com/jaequery" },
  { name: "GitHub", href: "https://github.com/jaequery" },
  { name: "X", href: "https://twitter.com/jaequery" },
  { name: "LinkedIn", href: "https://linkedin.com/in/jaequery" },
];

export default function HomeComponent() {
  return (
    <>
      <main>
        <h1>Jae Lee</h1>
        <p className="text-grey">I make ideas ship.</p>
        <br />
        <p>Founder, Nobrainer Labs</p>
        <p>Builder and CTO, 20 years</p>
      </main>
      <nav
        aria-label="Links"
        className="flex flex-wrap gap-x-5 min-[601px]:gap-x-7"
      >
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap underline decoration-line decoration-1 underline-offset-4 hover:decoration-foreground focus-visible:decoration-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            {link.name}
          </a>
        ))}
      </nav>
    </>
  );
}
