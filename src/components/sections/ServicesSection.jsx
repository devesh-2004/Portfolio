import { motion } from "framer-motion";
import {
  Layers,
  LayoutTemplate,
  Server,
  Brain,
  Cloud,
  Database,
} from "lucide-react";
import { servicesData } from "../../data/portfolio";

export default function ServicesSection() {
  const getIcon = (name) => {
    const props = { className: "w-5 h-5" };
    switch (name) {
      case "Layers":
        return <Layers {...props} />;
      case "LayoutTemplate":
        return <LayoutTemplate {...props} />;
      case "Server":
        return <Server {...props} />;
      case "Brain":
        return <Brain {...props} />;
      case "Cloud":
        return <Cloud {...props} />;
      case "Database":
        return <Database {...props} />;
      default:
        return <Layers {...props} />;
    }
  };

  return (
    <section
      id="services"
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
            04 / Capabilities
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Services &amp; Focus Areas
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl">
              End-to-end engineering across frontend interfaces, backend APIs,
              database modeling, and cloud deployment.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.06, 0.25),
                ease: "easeOut",
              }}
              className="bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md rounded-xl p-6 flex flex-col transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-[#4F46E5] flex items-center justify-center mb-4">
                {getIcon(service.iconName)}
              </div>

              <h3 className="text-base font-semibold text-[#0F172A] mb-2">
                {service.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#0F172A] hover:bg-slate-100 transition-colors duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
