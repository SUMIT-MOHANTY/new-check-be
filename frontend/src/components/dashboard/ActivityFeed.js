import React from "react";
import mockData from "../../mocks/mockData";

const ActivityFeed = () => (
  <div className="mt-6">
    <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
    <ul className="space-y-2">
      {mockData.activityItems.slice(0, 7).map(item => (
        <li key={item.id} className="flex items-center">
          <span className="mr-2">{/* icon placeholder */}</span>
          <a href={item.link} className="text-blue-600 hover:underline">
            {item.description}
          </a>
          <span className="ml-auto text-sm text-gray-500">{item.timestamp}</span>
        </li>
      ))}
    </ul>
    <div className="mt-4">
      <a href="/activity" className="text-indigo-600 hover:underline">
        View All Activity
      </a>
    </div>
  </div>
);

export default ActivityFeed;
