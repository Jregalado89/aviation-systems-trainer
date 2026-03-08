// ===== Knowledge Base (learning-focused) =====
const COMPONENTS = {
  LEFT_TANK: {
    name: "Left Fuel Tank",
    tags: ["Storage", "Vented", "Gravity feed"],
    what: [
      "The left fuel tank is a storage unit located in the wing that holds aviation fuel for the engine. It is one of two main fuel tanks on the aircraft and works together with the right tank to supply fuel during flight. In the Cessna 172, the aircraft uses aviation gasoline, specifically 100LL, which is the standard approved fuel. The tanks are independent of each other, meaning fuel does not transfer between them, and the pilot must manage fuel usage through the selector."
    ],
    behaves:
      "The tank itself does not actively move fuel; instead, fuel flows out of it primarily due to gravity. The amount of fuel available depends on how much is in the tank and the aircraft’s attitude. During coordinated flight, fuel remains relatively stable, but in uncoordinated flight or at low fuel levels, fuel can shift away from the outlet and reduce flow. Because the left and right tanks are separate, fuel imbalance can occur over time, requiring pilot attention and management.",
    Failures: [
      "Fuel contamination is one of the most common issues associated with fuel tanks. Water or debris can enter the tank and must be identified during preflight by sampling the fuel. Contamination can lead to engine performance issues if not detected.",
      "Fuel leaks are another concern and may be identified during preflight by visible stains, wet spots, or dripping fuel around the tank, caps, or drains.",
      "In flight, a leak may present as an unexpected drop in fuel quantity, a developing imbalance between tanks, or the smell of fuel in the cabin."
    ],
    checkride: [
      "The Cessna 172 uses 100LL (light blue) aviation gasoline; using jet fuel would cause engine failure.",
      "The left and right fuel tanks are independent and do not transfer fuel between each other.",
      "Fuel is checked for contamination during preflight by sumping each tank and looking for water, debris, or discoloration.",
      "Water appears clear and will be at the bottom of the fuel sample.",
      "Fuel leaks can be identified on the ground by stains, wet spots, or lower-than-expected fuel levels.",
      "In flight, leaks may show as unexpected fuel loss, imbalance, or fuel odor in the cabin.",
      { type: "header", text: "What an examiner wants to hear:" },
      {
        type: "paragraph",
        text:
          "The aircraft uses 100LL fuel. The tanks are independent, so I have to manage fuel balance. During preflight, I check for contamination by sumping the tanks and looking for water or debris. I also check for leaks by looking for stains or wet spots, and in flight I would monitor for unexpected fuel loss or imbalance."
      }
    ]
  },

  RIGHT_TANK: {
    name: "Right Fuel Tank",
    tags: ["Storage", "Vented", "Gravity feed"],
    what: [
      "The right fuel tank is a storage unit located in the wing that holds aviation fuel for the engine. It is one of two main fuel tanks on the aircraft and works together with the left tank to supply fuel during flight. In the Cessna 172, the aircraft uses aviation gasoline, specifically 100LL, which is the standard approved fuel. The tanks are independent of each other, meaning fuel does not transfer between them, and the pilot must manage fuel usage through the selector."
    ],
    behaves:
      "The tank itself does not actively move fuel; instead, fuel flows out of it primarily due to gravity. The amount of fuel available depends on how much is in the tank and the aircraft’s attitude. During coordinated flight, fuel remains relatively stable, but in uncoordinated flight or at low fuel levels, fuel can shift away from the outlet and reduce flow. Because the left and right tanks are separate, fuel imbalance can occur over time, requiring pilot attention and management.",
    Failures: [
      "Fuel contamination is one of the most common issues associated with fuel tanks. Water or debris can enter the tank and must be identified during preflight by sampling the fuel. Contamination can lead to engine performance issues if not detected.",
      "Fuel leaks are another concern and may be identified during preflight by visible stains, wet spots, or dripping fuel around the tank, caps, or drains.",
      "In flight, a leak may present as an unexpected drop in fuel quantity, a developing imbalance between tanks, or the smell of fuel in the cabin."
    ],
    checkride: [
      "The Cessna 172 uses 100LL (light blue) aviation gasoline; using jet fuel would cause engine failure.",
      "The left and right fuel tanks are independent and do not transfer fuel between each other.",
      "Fuel is checked for contamination during preflight by sumping each tank and looking for water, debris, or discoloration.",
      "Water appears clear and will be at the bottom of the fuel sample.",
      "Fuel leaks can be identified on the ground by stains, wet spots, or lower-than-expected fuel levels.",
      "In flight, leaks may show as unexpected fuel loss, imbalance, or fuel odor in the cabin.",
      { type: "header", text: "What an examiner wants to hear:" },
      {
        type: "paragraph",
        text:
          "The aircraft uses 100LL fuel. The tanks are independent, so I have to manage fuel balance. During preflight, I check for contamination by sumping the tanks and looking for water or debris. I also check for leaks by looking for stains or wet spots, and in flight I would monitor for unexpected fuel loss or imbalance."
      }
    ]
  },

  SELECTOR_VALVE: {
    name: "Fuel Selector Valve",
    tags: ["Routing", "BOTH / LEFT / RIGHT"],

    what: [
      "The fuel selector valve is the control that allows the pilot to choose which fuel tank supplies fuel to the engine. In a typical Cessna 172, the selector has positions for LEFT, RIGHT, BOTH, and OFF. In normal operations, the selector is usually set to BOTH, allowing fuel to be drawn from both tanks simultaneously. The OFF position is used to shut off fuel flow to the engine, typically during maintenance or emergency procedures. The selector is located in the cockpit, making it easily accessible to the pilot."
    ],

    behaves: [
      "The fuel selector directs fuel flow from the selected tank or tanks to the engine. When set to BOTH, fuel is drawn from both tanks, but not always perfectly evenly. Small imbalances can still develop due to factors such as aircraft attitude or slight differences in tank conditions. When set to LEFT or RIGHT, only that tank supplies fuel, which can be used by the pilot to correct fuel imbalances.",
      "The selector must be positioned precisely in each detent. If it is placed between positions or not fully engaged, it can restrict fuel flow and potentially lead to fuel starvation. Smooth and deliberate movement of the selector is important to ensure continuous fuel flow."
    ],

    Failures: [
      "Mispositioned selector (not fully in detent) can partially restrict fuel flow and lead to fuel starvation.",
      "Selecting the wrong tank (especially low/empty) can cause engine roughness or power loss due to starvation.",
      "Accidentally selecting OFF (if equipped) will stop fuel flow to the engine.",
      "Mechanical wear/internal valve issues are less common but can affect routing if damaged or stiff."
    ],

    cues: [
      "If power loss/roughness begins right after changing tanks, re-check selector position and confirm it is fully seated in the detent.",
      "If symptoms improve after returning to BOTH or selecting the fuller tank, suspect mis-selection or an empty tank."
    ],

    checkride: [
      "Know the selector positions on THIS airplane and what the POH requires for takeoff/landing.",
      "After switching tanks, verify the selector is fully in the detent (between positions can restrict flow).",
      { type: "header", text: "What an examiner wants to hear:" },
      {
        type: "paragraph",
        text:
          "The selector routes fuel from left, right, or both tanks. I verify it’s fully in the detent because being between positions can restrict fuel flow and cause starvation. If an engine issue starts after a tank change, I immediately confirm selector position and select the fullest tank/BOTH per the POH."
      }
    ]
  },

  RESERVOIR_TANK: {
    name: "Fuel Reservoir Tank",
    tags: ["Buffer", "Settling"],

    what: [
      "The reservoir tank provides a small buffer volume between the selector valve and downstream components to help maintain a more consistent supply during transient conditions."
    ],

    behaves:
      "It acts as a staging/buffer point. Contaminants that make it past the tanks can still show up at drains/sumps depending on the system design and sampling points.",

    Failures: [
      "Contamination passing downstream can still be detected during sampling (depending on drain locations).",
      "Air ingestion upstream can create inconsistent supply downstream (often seen as roughness)."
    ],

    cues: [
      "Preflight sampling is your early warning for water/debris.",
      "If symptoms change with attitude changes at low fuel, think pickup/air ingestion and upstream supply stability."
    ],

    checkride: []
  },

  AUX_PUMP: {
    name: "Auxiliary Fuel Pump",
    tags: ["Pressure support", "Backup"],

    what: [
      "The auxiliary (electric) fuel pump can provide additional fuel pressure/flow support in certain situations and serves as a backup to improve delivery if the engine-driven pump is weak (per POH procedures)."
    ],

    behaves:
      "When ON, it can increase/steady fuel pressure to help prevent interruptions. It is typically used for specific procedures/abnormals per the POH rather than continuously in normal cruise (aircraft/POH dependent).",

    Failures: [
      "Pump failure or electrical issue can make it unavailable when needed.",
      "Improper use (left ON unnecessarily) is usually not catastrophic but can mask other issues or deviate from SOP/POH."
    ],

    cues: [
      "If engine-driven pump performance is weak, turning AUX ON may stabilize delivery (per POH).",
      "If AUX ON produces no change when expected, consider electrical/pump failure or an upstream restriction."
    ],

    checkride: []
  },

  FUEL_SHUTOFF: {
    name: "Fuel Shutoff Valve",
    tags: ["Safety", "Isolation"],

    what: [
      "The fuel shutoff valve allows the pilot to stop fuel flow for emergencies (e.g., engine fire) or maintenance."
    ],

    behaves:
      "If closed (even partially), it restricts downstream flow regardless of tank selection and will present like fuel starvation.",

    Failures: [
      "Inadvertent closure (human factors) causes fuel starvation.",
      "Partial closure can cause power loss that worsens at higher fuel demand."
    ],

    cues: [
      "Presents like fuel starvation; verify shutoff position early in troubleshooting (when appropriate)."
    ],

    checkride: []
  },

  FUEL_STRAINER: {
    name: "Fuel Strainer",
    tags: ["Filtration", "Water/debris trap"],

    what: [
      "The fuel strainer filters fuel and helps trap water/debris before fuel reaches the engine-driven pump and metering system."
    ],

    behaves:
      "If it becomes restricted, fuel flow can be reduced—often most noticeable at higher power settings when fuel demand increases.",

    Failures: [
      "Restriction/clogging from debris can reduce fuel flow and cause power loss.",
      "Water contamination can be detected at sampling points depending on system design."
    ],

    cues: [
      "Water/debris found during sumping is a major reliability warning sign.",
      "Power loss that worsens with higher power can suggest restriction somewhere in the supply path."
    ],

    checkride: []
  },

  ENGINE_PUMP: {
    name: "Engine-Driven Fuel Pump",
    tags: ["Primary pump", "Engine dependent"],

    what: [
      "The engine-driven fuel pump provides primary fuel pressure/flow to the metering system during normal operation."
    ],

    behaves:
      "If it degrades, symptoms may appear first under high fuel demand. The auxiliary pump may help in some situations (per POH).",

    Failures: [
      "Pump weakness/failure can reduce fuel pressure and cause roughness/power loss.",
      "Mechanical issues may show as intermittent performance changes under load."
    ],

    cues: [
      "Power loss/roughness mainly at high power can indicate weak pumping capacity.",
      "If AUX ON improves symptoms, suspect primary pump weakness (depending on aircraft/POH)."
    ],

    checkride: []
  },

  FUEL_AIR_UNIT: {
    name: "Fuel/Air Control Unit",
    tags: ["Metering", "Mixture-related"],

    what: [
      "The fuel/air control unit meters fuel based on airflow and mixture control inputs, delivering the correct fuel flow for the current operating condition."
    ],

    behaves:
      "Mixture settings can mimic system faults. Incorrect mixture or induction/airflow issues can cause roughness or power loss even when fuel supply hardware is OK.",

    Failures: [
      "Improper mixture management can cause roughness/power loss (pilot technique).",
      "Metering/servo issues can cause abnormal fuel scheduling (less common, maintenance-related)."
    ],

    cues: [
      "If leaning/richening significantly changes the symptom, consider mixture/airflow interactions."
    ],

    checkride: []
  },

  DISTRIBUTION_VALVE: {
    name: "Fuel Distribution Valve (Manifold)",
    tags: ["Distribution", "To cylinders"],

    what: [
      "The distribution (manifold) valve routes metered fuel to each cylinder’s injector nozzle."
    ],

    behaves:
      "Problems here are more likely to show as uneven running (some cylinders affected) rather than complete starvation.",

    Failures: [
      "Uneven distribution or nozzle issues can create cylinder-to-cylinder roughness.",
      "Partial blockage can cause intermittent or cylinder-specific symptoms."
    ],

    cues: [
      "Cylinder-specific roughness behaves differently than ‘all cylinders starved.’"
    ],

    checkride: []
  },

  VENT_LINE: {
    name: "Fuel Venting System",
    tags: ["Critical", "Flow enabling"],

    what: [
      "Fuel venting equalizes pressure so fuel can flow normally from the tanks as fuel is consumed."
    ],

    behaves:
      "If a vent becomes blocked, tank pressure can reduce fuel flow, leading to progressive power loss and potentially engine stoppage.",

    Failures: [
      "Vent blockage can cause progressively reduced fuel flow and eventual engine stoppage.",
      "Ice/insects/debris can contribute to vent restrictions depending on conditions."
    ],

    cues: [
      "Progressive power loss without obvious selector/pump issues can indicate venting problems."
    ],

    checkride: []
  },

  DRAINS: {
    name: "Drain Valves / Sumps",
    tags: ["Preflight", "Contamination checks"],

    what: [
      "Drain points allow sampling fuel to check for water, debris, and correct fuel grade before flight."
    ],

    behaves:
      "Used during preflight and after refueling. Any contamination found should be addressed before flight.",

    Failures: [
      "Water/debris in samples indicates contamination risk that can affect engine performance.",
      "Leaking/stuck drains can create fuel stains or dripping during preflight."
    ],

    cues: [
      "Water appears clear and settles to the bottom of the sample.",
      "If you see debris/discoloration or repeated water, treat it as a no-go until resolved."
    ],

    checkride: []
  }
};

