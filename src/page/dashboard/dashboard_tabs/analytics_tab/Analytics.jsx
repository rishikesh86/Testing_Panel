import { useState } from "react";
import {
  BarChart3,
  Activity,
  AlertTriangle,
  Clock,
  Server,
} from "lucide-react";
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import TabButton from "../../../../components/Button/tab_button";
/* ================= ANALYTICS TAB ================= */

function AnalyticsTab() {
  const [subTab, setSubTab] = useState("api");
  const [selectedApi, setSelectedApi] = useState("/login");

  const apiList = [
    "/login",
    "/signup",
    "/order/create",
    "/courier/rates",
    "/payment/init",
  ]; // scalable to 200–300 APIs

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <MetricCard
          title="Total Hits / sec"
          value="1,240"
          icon={<Activity />}
        />
        <MetricCard
          title="API Requests / sec"
          value="980"
          icon={<BarChart3 />}
        />
        <MetricCard title="Success Rate" value="98.2%" icon={<Server />} />
        <MetricCard
          title="Failure Rate"
          value="1.8%"
          icon={<AlertTriangle />}
        />
        <MetricCard title="Avg Response" value="220 ms" icon={<Clock />} />
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-2 mb-4">
        <TabButton
          label="API-wise Hits"
          active={subTab === "api"}
          onClick={() => setSubTab("api")}
        />
        <TabButton
          label="Error Logs"
          active={subTab === "errors"}
          onClick={() => setSubTab("errors")}
        />
        <TabButton
          label="Performance Overview"
          active={subTab === "performance"}
          onClick={() => setSubTab("performance")}
        />
      </div>

      {subTab === "api" && (
        <Section title="API-wise Hits Table">
          <APITable />
        </Section>
      )}

      {subTab === "errors" && (
        <Section title="Error Classification & Recent Logs">
          <Error_Logs_Table />
        </Section>
      )}

      {subTab === "performance" && (
        <Section title="Performance Overview (API-specific)">
          {/* API Selector */}
          <div className="flex items-center gap-3 mb-4">
            <label className="text-sm text-gray-600">Select API:</label>
            <select
              value={selectedApi}
              onChange={(e) => setSelectedApi(e.target.value)}
              className="border rounded px-3 py-1 text-sm"
            >
              {apiList.map((api) => (
                <option key={api} value={api}>
                  {api}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <PerformanceCard title="P95 Latency" value="480 ms" />
            <PerformanceCard title="P99 Latency" value="720 ms" />
            <PerformanceCard title="Peak RPS" value="320 req/s" />
          </div>

          <ChartCard title={`Latency & Throughput for ${selectedApi}`}>
            <MultiApiLineChart api={selectedApi} />
          </ChartCard>
        </Section>
      )}
    </>
  );
}

/* ================= SHARED COMPONENTS ================= */

function MetricCard({ title, value, icon }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-lg font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function PerformanceCard({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold text-gray-800">{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>
      {children}
    </div>
  );
}

function APITable({ headers, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2 text-left">API Name</th>
            <th className="border px-3 py-2 text-left">Method</th>
            <th className="border px-3 py-2 text-left">Total Hits / Sec</th>
            <th className="border px-3 py-2 text-left">Success</th>
            <th className="border px-3 py-2 text-left">Failed</th>
            <th className="border px-3 py-2 text-left">Avg Time</th>
          </tr>
        </thead>
        <tbody>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">/login</td>{" "}
            <td className="border px-3 py-2">POST</td>{" "}
            <td className="border px-3 py-2">50</td>{" "}
            <td className="border px-3 py-2">30</td>{" "}
            <td className="border px-3 py-2">20</td>{" "}
            <td className="border px-3 py-2">180 ms</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">/signup</td>{" "}
            <td className="border px-3 py-2">POST</td>{" "}
            <td className="border px-3 py-2">50</td>{" "}
            <td className="border px-3 py-2">30</td>{" "}
            <td className="border px-3 py-2">20</td>{" "}
            <td className="border px-3 py-2">180 ms</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">/order/create</td>{" "}
            <td className="border px-3 py-2">POST</td>{" "}
            <td className="border px-3 py-2">50</td>{" "}
            <td className="border px-3 py-2">30</td>{" "}
            <td className="border px-3 py-2">20</td>{" "}
            <td className="border px-3 py-2">180 ms</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">/shipment</td>{" "}
            <td className="border px-3 py-2">POST</td>{" "}
            <td className="border px-3 py-2">50</td>{" "}
            <td className="border px-3 py-2">30</td>{" "}
            <td className="border px-3 py-2">20</td>{" "}
            <td className="border px-3 py-2">180 ms</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">/get_all</td>{" "}
            <td className="border px-3 py-2">GET</td>{" "}
            <td className="border px-3 py-2">50</td>{" "}
            <td className="border px-3 py-2">30</td>{" "}
            <td className="border px-3 py-2">20</td>{" "}
            <td className="border px-3 py-2">180 ms</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Error_Logs_Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2 text-left">Time</th>
            <th className="border px-3 py-2 text-left">Error Type</th>
            <th className="border px-3 py-2 text-left">Failure Source</th>
            <th className="border px-3 py-2 text-left">Client</th>
            <th className="border px-3 py-2 text-left">Module</th>
            <th className="border px-3 py-2 text-left">Reason</th>
            <th className="border px-3 py-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">10:32:11</td>{" "}
            <td className="border px-3 py-2">AGGREGATOR_ERROR</td>{" "}
            <td className="border px-3 py-2">courier_aggregator</td>{" "}
            <td className="border px-3 py-2">CLIENT_22</td>{" "}
            <td className="border px-3 py-2">Order</td>{" "}
            <td className="border px-3 py-2">Shiprocket booking failed</td>
            <td className="border px-3 py-2">❌</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">10:32:11</td>{" "}
            <td className="border px-3 py-2">AGGREGATOR_ERROR</td>{" "}
            <td className="border px-3 py-2">courier_aggregator</td>{" "}
            <td className="border px-3 py-2">CLIENT_22</td>{" "}
            <td className="border px-3 py-2">Order</td>{" "}
            <td className="border px-3 py-2">Shiprocket booking failed</td>
            <td className="border px-3 py-2">❌</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">10:32:11</td>{" "}
            <td className="border px-3 py-2">AGGREGATOR_ERROR</td>{" "}
            <td className="border px-3 py-2">courier_aggregator</td>{" "}
            <td className="border px-3 py-2">CLIENT_22</td>{" "}
            <td className="border px-3 py-2">Order</td>{" "}
            <td className="border px-3 py-2">Shiprocket booking failed</td>
            <td className="border px-3 py-2">❌</td>
          </tr>
          <tr className="odd:bg-white even:bg-gray-50">
            <td className="border px-3 py-2">10:32:11</td>{" "}
            <td className="border px-3 py-2">AGGREGATOR_ERROR</td>{" "}
            <td className="border px-3 py-2">courier_aggregator</td>{" "}
            <td className="border px-3 py-2">CLIENT_22</td>{" "}
            <td className="border px-3 py-2">Order</td>{" "}
            <td className="border px-3 py-2">Shiprocket booking failed</td>
            <td className="border px-3 py-2">❌</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">{title}</h3>
      <div className="h-64">{children}</div>
    </div>
  );
}

function MultiApiLineChart({ api }) {
  const allData = {
    "/login": [
      { time: "10:00", value: 120 },
      { time: "10:10", value: 260 },
      { time: "10:20", value: 340 },
      { time: "10:30", value: 410 },
    ],
    "/signup": [
      { time: "10:00", value: 60 },
      { time: "10:10", value: 120 },
      { time: "10:20", value: 160 },
      { time: "10:30", value: 200 },
    ],
    "/order/create": [
      { time: "10:00", value: 40 },
      { time: "10:10", value: 90 },
      { time: "10:20", value: 130 },
      { time: "10:30", value: 180 },
    ],
    "/courier/rates": [
      { time: "10:00", value: 80 },
      { time: "10:10", value: 140 },
      { time: "10:20", value: 210 },
      { time: "10:30", value: 260 },
    ],
    "/payment/init": [
      { time: "10:00", value: 30 },
      { time: "10:10", value: 70 },
      { time: "10:20", value: 110 },
      { time: "10:30", value: 160 },
    ],
  };

  const data = allData[api] || [];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="2 2" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip
          formatter={(value) => [value, api]}
          labelFormatter={(label) => `Time: ${label}`}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#3b82f6"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default AnalyticsTab;
