const { app } = require("indesign");

let appearanceSnapshot = null;

const $ = (id) => document.getElementById(id);

function selectedItems() {
  const selection = app.selection || [];
  return Array.from(selection).filter((item) => item && typeof item === "object");
}

function canRead(item, key) {
  try {
    return item[key] !== undefined;
  } catch (_) {
    return false;
  }
}

function readValue(item, key) {
  if (!canRead(item, key)) return undefined;
  try {
    return item[key];
  } catch (_) {
    return undefined;
  }
}

function writeValue(item, key, value) {
  if (value === undefined || !canRead(item, key)) return false;
  try {
    item[key] = value;
    return true;
  } catch (_) {
    return false;
  }
}

function captureAppearance(item) {
  const keys = [
    "fillColor",
    "fillTint",
    "strokeColor",
    "strokeWeight",
    "strokeTint",
    "fillTransparency",
    "strokeTransparency"
  ];

  const snapshot = {};
  for (const key of keys) {
    const value = readValue(item, key);
    if (value !== undefined) snapshot[key] = value;
  }

  try {
    if (item.transparencySettings && item.transparencySettings.blendingSettings) {
      const blendMode = item.transparencySettings.blendingSettings.blendMode;
      if (blendMode !== undefined) snapshot.blendMode = blendMode;
    }
  } catch (_) {}

  return snapshot;
}

function applyAppearance(item, snapshot) {
  let count = 0;
  for (const [key, value] of Object.entries(snapshot)) {
    if (key === "blendMode") {
      try {
        item.transparencySettings.blendingSettings.blendMode = value;
        count++;
      } catch (_) {}
      continue;
    }
    if (writeValue(item, key, value)) count++;
  }
  return count;
}

function randomNumber(min, max) {
  return min + Math.random() * (max - min);
}

function randomColor(doc) {
  const colors = ["Black", "Paper", "Red", "Green", "Blue", "Yellow", "Magenta", "Cyan"];
  const name = colors[Math.floor(Math.random() * colors.length)];
  try { return doc.colors.itemByName(name); } catch (_) { return undefined; }
}

function remixSnapshot(source, options) {
  const next = { ...source };
  const doc = app.activeDocument;

  if (options.fill && source.fillColor !== undefined) {
    const color = randomColor(doc);
    if (color) next.fillColor = color;
    next.fillTint = Math.round(randomNumber(45, 100));
  }
  if (options.stroke && source.strokeColor !== undefined) {
    const color = randomColor(doc);
    if (color) next.strokeColor = color;
    next.strokeTint = Math.round(randomNumber(45, 100));
  }
  if (options.weight && source.strokeWeight !== undefined) {
    next.strokeWeight = Math.round(randomNumber(0.5, 8) * 10) / 10;
  }
  if (options.opacity) {
    if (source.fillTransparency !== undefined) next.fillTransparency = Math.round(randomNumber(0, 45));
    if (source.strokeTransparency !== undefined) next.strokeTransparency = Math.round(randomNumber(0, 45));
  }
  return next;
}

function ensureDocument() {
  if (!app.documents || app.documents.length === 0) throw new Error("请先打开一个 InDesign 文档。");
}

function capture() {
  try {
    ensureDocument();
    const items = selectedItems();
    if (items.length !== 1) throw new Error("请只选择 1 个对象作为源对象。");
    appearanceSnapshot = captureAppearance(items[0]);
    $("sourceStatus").textContent = `已读取：${Object.keys(appearanceSnapshot).length} 个外观属性`;
    $("message").textContent = "现在可以多选目标对象并应用。";
  } catch (error) {
    $("message").textContent = error.message || String(error);
  }
}

function apply() {
  try {
    ensureDocument();
    if (!appearanceSnapshot) throw new Error("请先读取源对象外观。");
    const targets = selectedItems();
    if (!targets.length) throw new Error("请至少选择一个目标对象。");
    let changed = 0;
    for (const item of targets) changed += applyAppearance(item, appearanceSnapshot);
    $("message").textContent = `已向 ${targets.length} 个对象复用外观，共写入 ${changed} 项。`;
  } catch (error) {
    $("message").textContent = error.message || String(error);
  }
}

function remix(applyAfter) {
  try {
    ensureDocument();
    const source = appearanceSnapshot || (() => {
      const items = selectedItems();
      if (items.length !== 1) throw new Error("请先选择 1 个源对象并读取外观，或只选择 1 个对象进行 Remix。");
      return captureAppearance(items[0]);
    })();

    const next = remixSnapshot(source, {
      fill: $("randomFill").checked,
      stroke: $("randomStroke").checked,
      weight: $("randomWeight").checked,
      opacity: $("randomOpacity").checked
    });
    appearanceSnapshot = next;
    $("sourceStatus").textContent = `Remix：${Object.keys(next).length} 个外观属性已更新`;

    if (applyAfter) {
      const targets = selectedItems();
      if (!targets.length) throw new Error("Remix 已生成，请选择多个目标对象后再次点击应用。");
      let changed = 0;
      for (const item of targets) changed += applyAppearance(item, next);
      $("message").textContent = `Remix 完成，并已应用到 ${targets.length} 个对象。`;
    } else {
      const items = selectedItems();
      if (items.length === 1) applyAppearance(items[0], next);
      $("message").textContent = "Remix 完成：当前外观已随机改变，可继续复用。";
    }
  } catch (error) {
    $("message").textContent = error.message || String(error);
  }
}

$("capture").addEventListener("click", capture);
$("apply").addEventListener("click", apply);
$("remix").addEventListener("click", () => remix(false));
$("remixApply").addEventListener("click", () => remix(true));
