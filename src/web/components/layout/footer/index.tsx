import { site } from "@/data/site";
import { Link } from "@/web/components/ui/link";
import "./index.css";

export const Footer = () => {
	return (
		<footer className="footer">
			<div className="copyright">
				<p style={{ color: "var(--on-surface-variant)", margin: 0 }}>
					© {new Date().getFullYear()} {site.name}
				</p>
			</div>
			<div className="copyright">
				<Link href="https://ipv4.army/r/repo">Source</Link>
			</div>
		</footer>
	);
};
