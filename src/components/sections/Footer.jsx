import { motion } from "framer-motion";
import { socialLinks } from "../../data/portfolio";
import { SocialIcon } from "../SocialIcon";

export default function Footer() {
  const quickLinks = [
    "Home",
    "About",
    "Education",
    "Experience",
    "Services",
    "Projects",
    "Contact",
  ];

  return (
    <footer className="border-t border-slate-200 bg-white py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="text-lg font-semibold tracking-tight text-[#0F172A]"
            >
              Devesh Purohit<span className="text-[#4F46E5]">.</span>
            </a>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-sm">
              Full Stack Developer focused on building reliable, well-architected
              web applications using React, Next.js, and Node.js.
            </p>
            <a
              href="mailto:deveshpurohit275@gmail.com"
              className="mt-4 inline-block font-mono text-xs text-[#4F46E5] hover:underline"
            >
              deveshpurohit275@gmail.com
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#0F172A] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-slate-600 hover:text-[#0F172A] transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#0F172A] mb-4">
              Social &amp; Coding Profiles
            </h4>
            <div className="flex flex-wrap gap-2">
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
                    className="w-9 h-9 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0F172A] hover:border-slate-300 hover:bg-slate-100 transition-colors duration-200"
                  >
                    <SocialIcon name={link.name} className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Devesh Purohit. All rights reserved.</p>
          <p className="font-mono">Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
