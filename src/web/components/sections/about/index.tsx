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
import { chips } from "@/data/chips";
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
				<Link href="https://timezone.creations.works" target="_blank">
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
				</Link>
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
				{chips.socials
					.sort((a, b) => a.name.localeCompare(b.name))
					.map((chip) => (
						<Link
							key={chip.name}
							href={`https://ipv4.army/r/${chip.name.toLowerCase()}`}
							target="_blank"
						>
							<Chip icons={chip.icon}>{chip.name}</Chip>
						</Link>
					))}
			</ChipBag>
			<Label>Git</Label>
			<ChipBag>
				{chips.git
					.sort((a, b) => a.name.localeCompare(b.name))
					.map((chip) => (
						<Link
							key={chip.name}
							href={`https://ipv4.army/r/${chip.name.toLowerCase()}`}
							target="_blank"
						>
							<Chip icons={chip.icon}>{chip.name}</Chip>
						</Link>
					))}
			</ChipBag>
		</Card>
	);
};
