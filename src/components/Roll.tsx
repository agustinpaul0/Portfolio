/* Text that rolls up and is replaced by its own copy when the parent is hovered */
export const Roll = ({ children }: { children: string }) => (
	<span className="roll" data-text={children}>
		<span>{children}</span>
	</span>
);
