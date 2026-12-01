import { cn } from "#/lib/utils";

export function BentoCard({
	className,
	children,
	as: Tag = "section",
	onPointerMove,
	accent = false,
}: {
	/** Liseré jaune à gauche, comme les cartes du verso du flyer */
	accent?: boolean;
	className?: string;
	children: React.ReactNode;
	as?: React.ElementType;
	onPointerMove?: React.PointerEventHandler<HTMLElement>;
}) {
	return (
		<Tag
			onPointerMove={onPointerMove}
			className={cn(
				"rounded-2xl border border-[#253c59]/8 bg-white p-8 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] dark:border-[#f7ebd3]/8 dark:bg-[#253c59]",
				accent && "border-l-[6px] border-l-[#f2b45a] dark:border-l-[#f2b45a]",
				className,
			)}
		>
			{children}
		</Tag>
	);
}
