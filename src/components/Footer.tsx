interface FooterProps {
    fullName: string;
}

export function Footer({ fullName }: FooterProps) {
    return (
        <footer className="footer">
            <span>© {new Date().getFullYear()} {fullName}</span>
            <span>Designed &amp; Built with React + TypeScript</span>
        </footer>
    );
}