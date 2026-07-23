import { useQuery } from "@tanstack/react-query";
import { X, FileText, ExternalLink } from "lucide-react";
import { supabase, type Project, type ProjectMedia } from "@/lib/supabase";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { data: media, isLoading } = useQuery({
    queryKey: ["project-media", project.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_media")
        .select("*")
        .eq("project_id", project.id)
        .order("display_order");
      if (error) throw error;
      return data as ProjectMedia[];
    },
  });

  const images = media?.filter((m) => m.file_type === "image") ?? [];
  const pdfs = media?.filter((m) => m.file_type === "pdf") ?? [];
  const links = media?.filter((m) => m.file_type === "link") ?? [];

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[2rem] glass gold-border gold-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 glass border-b border-white/10 p-6 flex items-start justify-between">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold">Selected Work</span>
            <h2 className="mt-1 font-display text-2xl">{project.title}</h2>
            {project.description && (
              <p className="text-sm text-muted-foreground mt-2 max-w-lg">{project.description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full gold-border text-gold hover:bg-gold/10 transition"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {isLoading && <p className="text-sm text-muted-foreground">Loading assets…</p>}

          {images.length > 0 && (
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Images</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((img) => (
                  <a key={img.id} href={img.file_url} target="_blank" rel="noreferrer">
                    <img
                      src={img.file_url}
                      alt={project.title}
                      className="w-full h-32 object-cover rounded-2xl gold-border"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}

          {pdfs.length > 0 && (
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Documents</h3>
              <ul className="space-y-2">
                {pdfs.map((pdf) => (
                  <li key={pdf.id}>
                    <a
                      href={pdf.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-gold hover:underline"
                    >
                      <FileText className="h-4 w-4" />
                      View PDF
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(links.length > 0 || project.external_link) && (
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Links</h3>
              <ul className="space-y-2">
                {project.external_link && (
                  <li>
                    <a
                      href={project.external_link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-gold hover:underline break-all"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0" />
                      {project.external_link}
                    </a>
                  </li>
                )}
                {links
                  .filter((l) => l.file_url !== project.external_link)
                  .map((l) => (
                    <li key={l.id}>
                      <a
                        href={l.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-gold hover:underline break-all"
                      >
                        <ExternalLink className="h-4 w-4 shrink-0" />
                        {l.file_url}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {!isLoading &&
            images.length === 0 &&
            pdfs.length === 0 &&
            links.length === 0 &&
            !project.external_link && (
              <p className="text-sm text-muted-foreground">
                No additional assets have been uploaded for this project yet.
              </p>
            )}
        </div>
      </div>
    </div>
  );
}
