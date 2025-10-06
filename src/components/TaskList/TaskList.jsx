import React from "react";

const TaskList = () => {
  return (
    <div
      id="tasklist"
      className="h-[40vh] overflow-x-auto flex gap-10 items-center justify-between w-full py-5 mt-10"
    >
      <div className="h-full shrink-0 w-[300px] py-10 p-5 rounded-2xl bg-indigo-500">
        <div className="flex justify-between items-center text-white ">
          <h3 className="bg-red-400 rounded-2xl py-1 px-3">High</h3>
          <h4 className="mt-3">23 sep 2025</h4>
        </div>
        <h2 className="mt-5 text-2xl text-white font-semibold">
          Make a youtube Vedio
        </h2>
        <p className="text-white text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit,
          similique?
        </p>
      </div>
      <div className="h-full shrink-0 w-[300px] py-10 p-5 rounded-2xl bg-zinc-500">
        <div className="flex justify-between items-center text-white ">
          <h3 className="bg-red-400 rounded-2xl py-1 px-3">High</h3>
          <h4 className="mt-3">23 sep 2025</h4>
        </div>
        <h2 className="mt-5 text-2xl text-white font-semibold">
          Make a youtube Vedio
        </h2>
        <p className="text-white text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit,
          similique?
        </p>
      </div>
      <div className="h-full shrink-0 w-[300px] py-10 p-5 rounded-2xl bg-pink-400">
        <div className="flex justify-between items-center text-white ">
          <h3 className="bg-red-400 rounded-2xl py-1 px-3">High</h3>
          <h4 className="mt-3">23 sep 2025</h4>
        </div>
        <h2 className="mt-5 text-2xl text-white font-semibold">
          Make a youtube Vedio
        </h2>
        <p className="text-white text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit,
          similique?
        </p>
      </div>
      <div className="h-full shrink-0 w-[300px] py-10 p-5 rounded-2xl bg-green-400">
        <div className="flex justify-between items-center text-white ">
          <h3 className="bg-red-400 rounded-2xl py-1 px-3">High</h3>
          <h4 className="mt-3">23 sep 2025</h4>
        </div>
        <h2 className="mt-5 text-2xl text-white font-semibold">
          Make a youtube Vedio
        </h2>
        <p className="text-white text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit,
          similique?
        </p>
      </div>
    </div>
  );
};

export default TaskList;
