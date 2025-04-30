import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function LeadershipPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-20">
      <Button variant="ghost" asChild className="mb-8">
        <Link href="/" className="inline-flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <div className="flex flex-col items-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-rose-700">
          Our Leadership Team
        </h1>
        <p className="mx-auto max-w-[700px] text-gray-700 md:text-lg">
          Meet the dedicated professionals who make Amal Clinic possible.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {leadershipTeam.map((member, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="aspect-square relative">
              <img src={member.image || "/placeholder.svg"} alt={member.name} className="object-cover w-full h-full" />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-1 text-rose-700">{member.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{member.title}</p>
              <p className="text-gray-700">{member.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

const leadershipTeam = [
  {
    name: "Dr. Fatima Rahman",
    title: "Medical Director",
    bio: "Dr. Rahman is a board-certified family physician with over 15 years of experience. She founded Amal Clinic with a vision to provide quality healthcare to underserved communities.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Dr. Ahmed Hassan",
    title: "Clinical Coordinator",
    bio: "Dr. Hassan specializes in internal medicine and oversees the clinical operations. He is passionate about addressing healthcare disparities in immigrant communities.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Layla Mahmoud",
    title: "Outreach Director",
    bio: "Layla coordinates community outreach and patient education programs. She has extensive experience working with diverse communities in Rhode Island.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Dr. Priya Sharma",
    title: "Specialty Services Director",
    bio: "Dr. Sharma coordinates our specialty clinics including dermatology and OB/GYN services. She is committed to expanding specialty care access for all patients.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Omar Khalid",
    title: "Operations Manager",
    bio: "Omar manages the day-to-day operations of the clinic, ensuring that resources are efficiently allocated to serve our patients' needs.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Nadia Ali",
    title: "Volunteer Coordinator",
    bio: "Nadia recruits and trains our dedicated volunteers. She works to ensure that our clinic is staffed with compassionate individuals committed to our mission.",
    image: "/placeholder.svg?height=400&width=400",
  },
]
