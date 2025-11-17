"""State model for the Partner Committee Hub (PCH) workflow."""

from __future__ import annotations

from typing import Dict, List, TypedDict


class PCHState(TypedDict, total=False):
    """TypedDict capturing the mutable workflow state for PCH."""

    cycle_id: str
    phase: str
    evaluees: List[Dict]
    working_groups: List[Dict]
    evaluations: List[Dict]
    votes: List[Dict]
    appeals: List[Dict]
    analytics: Dict
    human_approval_required: bool
    metadata: Dict


def initial_state() -> PCHState:
    """Return an initialized workflow state."""

    return PCHState(
        cycle_id="",
        phase="init",
        evaluees=[],
        working_groups=[],
        evaluations=[],
        votes=[],
        appeals=[],
        analytics={},
        human_approval_required=False,
        metadata={},
    )