// ===== Hotspot positions (DO NOT CHANGE) =====
const HOTSPOT_POS = {
  LEFT_TANK:          { left: 30, top: 23, width: 12.5, height: 5 },
  RIGHT_TANK:         { left: 65.75, top: 23, width: 12.5, height: 5  },
  SELECTOR_VALVE:     { left: 49, top: 29.125, width: 10.25,  height: 6.75  },
  RESERVOIR_TANK:     { left: 51.5, top: 38.5, width: 11.5, height: 4.25  },
  AUX_PUMP:           { left: 51.5, top: 45.25, width: 5.0,  height: 3  },
  FUEL_SHUTOFF:       { left: 50.5, top: 50.25, width: 7.0,  height: 3.5  },
  FUEL_STRAINER:      { left: 49.875, top: 55.25, width: 8, height: 7.5 },
  ENGINE_PUMP:        { left: 64.25, top: 54, width: 4,  height: 4.25  },
  FUEL_AIR_UNIT:      { left: 64.25, top: 59.25, width: 5.75,  height: 3.75  },
  DISTRIBUTION_VALVE: { left: 64.75, top: 63.375, width: 5.25, height: 3.25  },
  VENT_LINE:          { left: 26.5 , top: 23.875, width: 4, height: 3   },
  DRAINS:             { left: 38, top: 27.5, width: 3.75, height: 1.875  }
};

