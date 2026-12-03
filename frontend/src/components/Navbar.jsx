const links = [
  { href: "#/", label: "Home", page: "" },
  { href: "#/shop", label: "Shop", page: "shop" },
  { href: "#/admin", label: "Admin", page: "admin" },
];

export default function Navbar({ page }) {
  return (
    <header className="bg-slate-900 text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
        <a href="#/" className="text-2xl font-black">
          Moto<span className="text-brand-500">Gear</span>
        </a>
        <ul className="flex gap-5">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={page === link.page ? "page" : undefined}
                className="hover:text-brand-500 aria-[current=page]:text-brand-500"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
