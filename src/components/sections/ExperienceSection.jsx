import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { experienceData } from "../../data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 md:py-24 px-4 sm:px-6 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[#4F46E5] mb-2">
            03 / Work History
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Experience
          </h2>
        </motion.div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {experienceData.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.06, 0.24),
                ease: "easeOut",
              }}
              className="p-6 sm:p-7 hover:bg-slate-50/70 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-[#4F46E5]">
                    {exp.company}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-md w-fit">
                  <Calendar className="w-3.5 h-3.5 text-[#4F46E5]" />
                  <time>{exp.period}</time>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4 max-w-4xl">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#0F172A] hover:bg-slate-100 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
