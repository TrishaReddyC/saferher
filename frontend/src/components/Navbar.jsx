/* eslint-disable no-unused-vars */
import { Link, useNavigate } from "react-router-dom";
import { useAuth, useUser, UserButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button.jsx";
import { Shield, Menu, X, LogIn, UserPlus } from "lucide-react";
import { useState, useEffect } from "react";
import { syncUserFromClerk } from "@/services/mockApi.js";
/* eslint-enable no-unused-vars */

export default function Navbar() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync user data to mock API when user signs in
  useEffect(() => {
    if (isSignedIn && user) {
      syncUserFromClerk(user);
    }
  }, [isSignedIn, user]);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact Us" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-linear-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              SaferHer
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-200 hover:scale-105 active:scale-95 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-200"></span>
              </Link>
            ))}
          </div>

          {/* Auth Buttons / User Menu */}
          <div className="hidden md:flex items-center gap-3">
            {!isLoaded ? (
              // Loading state
              <div className="w-20 h-9 bg-gray-200 rounded-lg animate-pulse"></div>
            ) : isSignedIn ? (
              // Signed in state
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Hi,{" "}
                  <span className="font-medium text-gray-900">
                    {user?.firstName || "User"}
                  </span>
                </span>
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox:
                        "w-9 h-9 ring-2 ring-purple-500/20 hover:ring-purple-500/40 transition-all",
                      userButtonPopoverCard: "shadow-xl",
                      userButtonPopoverActionButton: "hover:bg-purple-50",
                    },
                  }}
                  afterSignOutUrl="/"
                />
              </div>
            ) : (
              // Signed out state
              <>
                <Button
                  variant="ghost"
                  onClick={() => navigate("/sign-in")}
                  className="text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                <Button
                  onClick={() => navigate("/sign-up")}
                  className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Auth */}
              <div className="mt-4 pt-4 border-t border-gray-200 px-4 space-y-2">
                {!isLoaded ? (
                  <div className="w-full h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                ) : isSignedIn ? (
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: "w-10 h-10",
                        },
                      }}
                      afterSignOutUrl="/"
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {user?.fullName || user?.firstName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user?.primaryEmailAddress?.emailAddress}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      onClick={() => {
                        navigate("/sign-in");
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                    <Button
                      className="w-full justify-center bg-gradient-to-r from-purple-500 to-purple-600"
                      onClick={() => {
                        navigate("/sign-up");
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
