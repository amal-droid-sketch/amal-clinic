"use client"

import Link from "next/link"
import { Calendar, Phone, Languages, Stethoscope, MapPin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import ClinicDates from "@/components/clinic-dates"
import ServiceCard from "@/components/service-card"
import { useLanguage } from "@/components/language-context"

export default function Home() {
  const { translate } = useLanguage()

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-amber-50 to-white py-12 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="inline-flex items-center gap-3">
                <div className="flex flex-col items-center gap-1">
                  <img src="/amal_logo.png" alt="Amal Clinic Logo" className="h-16 w-16" />
                  <img src="/esperanza_logo.png" alt="Esperanza Logo" className="h-12 w-auto" />
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-rose-700">
                  {translate("Amal Clinic")}
                </h1>
              </div>
              <p className="mx-auto max-w-[700px] text-lg text-gray-700 md:text-xl">
                {translate("Clinica Esperanza/Hope Clinic serves as the home of Amal Clinic. Through this partnership, we provide free healthcare services to uninsured patients throughout Rhode Island.")}
              </p>
              <p className="text-lg text-gray-700 font-medium">
                {translate("Call or Email for Appointment")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Button asChild size="lg" className="bg-rose-600 hover:bg-rose-700">
                  <a href="tel:+14013731715">
                    <Phone className="mr-2 h-4 w-4" /> {translate("(401) 373-1715")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-rose-600 text-rose-600 hover:bg-rose-50">
                  <a href="mailto:amalclinic@aplacetobehealthy.org">
                    <Mail className="mr-2 h-4 w-4" /> amalclinic@aplacetobehealthy.org
                  </a>
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-4 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span className="text-base">{translate("60 Valley St #104, Providence, RI 02909")}</span>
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
                <h2 className="text-3xl font-bold tracking-tighter text-rose-700">{translate("Clinic Dates")}</h2>
              </div>
              <p className="text-gray-700 max-w-[700px]">
                {translate("Our clinic operates on specific dates. Please check our schedule and call to make an appointment.")}
              </p>
            </div>
            <ClinicDates />
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12" id="services">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tighter text-rose-700">{translate("Services")}</h2>
              <p className="text-gray-700 max-w-[700px]">
                {translate("We provide primary care services every clinic day, with specialty services on specific dates.")}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              <ServiceCard
                title={translate("Primary Care")}
                description={translate("General health check-ups, preventive care, and management of chronic conditions.")}
                availability={translate("Available on all clinic days")}
                icon="stethoscope"
              />
              <ServiceCard
                title={translate("Dermatology")}
                description={translate("Skin examinations, treatment for skin conditions, and dermatological consultations.")}
                availability={translate("Available on specialty clinic days")}
                icon="skin"
              />
              <ServiceCard
                title={translate("OB/GYN")}
                description={translate("Women's health services, prenatal care, and gynecological examinations.")}
                availability={translate("Available on specialty clinic days")}
                icon="baby"
              />
            </div>
            <div className="mt-8 text-center">
              <p className="text-gray-700">
                <strong>{translate("Translation services available")}</strong>{" "}
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12 bg-amber-50" id="mission">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter text-rose-700 mb-4">{translate("Mission")}</h2>
                <p className="text-gray-700 mb-4">
                  {translate("Amal Clinic is dedicated to providing quality healthcare to underserved populations in Rhode Island who are underinsured or uninsured, with a special focus on immigrant communities.")}
                </p>
                <p className="text-gray-700 mb-4">
                  {translate("We strive to create a welcoming environment where patients from all backgrounds can receive compassionate care regardless of their ability to pay.")}
                </p>
                <p className="text-gray-700">
                  {translate("Our team includes Arabic-speaking staff among others to ensure clear communication with our patients.")}
                </p>
              </div>
              <div className="flex justify-center">
                <img
                  src="/mission-photo.jpg"
                  alt={translate("Healthcare professionals caring for patients")}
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
              <h2 className="text-3xl font-bold tracking-tighter text-rose-700">{translate("Contact Us")}</h2>
              <p className="text-gray-700 max-w-[700px]">
                {translate("For appointments or inquiries, please call us or visit during clinic hours.")}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Phone className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{translate("Phone")}</h3>
                <p className="text-gray-700 text-center">{translate("(401) 373-1715")}</p>
                <p className="text-sm text-gray-500 mt-2">{translate("Call to schedule an appointment")}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Mail className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{translate("Email")}</h3>
                <p className="text-gray-700 text-center text-sm break-all">{translate("amalclinic@aplacetobehealthy.org")}</p>
                <p className="text-sm text-gray-500 mt-2">{translate("Send us an email")}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <MapPin className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{translate("Address")}</h3>
                <p className="text-gray-700 text-center text-lg">{translate("60 Valley St #104")}</p>
                <p className="text-gray-700 text-center text-lg">{translate("Providence, RI 02909")}</p>
                <p className="text-sm text-gray-500 mt-2">{translate("Visit during clinic hours")}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Calendar className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{translate("Hours")}</h3>
                <p className="text-gray-700 text-center">{translate("5:30 PM - 8:30 PM")}</p>
                <p className="text-sm text-gray-500 mt-2">{translate("On clinic days only")}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <Languages className="h-10 w-10 text-rose-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{translate("Translation")}</h3>
                <div className="text-gray-700 text-center text-sm">
                  <p>{translate("Arabic")}</p>
                  <p>{translate("Urdu")}</p>
                  <p>{translate("Pashto/Dari")}</p>
                  <p>{translate("French")}</p>
                </div>
                <p className="text-sm text-gray-500 mt-2">{translate("Languages available")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
