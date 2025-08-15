import { ReviewCard } from "@/components/review-card"

const reviews = [
  {
    id: 1,
    name: "Michael Chen",
    avatar: "/man-student.png",
    rating: 5,
    comment: "Amazing experience! Sarah taught me React in just 2 weeks. Her teaching style is clear and patient.",
    skill: "Web Development",
    date: "2 weeks ago",
    skillProvider: "Sarah Chen",
  },
  {
    id: 2,
    name: "Emily Rodriguez",
    avatar: "/woman-student.png",
    rating: 5,
    comment: "Mike is an incredible guitar teacher. I went from complete beginner to playing my first song!",
    skill: "Guitar Lessons",
    date: "1 month ago",
    skillProvider: "Mike Rodriguez",
  },
  {
    id: 3,
    name: "James Wilson",
    avatar: "/business-man.png",
    rating: 4,
    comment: "Emma's digital marketing insights helped me grow my business. Highly recommend her expertise.",
    skill: "Digital Marketing",
    date: "3 weeks ago",
    skillProvider: "Emma Thompson",
  },
  {
    id: 4,
    name: "Sophie Taylor",
    avatar: "/woman-photographer.png",
    rating: 5,
    comment: "David's photography workshop was fantastic. Learned so much about composition and lighting.",
    skill: "Photography",
    date: "1 week ago",
    skillProvider: "David Kim",
  },
  {
    id: 5,
    name: "Roberto Silva",
    avatar: "/man-chef.png",
    rating: 5,
    comment: "Maria made learning Spanish fun and engaging. ¡Muchas gracias for the amazing lessons!",
    skill: "Spanish Language",
    date: "2 months ago",
    skillProvider: "Maria Garcia",
  },
  {
    id: 6,
    name: "Anna Kowalski",
    avatar: "/woman-cook.png",
    rating: 5,
    comment: "Chef Antonio's pasta making class was incredible. Now I can make authentic Italian pasta at home!",
    skill: "Cooking",
    date: "1 month ago",
    skillProvider: "Chef Antonio",
  },
]

export function ReviewsSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What Our Community Says</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from real people who have successfully exchanged skills on SkillBridge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}
