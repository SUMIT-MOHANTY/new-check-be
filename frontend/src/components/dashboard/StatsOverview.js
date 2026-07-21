import React from "react";
import KPICard from "./KPICard";

const StatsOverview = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <KPICard title="Total Projects" value="0" />
    <KPICard title="Active Tasks" value="0" />
    <KPICard title="Overdue Tasks" value="0" />
    <KPICard title="Completed This Week" value="0%" />
  </div>
);

export default StatsOverview;
