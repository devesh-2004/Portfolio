import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationData } from "../../data/portfolio";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 md:py-24 px-4 sm:px-6 border-b border-slate-200 bg-white/50"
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
            02 / Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Education
          </h2>
        </motion.div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {educationData.map((edu, idx) => {
            const isPursuing = edu.status === "Currently Pursuing";
            return (
              <motion.article
                key={edu.program}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: "easeOut",
                }}
                className="p-6 sm:p-7 flex flex-col md:flex-row md:items-start md:justify-between gap-4 hover:bg-slate-50/70 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-[#4F46E5] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] leading-snug">
                        {edu.program}
                      </h3>
                      <p className="text-sm font-medium text-[#4F46E5] mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed md:pl-12">
                    {edu.description}
                  </p>
                </div>

                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0 md:pl-4">
                  <time className="font-mono text-xs text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1 rounded-md">
                    {edu.period}
                  </time>
                  <span
                    className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                      isPursuing
                        ? "bg-indigo-50 text-[#4F46E5] border-indigo-200"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
