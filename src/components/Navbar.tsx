import { useState } from "react";
import { NavBarItem } from "./NavbarItem";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <div className="flex flex-1 justify-end md:justify-center">
                <nav className="pointer-events-auto relative z-40" id="navbar">
                    <button
                        className="group flex items-center px-4 py-2 text-zinc-800 focus:outline-hidden md:hidden dark:text-zinc-200"
                        onClick={toggleMenu}
                        aria-label="Menu"
                    >
                        Menu
                        <svg
                            className="ml-3 h-6 w-6 fill-zinc-800 dark:fill-zinc-200"
                            aria-hidden="true"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                clipRule="evenodd"
                            ></path>
                        </svg>
                    </button>
                    <ul
                        className={`${
                            isOpen ? "absolute right-0 block md:static" : "hidden"
                        } rounded-sm bg-white/90 px-3 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm md:flex dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10`}
                    >
                        <NavBarItem title="Home" href="/" />
                        <NavBarItem title="Publications" href="/publications" />
                    </ul>
                </nav>
            </div>
        </>
    );
};
