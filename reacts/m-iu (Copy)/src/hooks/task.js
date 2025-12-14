// http://65.108.159.44:5000/getTask
import axios from "axios";
import { useEffect, useState } from "react";

export const useGettask = () => {
  const [refresh, setRefresh] = useState(false);
  const [data, setData] = useState([]);
  useEffect(() => {
    axios.get("http://65.108.159.44:5000/getTask").then((data) => {
      setData(data);
    });
  }, [refresh]);

  return { data, setRefresh };
};

// --------------- task qoshish -----------

export const useAddTask = () => {
  const [succesdata, setSuccesdata] = useState();

  const addTask = (task) => {
    axios.post("http://65.108.159.44:5000/addTasks", task).then((data) => {
      setSuccesdata(data);
    });
  };

  return { addTask, succesdata };
};

// --------------- task ochirish -----------
//

export const useDeleteTask = () => {
  const [deletemsg, setDeletemsg] = useState();
  const deleteTask = (id) => {
    axios.delete(`http://65.108.159.44:5000/deleteTasks/${id}`).then((data) => {
      setDeletemsg(data);
      window.location.reload();
    });
  };

  return { deleteTask, deletemsg };
};

// updateTask
