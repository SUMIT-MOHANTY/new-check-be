import React from "react";
import { Link } from "react-router-dom";

const QuickActions = () => (
  <div className="flex space-x-4 mt-4">
    <Link
      to="/projects/new"
      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      + New Project
    </Link>
    <Link
      to="/tasks/new"
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      + New Task
    </Link>
  </div>
);

export default QuickActions;
