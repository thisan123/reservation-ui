"""Evaluation Drafting agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Draft evaluations and map evidence."""

    state["phase"] = "evaluation_drafting"
    state["evaluations"] = state.get("evaluations", []) or [
        {
            "evaluee_id": "EVAL001",
            "proposed_rating": "Strong",
            "evidence_markers": ["LDM", "TCM"],
        }
    ]
    state["human_approval_required"] = True
    return state
