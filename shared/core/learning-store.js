/* Shared learning database for Lexis, Context and Pathway.
   Content vocabulary lives in shared-language-data.js.
   This store unifies learner progress across all three modules on this browser/device.
   It migrates existing module-specific localStorage keys without deleting them. */
(function (window) {
  "use strict";
  const STORAGE_KEY = "lexis-context-learning-db-v1";
  const LEGACY_KEYS = {
    lexis: [
      "ik-progress-six-section",
      "ik-progress-five-section",
      "ik-progress-three-section",
      "ik-progress"
    ],
    context: ["coach-state"],
    pathway: ["pathway_progress_v1"]
  };

  function readDatabase() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (value && value.version === 1 && value.modules && typeof value.modules === "object") {
        return value;
      }
    } catch (error) {}
    return { version: 1, modules: {}, updatedAt: null };
  }

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }

  function getModule(name) {
    const db = readDatabase();
    if (Object.prototype.hasOwnProperty.call(db.modules, name)) {
      return clone(db.modules[name]);
    }

    const keys = LEGACY_KEYS[name] || [];
    for (const key of keys) {
      try {
        const raw = localStorage.getItem(key);
        if (raw == null) continue;
        const legacyValue = JSON.parse(raw);
        if (legacyValue && typeof legacyValue === "object") {
          db.modules[name] = legacyValue;
          db.updatedAt = new Date().toISOString();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
          return clone(legacyValue);
        }
      } catch (error) {}
    }
    return null;
  }

  function setModule(name, value) {
    if (!name || typeof name !== "string") return false;
    const db = readDatabase();
    db.modules[name] = clone(value);
    db.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      return true;
    } catch (error) {
      console.warn("Learning database could not be saved:", error);
      return false;
    }
  }

  function getSnapshot() {
    return clone(readDatabase());
  }

  window.LEARNING_PLATFORM_DB = Object.freeze({
    version: 1,
    storageKey: STORAGE_KEY,
    getModule,
    setModule,
    getSnapshot
  });
})(window);
