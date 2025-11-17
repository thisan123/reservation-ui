"""Cycle Orchestrator agent."""

from __future__ import annotations

from ..state import PCHState
from ..triggers import detect_zero_ui_triggers


async def run(state: PCHState) -> PCHState:
    """Start or advance the cycle."""

    state["phase"] = "cycle_orchestration"
    zero_ui_event = detect_zero_ui_triggers(state)
    if zero_ui_event:
        state.setdefault("metadata", {})["last_trigger"] = zero_ui_event
    if not state.get("cycle_id"):
        # TODO: Pull cycle identifiers from PCH-service.
        state["cycle_id"] = "cycle-2024"
    return state
