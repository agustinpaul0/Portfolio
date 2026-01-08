import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "../components/general/Reveal";
import { Send, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SectionHeading } from "../components/general/SectionHeading";

export const Contact = () => {
  const { translation } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formspree.io/f/xgovgbdr`, {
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
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <Reveal width="100%">
          <SectionHeading 
						title={translation.contact.title} 
						subtitle={translation.contact.subtitle} 
					/>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 bg-secondary/30 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl">
          {/* INFO + ICONOS */}
          <div className="space-y-8 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-white font-poppins">
              {translation.contact.form_title}
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              {translation.contact.desc}
            </p>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/agustinpaul0/	"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-4 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/agustinpaul/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-4 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="mailto:a.agustinpaul@gmail.com"
                aria-label="Email"
                className="p-4 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              >
                <FaEnvelope size={22} />
              </a>
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-5">
              <input
                required
                name="name"
                type="text"
                placeholder={translation.contact.name}
                className="w-full bg-primary/60 border border-gray-700/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-600 font-poppins"
              />

              <input
                required
                name="email"
                type="email"
                placeholder={translation.contact.email}
                className="w-full bg-primary/60 border border-gray-700/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-600 font-poppins"
              />

              <textarea
                required
                name="message"
                rows={4}
                placeholder={translation.contact.msg}
                className="w-full bg-primary/60 border border-gray-700/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all resize-none placeholder:text-gray-600 font-poppins"
              />
            </div>

            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full text-lg mt-4 btn-neon cursor-pointer hover:scale-100 hover:translate-y-0 hover:shadow-none hover:text-shadow-none hover:bg-[linear-gradient(90deg,#bc67fd,#312e81)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {isSubmitting ? (
                <>
                  {translation.contact.sending}
                  <Loader2 className="ml-2 animate-spin" />
                </>
              ) : (
                <>
                  {translation.contact.send}
                  <Send size={20} className="ml-2" />
                </>
              )}
            </button>

            {status === "success" && (
              <p className="text-green-400 text-center font-bold">
                {translation.contact.success}
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 text-center font-bold">
                {translation.contact.error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
