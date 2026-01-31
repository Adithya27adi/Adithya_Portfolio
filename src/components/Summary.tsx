import { motion } from "framer-motion";

const Summary = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Accent line */}
          <div className="w-20 h-1 bg-primary rounded-full mb-8" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-1">
              <h2 className="section-heading">About</h2>
              <p className="text-muted-foreground text-lg">
                Building scalable backend systems and AI-powered workflows.
              </p>
            </div>

            <div className="lg:col-span-2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-xl md:text-2xl leading-relaxed text-foreground/90 font-light"
              >
                Production-focused Software Developer with <span className="text-primary font-medium">1+ year of hands-on experience</span> building and scaling
                production-ready web systems used by 100+ users. Specialized in <span className="text-foreground font-medium">Python, Django, and Django REST Framework</span>, 
                with proven experience handling async workloads, real-time communication, and payment integrations.
                Delivered backend systems integrating <span className="text-foreground font-medium">AI-powered content workflows</span>, background task processing, and secure access control.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                {["Software Developer", "Python", "Django", "DRF", "Celery", "Redis", "React"].map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium bg-primary/5"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Summary;