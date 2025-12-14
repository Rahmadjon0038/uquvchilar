import React from "react";

function Child(props) {
  console.log(props);

  return (
    <div>
      <h1>{props.text}</h1>
      <h1>{props.desc}</h1>
     
      {props.children}
    </div>
  );
}

export default Child;
