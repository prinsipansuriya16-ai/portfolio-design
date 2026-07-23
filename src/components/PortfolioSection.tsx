import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { supabase, type Skill, type Project } from "@/lib/supabase";
import { ProjectModal } from "@/components/ProjectModal";

export function PortfolioSection() {
  const [activeSkillId, setActiveSkillId] = useState<string | "all">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { data: skills, isLoading: skillsLoading } = useQuery({
    queryKey: ["public-skills"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .eq("is_published", true)
        .order("display_order");
      if (error) throw error;
      return data as Skill[];
    },
  });

  const { data: projects, isLoading: projectsLoading } = useQuery({
    queryKey: ["public-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("display_order");
      if (error) throw error;
      return data as Project[];
    },
  });

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    if (activeSkillId === "all") return projects;
    return projects.filter((p) => p.skill_id === activeSkillId);
  }, [projects, activeSkillId]);

  const skillTitle = (id: string) => skills?.find((s) => s.id === id)?.title ?? "";

  return (
    <section id="portfolio" className="relative py-28 lg:py-36 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.35em] uppercase text-gold">
              <span className="h-px w-8 bg-gold" /> Portfolio
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]">
              Selected <span className="gold-text italic">works.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSkillId("all")}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-widest transition ${
                activeSkillId === "all"
                  ? "bg-gradient-to-r from-gold-deep to-gold text-primary-foreground gold-glow"
                  : "glass gold-border text-muted-foreground hover:text-gold"
              }`}
            >
              All
            </button>
            {skills?.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSkillId(s.id)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-widest transition ${
                  activeSkillId === s.id
                    ? "bg-gradient-to-r from-gold-deep to-gold text-primary-foreground gold-glow"
                    : "glass gold-border text-muted-foreground hover:text-gold"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>

        {(skillsLoading || projectsLoading) && (
          <p className="mt-14 text-center text-sm text-muted-foreground">Loading works…</p>
        )}

        {!projectsLoading && filteredProjects.length === 0 && (
          <p className="mt-14 text-center text-sm text-muted-foreground">
            No projects to show yet — check back soon.
          </p>
        )}

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl gold-border cursor-pointer"
              >
                {project.cover_image_url && (
                  <img
                    src={project.cover_image_url}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-95 transition" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                    {skillTitle(project.skill_id)}
                  </span>
                  <h3 className="mt-2 font-display text-2xl">{project.title}</h3>
                  {project.description && (
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  )}
                  <div className="mt-4 flex opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <button className="inline-flex items-center gap-2 rounded-full bg-gold text-primary-foreground px-4 py-2 text-xs font-medium">
                      View Project <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
