import "./App.css";
import Navbar from "./components/NavBar";
import ToastList from "./components/Toast";
import AppRouter from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
      {" "}
      <ToastContainer position="top-center" />
      <AppRouter />
      <ToastList />
    </>
  );
}

export default App;
