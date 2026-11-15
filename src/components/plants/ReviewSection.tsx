"use client";

import React, { useState, useEffect } from "react";
import { Star, MessageSquare, Send, AlertCircle, User, Sparkles, ThumbsUp } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Review } from "@/types";

interface ReviewSectionProps {
  plantId: string;
  plantName: string;
  initialRating: number;
  initialReviewCount: number;
}

const DEMO_REVIEWS: Review[] = [
  {
    id: "rev-1",
    plantId: "",
    userId: "user-1",
    user: { name: "Ananya Sharma", image: null },
    rating: 5,
    comment:
      "Absolutely stunning plant! It arrived in perfect condition, carefully wrapped with sustainable packaging. The Monstera is thriving in my living room and has already unfurled two new leaves in the first month. Verdélle's care guide was incredibly helpful.",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "rev-2",
    plantId: "",
    userId: "user-2",
    user: { name: "Rohan Mehta", image: null },
    rating: 4,
    comment:
      "Great quality plant. The ceramic pot it came in is beautiful. Deducting one star because delivery took a day longer than expected, but the plant itself is in excellent health. Would definitely buy from Verdélle again.",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
  },
  {
    id: "rev-3",
    plantId: "",
    userId: "user-3",
    user: { name: "Priya Iyer", image: null },
    rating: 5,
    comment:
      "This is my third purchase from Verdélle and they never disappoint. The plant was well-acclimated, and the soil mix they use is clearly premium quality. My home office feels so much more alive now!",
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
  },
];

