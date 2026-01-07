import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "../components/Reveal";
import { Send, Loader2, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";

export const Contact = () => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);

  const FORMSPREE_ID = "PON_TU_ID_AQUI";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (FORMSPREE_ID === "PON_TU_ID_AQUI") {
      alert("Configura tu ID de Formspree en src/sections/Contact.tsx");
      return;
    }

    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute bottom-0 right-0 w-125 h-125 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-bold uppercase tracking-[0.2em]">
              {t.contact.subtitle}
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mt-4">
              {t.contact.title}
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 bg-secondary/30 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl">
          <div className="space-y-8 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-white font-poppins">
              Vamos a conectar
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              {t.contact.desc}
            </p>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              >
                <GithubIcon size={24} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              >
                <LinkedinIcon size={24} />
              </a>
              <a
                href="mailto:tuemail@ejemplo.com"
                className="p-4 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-5">
              <input
                required
                name="name"
                type="text"
                placeholder={t.contact.name}
                className="w-full bg-primary/60 border border-gray-700/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-600 font-poppins"
              />
              <input
                required
                name="email"
                type="email"
                placeholder={t.contact.email}
                className="w-full bg-primary/60 border border-gray-700/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-600 font-poppins"
              />
              <textarea
                required
                name="message"
                rows={4}
                placeholder={t.contact.msg}
                className="w-full bg-primary/60 border border-gray-700/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all resize-none placeholder:text-gray-600 font-poppins"
              ></textarea>
            </div>

            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full bg-gradient-main text-white font-bold py-4 rounded-xl hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-[1.02] transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed font-poppins text-lg"
            >
              {isSubmitting ? (
                <>
                  {t.contact.sending} <Loader2 className="animate-spin" />
                </>
              ) : (
                <>
                  {t.contact.send} <Send size={20} />
                </>
              )}
            </button>

            {status === "success" && (
              <p className="text-green-400 text-center font-bold">
                ✨ {t.contact.success}
              </p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-center font-bold">
                ⚠️ {t.contact.error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
