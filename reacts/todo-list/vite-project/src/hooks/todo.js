// http://localhost:3000/getTask

import { useEffect, useState } from "react";
import axios from "axios";
export const useGettask = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/getTask").then((data) => {
      setData(data.data);
    });
  }, []);

  return data;
};

// ----------------- malumot qoshish uchun --------------
export const useAddTAsk = () => {
  const addTask = (tasks) => {
    axios.post("http://localhost:3000/addTasks", tasks).then((data) => {
      console.log(data);
      window.location.reload();
    });
  };

  return addTask;
};
