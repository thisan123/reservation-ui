"""Analytics & Reporting agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Publish analytics and finalize state."""

    state["phase"] = "reporting"
    state["analytics"] = {"dashboards": ["snowflake://pch/committee"]}
    metadata = state.setdefault("metadata", {})
    metadata["status"] = "completed"
    return state