// ===== Flow anchors (% points where arrows connect). Calibrate later for perfect look. =====
const ANCHORS = {
  LEFT_TANK: { x: 42.8, y: 29.6 },
  RIGHT_TANK: { x: 78, y: 22 },
  SELECTOR_VALVE: { x: 50, y: 34 },
  RESERVOIR_TANK: { x: 50, y: 49 },
  AUX_PUMP: { x: 50, y: 60 },
  FUEL_SHUTOFF: { x: 49, y: 67 },
  FUEL_STRAINER: { x: 49, y: 78 },
  ENGINE_PUMP: { x: 67, y: 72 },
  FUEL_AIR_UNIT: { x: 67, y: 81 },
  DISTRIBUTION_VALVE: { x: 67, y: 89 }
};

// ---------- Helpers ----------
function normalizeToArray(value){
  if(value == null) return [];
  if(Array.isArray(value)) return value;
  return [value];
}

function setListItems(listEl, items, emptyMessage){
  if(!listEl) return;
  listEl.innerHTML = "";

  if(!Array.isArray(items) || items.length === 0){
    const li = document.createElement("li");
    li.textContent = emptyMessage;
    li.className = "muted";
    listEl.appendChild(li);
    return;
  }

  items.forEach(item => {
    // header line (not bulleted)
    if (item && typeof item === "object" && item.type === "header") {
      const div = document.createElement("div");
      div.className = "infoBlockTitle";
      div.textContent = item.text;
      listEl.appendChild(div);
      return;
    }

    // paragraph line (not bulleted)
    if (item && typeof item === "object" && item.type === "paragraph") {
      const div = document.createElement("div");
      div.className = "checkrideParagraph";
      div.textContent = item.text;
      listEl.appendChild(div);
      return;
    }

    // normal bullet
    const li = document.createElement("li");
    li.textContent = String(item);
    listEl.appendChild(li);
  });
}

