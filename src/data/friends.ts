type FriendSpec = {
	name: string;
	id: string;
	href: string;
	instance: "public" | "atums";
};

export const friends: {
	instances: Record<"public" | "atums", string>;
	people: FriendSpec[];
} = {
	instances: {
		public: "lanyard.rest",
		atums: "lanyard.creations.works",
	},
	people: [
		{
			name: "Caleb",
			id: "396996983837163521",
			href: "https://github.com/luckyz-z",
			instance: "public",
		},
		{
			name: "SerStars",
			id: "861631850681729045",
			href: "https://github.com/serstars",
			instance: "atums",
		},

		{
			name: "Creations",
			id: "209830981060788225",
			href: "https://creations.works",
			instance: "atums",
		},

		{
			name: "Krystal",
			id: "929208515883569182",
			href: "https://krystal.thororen.com",
			instance: "atums",
		},

		{
			name: "Moodle",
			id: "807170846497570848",
			href: "https://rand.mudrhiod.me",
			instance: "atums",
		},

		{
			name: "Moron",
			id: "1201415921802170388",
			href: "https://zyqunix.github.io/",
			instance: "atums",
		},
		{
			name: "Mohammad",
			id: "840854894881538079",
			href: "https://github.com/vMohammad24",
			instance: "atums",
		},
	],
};
