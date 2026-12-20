type FriendSpec = {
	name: string;
	id: string;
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
			instance: "public",
		},
		{
			name: "SerStars",
			id: "861631850681729045",
			instance: "atums",
		},

		{
			name: "Creations",
			id: "209830981060788225",
			instance: "atums",
		},

		{
			name: "Krystal",
			id: "929208515883569182",
			instance: "atums",
		},

		{
			name: "Moodle",
			id: "807170846497570848",
			instance: "atums",
		},

		{
			name: "Moron",
			id: "1201415921802170388",
			instance: "atums",
		},
		{
			name: "Mohammad",
			id: "840854894881538079",
			instance: "atums",
		},
	],
};
