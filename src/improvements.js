import { initializeApp } from "firebase/app";
import {
  getDataConnect,
  connectDataConnectEmulator,
} from "firebase/data-connect";

import {
  connectorConfig,
  createInsulationRoof,
  createInsulationWall,
  createWindowSize,
  createWindowGlazing,
  createOrientation,
  createOccupancy,
  createWindowShading,
} from "./dataconnect/index.esm.js";

/* ---------------- Firebase ---------------- */
const firebaseConfig = {
  apiKey: "AIzaSyD7nYWpxBM2JnB8MAAGBBme8AjIkxfMDi4",
  authDomain: "building-energy-analysis.firebaseapp.com",
  projectId: "building-energy-analysis",
};

initializeApp(firebaseConfig);

/* ---------------- Data Connect ---------------- */
const dc = getDataConnect(connectorConfig);

// emulator
connectDataConnectEmulator(dc, "127.0.0.1", 9399);

console.log("DC Ready:", connectorConfig);

/* ---------------- Helpers ---------------- */
const buildingParametersId = localStorage.getItem("buildingParametersId");
console.log("Loaded buildingParametersId:", buildingParametersId);

if (!buildingParametersId) {
  alert("Missing buildingParametersId. Go back and submit parameters first.");
}

/* ---------------- Form ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("improvementsForm");

  if (!form) {
    console.error("Form not found");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const data = new FormData(form);

      console.log("🚀 SUBMIT FIRED");

      /* ---------------- ROOF ---------------- */
      const roofRes = await createInsulationRoof(dc, {
        buildingParametersId,
        type: data.get("roofType"),
        thickness: Number(data.get("roofThickness")),
        rValue: Number(data.get("roofRValue")),
      });
      console.log("Roof saved:", roofRes);

      /* ---------------- WALL ---------------- */
      const wallRes = await createInsulationWall(dc, {
        buildingParametersId,
        type: data.get("wallType"),
        thickness: Number(data.get("wallThickness")),
        rValue: Number(data.get("wallRValue")),
      });
      console.log("Wall saved:", wallRes);

      /* ---------------- WINDOW SIZE ---------------- */
      const windowSizeRes = await createWindowSize(dc, {
        buildingParametersId,
        area: Number(data.get("windowArea")),
      });
      console.log("Window size saved:", windowSizeRes);

      /* ---------------- GLAZING ---------------- */
      const glazingRes = await createWindowGlazing(dc, {
        buildingParametersId,
        type: data.get("glazingType"),
        rValue: Number(data.get("glazingRValue")),
        shgc: Number(data.get("shgc")),
      });
      console.log("Glazing saved:", glazingRes);

      /* ---------------- ORIENTATION ---------------- */
      const orientationRes = await createOrientation(dc, {
        buildingParametersId,
        direction: data.get("orientation"),
      });
      console.log("Orientation saved:", orientationRes);

      /* ---------------- OCCUPANCY ---------------- */
      const occupancyRes = await createOccupancy(dc, {
        buildingParametersId,
        numberOfPeople: Number(data.get("occupancy")),
      });
      console.log("Occupancy saved:", occupancyRes);

      /* ---------------- SHADING ---------------- */
      const shadingRes = await createWindowShading(dc, {
        buildingParametersId,
        type: data.get("shading"),
        isExternal: data.get("isExternal") === "true",
      });
      console.log("Shading saved:", shadingRes);

      console.log("✅ ALL IMPROVEMENTS SAVED");

      window.location.href = "/results.html";
    } catch (err) {
      console.error("❌ Submission error:", err);
      alert("Failed to save improvements — check console");
    }
  });
});
