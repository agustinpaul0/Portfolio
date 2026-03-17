export interface Tab {
  id: TabType;
  label: string;
  icon: React.ElementType;
}

export type TabType = "projects" | "stack" | "certs";

interface Props {
  tabs: Tab[];
  activeTab: TabType;
  onChange: (tab: TabType) => void;
}

export const TabsNav = ({ tabs, activeTab, onChange }: Props) => {
  return (
    <div className="inline-flex bg-secondary/30 backdrop-blur-sm p-1 md:p-1.5 rounded-xl md:rounded-2xl border border-white/5 overflow-x-auto max-w-full no-scrollbar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-lg md:rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 whitespace-nowrap font-poppins hover:cursor-pointer ${
            activeTab === tab.id
              ? "bg-neon-gradient text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <tab.icon size={16} className="md:w-[18px] md:h-[18px]" />
          {tab.label}
        </button>
      ))}
    </div>
  );
};
