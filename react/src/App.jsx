import React, { useState } from "react";
import Child from "./Child";
import { useEffect } from "react";
import Loader from "./Loader";

function App() {
  const [state, setstate] = useState(true);
  const [data, setdata] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setdata(data);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <button onClick={() => setstate(!state)}>clickme</button>

      {loading
        ? <Loader/>
        : data.map((item) => (
            <div key={item.id}>
              <p>{item.title}</p>
            </div>
          ))}
    </div>
  );
}

export default App;
