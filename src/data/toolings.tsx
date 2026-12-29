import { BsJavascript, BsTypescript } from "react-icons/bs";
import { SiBun, SiReact } from "react-icons/si";
import { VscVscode, VscVscodeOutline } from "react-icons/vsc";

export const toolings = {
	ides: [
		{
			name: "Visual Studio Code",
			href: "https://code.visualstudio.com",
			icon: {
				default: <VscVscodeOutline title="Visual Studio Code Icon" />,
				hovered: <VscVscode title="Visual Studio Code Icon Filled" />,
			},
		},
	],
	languages: [
		{
			name: "TypeScript",
			href: "https://www.typescriptlang.org",
			icon: {
				default: <BsTypescript title="TypeScript Icon" />,
			},
		},
		{
			name: "JavaScript",
			href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
			icon: {
				default: <BsJavascript title="JavaScript Icon" />,
			},
		},
	],
	frameworks: [
		{
			name: "React",
			href: "https://react.dev",
			icon: {
				default: <SiReact title="React Icon" />,
			},
		},
		{
			name: "Bun",
			href: "https://bun.com",
			icon: {
				default: <SiBun title="Bun Icon" />,
			},
		},
	],
};
