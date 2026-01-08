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
    <div className="inline-flex bg-secondary/30 backdrop-blur-sm p-1.5 rounded-2xl border border-white/5 overflow-x-auto max-w-full">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap font-poppins hover:cursor-pointer ${
            activeTab === tab.id
              ? "bg-neon-gradient text-white text-xl"
              : "text-gray-400 hover:text-white hover:bg-white/5 text-lg"
          }`}
        >
          <tab.icon size={18} />
          {tab.label}
        </button>
      ))}
    </div>
  );
};
