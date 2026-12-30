import clsx from "clsx";
import Title from "./Title";

interface ContainerProps {
	children: React.ReactNode;
	title?: string;
	className?: string;
	paddingTop?: boolean;
}

export default function Container({
	children,
	title,
	className,
	paddingTop = false,
}: ContainerProps) {
	return (
		<div
			className={clsx(
				"mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
				paddingTop && "pt-20 md:pt-24"
			)}
		>
			{title && (
				<div className="mb-4 md:mb-6">
					<Title title={title} />
				</div>
			)}

			<div className={className}>{children}</div>
		</div>
	);
}
