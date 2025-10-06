import React from "react";

const TaskListNumber = () => {
  return (
    <div className="flex mt-10 mb-10 justify-between gap-5">
      <div className="flex flex-col items-center justify-center h-40 w-1/2 bg-red-400 text-white rounded-xl shadow-lg p-6">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-2xl font-semibold mt-2">NEW Task</h3>
      </div>
      <div className="flex flex-col items-center justify-center h-40 w-1/2 bg-blue-400 text-white rounded-xl shadow-lg p-6">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-2xl font-semibold mt-2">NEW Task</h3>
      </div>
      <div className="flex flex-col items-center justify-center h-40 w-1/2 bg-green-400 text-white rounded-xl shadow-lg p-6">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-2xl font-semibold mt-2">NEW Task</h3>
      </div>
      <div className="flex flex-col items-center justify-center h-40 w-1/2 bg-yellow-600 text-white rounded-xl shadow-lg p-6">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-2xl font-semibold mt-2">NEW Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
