import { toolings } from "@/data/toolings";
import { Card } from "@/web/components/ui/card";
import { Chip, ChipBag } from "@/web/components/ui/chip";
import { Label } from "@/web/components/ui/label";
import { Link } from "../../ui/link";

export const Tools = () => {
	return (
		<Card>
			<Label>IDEs</Label>
			<ChipBag>
				{toolings.ides.map((chip) => (
					<Link key={chip.name} href={chip.href} target="_blank">
						<Chip icons={chip.icon}>{chip.name}</Chip>
					</Link>
				))}
			</ChipBag>

			<Label>Language</Label>
			<ChipBag>
				{toolings.languages.map((chip) => (
					<Link key={chip.name} href={chip.href} target="_blank">
						<Chip icons={chip.icon}>{chip.name}</Chip>
					</Link>
				))}
			</ChipBag>

			<Label>Frameworks</Label>
			<ChipBag>
				{toolings.frameworks.map((chip) => (
					<Link key={chip.name} href={chip.href} target="_blank">
						<Chip icons={chip.icon}>{chip.name}</Chip>
					</Link>
				))}
			</ChipBag>
		</Card>
	);
};
