import * as React from "react";
import { Progress } from "radix-ui";

const ProgressBar = () => {
	const [progress, setProgress] = React.useState(0);

	React.useEffect(() => {
		const timer = setTimeout(() => setProgress(100), 500);
		return () => clearTimeout(timer);
	}, []);

	return (
		<Progress.Root
			className="absolute h-[25px] w-[300px] overflow-hidden rounded-full bg-black"
			style={{
				// Fix overflow clipping in Safari
				// https://gist.github.com/domske/b66047671c780a238b51c51ffde8d3a0
				transform: "translateZ(0)",
			}}
			value={progress}
		>
			<Progress.Indicator
				className="ease-[cubic-bezier(0.65, 0, 0.35, 1)] size-full bg-white transition-transform duration-[660ms]"
				style={{ transform: `translateX(-${100 - progress}%)` }}
			/>
		</Progress.Root>
	);
};

export default ProgressBar;