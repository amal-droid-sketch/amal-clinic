import Link from "next/link"
import { Calendar, Phone, Languages, Stethoscope } from "lucide-react"
import { Button } from "@/components/ui/button"
import ClinicDates from "@/components/clinic-dates"
import ServiceCard from "@/components/service-card"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-amber-50 to-white py-12 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="inline-flex items-center gap-2">
                <Stethoscope className="h-8 w-8 text-rose-500" />
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-rose-700">
                  Amal Clinic
                </h1>
              </div>
              <p className="mx-auto max-w-[700px] text-lg text-gray-700 md:text-xl">
                Providing free healthcare services to underserved communities in Rhode Island
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <Button asChild size="lg" className="bg-rose-600 hover:bg-rose-700">
                  <a href="tel:+14015551234">
                    <Phone className="mr-2 h-4 w-4" /> Call for Appointment: (401) 555-1234
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/leadership">Meet Our Team</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Dates Section */}
        <section className="py-12 bg-amber-50" id="dates">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center mb-8">
              <div className="inline-flex items-center gap-2">
                <Calendar className="h-6 w-6 text-rose-600" />
                <h2 className="text-3xl font-bold tracking-tighter text-rose-700">Upcoming Clinic Dates</h2>
              </div>
              <p className="text-gray-700 max-w-[700px]">
                Our clinic operates on specific dates. Please check our schedule and call to make an appointment.
              </p>
            </div>
            <ClinicDates />
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12" id="services">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tighter text-rose-700">Our Services</h2>
              <p className="text-gray-700 max-w-[700px]">
                We provide primary care services every clinic day, with specialty services on specific dates.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                title="Primary Care"
                description="General health check-ups, preventive care, and management of chronic conditions."
                availability="Available on all clinic days"
                icon="stethoscope"
              />
              <ServiceCard
                title="Dermatology"
                description="Skin examinations, treatment for skin conditions, and dermatological consultations."
                availability="Available on specialty clinic days"
                icon="skin"
              />
              <ServiceCard
                title="OB/GYN"
                description="Women's health services, prenatal care, and gynecological examinations."
                availability="Available on specialty clinic days"
                icon="baby"
              />
            </div>
            <div className="mt-8 text-center">
              <p className="text-gray-700">
                <strong>Translation services available:</strong> Arabic translators are always present, with other
                languages available upon request.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12 bg-amber-50" id="mission">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter text-rose-700 mb-4">Our Mission</h2>
                <p className="text-gray-700 mb-4">
                  Amal Clinic is dedicated to providing quality healthcare to underserved populations in Rhode Island
                  who are underinsured or uninsured, with a special focus on immigrant communities.
                </p>
                <p className="text-gray-700 mb-4">
                  We strive to create a welcoming environment where patients from all backgrounds can receive
                  compassionate care regardless of their ability to pay.
                </p>
                <p className="text-gray-700">
                  Our team includes Arabic-speaking staff and translators to ensure clear communication with our
                  patients.
                </p>
              </div>
              <div className="flex justify-center">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="Healthcare professionals caring for patients"
                  className="rounded-lg shadow-md"
                  width={600}
                  height={400}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-12" id="contact">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tighter text-rose-700">Contact Us</h2>
              <p className="text-gray-700 max-w-[700px]">
                For appointments or inquiries, please call us or visit during clinic hours.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Phone className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Phone</h3>
                <p className="text-gray-700 text-center">(401) 555-1234</p>
                <p className="text-sm text-gray-500 mt-2">Call to schedule an appointment</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Calendar className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Hours</h3>
                <p className="text-gray-700 text-center">5:30 PM - 8:30 PM</p>
                <p className="text-sm text-gray-500 mt-2">On clinic days only</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Languages className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Translation</h3>
                <p className="text-gray-700 text-center">Arabic translation always available</p>
                <p className="text-sm text-gray-500 mt-2">Other languages upon request</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
