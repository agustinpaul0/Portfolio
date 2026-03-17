import { Reveal } from "../../components/general/Reveal";
import type { StackItem } from "../../data/content";

export const StackGrid = ({ stack }: { stack: StackItem[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {stack.map((item, idx) => {
				const Icon = item.logo;
        return (
          <Reveal key={idx} delay={idx * 0.05} width="100%">
            <div className="bg-secondary/20 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/5 flex flex-row sm:flex-col items-center gap-4 hover:bg-secondary/40 transition-all duration-300 group">
              <div className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-primary/50 rounded-xl md:rounded-2xl flex items-center justify-center text-accent shadow-inner group-hover:text-white group-hover:bg-accent/20 transition-all duration-300 shrink-0">
                <Icon className="text-2xl sm:text-4xl md:text-5xl" />
              </div>

              <div className="text-left sm:text-center flex-1">
                <h4 className="font-bold text-white font-poppins text-base md:text-lg">
                  {item.name}
                </h4>
                <span className="text-sm text-gray-500 block">{item.level}</span>
              </div>
            </div>
          </Reveal>
        );
			})}
    </div>
  );
};
