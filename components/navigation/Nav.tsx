"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
	{
		name: "Home",
		path: "/",
	},
	{
		name: "Tools",
		path: "/tools",
	},
	{
		name: "Resume",
		path: "/resume",
	},
	{
		name: "Work",
		path: "/work",
	},
	{
		name: "Certificates",
		path: "/certificates",
	},
	{
		name: "Contact",
		path: "/contact",
	},
];

const Nav: React.FC = () => {
	const pathname = usePathname();
	return (
		<main>
			<div>
				<nav className={`flex gap-8`}>
					{links.map((link, index) => {
						// also highlighted on pages below it, such as /tools/codefast
						const isActive =
							pathname === link.path || pathname.startsWith(`${link.path}/`);
						return (
							<Link
								key={index}
								href={link.path}
								className={`${
									isActive &&
									"text-accent border-b-2 border-accent"
								} font-medium hover:text-accent transition-all`}>
								{link.name}
							</Link>
						);
					})}
				</nav>
			</div>
		</main>
	);
};

export default Nav;
