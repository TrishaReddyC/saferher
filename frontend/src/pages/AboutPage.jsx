import Navbar from "@/components/Navbar.jsx";
import { Footer } from "@/components/Footer.jsx";
import { Button } from "@/components/ui/button.jsx";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Mission: Making Every Journey Safer.
              </h1>
              <p className="text-lg text-gray-600">
                We're dedicated to creating a world where everyone feels safe
                and empowered. Through innovative technology and community
                support, we're building a safer tomorrow.
              </p>
            </div>
            <div className="relative">
              <div className="bg-linear-to-br from-purple-100 via-pink-50 to-purple-50 rounded-3xl p-12 aspect-square flex items-center justify-center">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 400 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Team collaboration illustration */}
                  <circle
                    cx="200"
                    cy="200"
                    r="150"
                    fill="#E9D5FF"
                    opacity="0.3"
                  />
                  <circle cx="180" cy="160" r="40" fill="#A855F7" />
                  <rect
                    x="140"
                    y="200"
                    width="80"
                    height="100"
                    rx="10"
                    fill="#9333EA"
                  />
                  <circle cx="220" cy="180" r="35" fill="#EC4899" />
                  <rect
                    x="190"
                    y="215"
                    width="70"
                    height="90"
                    rx="10"
                    fill="#DB2777"
                  />
                  <path
                    d="M200 140 L200 100 M200 100 L180 120 M200 100 L220 120"
                    stroke="#A855F7"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="280" cy="200" r="30" fill="#F9A8D4" />
                  <rect
                    x="260"
                    y="230"
                    width="60"
                    height="80"
                    rx="8"
                    fill="#F472B6"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Story
          </h2>
          <p className="text-gray-600 leading-relaxed">
            A detailed paragraph about the founding inspiration and journey of
            SaferHer, explaining the motivations and the path that led to the
            creation of the app. We saw a need for a proactive safety solution
            that empowers individuals, especially women, to navigate their world
            with more confidence. From a simple idea born out of personal
            experience to a comprehensive platform, our journey has been driven
            by a passion for creating a safer, more connected community.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Mission
          </h2>
          <p className="text-gray-600 mb-8">
            Our mission is to leverage technology to create a network of safety
            and support, empowering individuals to live their lives fully and
            without fear. We are committed to:
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center shrink-0 mt-1">
                <svg
                  className="w-5 h-5 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-gray-600 flex-1">
                Providing intuitive, real-time safety tools that are accessible
                to everyone, everywhere.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center shrink-0 mt-1">
                <svg
                  className="w-5 h-5 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-gray-600 flex-1">
                Building a supportive and vigilant community where users can
                look out for one another.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center shrink-0 mt-1">
                <svg
                  className="w-5 h-5 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-gray-600 flex-1">
                Continuously innovating and improving our platform based on user
                feedback and evolving safety needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Stand For Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Safety First */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Safety First
              </h3>
              <p className="text-gray-600 text-sm">
                Your security is our top priority. Every feature is designed
                with the highest standards of safety and reliability in mind.
              </p>
            </div>

            {/* Empowerment */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Empowerment
              </h3>
              <p className="text-gray-600 text-sm">
                We provide the tools and confidence you need to take control of
                your personal safety and live life on your terms.
              </p>
            </div>

            {/* Trust & Transparency */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Trust & Transparency
              </h3>
              <p className="text-gray-600 text-sm">
                We are open about our practices and are committed to protecting
                your data and earning your trust every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-linear-to-br from-purple-100 via-pink-50 to-purple-50 rounded-3xl p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Join Us in Creating Safer Journeys
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Become part of a community dedicated to making the world a safer
              place for everyone. Download the app and take the first step
              today.
            </p>
            <Button className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 px-8 py-6 text-lg">
              Get Started
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
