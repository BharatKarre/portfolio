import {
    ArrowUpRight,
    Menu,
    X
} from "lucide-react";

interface NavbarProps {
    fullName: string;
    menuOpen: boolean;
    onMenuToggle: () => void;
    onNavigate: (section: string) => void;
}

const navigation = ["About", "Skills", "Experience", "Projects", "Contact"];

export function Navbar({ fullName, menuOpen, onMenuToggle, onNavigate }: NavbarProps) {
    const firstName = fullName.trim().split(/\s+/)[0];

    return (
        <header className="navbar">
            <a href="#home" className="logo">
                CODE<span>.</span>BY<span>.</span>{firstName.toUpperCase()}
            </a>

            <button
                className="menu-toggle"
                onClick={onMenuToggle}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
            >
                {menuOpen ? <X /> : <Menu />}
            </button>

            <nav
                id="primary-navigation"
                className={menuOpen ? "nav-links open" : "nav-links"}
                aria-label="Primary navigation"
            >
                {navigation.map((item) => (
                    <button key={item} onClick={() => onNavigate(item)}>
                        {item}
                    </button>
                ))}
            </nav>

            <a href="#contact" className="nav-cta">
                Let's Talk <ArrowUpRight size={16} />
            </a>
        </header>
    );
}