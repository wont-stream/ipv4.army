import {
	LocationOn,
	LocationOnFill,
} from "@material-symbols-svg/react/rounded/icons/location-on";
import {
	NestClockFarsightAnalog,
	NestClockFarsightAnalogFill,
} from "@material-symbols-svg/react/rounded/icons/nest-clock-farsight-analog";
import {
	Person,
	PersonFill,
} from "@material-symbols-svg/react/rounded/icons/person";
import { AiFillTwitch, AiOutlineTwitch } from "react-icons/ai";
import { RiGithubLine, RiYoutubeFill, RiYoutubeLine } from "react-icons/ri";
import { SiForgejo } from "react-icons/si";
import { TbBrandKick } from "react-icons/tb";
import { Card } from "@/web/components/ui/card";
import { Chip, ChipBag } from "@/web/components/ui/chip";
import { Label } from "@/web/components/ui/label";
import { Time } from "@/web/util/time";
import { Link } from "../../ui/link";

export const About = () => {
	return (
		<Card>
			<Label>About</Label>
			<h4>Hey, I'm S€TH.</h4>
			I'm any guy, but a man of few words and many hobbies.
			<ChipBag>
				<Chip
					icons={{
						default: <Person title="Person Icon" />,
						hovered: <PersonFill title="Person Icon Filled" />,
					}}
				>
					he/him
				</Chip>
				<Chip
					icons={{
						default: <NestClockFarsightAnalog title="Clock Icon" />,
						hovered: (
							<NestClockFarsightAnalogFill title="Clock Icon Icon Filled" />
						),
					}}
				>
					<Time />
				</Chip>
				<Chip
					icons={{
						default: <LocationOn title="Location Icon" />,
						hovered: <LocationOnFill title="Location Icon Filled" />,
					}}
				>
					NC, USA
				</Chip>
			</ChipBag>
			<Label>Socials</Label>
			<ChipBag>
				<Link
					href="https://kick.com/ipv4_army"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Chip
						icons={{
							default: (
								<TbBrandKick title="Kick Icon" style={{ fill: "none" }} />
							),
							hovered: (
								<TbBrandKick
									title="Kick Icon"
									style={{ fill: "currentColor" }}
								/>
							),
						}}
					>
						Kick
					</Chip>
				</Link>
				<Link
					href="https://twitch.tv/ipv4_army"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Chip
						icons={{
							default: <AiOutlineTwitch title="Twitch Icon" />,
							hovered: <AiFillTwitch title="Twitch Icon Filled" />,
						}}
					>
						Twitch
					</Chip>
				</Link>
				<Link
					href="https://youtube.com/@ipv4-army"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Chip
						icons={{
							default: <RiYoutubeLine title="YouTube Icon" />,
							hovered: <RiYoutubeFill title="YouTube Icon Filled" />,
						}}
					>
						YouTube
					</Chip>
				</Link>
			</ChipBag>
			<Label>Git</Label>
			<ChipBag>
				<Link
					href="https://heliopolis.live/seth"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Chip
						icons={{
							default: <SiForgejo title="Forgejo Icon" />,
						}}
					>
						Heliopolis
					</Chip>
				</Link>
				<Link
					href="https://github.com/wont-stream"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Chip
						icons={{
							default: <RiGithubLine title="GitHub Icon" />,
						}}
					>
						GitHub
					</Chip>
				</Link>
			</ChipBag>
		</Card>
	);
};
