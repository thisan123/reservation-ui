"""Zero-UI trigger detection for the PCH workflow."""

from __future__ import annotations

from typing import Optional

from .state import PCHState


ZERO_UI_EVENTS = {
    "new_cycle_date": "New cycle date reached",
    "new_evaluee": "New evaluee added",
    "wg_capacity": "Working group capacity reached",
    "case_packet_finalized": "Case packet finalized",
}


def detect_zero_ui_triggers(state: PCHState) -> Optional[str]:
    """Return the most relevant zero-UI trigger, if any.

    Args:
        state: The current workflow state.
    """

    # TODO: Replace heuristics with integration to scheduling/event services.
    metadata = state.get("metadata", {})
    for key, description in ZERO_UI_EVENTS.items():
        if metadata.get(f"trigger:{key}"):
            return description
    return None
