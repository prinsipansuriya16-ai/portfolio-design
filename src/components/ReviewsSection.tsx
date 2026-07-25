import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Star, Send, Quote } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Review {
  id: string;
  name: string;
  role: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

/* ------------------------------ shared bits ------------------------------ */
// Local copies of the FadeUp / SectionTitle patterns used across index.tsx,
// kept self-contained here so this file has no dependency on the route file.

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  italic,
  description,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <FadeUp>
        <div className="inline-flex items-center gap-3 text-xs tracking-[0.35em] uppercase text-gold">
          <span className="h-px w-8 bg-gold" /> {eyebrow}
        </div>
      </FadeUp>
      <FadeUp delay={0.1}>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]">
          {title} {italic && <span className="gold-text italic">{italic}</span>}
        </h2>
      </FadeUp>
      {description && (
        <FadeUp delay={0.2}>
          <p className="mt-5 text-muted-foreground text-base sm:text-lg max-w-2xl">
            {description}
          </p>
        </FadeUp>
      )}
    </div>
  );
}

/* ------------------------------ star rating ------------------------------ */
function StarRatingInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const display = hovered ?? value;

  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: 5 }).map((_, idx) => {
        const n = idx + 1;
        const filled = n <= display;
        return (
          <button
            key={n}
            type="button"
            onMouseEnter={() => setHovered(n)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onChange(n)}
            aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
            className="p-0.5 transition-transform hover:scale-110"
          >
            <Star
              className={`h-7 w-7 transition-colors ${
                filled ? "text-gold" : "text-white/15"
              }`}
              fill={filled ? "currentColor" : "none"}
            />
          </button>
        );
      })}
    </div>
  );
}

function StarRatingDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, k) => (
        <Star
          key={k}
          className="h-3.5 w-3.5"
          fill={k < rating ? "currentColor" : "none"}
          strokeWidth={k < rating ? 0 : 1.5}
        />
      ))}
    </div>
  );
}

/* ------------------------------ main section ------------------------------ */
export function ReviewsSection() {
  const qc = useQueryClient();

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const { data: reviews, isLoading } = useQuery({
    queryKey: ["public-reviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Review[];
    },
  });

  const submitReview = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("reviews").insert({
        name: name.trim(),
        role: role.trim() || null,
        rating,
        comment: comment.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["public-reviews"] });
      setName("");
      setRole("");
      setRating(0);
      setComment("");
      setJustSubmitted(true);
      setTimeout(() => setJustSubmitted(false), 3000);
    },
    onError: (err: any) => {
      setError(err?.message ?? "Something went wrong. Please try again.");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !comment.trim()) {
      setError("Please add your name and a short comment.");
      return;
    }
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    submitReview.mutate();
  }

  return (
    <section id="reviews" className="relative py-28 lg:py-36 border-t border-white/5">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-10 right-1/4 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle
          eyebrow="Reviews"
          title="What people are"
          italic="saying."
          description="Real feedback from clients and collaborators. Worked together? Leave a review below."
        />

        {/* --------------------------- submission form --------------------------- */}
        <FadeUp delay={0.15} className="mt-14">
          <form
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-6 sm:p-8 gold-glow max-w-2xl"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm transition"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Role / Company <span className="normal-case text-muted-foreground/60">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Founder, Studio Co."
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm transition"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Your Rating
              </label>
              <div className="mt-2">
                <StarRatingInput value={rating} onChange={setRating} />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Your Review
              </label>
              <textarea
                rows={4}
                required
                placeholder="Share how the project went…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm resize-none transition"
              />
            </div>

            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

            <AnimatePresence>
              {justSubmitted && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-sm text-gold"
                >
                  Thank you — your review is live!
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={submitReview.isPending}
              className="mt-6 w-full sm:w-auto flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-gold-deep via-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-primary-foreground gold-glow hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              {submitReview.isPending ? "Submitting…" : "Submit Review"}
              <Send className="h-4 w-4" />
            </button>
          </form>
        </FadeUp>

        {/* ----------------------------- live reviews ----------------------------- */}
        <div className="mt-16">
          {isLoading && (
            <p className="text-sm text-muted-foreground">Loading reviews…</p>
          )}

          {!isLoading && (reviews?.length ?? 0) === 0 && (
            <p className="text-sm text-muted-foreground">
              No reviews yet — be the first to share your experience.
            </p>
          )}

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible">
            {reviews?.map((r, idx) => (
              <FadeUp
                key={r.id}
                delay={Math.min(idx * 0.05, 0.3)}
                className="shrink-0 w-[85%] xs:w-[75%] sm:w-auto snap-start"
              >
                <div className="glass gold-border rounded-3xl p-6 h-full flex flex-col hover:gold-glow transition-shadow duration-300">
                  <Quote className="h-5 w-5 text-gold/50 mb-3" />
                  <StarRatingDisplay rating={r.rating} />
                  <p className="mt-4 text-sm text-foreground/90 leading-relaxed flex-1">
                    "{r.comment}"
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <div className="font-medium font-display">{r.name}</div>
                    {r.role && (
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {r.role}
                      </div>
                    )}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
