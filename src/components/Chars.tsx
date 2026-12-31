interface Props {
	text: string;
	className?: string;
}

/* Splits a text into letters for animation. Words never break, and screen readers get the whole text. */
export const Chars = ({ text, className = "" }: Props) => (
	<span className={className}>
		<span className="sr-only">{text}</span>
		<span aria-hidden="true">
			{text.split(" ").map((word, w, words) => (
				<span key={w}>
					<span className="word">
						{[...word].map((char, c) => (
							<span key={c} className="char">
								{char}
							</span>
						))}
					</span>
					{w < words.length - 1 && " "}
				</span>
			))}
		</span>
	</span>
);
