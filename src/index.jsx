import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./base.css";

const CareNavigator = lazy(() => import("./CareNavigator.jsx"));
const DispatchDemo = lazy(() => import("./main.jsx"));
const root = createRoot(document.getElementById("root"));

function showDemo() {
  const dispatch = window.location.hash === "#dispatch";
  const View = dispatch ? DispatchDemo : CareNavigator;
  document.title = dispatch ? "ResQRoute · Dispatch demo" : "ResQRoute · Care assistant";
  root.render(
    <Suspense fallback={<p role="status">Loading ResQRoute…</p>}>
      <View />
    </Suspense>
  );
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showDemo);
showDemo();
