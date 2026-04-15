import { initializeApp } from "firebase/app";
import {
  getDataConnect,
  connectDataConnectEmulator,
} from "firebase/data-connect";

// ✅ generated SDK (RELATIVE IMPORT — IMPORTANT)
import {
  connectorConfig,
  createBuilding,
  createBuildingParameters,
} from "./dataconnect/index.esm.js";

/* ---------------- Firebase Config ---------------- */
// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD7nYWpxBM2JnB8MAAGBBme8AjIkxfMDi4",
  authDomain: "building-energy-analysis.firebaseapp.com",
  projectId: "building-energy-analysis",
};

const app = initializeApp(firebaseConfig);

/* ---------------- Data Connect ---------------- */
const dc = getDataConnect(connectorConfig);

// FORCE EMULATOR
connectDataConnectEmulator(dc, "127.0.0.1", 9399);
console.log("DC object:", dc);
/* ---------------- Form Handler ---------------- */
const form = document.getElementById("building-form");

if (!form) {
  console.log("No form found on this page, skipping form handler setup.");
} else {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData(form);

      const name = formData.get("buildingName");
      const climate = formData.get("climate");
      const floorArea = String(formData.get("floorArea"));
      const buildingType = formData.get("buildingType");
      const envelope = formData.get("envelope");
      const isAC = formData.get("airConditioned") === "on";

      console.log("Submitting...");

      // 1. Create building
      const buildingRes = await createBuilding(dc, { name });

      const buildingId = buildingRes.data.building_insert.id;

      // 2. Create parameters
      const paramsRes = await createBuildingParameters(dc, {
        buildingId,
        climate,
        floorArea,
        buildingType,
        envelope,
        isAC,
      });

      const paramsId = paramsRes.data.buildingParameters_insert.id;

      console.log("Success:", paramsId);

      localStorage.setItem("buildingId", buildingId);
      localStorage.setItem("buildingParametersId", paramsId);

      window.location.href = "/improvements.html";
    } catch (err) {
      console.error("ERROR:", err);
      alert("Submission failed — check console.");
    }
  });
}
