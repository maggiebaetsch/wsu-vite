import { initializeApp } from "firebase/app";
import {
  getDataConnect,
  connectDataConnectEmulator,
} from "firebase/data-connect";

import { connectorConfig, getOrientations } from "./dataconnect/index.esm.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7nYWpxBM2JnB8MAAGBBme8AjIkxfMDi4",
  authDomain: "building-energy-analysis.firebaseapp.com",
  projectId: "building-energy-analysis",
};

initializeApp(firebaseConfig);

const dc = getDataConnect(connectorConfig);
connectDataConnectEmulator(dc, "127.0.0.1", 9399);
const buildingParametersId = localStorage.getItem("buildingParametersId");

if (!buildingParametersId) {
  throw new Error("Missing buildingParametersId");
}
