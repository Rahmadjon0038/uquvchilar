import axios from "axios";
import { useEffect, useState } from "react";
// https://jsonplaceholder.typicode.com/posts

export const useGetuser = () => {
  const [users, setUsers] = useState();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts").then((data) => {
      setUsers(data.data);

      setLoading(false);
    });
  }, []);

  return { users, loading };
};
