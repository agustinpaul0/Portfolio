import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Reveal } from "../../components/general/Reveal";
import { Layers, Award, FolderGit2 } from "lucide-react";
import { TabsNav, type TabType, type Tab } from "./TabsNav";
import { ProjectsGrid } from "./ProjectsGrid";
import { StackGrid } from "./StackGrid";
import { CertsGrid } from "./CertsGrid";
import { SectionHeading } from "../../components/general/SectionHeading";

export const PortfolioShowcase = () => {
  const { translation } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("projects");

  const tabs: Tab[] = [
    { id: "projects", label: translation.portfolio_showcase.tabs.projects, icon: FolderGit2 },
    { id: "stack", label: translation.portfolio_showcase.tabs.stack, icon: Layers },
    { id: "certs", label: translation.portfolio_showcase.tabs.certs, icon: Award },
  ];

  return (
    <section id="portfolio" className="py-20 relative z-20">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <Reveal width="100%">
            <SectionHeading
              title={translation.portfolio_showcase.title}
              subtitle={translation.portfolio_showcase.subtitle}
            />

            <TabsNav
              tabs={tabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          </Reveal>
        </div>

        <div className="min-h-100">
          {activeTab === "projects" && (
            <ProjectsGrid projects={translation.data.projects} />
          )}

          {activeTab === "stack" && (
            <StackGrid stack={translation.data.stack} />
          )}

          {activeTab === "certs" && (
            <CertsGrid certs={translation.data.certificates} />
          )}
        </div>
      </div>
    </section>
  );
};