function getCommonFailures(data){
  const fromCues = normalizeToArray(data?.cues);
  if(fromCues.length) return fromCues;

  const fromFailures = normalizeToArray(data?.Failures || data?.failures);
  return fromFailures;
}

function getCheckrideKnowledge(data){
  const v = data?.checkride || data?.checkrideKnowledge;
  return normalizeToArray(v);
}

/**
 * Fit the diagramScene to the displayed image size inside diagramWrap.
 * This is what keeps hotspots aligned in full-screen AND half-screen.
 */
function fitSceneToWrap(){
  const wrap = document.getElementById("diagramWrap");
  const scene = document.getElementById("diagramScene");
  const img = document.getElementById("fuelDiagram");
  if(!wrap || !scene || !img) return;

  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if(!nw || !nh) return;

  const rect = wrap.getBoundingClientRect();

  // diagramWrap padding is 10px -> subtract 20px
  const availableW = Math.max(1, rect.width  - 20);
  const availableH = Math.max(1, rect.height - 20);

  const scale = Math.min(availableW / nw, availableH / nh);

  scene.style.width  = Math.floor(nw * scale) + "px";
  scene.style.height = Math.floor(nh * scale) + "px";
}

// ---------- Hotspots ----------
function applyHotspotPositions(){
  document.querySelectorAll(".hotspot").forEach(btn => {
    const id = btn.dataset.id;
    const p = HOTSPOT_POS[id];
    if(!p) return;
    btn.style.left = p.left + "%";
    btn.style.top = p.top + "%";
    btn.style.width = p.width + "%";
    btn.style.height = p.height + "%";
  });
}

