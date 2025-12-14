import React, { useState } from "react";
import { useAddTAsk, useGettask } from "./hooks/todo";

function App() {
  const data = useGettask();

  const addTask = useAddTAsk();

  const [task, setTask] = useState("");

  const handleTask = (e) => {
    e.preventDefault();
    addTask({ task });
  };

  return (
    <div className="p-6 m-4 ">
      <form onSubmit={handleTask} className=" p-3 flex gap-4">
        <input
          required
          onChange={(e) => setTask(e.target.value)}
          type="text"
          className="border border-gray-500 p-4 rounded-2xl w-full"
          placeholder="Topshiriq yozing"
        />
        <button className="p-4 bg-indigo-500 text-white active:bg-indigo-600 active:scale-95 rounded-2xl px-12">
          Qo'shish
        </button>
      </form>

      <div className="p-4 space-y-3">
        {data?.map((item) => (
          <div
            key={item.id}
            className="border-2 border-indigo-500 p-4 rounded-2xl flex justify-between 
        items-center"
          >
            <button className="p-2 bg-orange-500 text-white active:bg-orange-600 active:scale-95 rounded-xl px-6">
              Bajarildi
            </button>
            <h1 className="text-xl ">{item.task}</h1>
            <button className="p-2 bg-red-500 text-white active:bg-red-600 active:scale-95 rounded-xl px-6">
              Ochirib tashlash
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
