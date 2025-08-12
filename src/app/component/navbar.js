import Link from "next/link";

function Navbar() {
  return (
    <nav>
      <ul className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-7">
        {["Home", "About", "Resume", "Projects", "Contact"].map((item) => (
          <li key={item}>
            <Link
              href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
              className="text-black font-semibold border-b-2 border-transparent hover:border-yellow-400 hover:text-[rgb(255,189,57)] transition-all duration-300"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
