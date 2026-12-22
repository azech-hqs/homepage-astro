interface Props {
    title: string;
    href: string;
}

export const NavBarItem = ({ title, href }: Props) => {
    return (
        <li data-test={`navbar-${title.toLowerCase()}`}>
            <a
                className="relative block px-3 py-2 transition hover:text-blue-600 dark:hover:text-blue-400"
                href={href}
            >
                {title}
            </a>
        </li>
    );
};
