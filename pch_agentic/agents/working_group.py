"""Working Group Formation agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Create working groups, assign chairs, and flag conflicts."""

    state["phase"] = "wg_formation"
    state["working_groups"] = state.get("working_groups", []) or [
        {"id": "WG-A", "chair": "Partner A", "load": 3},
    ]
    state["human_approval_required"] = True
    return state
