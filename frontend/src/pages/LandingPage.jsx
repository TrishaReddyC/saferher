import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button.jsx";
import Navbar from "@/components/Navbar.jsx";
import { Footer } from "@/components/Footer.jsx";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Your Smart, Safer Route
                <br />
                <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Companion
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Navigate your world with confidence. SaferHer finds the safest
                routes, so you can focus on your journey.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link to="/blank">
                  <Button className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 px-8 py-6 text-lg">
                    Get Started
                  </Button>
                </Link>
                <Link to="/about">
                  <Button
                    variant="outline"
                    className="px-8 py-6 text-lg border-gray-300"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right side - Hero illustration */}
            <div className="relative">
              <div className="bg-linear-to-br from-purple-100 via-pink-50 to-purple-50 rounded-3xl p-8 md:p-12">
                <div className="relative w-full aspect-square">
                  {/* Phone mockup illustration */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-64 h-96 bg-white rounded-3xl shadow-2xl p-4">
                      {/* Phone screen */}
                      <div className="w-full h-full bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl overflow-hidden">
                        {/* Map illustration */}
                        <div className="p-4">
                          <div className="bg-white rounded-lg p-3 mb-3 shadow-sm">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                                <svg
                                  className="w-5 h-5 text-white"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </div>
                              <div className="flex-1">
                                <div className="h-2 bg-gray-200 rounded w-3/4 mb-1"></div>
                                <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                              </div>
                            </div>
                          </div>
                          {/* Route indicators */}
                          <div className="space-y-2">
                            <div className="h-3 bg-purple-200 rounded-full w-full"></div>
                            <div className="h-3 bg-purple-300 rounded-full w-5/6"></div>
                            <div className="h-3 bg-purple-200 rounded-full w-4/6"></div>
                          </div>
                          {/* Safety badge */}
                          <div className="mt-4 bg-green-100 rounded-lg p-2 flex items-center gap-2">
                            <svg
                              className="w-5 h-5 text-green-600"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-xs font-semibold text-green-700">
                              Safe Route
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* Phone notch */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl"></div>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute top-10 right-10 w-16 h-16 bg-purple-500 rounded-full opacity-20 animate-pulse"></div>
                  <div
                    className="absolute bottom-20 left-10 w-20 h-20 bg-pink-500 rounded-full opacity-20 animate-pulse"
                    style={{ animationDelay: "1s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-purple-600 font-semibold mb-2 uppercase tracking-wide text-sm">
              KEY FEATURES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Discover a new level of safety
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our app provides you with the best tools to ensure your journey is
              as safe as possible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Safety-Optimized Routes
              </h3>
              <p className="text-gray-600">
                We analyze routes based on real-time safety data to find the
                most secure paths for you.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Live Alerts & SOS Mode
              </h3>
              <p className="text-gray-600">
                Receive real-time safety alerts and access a one-tap SOS button
                in emergencies.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Smart Reports & Insights
              </h3>
              <p className="text-gray-600">
                Get insights into your travel patterns to make smarter, safer
                decisions on the go.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why SaferHer Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-purple-600 font-semibold mb-2 uppercase tracking-wide text-sm">
                  WHY SAFERHER?
                </p>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Empowering Journeys,
                  <br />
                  Ensuring Safety
                </h2>
                <p className="text-lg text-gray-600">
                  SaferHer was born from a simple mission: to make mobility
                  safer for everyone. We leverage technology and community
                  insights to provide a tool that empowers you to navigate your
                  world with greater peace of mind.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Icon 1 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-8 h-8 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <p className="font-semibold text-gray-900">Trusted Data</p>
                </div>

                {/* Icon 2 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-8 h-8 text-pink-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <p className="font-semibold text-gray-900">Community First</p>
                </div>

                {/* Icon 3 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-8 h-8 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <p className="font-semibold text-gray-900">
                    Constant Innovation
                  </p>
                </div>

                {/* Icon 4 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-8 h-8 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <p className="font-semibold text-gray-900">Privacy Focused</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-linear-to-br from-purple-500 via-purple-600 to-purple-700 rounded-3xl p-16 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to take control of your
              <br />
              safety?
            </h2>
            <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
              Download SaferHer today and join a community dedicated to making
              every journey a safer one. Your peace of mind is just a tap away.
            </p>
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
              Download Now
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
