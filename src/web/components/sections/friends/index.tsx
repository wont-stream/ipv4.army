import { friends } from "@/data/friends";
import { Image } from "@/web/components/ui/image";
import { Label } from "@/web/components/ui/label";

import "./index.css";
import { Link } from "../../ui/link";

export const Friends = () => {
	return (
		<div>
			<Label>Friends</Label>
			<div className="friends">
				{friends.people.map((friend) => (
					<Link
						key={friend.name}
						className="friend"
						href={`https://ipv4.army/r/${friend.name.toLowerCase()}`}
						target="_blank"
						rel="noreferrer"
						aria-label={`Visit ${friend.name}'s website`}
					>
						<Image
							className="avatar circle large"
							src={`https://${friends.instances[friend.instance]}/${friend.id}.webp`}
							alt={`${friend.name}'s avatar`}
							width={84}
							height={84}
						/>
					</Link>
				))}
			</div>
		</div>
	);
};
