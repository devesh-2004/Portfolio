import { motion } from "framer-motion";
import { aboutData } from "../../data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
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
            01 / Background &amp; Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            About &amp; Technical Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-5 space-y-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7"
          >
            <h3 className="text-lg font-semibold text-[#0F172A]">
              Engineering Graduate &amp; Developer
            </h3>
            <div className="space-y-4">
              {aboutData.shortBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-slate-600 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutData.skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: "easeOut",
                }}
                className={`bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors duration-200 ${
                  category.fullWidth ? "sm:col-span-2" : ""
                }`}
              >
                <h4 className="text-sm font-semibold text-[#0F172A] mb-3.5">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#0F172A] hover:bg-slate-100 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
