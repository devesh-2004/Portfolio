import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, Github } from "lucide-react";
import { projectsData } from "../../data/portfolio";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 md:py-24 px-4 sm:px-6 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#4F46E5] mb-2">
              05 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Featured Projects
            </h2>
          </div>

          <motion.a
            href="https://github.com/devesh-2004"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors w-fit"
          >
            <Github className="w-4 h-4" />
            All Repositories
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.07, 0.28),
                ease: "easeOut",
              }}
              className="bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md rounded-xl p-6 flex flex-col transition-[border-color,box-shadow] duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-[#4F46E5] flex items-center justify-center">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[#0F172A] mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#0F172A] hover:bg-slate-100 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-slate-200 flex items-center gap-3">
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-medium transition-colors duration-200"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </motion.a>
                <motion.a
                  href="https://github.com/devesh-2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-[#0F172A] text-xs font-medium transition-colors duration-200"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
