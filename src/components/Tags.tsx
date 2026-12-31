export const Tags = ({ list }: { list: string }) => (
	<ul className="tags">
		{list.split(", ").map((tag) => <li key={tag}>{tag}</li>)}
	</ul>
);
