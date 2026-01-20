import React, { useState } from "react";
//components
import ApiTestTab from "./dashboard_tabs/api_test_tab/Apitest_Tab";
import AnalyticsTab from "./dashboard_tabs/analytics_tab/Analytics.jsx";
import TabButton from "../../components/Button/tab_button.jsx";

export default function Dashboard() {
  //tab state
  const [activeTab, setActiveTab] = useState("api-tests");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Testing & Analytics Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          API Testing, Automation & Monitoring Panel
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <TabButton
          label="API Test Runner"
          active={activeTab === "api-tests"}
          onClick={() => setActiveTab("api-tests")}
        />
        <TabButton
          label="Analytics & Monitoring"
          active={activeTab === "analytics"}
          onClick={() => setActiveTab("analytics")}
        />
      </div>

      {activeTab === "api-tests" && <ApiTestTab />}
      {activeTab === "analytics" && <AnalyticsTab />}
    </div>
  );
}
