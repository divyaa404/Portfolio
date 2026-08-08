"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Shreya Sharma",
    role: "VP of Engineering, Infosys",
    review: "The level of engineering and clean layout that TaskForge delivered was beyond standard. Our site speed went from sluggish to instant. An absolute 10/10 creative partner.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    role: "Head of Marketing, Tata Consultancy Services",
    review: "The team directed a visual campaign that instantly captured our brand identity. Our digital campaigns reached over 1.2M impressions in three weeks. Truly outstanding work.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Founder, Zenith Digital Studio",
    review: "Absolute professionals. TaskForge took our visual wireframes and turned them into a gorgeous, high-performance Next.js application. Their attention to detail was exceptional.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
];

interface FeedbackForm {
  name: string;
  role: string;
  review: string;
  rating: number;
}

export default function Testimonials() {
  const [form, setForm] = useState<FeedbackForm>({
    name: "",
    role: "",
    review: "",
    rating: 0,
  });
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.review.trim()) return;
    setIsSubmitting(true);
    // Simulate async submission
    await new Promise((res) => setTimeout(res, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", role: "", review: "", rating: 0 });
    setSubmitted(false);
  };

  return (
    <section
      id="testimonials"
      className="relative py-32 bg-white text-black overflow-hidden border-b border-zinc-100"
    >
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Client Feedback
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-black leading-none">
              Client Reviews.
            </h2>
          </div>
          <p className="text-muted-gray max-w-md font-sans text-sm md:text-base leading-relaxed font-light">
            Read comments from our launch partners about how we've helped them scale content and speed up products.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white border border-zinc-100 rounded-[24px] p-8 card-hover-light shadow-sm flex flex-col justify-between h-full"
            >
              <div className="space-y-6">
                {/* Stars and Quote */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-0.5">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>
                  <div className="text-accent/20 group-hover:text-accent transition-colors duration-300">
                    <Quote className="w-6 h-6 fill-current" />
                  </div>
                </div>

                {/* Review Copy */}
                <p className="text-muted-gray text-xs md:text-sm leading-relaxed font-light italic">
                  &ldquo;{test.review}&rdquo;
                </p>
              </div>

              {/* Client Info details */}
              <div className="flex items-center space-x-3.5 pt-6 border-t border-zinc-50 mt-8">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-zinc-100 shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#090909]">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-medium">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Feedback Submission Form ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-24"
        >
          {/* Divider */}
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-zinc-100" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent whitespace-nowrap">
              Share Your Experience
            </span>
            <div className="flex-1 h-px bg-zinc-100" />
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-zinc-100 rounded-[28px] shadow-sm p-8 md:p-12">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ── Success State ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center text-center gap-5 py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#090909] mb-1">
                        Thank you, {form.name}!
                      </h3>
                      <p className="text-sm text-muted-gray font-light">
                        Your feedback has been received. We appreciate you taking the time to share your experience.
                      </p>
                    </div>
                    <button
                      onClick={handleReset}
                      className="mt-2 text-xs font-semibold text-accent underline underline-offset-4 hover:opacity-70 transition-opacity"
                    >
                      Submit another review
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form State ── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-2xl font-display font-extrabold text-[#090909] tracking-tight mb-1">
                        Leave Feedback
                      </h3>
                      <p className="text-sm text-muted-gray font-light">
                        Worked with us? We&apos;d love to hear what you think.
                      </p>
                    </div>

                    {/* Name + Role row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="feedback-name"
                          className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500"
                        >
                          Your Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="feedback-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Shreya Sharma"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-[#090909] placeholder-zinc-400 outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all duration-200"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="feedback-role"
                          className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500"
                        >
                          Role / Company
                        </label>
                        <input
                          id="feedback-role"
                          name="role"
                          type="text"
                          value={form.role}
                          onChange={handleChange}
                          placeholder="CEO, Wipro Technologies"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-[#090909] placeholder-zinc-400 outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Star Rating */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                        Your Rating <span className="text-accent">*</span>
                      </label>
                      <div
                        className="flex gap-1"
                        onMouseLeave={() => setHoveredStar(0)}
                        role="radiogroup"
                        aria-label="Rating"
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            role="radio"
                            aria-checked={form.rating === star}
                            aria-label={`${star} star${star > 1 ? "s" : ""}`}
                            onMouseEnter={() => setHoveredStar(star)}
                            onClick={() =>
                              setForm((prev) => ({ ...prev, rating: star }))
                            }
                            className="transition-transform duration-100 hover:scale-110 focus:outline-none"
                          >
                            <Star
                              className={`w-6 h-6 transition-colors duration-150 ${
                                star <= (hoveredStar || form.rating)
                                  ? "text-accent fill-accent"
                                  : "text-zinc-200 fill-zinc-200"
                              }`}
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-xs text-zinc-400 self-center">
                          {hoveredStar || form.rating} / 5
                        </span>
                      </div>
                    </div>

                    {/* Review textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="feedback-review"
                        className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500"
                      >
                        Your Review <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="feedback-review"
                        name="review"
                        required
                        rows={4}
                        value={form.review}
                        onChange={handleChange}
                        placeholder="Tell us about your experience working with TaskForge…"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-[#090909] placeholder-zinc-400 outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all duration-200 resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      id="feedback-submit"
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 w-full sm:w-auto sm:px-8 py-3 rounded-xl bg-accent text-white text-sm font-semibold tracking-wide hover:opacity-90 active:scale-95 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Feedback
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
