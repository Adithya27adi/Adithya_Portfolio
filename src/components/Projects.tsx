import { motion } from "framer-motion";
import { ArrowUpRight, Shield, Zap, BookOpen, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "ZenDocs – Secure Document Management",
      description: "Secure platform handling paid document access with QR verification and Cloudinary integration.",
      icon: Shield,
      metrics: ["100% Digital", "90% Safer Access", "Instant QR"],
      outcomes: [
        "Implemented QR-based verification restricting access to authorized users only.",
        "Integrated Razorpay for instant access upon payment confirmation.",
      ],
      color: "from-blue-500/20 to-cyan-500/10",
      githubLink: "https://github.com/Adithya27adi",
    },
    {
      title: "Unify – AI Curriculum Generator",
      description: "Automated curriculum creation system utilizing Gemini API and async background processing.",
      icon: Zap,
      metrics: ["2k+ AI Gens", "6-Level Model", "Bg Processing"],
      outcomes: [
        "Coordinated 2,000+ content generation calls per domain via Gemini API.",
        "Implemented Celery + Redis to handle long-running AI tasks asynchronously.",
      ],
      color: "from-purple-500/20 to-pink-500/10",
      githubLink: "https://github.com/Adithya27adi",
    },
    {
      title: "Vidyashala – Internal LMS",
      description: "Learning Management System supporting live batches, recorded content, and real-time interaction.",
      icon: BookOpen,
      metrics: ["100+ Students", "Real-time Polls", "<1s Latency"],
      outcomes: [
        "Built real-time classroom features (MCQs, Polls) using Django Channels (WebSockets).",
        "Managed enrrollments and access control for live and recorded batches.",
      ],
      color: "from-emerald-500/20 to-green-500/10",
      githubLink: "https://github.com/Adithya27adi",
    },
  ];

  return (
    <section className="container-section relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <div className="text-center mb-16">
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            Impactful projects showcasing software development and system design expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="glass-card h-full p-8 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color}`}>
                    <project.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <div className="flex gap-2">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-secondary/50 hover:bg-primary/20 transition-colors"
                        aria-label="View Code on GitHub"
                      >
                        <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    )}
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.metrics.map((metric, mIndex) => (
                    <span key={mIndex} className="metric-badge">
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Outcomes */}
                <div className="pt-6 border-t border-border/50">
                  {project.outcomes.map((outcome, oIndex) => (
                    <p key={oIndex} className="text-sm text-foreground/70 leading-relaxed">
                      {outcome}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;