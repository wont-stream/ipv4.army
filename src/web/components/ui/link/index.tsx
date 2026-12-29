/** biome-ignore-all lint/a11y/noStaticElementInteractions: no */
import type { ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"a"> & {
	href: string;
};

export const Link = ({ children, href, ...anchorProps }: Props) => {
	return (
		<a {...anchorProps} href={`${href}`}>
			{children}
		</a>
	);
};
