import "./App.css";
import CounterApp from "./components/CounterApp";
import LearnEvent from "./components/LearnEvent";
import LearnLiftingState from "./components/LearnLiftingState";
import LearnUseEffects from "./components/LearnUseEffects";
import LearnUseMemo from "./components/LearnUseMemo";
import LearnuseState from "./components/LearnuseState";
import ProbsLearning from "./components/ProbsLearning";
import ComponentA from "./components/ComponentA";
import { createContext, useState } from "react";
import LearnUseRef from "./components/LearnUseRef";
import LearnCustomHooks from "./components/LearnCustomHooks";
import LearnRerendering from "./components/LeranContitionalRendering";
import LearnMap from "./components/LearnMap";
import LearnInlineCss from "./components/LearnInlineCss";
import LoadImage from "./components/LoadImage";
import LearnForms from "./components/LearnForms";

// this is context api setup first setup
const StockContext = createContext();
const UserContext = createContext();

function App() {
  let [user, setUser] = useState({ name: "rayees", islogin: "yes" });
  // use context concept create ,provider, consumer
  let stock = "macbook";
  let price = 80000;

  const getstock = (data) => {
    console.log(data);
  };
  return (
    <>
      {/* <h1>hello world</h1>
    <p>this is the p tag</p>
    <ProbsLearning name="rayees" stock={stock}  price='200'/> */}

    {/* <LearnEvent />  */}
      {/* <LearnLiftingState getstock={getstock} /> */}
      {/* <LearnuseState /> */}
      {/* <CounterApp /> */}

      {/* <LearnUseEffects /> */}
      {/* <LearnUseMemo /> */}

      {/* create the context api :- create,provider,consumer */}
      {/* <LearnUseRef /> */}

      {/* <LearnCustomHooks /> */}

      {/* <LearnRerendering /> */}

      {/* <LearnMap /> */}

      {/* <LearnInlineCss /> */}

      {/* <LoadImage /> */}


      <LearnForms />
      
      
    </>
  );
}

export default App;
export { StockContext, UserContext };
