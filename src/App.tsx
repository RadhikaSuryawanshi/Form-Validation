import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Form from "./Components/Form";
import "./index.css";
export default function App() {
  return (
    <div>
      <Form />
      <ToastContainer />
    </div>
  );
}
