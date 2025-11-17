"""Appeals & Exceptions agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Detect inconsistencies and route appeals."""

    state["phase"] = "appeals"
    state["appeals"] = state.get("appeals", []) or []
    # TODO: Apply downside protection policies.
    return state
