import { useState } from "react";
import { Play, Plus } from "lucide-react";
const ApiTestTab = () => {
  const [apis] = useState([
    {
      name: "Login API",
      method: "POST",
      url: "/login",
      headers: '{"Content-Type": "application/json"}',
      payload: '{"email": "test@test.com", "password": "123456"}',
    },
    {
      name: "Signup API",
      method: "POST",
      url: "/signup",
      headers: "{}",
      payload: "{}",
    },
    {
      name: "Create Order",
      method: "POST",
      url: "/order/create",
      headers: "{}",
      payload: "{}",
    },
    {
      name: "Courier Rate",
      method: "GET",
      url: "/courier/rates",
      headers: "{}",
      payload: "",
    },
  ]);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">API Test Runner</h2>
        <button className="flex items-center gap-2 bg-green-600 text-white px-3 py-2 rounded-lg text-sm">
          <Plus size={16} /> Add Test
        </button>
      </div>

      <div className="space-y-4">
        {apis.map((api, i) => (
          <div key={i} className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <div>
                <p className="font-medium text-gray-800">{api.name}</p>
                <p className="text-xs text-gray-500">
                  {api.method} {api.url}
                </p>
              </div>
              <button className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded text-xs">
                <Play size={14} /> Run
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500">Headers (JSON)</label>
                <textarea
                  className="w-full border rounded p-2 text-xs"
                  rows={4}
                  defaultValue={api.headers}
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Payload (JSON)</label>
                <textarea
                  className="w-full border rounded p-2 text-xs"
                  rows={4}
                  defaultValue={api.payload}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiTestTab;
