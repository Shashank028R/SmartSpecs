import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, Plus, X } from "lucide-react";
import { reviewService } from "../services/api";
import ReviewForm from "./ReviewForm";

export default function Reviews({ user }) {
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await reviewService.get();
        setReviews(data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  const handleReviewAdded = async (newReview) => {
    try {
      const added = await reviewService.add(newReview);
      setReviews(prev => [added, ...prev]);
    } catch (error) {
      console.error("Failed to add review:", error);
    }
  };

  if (reviews.length === 0) return null;

  return (
    <section className="w-full py-24 overflow-hidden bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase">
          USER <span className="text-blue-600">REVIEWS</span>
        </h2>
      </div>
      <div className="relative flex items-center">
          {/* Write Review Button */}
          {user && (
            <button
              onClick={() => setShowForm(true)}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-20 p-4 bg-blue-600 text-white rounded-full shadow-xl hover:scale-110 transition-transform pointer-events-auto group"
            >
              <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
              <span className="absolute left-full ml-4 px-3 py-1 bg-zinc-900 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Write a Review
              </span>
            </button>
          )}

          {/* Gradient Fades */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-50 dark:from-zinc-950 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-50 dark:from-zinc-950 to-transparent z-10" />

          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-6 whitespace-nowrap px-4"
          >
            {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
              <div
                key={i}
                className="flex-shrink-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-[24px] shadow-sm flex items-center gap-4 min-w-[300px]"
              >
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-black text-zinc-900 dark:text-white tracking-tight">
                      {review.name}
                    </span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className={`w-3 h-3 ${
                            j < review.rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-zinc-200 dark:text-zinc-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                    {review.text}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <AnimatePresence>
          {showForm && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-sm">
              <ReviewForm 
                onReviewAdded={handleReviewAdded} 
                onClose={() => setShowForm(false)} 
              />
            </div>
          )}
        </AnimatePresence>
      </section>
    );
}
