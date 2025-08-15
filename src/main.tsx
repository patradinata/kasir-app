import React from "react";
import ReactDom from "react-dom/client";
import "./index.css";
import { store } from "./app/store";
import App from "./App";

import { Provider } from "react-redux";

ReactDom.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