function clearHighlights(){
  document.querySelectorAll(".hotspot").forEach(h => {
    h.classList.remove("active");
    h.classList.remove("flow");
  });
}

// ===== Canvas flow overlay helpers =====
function sizeCanvasToImage(){
  const scene = document.getElementById("diagramScene");
  const canvas = document.getElementById("flowCanvas");
  if(!scene || !canvas) return;

  const w = Math.max(1, Math.round(scene.clientWidth));
  const h = Math.max(1, Math.round(scene.clientHeight));
  canvas.width = w;
  canvas.height = h;
}

function clearFlowCanvas(){
  const canvas = document.getElementById("flowCanvas");
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function getAnchorPx(id){
  const a = ANCHORS[id];
  if(!a) return null;
  const canvas = document.getElementById("flowCanvas");
  return {
    x: (a.x / 100) * canvas.width,
    y: (a.y / 100) * canvas.height
  };
}

function drawArrow(ctx, from, to){
  const headLen = 10;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const angle = Math.atan2(dy, dx);

  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(to.x, to.y);
  ctx.lineTo(to.x - headLen * Math.cos(angle - Math.PI/6), to.y - headLen * Math.sin(angle - Math.PI/6));
  ctx.lineTo(to.x - headLen * Math.cos(angle + Math.PI/6), to.y - headLen * Math.sin(angle + Math.PI/6));
  ctx.closePath();
  ctx.fill();
}

function drawFlowPath(pathIds){
  sizeCanvasToImage();

  const canvas = document.getElementById("flowCanvas");
  const ctx = canvas.getContext("2d");

  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0,200,255,0.85)";
  ctx.fillStyle = "rgba(0,200,255,0.85)";

  for(let i = 0; i < pathIds.length - 1; i++){
    const a = getAnchorPx(pathIds[i]);
    const b = getAnchorPx(pathIds[i+1]);
    if(!a || !b) continue;
    drawArrow(ctx, a, b);
  }
}

