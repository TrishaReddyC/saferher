/* eslint-disable no-unused-vars */
import { useState } from "react";
import {
  Shield,
  Clock,
  MapPin,
  Fuel,
  Car,
  Users,
  Lightbulb,
  CheckCircle,
  Info,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Camera,
  Building2,
  Siren,
  Gauge,
  Route,
  XCircle,
} from "lucide-react";
/* eslint-enable no-unused-vars */

// Get rank styling
const getRankStyles = (rank) => {
  switch (rank) {
    case "Safe":
      return {
        bg: "bg-green-50",
        border: "border-green-500",
        badge: "bg-green-500",
        badgeText: "text-white",
        icon: "🛡️",
        gradient: "from-green-50 to-emerald-50",
      };
    case "Moderate":
      return {
        bg: "bg-orange-50",
        border: "border-orange-500",
        badge: "bg-orange-500",
        badgeText: "text-white",
        icon: "⚠️",
        gradient: "from-orange-50 to-amber-50",
      };
    case "Risky":
      return {
        bg: "bg-red-50",
        border: "border-red-500",
        badge: "bg-red-500",
        badgeText: "text-white",
        icon: "🚨",
        gradient: "from-red-50 to-orange-50",
      };
    default:
      return {
        bg: "bg-gray-50",
        border: "border-gray-500",
        badge: "bg-gray-500",
        badgeText: "text-white",
        icon: "📍",
        gradient: "from-gray-50 to-slate-50",
      };
  }
};

