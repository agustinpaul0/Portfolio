import { Reveal } from "../../components/general/Reveal";
import type { StackItem } from "../../data/content";

export const StackGrid = ({ stack }: { stack: StackItem[] }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-8 gap-6">
      {stack.map((item, idx) => {
				const Icon = item.logo;
        return <Reveal key={idx} delay={idx * 0.05}>
          <div className="bg-secondary/20 backdrop-blur-md p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-4 hover:bg-secondary/40 transition-colors group">
            <div className="w-32 h-32 bg-primary/50 rounded-2xl flex items-center justify-center text-accent shadow-inner group-hover:text-white group-hover:bg-gradient-main transition-all duration-300">
							<Icon size={50} className="text-accent" />
            </div>

            <div className="text-center">
              <h4 className="font-bold text-white font-poppins text-lg">
                {item.name}
              </h4>
              <span className="text-md text-gray-500">{item.level}</span>
            </div>
          </div>
        </Reveal>
			})}
    </div>
  );
};
