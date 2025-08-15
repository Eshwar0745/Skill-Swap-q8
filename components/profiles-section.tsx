import { ProfileCard } from "@/components/profile-card"

const profiles = [
  {
    id: 1,
    name: "Alex Johnson",
    avatar: "/professional-person.png",
    bio: "Full-stack developer with 5 years of experience. Love teaching and learning new technologies.",
    skillsOffered: ["React", "Node.js", "Python"],
    skillsWanted: ["UI/UX Design", "Photography", "Spanish"],
    rating: 4.9,
    exchanges: 23,
    location: "San Francisco, CA",
  },
  {
    id: 2,
    name: "Lisa Wang",
    avatar: "/woman-designer.png",
    bio: "UX/UI designer passionate about creating beautiful and functional user experiences.",
    skillsOffered: ["UI/UX Design", "Figma", "User Research"],
    skillsWanted: ["Web Development", "Data Analysis", "French"],
    rating: 4.8,
    exchanges: 18,
    location: "New York, NY",
  },
  {
    id: 3,
    name: "Carlos Martinez",
    avatar: "/man-teacher.png",
    bio: "Language teacher and cultural enthusiast. Native Spanish speaker with teaching certification.",
    skillsOffered: ["Spanish", "Portuguese", "Cultural Studies"],
    skillsWanted: ["Guitar", "Cooking", "Photography"],
    rating: 4.9,
    exchanges: 31,
    location: "Barcelona, Spain",
  },
  {
    id: 4,
    name: "Jennifer Lee",
    avatar: "/woman-chef-preparing-food.png",
    bio: "Professional chef specializing in Asian cuisine. Love sharing cooking techniques and recipes.",
    skillsOffered: ["Cooking", "Baking", "Food Photography"],
    skillsWanted: ["Digital Marketing", "Video Editing", "Yoga"],
    rating: 4.7,
    exchanges: 15,
    location: "Los Angeles, CA",
  },
]

export function ProfilesSection() {
  return (
    <section className="py-16">
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Community</h2>
        <p className="text-lg text-muted-foreground">
          Connect with skilled individuals ready to share their expertise and learn something new.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </div>
    </section>
  )
}