// ===== Panel updates =====
function setPanel(id){
  const data = COMPONENTS[id];
  if(!data) return;

  document.getElementById("panelTitle").innerText = data.name;

  const pills = document.getElementById("pillRow");
  pills.innerHTML = "";
  (data.tags || []).forEach(t => {
    const span = document.createElement("span");
    span.className = "pill";
    span.textContent = t;
    pills.appendChild(span);
  });

  const whatText = Array.isArray(data.what) ? data.what.join("\n\n") : String(data.what ?? "");
  document.getElementById("whatItIs").innerText = whatText;

  document.getElementById("howItBehaves").innerText = String(data.behaves ?? "");

  setListItems(document.getElementById("Failures"), getCommonFailures(data), "No common failures listed yet.");
  setListItems(
    document.getElementById("checkrideKnowledge"),
    getCheckrideKnowledge(data),
    "Add checkride-specific notes here (limitations, oral-answer bullets, and common examiner prompts)."
  );
}

function handleHotspotClick(e){
  const id = e.currentTarget.dataset.id;
  clearHighlights();
  e.currentTarget.classList.add("active");
  setPanel(id);
}

// ===== Flow logic =====
function getFlowPath(selectorPos, auxPump){
  const path = [];

  if(selectorPos === "LEFT") path.push("LEFT_TANK");
  if(selectorPos === "RIGHT") path.push("RIGHT_TANK");
  if(selectorPos === "BOTH") path.push("LEFT_TANK", "RIGHT_TANK");

  path.push("SELECTOR_VALVE", "RESERVOIR_TANK");
  if(auxPump === "ON") path.push("AUX_PUMP");

  path.push(
    "FUEL_SHUTOFF",
    "FUEL_STRAINER",
    "ENGINE_PUMP",
    "FUEL_AIR_UNIT",
    "DISTRIBUTION_VALVE",
    "VENT_LINE"
  );

  return path;
}

function showFlow(){
  clearHighlights();
  clearFlowCanvas();

  const selectorPos = document.getElementById("selectorPos").value;
  const auxPump = document.getElementById("auxPump").value;

  const highlightPath = getFlowPath(selectorPos, auxPump);
  highlightPath.forEach(id => {
    const el = document.querySelector(`.hotspot[data-id="${id}"]`);
    if(el) el.classList.add("flow");
  });

  if (selectorPos === "BOTH") {
    drawFlowPath(["LEFT_TANK", "SELECTOR_VALVE", "RESERVOIR_TANK"]);
    drawFlowPath(["RIGHT_TANK", "SELECTOR_VALVE", "RESERVOIR_TANK"]);

    const downstream = ["RESERVOIR_TANK"];
    if (auxPump === "ON") downstream.push("AUX_PUMP");
    downstream.push("FUEL_SHUTOFF","FUEL_STRAINER","ENGINE_PUMP","FUEL_AIR_UNIT","DISTRIBUTION_VALVE");
    drawFlowPath(downstream);
  } else {
    const startTank = selectorPos === "LEFT" ? "LEFT_TANK" : "RIGHT_TANK";
    const ids = [startTank, "SELECTOR_VALVE", "RESERVOIR_TANK"];
    if (auxPump === "ON") ids.push("AUX_PUMP");
    ids.push("FUEL_SHUTOFF","FUEL_STRAINER","ENGINE_PUMP","FUEL_AIR_UNIT","DISTRIBUTION_VALVE");
    drawFlowPath(ids);
  }

  document.getElementById("panelTitle").innerText = "Flow Path (visual reasoning)";
  const pills = document.getElementById("pillRow");
  pills.innerHTML = "";
  [`Selector: ${selectorPos}`, `Aux pump: ${auxPump}`].forEach(t => {
    const span = document.createElement("span");
    span.className = "pill";
    span.textContent = t;
    pills.appendChild(span);
  });

  document.getElementById("whatItIs").innerText =
    "The arrows show the conceptual ‘step-by-step’ fuel path for the selected configuration. Use this to build cause → effect thinking.";

  document.getElementById("howItBehaves").innerText =
    "Practice: If a component upstream fails or is mis-set, what downstream components are affected first? What cues would you expect?";

  setListItems(
    document.getElementById("Failures"),
    [
      "If symptoms begin right after switching tanks, verify selector detent first.",
      "If symptoms worsen with higher power, think restriction or pumping limits.",
      "Progressive power loss can also be venting-related."
    ],
    "—"
  );

  setListItems(
    document.getElementById("checkrideKnowledge"),
    ["Use this flow to talk through cause → effect during an oral (what breaks downstream first?)."],
    "—"
  );
}

