/* eslint-disable no-unused-vars */
import { SignUp, useAuth } from "@clerk/clerk-react";
import { Link, Navigate } from "react-router-dom";
import { Shield, ArrowLeft, CheckCircle } from "lucide-react";
/* eslint-enable no-unused-vars */

export default function SignUpPage() {
  const { isSignedIn, isLoaded } = useAuth();

  // Redirect to dashboard if already signed in
  if (isLoaded && isSignedIn) {
    return <Navigate to="/blank" replace />;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-purple-100 flex flex-col">
      {/* Back to Home Link */}
      <div className="p-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Benefits */}
          <div className="hidden md:block">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Join SaferHer Today
              </h2>
              <p className="text-gray-600 mb-8">
                Create your free account and activate your AI-powered safety system.
              </p>

              {/* Benefits List */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      AI Distress Detection
                    </h3>
                    <p className="text-sm text-gray-600">
                      Automatically detects danger through voice triggers and activates emergency response.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Emergency Contacts
                    </h3>
                    <p className="text-sm text-gray-600">
                      Quickly alert your trusted contacts with instant SOS messages and live location.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Real-time Tracking
                    </h3>
                    <p className="text-sm text-gray-600">
                      Share your live location with loved ones
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Instant SOS Alerts
                    </h3>
                    <p className="text-sm text-gray-600">
                      Trigger emergency alerts with one tap or voice command when you're in danger.
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-600">10K+</div>
                  <div className="text-xs text-gray-500">Active Users</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">50K+</div>
                  <div className="text-xs text-gray-500">Safe Routes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">24/7</div>
                  <div className="text-xs text-gray-500">Protection</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Sign Up Form */}
          <div className="w-full max-w-md mx-auto">
            {/* Logo & Header */}
            <div className="text-center mb-6">
              <Link to="/" className="inline-flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <span className="text-2xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SaferHer
                </span>
              </Link>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Create Account
              </h1>
              <p className="text-gray-600">
                Start your journey to safer navigation
              </p>
            </div>

            {/* Clerk Sign Up Component */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-1">
              <SignUp
                path="/sign-up"
                routing="path"
                signInUrl="/sign-in"
                afterSignUpUrl="/blank"
                appearance={{
                  elements: {
                    rootBox: "w-full",
                    card: "shadow-none bg-transparent w-full",
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                    socialButtonsBlockButton:
                      "border border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-all duration-200",
                    socialButtonsBlockButtonText: "text-gray-700 font-medium",
                    dividerLine: "bg-gray-200",
                    dividerText: "text-gray-500",
                    formFieldLabel: "text-gray-700 font-medium",
                    formFieldInput:
                      "border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-lg",
                    formButtonPrimary:
                      "bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg",
                    footerActionLink:
                      "text-purple-600 hover:text-purple-700 font-medium",
                    identityPreviewEditButton: "text-purple-600",
                    formFieldAction: "text-purple-600",
                    alert: "rounded-lg",
                    alertText: "text-sm",
                  },
                  layout: {
                    socialButtonsPlacement: "top",
                    socialButtonsVariant: "blockButton",
                  },
                }}
              />
            </div>

            {/* Additional Info */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm">
                Already have an account?{" "}
                <Link
                  to="/sign-in"
                  className="text-purple-600 hover:text-purple-700 font-medium"
                >
                  Sign in
                </Link>
              </p>
            </div>

            {/* Mobile Benefits */}
            <div className="md:hidden mt-8 p-4 bg-white/60 backdrop-blur-sm rounded-xl">
              <div className="flex items-center justify-around text-center">
                <div>
                  <div className="text-lg font-bold text-purple-600">10K+</div>
                  <div className="text-xs text-gray-500">Users</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-600">50K+</div>
                  <div className="text-xs text-gray-500">Routes</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-600">24/7</div>
                  <div className="text-xs text-gray-500">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 text-center text-gray-500 text-sm">
        <p>
          By signing up, you agree to our{" "}
          <a href="#" className="text-purple-600 hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-purple-600 hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}
