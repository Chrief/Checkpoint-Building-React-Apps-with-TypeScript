import React from "react";
import ReactDOM from "react-dom/client";
import Greeting from "./Greeting";
import Counter from "./Counter";
import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <div
      style={{
        padding: "20px",
        color: "#ff0404ff",
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        borderRadius: "10px",
        textAlign: "center",
        height: "50vh",
        width: "50vw",
        margin: "auto",
        marginTop: "10vh",
        backgroundColor: "#86ffebff",
      }}
    >
      <Greeting name="Monsieur" />
      <Counter />
    </div>
  </React.StrictMode>
);
