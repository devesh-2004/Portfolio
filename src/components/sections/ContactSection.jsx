import { motion } from "framer-motion";
import { Mail, MapPin, Briefcase, ExternalLink } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-24 px-4 sm:px-6 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm"
        >
          {/* Left: Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#4F46E5] mb-2">
                06 / Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
                Get In Touch
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                I&apos;m currently seeking software engineering internships and
                full-time opportunities. Feel free to reach out directly via
                email or connect on LinkedIn and GitHub.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <a
                href="mailto:deveshpurohit275@gmail.com"
                className="rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 hover:bg-slate-50 p-4 transition-colors duration-200"
              >
                <Mail className="w-4 h-4 text-[#4F46E5] mb-2" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                  Email
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#0F172A] break-all">
                  deveshpurohit275@gmail.com
                </p>
              </a>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                <MapPin className="w-4 h-4 text-[#4F46E5] mb-2" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                  Location
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#0F172A]">
                  Bikaner, Rajasthan, India
                </p>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                <Briefcase className="w-4 h-4 text-[#4F46E5] mb-2" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                  Available For
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#0F172A]">
                  Internships &amp; Full-time
                </p>
              </div>
            </div>
          </div>

          {/* Right: Direct CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-3 lg:pl-6 lg:border-l lg:border-slate-200">
            <motion.a
              href="mailto:deveshpurohit275@gmail.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium shadow-sm transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </motion.a>
            <div className="grid grid-cols-2 gap-3">
              <motion.a
                href="https://www.linkedin.com/in/devesh-purohit-06557b245/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="group inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-[#0F172A] text-sm font-medium transition-colors duration-200"
              >
                LinkedIn
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </motion.a>
              <motion.a
                href="https://github.com/devesh-2004"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="group inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-[#0F172A] text-sm font-medium transition-colors duration-200"
              >
                GitHub
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
