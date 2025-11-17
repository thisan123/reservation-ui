"""Data Extraction & Sync agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Pull data from PCH APIs and sync to state."""

    state["phase"] = "data_sync"
    # TODO: Replace stubs with PCH-service and HRIS clients.
    state["evaluees"] = state.get("evaluees", []) or [
        {"id": "EVAL001", "role": "Partner"},
    ]
    state["votes"] = state.get("votes", []) or []
    return state
