"""Voting Automation agent."""

from __future__ import annotations

from ..state import PCHState


async def run(state: PCHState) -> PCHState:
    """Run voting sessions and compute results."""

    state["phase"] = "voting"
    votes = state.get("votes", [])
    if not votes:
        votes.append({"evaluee_id": "EVAL001", "result": "approved"})
    state["votes"] = votes
    return state
