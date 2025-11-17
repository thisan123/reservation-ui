"""Policy & Ontology agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Validate conflicts, roles, and thresholds."""

    state["phase"] = "policy_validation"
    # TODO: Enforce PDRC/PCEC/SPEC/SPC rule ontology.
    for evaluee in state.get("evaluees", []):
        evaluee.setdefault("eligibility", True)
    return state
