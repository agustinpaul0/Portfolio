import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Reveal } from "../../components/general/Reveal";
import { Layers, FolderCode } from "lucide-react";
import { TabsNav, type TabType, type Tab } from "./TabsNav";
import { ProjectsGrid } from "./ProjectsGrid";
import { StackGrid } from "./StackGrid";
import { SectionHeading } from "../../components/general/SectionHeading";

export const PortfolioShowcase = () => {
	const { translation } = useLanguage();
	const [activeTab, setActiveTab] = useState<TabType>("projects");

	const tabs: Tab[] = [
		{
			id: "projects",
			label: translation.portfolio_showcase.tabs.projects,
			icon: FolderCode,
		},
		{
			id: "stack",
			label: translation.portfolio_showcase.tabs.stack,
			icon: Layers,
		},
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

				<div className="min-h-[400px] relative">
					<AnimatePresence mode="wait">
						<motion.div
							key={activeTab}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -20 }}
							transition={{ duration: 0.3 }}
						>
							{activeTab === "projects" && (
								<ProjectsGrid projects={translation.data.projects} />
							)}

							{activeTab === "stack" && (
								<StackGrid stack={translation.data.stack} />
							)}
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
		</section>
	);
};
