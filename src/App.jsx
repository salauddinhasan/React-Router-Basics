import { Outlet } from "react-router";
import "./App.css";
import Navbar from "./component/Navbar";

function App() {
  return (
    <>
      <Navbar />
       
       <main >
        <Outlet/>
       </main>
    </>
  );
}

export default App;
