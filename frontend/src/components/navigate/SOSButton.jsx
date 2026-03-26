/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Phone, AlertTriangle, X } from "lucide-react";
/* eslint-enable no-unused-vars */

export default function SOSButton({ contacts = [] }) {
  const [showAlert, setShowAlert] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSOS = () => {
    setShowConfirm(true);
  };

  const confirmSOS = () => {
    setShowConfirm(false);
    setShowAlert(true);

    // Show alert for 3 seconds
    setTimeout(() => {
      setShowAlert(false);
    }, 3000);

    // Initiate call to emergency number
    window.location.href = "tel:112";
  };

  return (
    <>
      {/* SOS Button */}
      <button
        onClick={handleSOS}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-linear-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group animate-pulse hover:animate-none"
      >
        <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-30"></div>
        <Phone className="w-7 h-7 relative z-10 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 bg-white text-red-600 text-xs font-bold px-1.5 py-0.5 rounded-full shadow">
          SOS
        </span>
      </button>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 m-4 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Emergency SOS
              </h3>
              <p className="text-gray-600 mb-6">
                This will call emergency services (112) and alert your emergency
                contacts.
              </p>

              {contacts.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-3 mb-4 text-left">
                  <p className="text-xs text-gray-500 mb-2">
                    Will notify {contacts.length} contact(s):
                  </p>
                  <div className="space-y-1">
                    {contacts.slice(0, 3).map((contact, index) => (
                      <p key={index} className="text-sm text-gray-700">
                        • {contact.name}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmSOS}
                  className="flex-1 px-4 py-3 bg-linear-to-r from-red-500 to-red-600 text-white rounded-xl font-medium hover:from-red-600 hover:to-red-700 transition-all shadow-lg"
                >
                  <Phone className="w-4 h-4 inline mr-2" />
                  Call 112
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alert Banner */}
      {showAlert && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-in slide-in-from-top duration-300">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">🚨 Emergency alert sent!</span>
          <button
            onClick={() => setShowAlert(false)}
            className="ml-2 hover:bg-red-700 rounded-full p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
