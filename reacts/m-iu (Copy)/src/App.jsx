import React, { useState } from "react";
import { FaPen, FaRegCheckSquare, FaTrashAlt } from "react-icons/fa";
import { GrUpdate } from "react-icons/gr";
import { MdUpdate } from "react-icons/md";
import { PiEngine } from "react-icons/pi";
import { useAddTask, useDeleteTask, useGettask } from "./hooks/task";
import { useGetNotify } from "./Notify";

function App() {
  // get task hooks
  const { data, setRefresh } = useGettask();
  const allTask = data?.data;
  console.log(allTask);

  const notify = useGetNotify();

  // task qoshish
  const { addTask, succesdata } = useAddTask();
  const [taskdata, setTaskData] = useState("");
  const handleSumbit = (e) => {
    e.preventDefault();
    addTask({ task: taskdata });

    if (succesdata) {
      console.log(succesdata?.data.msg);
      notify("ok", succesdata?.data.msg);
      window.location.reload();
    }
  };

  // -------------- detelete task ----------
  const { deleteTask, deletemsg } = useDeleteTask();
  const handLedelete = (id) => {
    deleteTask(id);
    if (deletemsg) {
      notify("ok", deletemsg?.data.msg);
    }
  };

  return (
    <div className="text-white p-12">
      <form onSubmit={handleSumbit} className="flex gap-6">
        <input
          onChange={(e) => setTaskData(e.target.value)}
          className="text-white p-4 border-2 rounded-2xl w-full"
          type="text"
          placeholder="elsatma yozing"
        />
        <button className="p-4 b rounded-2xl border-2 active:scale-90 cursor-pointer">
          Qo'sish
        </button>
      </form>

      <div className="mt-6 space-y-6">
        {allTask?.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-2 p-4 rounded-2xl"
          >
            <h1 className="text-xl">
              {item.created ? <del> {item.task} </del> : item.task}
            </h1>
            <div className="flex items-center gap-4">
              <button className="bg-amber-600 py-2 px-4  rounded-xs active:scale-90">
                <FaRegCheckSquare />
              </button>
              <button
                onClick={() => handLedelete(item.id)}
                className="bg-red-600 py-2 px-4  rounded-xs active:scale-90"
              >
                <FaTrashAlt />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
