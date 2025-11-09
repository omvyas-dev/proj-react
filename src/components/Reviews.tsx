import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Evan Rachel",
      role: "Happy Officer",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      comment:
        "Happy reviewer is super excited being part of happy addons family.",
      rating: 3.5,
    },
    {
      name: "Louis Hoffman",
      role: "Happy Officer",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      comment:
        "Happy reviewer is super excited being part of happy addons family.",
      rating: 4,
    },
    {
      name: "Thoma Middletich",
      role: "Happy Officer",
      avatar: "https://randomuser.me/api/portraits/men/50.jpg",
      comment:
        "Happy reviewer is super excited being part of happy addons family.",
      rating: 4.5,
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            What Our Guests Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our valued guests who enjoyed their stay with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <Card
              key={review.name}
              className="rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition duration-300"
            >
              <CardContent className="p-8 text-center">
                {/* Avatar */}
                <div className="flex justify-center mb-5">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-primary/30"
                  />
                </div>

                {/* Comment */}
                <p className="text-gray-600 italic mb-6 text-base leading-relaxed">
                  {review.comment}
                </p>

                {/* Name & Role */}
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {review.name}
                  </h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>

                {/* Rating */}
                <div className="flex justify-center items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const full = i + 1 <= Math.floor(review.rating);
                    const half =
                      review.rating - Math.floor(review.rating) >= 0.5 &&
                      i === Math.floor(review.rating);
                    return (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          full
                            ? "fill-yellow-400 text-yellow-400"
                            : half
                            ? "fill-yellow-300 text-yellow-300"
                            : "text-gray-300"
                        }`}
                      />
                    );
                  })}
                  <span className="ml-2 text-lg font-medium text-yellow-600">
                    {review.rating}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