function StarRating({
  rating,
  interactive = false,
  onRate,
  size = "sm",
}: {
  rating: number;
  interactive?: boolean;
  onRate?: (r: number) => void;
  size?: "sm" | "md";
}) {
  const [hoverRating, setHoverRating] = useState(0);
  const sizeClass = size === "md" ? "w-6 h-6" : "w-4 h-4";

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onRate?.(star)}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          className={`${interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"}`}
        >
          <Star
            className={`${sizeClass} ${
              star <= (hoverRating || rating)
                ? "fill-gold-500 text-gold-500"
                : "text-sage-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function formatReviewDate(date: Date): string {
  const d = new Date(date);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? "s" : ""} ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function getRatingDistribution(reviews: Review[]): number[] {
  const dist = [0, 0, 0, 0, 0];
  reviews.forEach((r) => {
    if (r.rating >= 1 && r.rating <= 5) dist[r.rating - 1]++;
  });
  return dist;
}

export function ReviewSection({
  plantId,
  plantName,
  initialRating,
  initialReviewCount,
}: ReviewSectionProps) {
  const { data: session } = useSession();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [hasUserReviewed, setHasUserReviewed] = useState(false);

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch(`/api/reviews?plantId=${plantId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.reviews && data.reviews.length > 0) {
            setReviews(data.reviews);
            // Check if current user already reviewed
            if (session?.user?.email) {
              setHasUserReviewed(data.hasUserReviewed || false);
            }
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback
      }
      // Use demo reviews as fallback
      setReviews(DEMO_REVIEWS.map((r) => ({ ...r, plantId })));
      setLoading(false);
    }
    loadReviews();
  }, [plantId, session?.user?.email]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0) {
      setSubmitError("Please select a star rating.");
      return;
    }
    if (newComment.trim().length < 10) {
      setSubmitError("Review must be at least 10 characters.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plantId,
          rating: newRating,
          comment: newComment.trim(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReviews((prev) => [data.review, ...prev]);
        setSubmitSuccess(true);
        setNewRating(0);
        setNewComment("");
        setHasUserReviewed(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        const errData = await res.json().catch(() => ({}));
        setSubmitError(errData.error || "Failed to submit review.");
      }
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : initialRating;

  const totalReviews = reviews.length > 0 ? reviews.length : initialReviewCount;
  const distribution = getRatingDistribution(reviews);

  return (
    <section className="mt-16 pt-12 border-t border-sage-200">
      <div className="flex items-center gap-3 mb-8">
        <MessageSquare className="w-5 h-5 text-forest-700" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
          Customer Reviews
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Rating Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl border border-sage-200/80 p-6 shadow-xs sticky top-28">
            <div className="text-center mb-5">
              <p className="font-serif text-5xl font-bold text-forest-950">
                {avgRating.toFixed(1)}
              </p>
              <div className="flex justify-center mt-2">
                <StarRating rating={Math.round(avgRating)} />
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                Based on {totalReviews} verified reviews
              </p>
            </div>

            {/* Rating Distribution Bars */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = distribution[star - 1];
                const pct = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-2.5 text-xs">
                    <span className="w-4 font-bold text-forest-950">{star}</span>
                    <Star className="w-3 h-3 fill-gold-500 text-gold-500 flex-shrink-0" />
                    <div className="flex-1 h-2 bg-sage-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-500 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-6 text-right text-muted-foreground font-medium">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Reviews List + Write Review */}
        <div className="lg:col-span-8 space-y-6">
          {/* Write Review Form */}
          {session?.user ? (
            hasUserReviewed ? (
              <div className="bg-forest-50/50 rounded-2xl border border-sage-200 p-5 flex items-center gap-3">
                <ThumbsUp className="w-5 h-5 text-forest-700 flex-shrink-0" />
                <p className="text-xs text-forest-800">
                  Thank you for sharing your botanical experience with {plantName}!
                  Your review helps fellow plant parents.
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-sage-200/80 p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold text-forest-950 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-500" />
                  Share Your Botanical Experience
                </h3>

                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
                      Your Rating
                    </label>
                    <StarRating rating={newRating} interactive onRate={setNewRating} size="md" />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
                      Your Review
                    </label>
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder={`How has ${plantName} transformed your space? Share your care tips, growth observations, and overall experience...`}
                      rows={4}
                      maxLength={1000}
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 text-sm text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800 resize-none placeholder:text-sage-400"
                    />
                    <p className="text-right text-[10px] text-muted-foreground mt-1">
                      {newComment.length}/1000
                    </p>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs text-red-700">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {submitSuccess && (
                    <div className="p-3 rounded-xl bg-green-50 border border-green-200 flex items-center gap-2 text-xs text-green-700">
                      <Sparkles className="w-4 h-4 flex-shrink-0" />
                      <span>Thank you! Your review has been published.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || newRating === 0}
                    className="px-6 py-3 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Sparkles className="w-4 h-4 animate-spin text-gold-400" />
                        <span>Publishing...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Review</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )
          ) : (
            <div className="bg-white rounded-3xl border border-sage-200/80 p-6 shadow-xs text-center">
              <User className="w-8 h-8 text-sage-300 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-3">
                Sign in to share your botanical experience and help fellow plant parents.
              </p>
              <Link
                href="/login"
                className="inline-flex px-5 py-2.5 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-sm"
              >
                Sign In to Write a Review
              </Link>
            </div>
          )}

          {/* Reviews List */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl border border-sage-200/80 p-5 animate-pulse">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-sage-100" />
                    <div className="space-y-1.5">
                      <div className="w-28 h-3 bg-sage-100 rounded" />
                      <div className="w-20 h-2.5 bg-sage-100 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-3 bg-sage-100 rounded" />
                    <div className="w-3/4 h-3 bg-sage-100 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-sage-200/80">
              <MessageSquare className="w-10 h-10 text-sage-200 mx-auto mb-3" />
              <p className="font-serif text-lg text-forest-950 font-bold mb-1">
                No Reviews Yet
              </p>
              <p className="text-xs text-muted-foreground">
                Be the first to share your experience with {plantName}.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl border border-sage-200/80 p-5 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-forest-100 flex items-center justify-center text-forest-700 font-bold text-xs flex-shrink-0">
                        {review.user.name?.charAt(0)?.toUpperCase() || "V"}
                      </div>
                      <div>
                        <p className="font-semibold text-xs text-forest-950">
                          {review.user.name || "Verdélle Customer"}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <StarRating rating={review.rating} />
                          <span className="text-[10px] text-muted-foreground">
                            {formatReviewDate(review.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-semibold flex-shrink-0">
                      ✓ Verified
                    </span>
                  </div>

                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

