import { SignIn, useAuth } from "@clerk/clerk-react";
import { Link, Navigate } from "react-router-dom";
import { Shield, ArrowLeft } from "lucide-react";

export default function SignInPage() {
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
        <div className="w-full max-w-md">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SaferHer
              </span>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">
              Sign in to activate your personal safety system and emergency alerts.
            </p>
          </div>

          {/* Clerk Sign In Component */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-1">
            <SignIn
              path="/sign-in"
              routing="path"
              signUpUrl="/sign-up"
              afterSignInUrl="/blank"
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
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account?{" "}
              <Link
                to="/sign-up"
                className="text-purple-600 hover:text-purple-700 font-medium"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex items-center justify-center gap-6 text-gray-400">
            <div className="flex items-center gap-2 text-xs">
              <Shield className="w-4 h-4" />
              <span>Secure Login</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Data Protected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 text-center text-gray-500 text-sm">
        <p>© 2025 SaferHer. Your safety is our priority.</p>
      </div>
    </div>
  );
}
