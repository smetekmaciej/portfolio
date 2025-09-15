import React from "react";

let navlinks = [
  { url: "#home", name: "Home" },
  { url: "#aboutme", name: "About Me" },
  { url: "#projects", name: "Projects" },
  { url: "#contact", name: "Contact" },
];

function Navbar() {
  return (
    <nav className="flex items-center fixed justify-between z-10 w-full top-0 h-auto py-6 px-12 bg-white shadow-md">
      <div className="">
        <h3
          className="flex flex-row text-xl font-bold dark:text-gray-800"
          href="#home"
        >
          Maciej.dev
        </h3>
      </div>
      <ul className="flex gap-8">
        {navlinks.map((x) => {
          return (
            <li>
              <a
                className="font-bold text-lg dark:text-gray-800 dark:hover:text-blue-500 dark:focus:ring-1 dark:focus:[#3D3B40]"
                href={x.url}
              >
                {x.name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
