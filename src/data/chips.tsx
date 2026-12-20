import { AiFillTwitch, AiOutlineTwitch } from "react-icons/ai";
import { BiLogoInstagram, BiLogoInstagramAlt } from "react-icons/bi";
import { PiTiktokLogoFill, PiTiktokLogoLight } from "react-icons/pi";
import { RiGithubLine, RiYoutubeFill, RiYoutubeLine } from "react-icons/ri";
import { SiForgejo } from "react-icons/si";
import { TbBrandKick } from "react-icons/tb";

export const chips = {
	socials: [
		{
			name: "Kick",
			icon: {
				default: <TbBrandKick title="Kick Icon" style={{ fill: "none" }} />,
				hovered: (
					<TbBrandKick title="Kick Icon" style={{ fill: "currentColor" }} />
				),
			},
		},
		{
			name: "Twitch",
			icon: {
				default: <AiOutlineTwitch title="Twitch Icon" />,
				hovered: <AiFillTwitch title="Twitch Icon Filled" />,
			},
		},
		{
			name: "YouTube",
			icon: {
				default: <RiYoutubeLine title="YouTube Icon" />,
				hovered: <RiYoutubeFill title="YouTube Icon Filled" />,
			},
		},
		{
			name: "Instagram",
			icon: {
				default: <BiLogoInstagram title="Instagram Icon" />,
				hovered: <BiLogoInstagramAlt title="Instagram Icon Filled" />,
			},
		},
		{
			name: "TikTok",
			icon: {
				default: <PiTiktokLogoLight title="TikTok Icon" />,
				hovered: <PiTiktokLogoFill title="TikTok Icon Filled" />,
			},
		},
	],
	git: [
		{
			name: "GitHub",
			icon: {
				default: <RiGithubLine title="GitHub Icon" />,
			},
		},
		{
			name: "Heliopolis",
			icon: {
				default: <SiForgejo title="Forgejo Icon" />,
			},
		},
	],
};
