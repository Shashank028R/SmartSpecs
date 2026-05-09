import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Send, X, Loader2 } from "lucide-react";

export default function ReviewForm({ onReviewAdded, onClose }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const newReview = {
        name: user?.name || "Anonymous",
        text,
        rating,
      };
      await onReviewAdded(newReview);
      setText("");
      setRating(5);
      onClose();
    } catch (err) {
      setError("Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl w-full max-w-md relative"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      <h3 className="text-xl font-black text-zinc-900 dark:text-white tracking-tight mb-6">
        WRITE A <span className="text-blue-600">REVIEW</span>
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
            Rating
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-zinc-200 dark:text-zinc-800"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
            Your Experience
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What do you think about SmartSpec?"
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all min-h-[120px] resize-none"
            required
          />
        </div>

        {error && (
          <p className="text-xs font-bold text-red-500">{error}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || !text.trim()}
          className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Post Review
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