function resetPanelToOverview(){
  document.getElementById("panelTitle").innerText = "System Overview";
  document.getElementById("pillRow").innerHTML = "";

  document.getElementById("whatItIs").innerText =
    "The C172 fuel system uses two vented wing tanks feeding a selector valve and reservoir tank, then downstream through pumps/valves/filters to the engine’s metering and distribution system.";

  document.getElementById("howItBehaves").innerText =
    "Click a component to see its job, dependencies, and common failures. Use “Show flow path” to visualize the current configuration.";

  setListItems(
    document.getElementById("Failures"),
    ["Use “Show flow path” to reason about what breaks downstream if a component fails."],
    "—"
  );

  setListItems(
    document.getElementById("checkrideKnowledge"),
    [],
    "Add checkride-specific notes here (limitations, oral-answer bullets, and common examiner prompts)."
  );
}

// ===== Debug calibration: get % relative to the ACTUAL scene (not the wrap) =====
function reportPercentFromEvent(e){
  const debugOn = document.getElementById("debugHotspots").checked;
  if(!debugOn) return;

  const scene = document.getElementById("diagramScene");
  if(!scene) return;

  const rect = scene.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // ignore clicks outside the scene
  if(x < 0 || y < 0 || x > rect.width || y > rect.height) return;

  const leftPct = (x / rect.width) * 100;
  const topPct  = (y / rect.height) * 100;

  document.getElementById("panelTitle").innerText = "Calibration Click";
  document.getElementById("pillRow").innerHTML = "";

  document.getElementById("whatItIs").innerText =
    `Click position: left=${leftPct.toFixed(1)}%, top=${topPct.toFixed(1)}%`;

  document.getElementById("howItBehaves").innerText =
    "Two-click method: click TOP-LEFT of the component, then BOTTOM-RIGHT. Width/height are the differences.";

  setListItems(
    document.getElementById("Failures"),
    [
      "Example: TL (40.2, 55.1) and BR (48.0, 62.3) → width=7.8, height=7.2",
      "Paste into HOTSPOT_POS for that component.",
      "Anchors for arrows can be tuned similarly (ANCHORS)."
    ],
    "—"
  );

  setListItems(
    document.getElementById("checkrideKnowledge"),
    ["Calibration mode: you’re capturing % positions relative to the diagram (scene)."],
    "—"
  );
}

// ===== Zoom + Pan (diagram + hotspots + flow all together) =====
let zoomScale = 1;
let panX = 0;
let panY = 0;

const ZOOM_MIN = 1;
const ZOOM_MAX = 2.6;
const ZOOM_STEP = 0.15;

function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

function applyZoomPan(){
  const scene = document.getElementById("diagramScene");
  if(!scene) return;
  scene.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
}