// Enhanced RouteCard with detailed analysis
/* eslint-disable-next-line no-unused-vars */
function RouteCard({
  route,
  isSelected,
  onSelect,
  isExpanded,
  onToggleExpand,
}) {
  const styles = getRankStyles(route.rank);

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div
      className={`rounded-xl border-l-4 transition-all overflow-hidden ${
        styles.border
      } ${isSelected ? "ring-2 ring-purple-500 ring-offset-2" : ""}`}
    >
      {/* Main Card - Clickable */}
      <button
        onClick={() => onSelect?.(route)}
        className={`w-full text-left p-4 bg-linear-to-r ${styles.gradient}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{styles.icon}</span>
            <div>
              <h4 className="font-semibold text-gray-900">{route.name}</h4>
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${styles.badge} ${styles.badgeText}`}
              >
                {route.rank}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p
              className={`text-2xl font-bold ${getScoreColor(
                route.safetyScore
              )}`}
            >
              {route.safetyScore}
            </p>
            <p className="text-xs text-gray-500">Safety Score</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          <div className="bg-white/70 rounded-lg p-2 text-center">
            <MapPin className="w-4 h-4 text-purple-500 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Distance</p>
            <p className="font-semibold text-gray-900 text-sm">
              {route.distance}
            </p>
          </div>
          <div className="bg-white/70 rounded-lg p-2 text-center">
            <Clock className="w-4 h-4 text-purple-500 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Time</p>
            <p className="font-semibold text-gray-900 text-sm">
              {route.duration}
            </p>
          </div>
          <div className="bg-white/70 rounded-lg p-2 text-center">
            <Fuel className="w-4 h-4 text-purple-500 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Fuel</p>
            <p className="font-semibold text-gray-900 text-sm">
              {route.fuelCost}
            </p>
          </div>
          <div className="bg-white/70 rounded-lg p-2 text-center">
            <Gauge className="w-4 h-4 text-purple-500 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Avg Speed</p>
            <p className="font-semibold text-gray-900 text-sm">
              {route.avgSpeed}
            </p>
          </div>
        </div>

        {/* Key Info Row */}
        <div className="flex flex-wrap gap-2 text-xs">
          <span
            className={`px-2 py-1 rounded-full ${
              route.rank === "Safe"
                ? "bg-green-100 text-green-700"
                : route.rank === "Moderate"
                ? "bg-orange-100 text-orange-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            <Car className="w-3 h-3 inline mr-1" />
            {route.trafficLevel}
          </span>
          <span
            className={`px-2 py-1 rounded-full ${
              route.rank === "Safe"
                ? "bg-green-100 text-green-700"
                : route.rank === "Moderate"
                ? "bg-orange-100 text-orange-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            <Lightbulb className="w-3 h-3 inline mr-1" />
            {route.lighting?.split("(")[0]}
          </span>
        </div>
      </button>

      {/* Expand/Collapse Button */}
      <button
        onClick={() => onToggleExpand?.(route.id)}
        className="w-full py-2 bg-white/50 hover:bg-white/80 transition-colors flex items-center justify-center gap-1 text-sm text-gray-600"
      >
        {isExpanded ? (
          <>
            <ChevronUp className="w-4 h-4" />
            Hide Details
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" />
            View Full Analysis
          </>
        )}
      </button>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="p-4 bg-white border-t border-gray-200 space-y-4">
          {/* Detailed Analysis Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <Route className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Road Type</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.roadType}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Street Lighting</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.lighting}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Area Type</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.crowdLevel}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Car className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Traffic Condition</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.trafficLevel}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Siren className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Police Stations</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.policeStations}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Building2 className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Hospitals</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.hospitals}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Camera className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">CCTV Coverage</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.cctvCoverage}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Fuel className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Toll Cost</p>
                <p className="text-sm font-medium text-gray-900">
                  {route.tollCost}
                </p>
              </div>
            </div>
          </div>

          {/* Safety Factors */}
          {route.analysis?.safetyFactors?.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-700 mb-2">
                ✅ Safety Factors
              </p>
              <div className="flex flex-wrap gap-1">
                {route.analysis.safetyFactors.map((factor, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Warnings */}
          {route.analysis?.warnings?.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-700 mb-2">
                ⚠️ Warnings
              </p>
              <div className="flex flex-wrap gap-1">
                {route.analysis.warnings.map((warning, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs"
                  >
                    {warning}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recommendation */}
          {route.analysis?.recommendation && (
            <div
              className={`p-3 rounded-lg ${
                route.rank === "Safe"
                  ? "bg-green-50 border border-green-200"
                  : route.rank === "Moderate"
                  ? "bg-yellow-50 border border-yellow-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <p
                className={`text-sm flex items-start gap-2 ${
                  route.rank === "Safe"
                    ? "text-green-800"
                    : route.rank === "Moderate"
                    ? "text-yellow-800"
                    : "text-red-800"
                }`}
              >
                {route.rank === "Safe" ? (
                  <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                ) : route.rank === "Moderate" ? (
                  <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                )}
                <span>
                  <strong>Recommendation:</strong>{" "}
                  {route.analysis.recommendation}
                </span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function RouteAnalysis({
  routes = [],
  selectedRoute,
  onRouteSelect,
}) {
  const [expandedRouteId, setExpandedRouteId] = useState(null);

  const toggleExpand = (routeId) => {
    setExpandedRouteId(expandedRouteId === routeId ? null : routeId);
  };

  if (!routes || routes.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-purple-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Routes Calculated
          </h3>
          <p className="text-gray-500 text-sm">
            Enter start and destination to see route analysis
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-purple-500 to-pink-500 px-4 py-3">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Route Safety Analysis
        </h3>
        <p className="text-purple-100 text-xs mt-1">
          3 routes ranked by safety
        </p>
      </div>

      <div className="p-4 space-y-3">
        {/* Legend */}
        <div className="flex items-center justify-center gap-4 py-2 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs text-gray-600">Safe</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-xs text-gray-600">Moderate</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-xs text-gray-600">Risky</span>
          </div>
        </div>

        {/* Routes */}
        {routes.map((route) => (
          <RouteCard
            key={route.id}
            route={route}
            isSelected={selectedRoute?.id === route.id}
            onSelect={onRouteSelect}
            isExpanded={expandedRouteId === route.id}
            onToggleExpand={toggleExpand}
          />
        ))}

        {/* Summary Comparison */}
        <div className="bg-purple-50 rounded-xl p-4">
          <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Route Comparison Summary
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-purple-200">
                  <th className="text-left py-2 text-gray-600">Route</th>
                  <th className="text-center py-2 text-gray-600">Safety</th>
                  <th className="text-center py-2 text-gray-600">Distance</th>
                  <th className="text-center py-2 text-gray-600">Time</th>
                  <th className="text-center py-2 text-gray-600">Cost</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((route) => (
                  <tr
                    key={route.id}
                    className="border-b border-purple-100 last:border-0"
                  >
                    <td className="py-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          route.rank === "Safe"
                            ? "bg-green-100 text-green-700"
                            : route.rank === "Moderate"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {route.rank}
                      </span>
                    </td>
                    <td className="text-center py-2 font-semibold">
                      {route.safetyScore}/100
                    </td>
                    <td className="text-center py-2">{route.distance}</td>
                    <td className="text-center py-2">{route.duration}</td>
                    <td className="text-center py-2">{route.fuelCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800 flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                <strong>Our Recommendation:</strong> Choose the{" "}
                <strong>Safe Route</strong> for the best safety features,
                especially during evening/night travel.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
