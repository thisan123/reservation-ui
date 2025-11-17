"""Human-in-the-loop guard utilities."""

from __future__ import annotations

from .state import PCHState


def human_gate(state: PCHState) -> str:
    """Route to await_human when approval is required."""

    if state.get("human_approval_required"):
        # TODO: Integrate with Slack/HRIS approval queue.
        state["phase"] = "await_human"
        return "await_human"
    return "continue"


def release_human_gate(state: PCHState) -> PCHState:
    """Simulate a human approval response and continue."""

    state["human_approval_required"] = False
    state["phase"] = "human_approved"
    return state