function zoomBy(delta, centerClientX = null, centerClientY = null){
  const wrap = document.getElementById("diagramWrap");
  const scene = document.getElementById("diagramScene");
  if(!wrap || !scene) return;

  const prev = zoomScale;
  zoomScale = clamp(zoomScale + delta, ZOOM_MIN, ZOOM_MAX);

  if(centerClientX !== null && centerClientY !== null && zoomScale !== prev){
    const rect = wrap.getBoundingClientRect();
    const cx = centerClientX - rect.left - rect.width/2;
    const cy = centerClientY - rect.top  - rect.height/2;

    const ratio = zoomScale / prev;
    panX = cx - (cx - panX) * ratio;
    panY = cy - (cy - panY) * ratio;
  }

  applyZoomPan();
  sizeCanvasToImage();
  clearFlowCanvas();
}

function resetZoom(){
  zoomScale = 1;
  panX = 0;
  panY = 0;
  applyZoomPan();

  // refit and redraw canvas
  fitSceneToWrap();
  sizeCanvasToImage();
  clearFlowCanvas();
}

// ===== Setup =====
function setup(){
  applyHotspotPositions();

  const img = document.getElementById("fuelDiagram");
  img.addEventListener("load", () => {
    fitSceneToWrap();
    applyZoomPan();
    sizeCanvasToImage();
    clearFlowCanvas();
  });

  // If image is cached and already complete, trigger sizing immediately
  if (img.complete) {
    fitSceneToWrap();
    applyZoomPan();
    sizeCanvasToImage();
    clearFlowCanvas();
  }

  document.querySelectorAll(".hotspot").forEach(btn => {
    btn.addEventListener("click", handleHotspotClick);
  });

  document.getElementById("showFlowBtn")?.addEventListener("click", showFlow);

  document.getElementById("clearBtn")?.addEventListener("click", () => {
    clearHighlights();
    clearFlowCanvas();
    resetPanelToOverview();
  });

  const debug = document.getElementById("debugHotspots");
  debug?.addEventListener("change", () => {
    document.getElementById("diagramWrap").classList.toggle("debug", debug.checked);
  });

  // Capture mode for calibration
  document.getElementById("diagramWrap")?.addEventListener("click", reportPercentFromEvent, true);

  window.addEventListener("resize", () => {
    // Refit scene to preserve hotspot alignment at any size
    fitSceneToWrap();

    // If not zoomed, keep it centered
    if (zoomScale <= 1.01) {
      panX = 0; panY = 0;
      applyZoomPan();
    }

    sizeCanvasToImage();
    clearFlowCanvas();
  });

  // Zoom buttons
  document.getElementById("zoomInBtn")?.addEventListener("click", () => zoomBy(ZOOM_STEP));
  document.getElementById("zoomOutBtn")?.addEventListener("click", () => zoomBy(-ZOOM_STEP));
  document.getElementById("zoomResetBtn")?.addEventListener("click", resetZoom);

  // Mouse wheel zoom
  const wrap = document.getElementById("diagramWrap");
  wrap?.addEventListener("wheel", (e) => {
    e.preventDefault();
    const dir = e.deltaY > 0 ? -1 : 1;
    zoomBy(dir * (ZOOM_STEP/1.5), e.clientX, e.clientY);
  }, { passive: false });

  // Click-drag pan (only while mouse button is held)
  const scene = document.getElementById("diagramScene");
  let isPanning = false;
  let startX = 0, startY = 0;
  let startPanX = 0, startPanY = 0;

  scene?.addEventListener("mousedown", (e) => {
    if (zoomScale <= 1.01) return;
    if (e.button !== 0) return;

    isPanning = true;
    startX = e.clientX;
    startY = e.clientY;
    startPanX = panX;
    startPanY = panY;

    e.preventDefault();
  });

  window.addEventListener("mousemove", (e) => {
    if ((e.buttons & 1) !== 1) {
      isPanning = false;
      return;
    }
    if (!isPanning) return;

    panX = startPanX + (e.clientX - startX);
    panY = startPanY + (e.clientY - startY);
    applyZoomPan();
  });

  window.addEventListener("mouseup", () => { isPanning = false; });
  window.addEventListener("mouseleave", () => { isPanning = false; });
}

document.addEventListener("DOMContentLoaded", setup);s