import { cn } from "@/lib/utils";

export function CardTitle({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<h2
			className={cn(
				`text-sm font-bold text-[#8c5a12] dark:text-[#f2b45a] uppercase tracking-widest mb-4`,
				className,
			)}
		>
			{children}
		</h2>
	);
}

export default CardTitle;
