(function (scope) {
  "use strict";
  const initial = () => ({ phase: "manage", action: null, result: null, survey: null });
  const choices = new Set(["cancel", "pause", "switch"]);
  const reasons = new Set(["seasonal", "price", "catalogue", "other"]);
  function step(state, command) {
    const { type, value } = command;
    if (type === "reset") return initial();
    if (state.phase === "manage" && type === "review" && choices.has(value)) {
      return { ...state, phase: "review", action: value };
    }
    if (state.phase === "review" && type === "back") return initial();
    if (state.phase === "review" && type === "confirm") {
      return { ...state, phase: "receipt", result: state.action };
    }
    if (state.phase === "receipt" && state.result === "cancel" && state.survey === null) {
      if (type === "survey" && reasons.has(value)) return { ...state, survey: value };
      if (type === "skip") return { ...state, survey: "skipped" };
    }
    return state;
  }
  const api = { initial, step };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (scope) scope.FrameOrchard = api;
})(typeof window !== "undefined" ? window : null);
