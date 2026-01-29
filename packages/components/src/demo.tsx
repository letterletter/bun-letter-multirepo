import React from 'react'
import * as ReactDOM from "react-dom/client";
import { Card } from "./index";

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<Card children="Sup!" />);