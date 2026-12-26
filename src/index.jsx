import { createRoot } from "react-dom/client";
import "./base.css";
import CareNavigator from "./CareNavigator.jsx";

const root = createRoot(document.getElementById("root"));

// Keep the original dispatch workspace available to developers only.
if (import.meta.env.DEV && window.location.hash === "#dispatch") {
  import("./main.jsx").then(({ default: Dispatch }) => {
    document.title = "ResQRoute · Dispatch";
    root.render(<Dispatch />);
  });
} else {
  root.render(<CareNavigator />);
}
