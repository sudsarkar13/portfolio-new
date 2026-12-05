"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const PageTransition: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const pathname = usePathname();
	return (
		<main>
			{/* The new key replays the fade on every page. No AnimatePresence: nothing
			    here animates out, and it could keep an old page alive and render
			    the new one inside it. */}
			<div key={pathname}>
				<motion.div
					initial={{ opacity: 1 }}
					animate={{
						opacity: 0,
						transition: { delay: 1, duration: 0.4, ease: "easeInOut" },
					}}
					className={`h-screen w-screen fixed bg-primary top-0 pointer-events-none`}
				/>
				{children}
			</div>
		</main>
	);
};

export default PageTransition;
