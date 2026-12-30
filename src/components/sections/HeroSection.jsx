import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { heroData, socialLinks } from "../../data/portfolio";
import { SocialIcon } from "../SocialIcon";

export default function HeroSection() {
  const handleScrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="py-16 md:py-24 lg:py-28 px-4 sm:px-6 border-b border-slate-200 bg-white/50"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
            <span className="font-mono text-xs text-slate-600">
              Open to Internships &amp; Full-Time Roles
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] mb-4">
            {heroData.name}
          </h1>

          <div className="min-h-[2.25rem] flex items-center gap-2 mb-5">
            <span className="font-mono text-base sm:text-lg text-[#4F46E5]">
              &gt;_
            </span>
            <TypeAnimation
              sequence={heroData.titles.flatMap((title) => [title, 2200])}
              wrapper="p"
              speed={55}
              className="text-xl sm:text-2xl font-medium text-slate-800"
              repeat={Infinity}
            />
          </div>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8">
            {heroData.description}. Focused on clean user interfaces, reliable
            backend services, and production-ready MERN and Next.js applications.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => handleScrollToSection("projects")}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium shadow-sm transition-colors duration-200"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </motion.button>

            <motion.a
              href={heroData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm text-[#0F172A] text-sm font-medium transition-all duration-200"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              Download Resume
            </motion.a>
          </div>

          {/* Social & Coding Profiles */}
          <div className="w-full pt-6 border-t border-slate-200">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Profiles &amp; Contact
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((link) => {
                const isMail = link.href.startsWith("mailto:");
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={link.name}
                    title={link.name}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 hover:text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 transition-colors duration-200"
                  >
                    <SocialIcon name={link.name} className="w-4 h-4" />
                    <span>{link.name}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Clean Framed Profile Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-[340px] sm:max-w-[360px] rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
            <div className="aspect-[6/5] overflow-hidden rounded-xl bg-slate-100">
              <img
                src={heroData.profileImage}
                alt={heroData.name}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
            </div>
            <div className="pt-3 pb-1 px-2 flex items-center justify-between font-mono text-xs text-slate-500">
              <span>Bikaner, India</span>
              <span className="text-[#4F46E5] font-medium">PGCP-ASSD · C-DAC</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
