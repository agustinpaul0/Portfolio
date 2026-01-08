import { Reveal } from "../../components/general/Reveal";
import { CheckCircle2 } from "lucide-react";
import type { CertificateItem } from "../../data/content";

export const CertsGrid = ({ certs }: { certs: CertificateItem[] }) => {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
			{certs.map((cert, idx) => (
				<Reveal key={cert.id} delay={idx * 0.1}>
					<div className="flex items-center gap-6 bg-secondary/20 backdrop-blur-md p-6 rounded-2xl border border-white/5 hover:border-accent/30 transition-all">
						<div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-800">
							<img
								src={cert.image}
								alt={cert.name}
								className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
							/>
						</div>

						<div className="flex-1">
							<h4 className="font-bold text-white text-lg font-poppins">
								{cert.name}
							</h4>
							<p className="text-accent font-medium">{cert.issuer}</p>
							<p className="text-gray-500 text-sm mt-1">{cert.date}</p>
						</div>

						<CheckCircle2 size={28} className="text-accent/50" />
					</div>
				</Reveal>
			))}
		</div>
	);
};
