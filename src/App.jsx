import React from "react";
import "./i18n";
import "./App.css";
import Header from "./header";
import Section from "./section";

function App() {
  return (
    <div className="App">
      <div className="container">
        <Header />
        <Section />
      </div>
    </div>
  );
}

export default App;
