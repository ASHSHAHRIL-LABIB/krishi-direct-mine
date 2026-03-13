import "./App.css";
import {Link} from "react-router-dom";

/*
the HTML-like code inside the return is actually JSX (JavaScript XML). 
JSX is a syntax extension that lets you write markup directly inside your JavaScript functions.
A React component is just a function that returns what should be rendered.
React takes this JSX and converts it into actual DOM elements in the browser.
So the return is saying: “When this component is used, render this UI.”
DOM is a tree-like representation of webpage that the browser creates from HTML.
Each element (<div>, <p>, <button>) becomes a node in this tree.
The DOM is what the browser uses to know what to display on the screen and how to update it when things change.
So “rendering” is the process of converting your component’s return value (JSX) into actual DOM nodes that the browser can display.
*/

function App(){
  return(
    //In React, a component must return one single parent element. Instead of <div> can use lightweight <>
    <>      
    <div className = "hero">
      <div className = "overlay"></div>

      <div className = "content">
        <h1>Krishi Direct</h1>
        <p>
          Connecting farmers directly with buyers.
          Fair price. Transparent market. Better future for agriculture.
        </p>

        <div className = "buttons">
          <Link to = "/login">
          <button>Login</button>
          </Link>
          <Link to = "/register">
          <button className = "register">Register</button>
          </Link>
        </div>
      </div>
    </div>

    <div className = "footer">
      <h3>About Krishi Direct</h3>
      <p>
        Bla Bla Bla
      </p>
      <p className = "copy">
        bla bla copy
      </p>
    </div>
    </>
  );
}

export default App;