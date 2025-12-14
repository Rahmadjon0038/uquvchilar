import React, { useState } from "react";
import Props from './Props.jsx'
import Props2 from "./Props2.jsx";
function App() {

  const [count, setCount] = useState(0);

  const minus = () => {
    if (count <= 0) {
      setCount(0)
    } else {
      setCount(count - 1)
    }
  }


  return (
    <div>
      <div className="count">
        <button onClick={() => minus()}>-</button>
        <h1 className={count <= 5 ? "col1" : "col2"} >count {count}</h1>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(0)}> clear </button>
      </div>
      <hr />

      <div className="props">
        <Props maincount={count} text="Taraqqiiyot" />
        
        <Props2 mainclear={setCount} >
          <div>
            Lorem, ipsum.
            <button>salom</button>
          </div>
        </Props2>
      </div>

    </div>
  )
}

export default App
