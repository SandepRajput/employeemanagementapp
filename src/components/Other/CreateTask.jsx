import { useState } from "react";
import React from "react";

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    setTaskTitle("");
    setDescription("");
    setDate("");
    setCategory("");
    setAssignTo("");
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center ">
      <div className="bg-gray-900 text-white w-full max-w-6xl p-10 rounded-xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-10">
          <h2 className="text-3xl font-bold">Create Task</h2>
        </div>

        {/* Form Grid */}
        <form onSubmit={submitHandler} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Task Title */}
            <div>
              <label className="block text-sm font-medium mb-1">Task Title</label>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Make a UI design"
                className="w-full px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 outline-none border border-gray-500"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 outline-none border border-gray-500"
              />
            </div>

            {/* Assign To */}
            <div>
              <label className="block text-sm font-medium mb-1">Assign to</label>
              <input
                type="text"
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
                placeholder="employee name"
                className="w-full px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 outline-none border border-gray-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="design, dev, etc"
                className="w-full px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 outline-none border border-gray-500"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-between">
            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="8"
                placeholder="Detailed description of task (Max 500 words)"
                className="w-full px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 outline-none border border-gray-500 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-green-400 text-white font-semibold py-3 rounded-md hover:bg-green-500 transition"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
