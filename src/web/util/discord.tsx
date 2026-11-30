import { useEffect, useState } from "react";
import { get, useLanyard } from "use-lanyard";
import { friends } from "@/data/friends";
import { site } from "@/data/site";

export const DiscordProvider = () => {
	const [hostname, setHostname] = useState(friends.instances.public);
	const [initialData, setInitialData] = useState<
		Awaited<ReturnType<typeof get>> | undefined
	>(undefined);

	useEffect(() => {
		(async () => {
			try {
				const data = await get(site.discordUserId, {
					api: { hostname: friends.instances.public, secure: true },
				});
				setInitialData(data);
			} catch (_e) {
				setHostname(friends.instances.atums);
				try {
					const data = await get(site.discordUserId, {
						api: { hostname: friends.instances.atums, secure: true },
					});
					setInitialData(data);
				} catch (_e2) {}
			}
		})();
	}, []);

	useLanyard(site.discordUserId, {
		initialData,
		api: { hostname, secure: true },
	});

	return null;
};
