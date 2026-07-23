import { createFileRoute, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  supabase,
  uploadToPortfolioBucket,
  type Skill,
  type Project,
  type ProjectMedia,
} from "@/lib/supabase";
import {
  useAdminAuth,
  signInWithEmail,
  signInWithGoogle,
  signOut,
} from "@/hooks/useAdminAuth";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

// ============================================================================
// TOP-LEVEL: decides Login vs Dashboard vs "not you" redirect
// ============================================================================
function AdminPage() {
  const { session, loading, isAdmin } = useAdminAuth();
  const navigate = useNavigate();

  // Logged in, but not the admin account -> bounce to Home.
  useEffect(() => {
    if (!loading && session && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [loading, session, isAdmin, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-muted-foreground">
        Checking session…
      </div>
    );
  }

  if (session && !isAdmin) return null;

  if (!session) return <AdminLogin />;

  return <AdminDashboard />;
}

// ============================================================================
// LOGIN
// ============================================================================
function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { error } = await signInWithEmail(email, password);
    setSubmitting(false);
    if (error) setError(error.message);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-lg">
        <h1 className="text-xl font-semibold mb-1">Admin Access</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Sign in to manage the portfolio.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-primary text-primary-foreground py-2 text-sm font-medium disabled:opacity-50"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-2 text-xs text-muted-foreground">
          <div className="h-px flex-1 bg-border" />
          or
          <div className="h-px flex-1 bg-border" />
        </div>

        <button
          onClick={() => signInWithGoogle()}
          className="w-full rounded-lg border border-input py-2 text-sm font-medium hover:bg-accent"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// DASHBOARD SHELL
// ============================================================================
function AdminDashboard() {
  const [tab, setTab] = useState<"skills" | "projects">("skills");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Portfolio Admin</h1>
        <button
          onClick={() => signOut()}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Sign out
        </button>
      </header>

      <nav className="px-6 pt-4 flex gap-2">
        {(["skills", "projects"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${
              tab === t
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <main className="p-6">
        {tab === "skills" ? <SkillsManager /> : <ProjectsManager />}
      </main>
    </div>
  );
}

// ============================================================================
// SKILLS CRUD
// ============================================================================
function SkillsManager() {
  const qc = useQueryClient();
  const { data: skills, isLoading } = useQuery({
    queryKey: ["admin-skills"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .order("display_order");
      if (error) throw error;
      return data as Skill[];
    },
  });

  const [editing, setEditing] = useState<Skill | "new" | null>(null);

  const deleteSkill = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("skills").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-skills"] }),
  });

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Skill Categories</h2>
        <button
          onClick={() => setEditing("new")}
          className="rounded-lg bg-primary text-primary-foreground text-sm px-3 py-1.5"
        >
          + Add Skill
        </button>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="space-y-2">
        {skills?.map((s) => (
          <div
            key={s.id}
            className="flex items-center gap-3 rounded-xl border border-border p-3"
          >
            {s.cover_image_url && (
              <img
                src={s.cover_image_url}
                alt={s.title}
                className="h-12 w-12 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <p className="font-medium text-sm">{s.title}</p>
              <p className="text-xs text-muted-foreground">
                {s.is_published ? "Published" : "Hidden"}
              </p>
            </div>
            <button
              onClick={() => setEditing(s)}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Edit
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete "${s.title}"? This also deletes its projects.`)) {
                  deleteSkill.mutate(s.id);
                }
              }}
              className="text-sm text-destructive"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {editing && (
        <SkillFormModal
          skill={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function SkillFormModal({
  skill,
  onClose,
}: {
  skill: Skill | null;
  onClose: () => void;
}) {
  const qc = useQueryClient();
  const [title, setTitle] = useState(skill?.title ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const save = useMutation({
    mutationFn: async () => {
      let cover_image_url = skill?.cover_image_url ?? null;
      if (file) {
        cover_image_url = await uploadToPortfolioBucket(file, "skills");
      }

      if (skill) {
        const { error } = await supabase
          .from("skills")
          .update({ title, cover_image_url })
          .eq("id", skill.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("skills")
          .insert({ title, cover_image_url });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-skills"] });
      qc.invalidateQueries({ queryKey: ["public-skills"] });
      onClose();
    },
  });

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-card p-6 space-y-4">
        <h3 className="font-semibold">{skill ? "Edit Skill" : "New Skill"}</h3>

        <div>
          <label className="text-sm font-medium block mb-1">
            Skill Name / Category Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">
            Cover Photo
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="text-sm px-3 py-1.5">
            Cancel
          </button>
          <button
            disabled={!title || saving}
            onClick={async () => {
              setSaving(true);
              await save.mutateAsync();
              setSaving(false);
            }}
            className="rounded-lg bg-primary text-primary-foreground text-sm px-4 py-1.5 disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PROJECTS CRUD
// ============================================================================
function ProjectsManager() {
  const qc = useQueryClient();
  const { data: skills } = useQuery({
    queryKey: ["admin-skills"],
    queryFn: async () => {
      const { data, error } = await supabase.from("skills").select("*");
      if (error) throw error;
      return data as Skill[];
    },
  });

  const { data: projects, isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order");
      if (error) throw error;
      return data as Project[];
    },
  });

  const [editing, setEditing] = useState<Project | "new" | null>(null);

  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-projects"] }),
  });

  const skillTitle = (id: string) =>
    skills?.find((s) => s.id === id)?.title ?? "—";

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Projects</h2>
        <button
          onClick={() => setEditing("new")}
          className="rounded-lg bg-primary text-primary-foreground text-sm px-3 py-1.5"
        >
          + Add Project
        </button>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="space-y-2">
        {projects?.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-3 rounded-xl border border-border p-3"
          >
            {p.cover_image_url && (
              <img
                src={p.cover_image_url}
                alt={p.title}
                className="h-12 w-12 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <p className="font-medium text-sm">{p.title}</p>
              <p className="text-xs text-muted-foreground">
                {skillTitle(p.skill_id)}
              </p>
            </div>
            <button
              onClick={() => setEditing(p)}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Edit
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete "${p.title}"?`)) deleteProject.mutate(p.id);
              }}
              className="text-sm text-destructive"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {editing && (
        <ProjectFormModal
          project={editing === "new" ? null : editing}
          skills={skills ?? []}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function ProjectFormModal({
  project,
  skills,
  onClose,
}: {
  project: Project | null;
  skills: Skill[];
  onClose: () => void;
}) {
  const qc = useQueryClient();
  const [title, setTitle] = useState(project?.title ?? "");
  const [skillId, setSkillId] = useState(project?.skill_id ?? skills[0]?.id ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [externalLink, setExternalLink] = useState(project?.external_link ?? "");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [existingMedia, setExistingMedia] = useState<ProjectMedia[]>([]);
  const [saving, setSaving] = useState(false);

  // Load existing media for edit mode.
  useEffect(() => {
    if (!project) return;
    let cancelled = false;
    supabase
      .from("project_media")
      .select("*")
      .eq("project_id", project.id)
      .then(({ data }) => {
        if (!cancelled) setExistingMedia((data as ProjectMedia[]) ?? []);
      });
    return () => {
      cancelled = true;
    };
  }, [project]);

  const removeMedia = async (id: string) => {
    await supabase.from("project_media").delete().eq("id", id);
    setExistingMedia((prev) => prev.filter((m) => m.id !== id));
  };

  const save = useMutation({
    mutationFn: async () => {
      let cover_image_url = project?.cover_image_url ?? null;
      if (coverFile) {
        cover_image_url = await uploadToPortfolioBucket(coverFile, "projects/covers");
      }

      let projectId = project?.id;
      if (project) {
        const { error } = await supabase
          .from("projects")
          .update({
            title,
            skill_id: skillId,
            description,
            external_link: externalLink || null,
            cover_image_url,
          })
          .eq("id", project.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("projects")
          .insert({
            title,
            skill_id: skillId,
            description,
            external_link: externalLink || null,
            cover_image_url,
          })
          .select()
          .single();
        if (error) throw error;
        projectId = data.id;
      }

      // Upload any new media files (images/PDFs) into this project's folder.
      for (const file of mediaFiles) {
        const url = await uploadToPortfolioBucket(file, `projects/${projectId}`);
        const fileType = file.type === "application/pdf" ? "pdf" : "image";
        await supabase
          .from("project_media")
          .insert({ project_id: projectId, file_url: url, file_type: fileType });
      }

      // External design links (e.g. Photoshop cloud) get stored as media rows too.
      if (externalLink) {
        const already = existingMedia.some((m) => m.file_url === externalLink);
        if (!already) {
          await supabase.from("project_media").insert({
            project_id: projectId,
            file_url: externalLink,
            file_type: "link",
          });
        }
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-projects"] });
      qc.invalidateQueries({ queryKey: ["public-projects"] });
      onClose();
    },
  });

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl bg-card p-6 space-y-4 my-8">
        <h3 className="font-semibold">{project ? "Edit Project" : "New Project"}</h3>

        <div>
          <label className="text-sm font-medium block mb-1">Project Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">Skill</label>
          <select
            value={skillId}
            onChange={(e) => setSkillId(e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          >
            {skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">
            External Link (Behance / Photoshop cloud file, optional)
          </label>
          <input
            value={externalLink}
            onChange={(e) => setExternalLink(e.target.value)}
            placeholder="https://…"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">Cover Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">
            Project Media (images / PDFs — the full "folder")
          </label>
          <input
            type="file"
            multiple
            accept="image/*,application/pdf"
            onChange={(e) => setMediaFiles(Array.from(e.target.files ?? []))}
            className="w-full text-sm"
          />
          {existingMedia.length > 0 && (
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {existingMedia.map((m) => (
                <li key={m.id} className="flex items-center justify-between">
                  <span className="truncate">{m.file_url}</span>
                  <button
                    onClick={() => removeMedia(m.id)}
                    className="text-destructive ml-2"
                  >
                    remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="text-sm px-3 py-1.5">
            Cancel
          </button>
          <button
            disabled={!title || !skillId || saving}
            onClick={async () => {
              setSaving(true);
              await save.mutateAsync();
              setSaving(false);
            }}
            className="rounded-lg bg-primary text-primary-foreground text-sm px-4 py-1.5 disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
