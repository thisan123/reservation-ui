"""Main entrypoint for executing the PCH LangGraph pipeline."""

from __future__ import annotations

import asyncio

try:  # pragma: no cover - instrumentation fallback
    from opentelemetry import trace
except ImportError:  # pragma: no cover
    class _NoopSpan:
        def __enter__(self):
            return self

        def __exit__(self, exc_type, exc, tb):
            return False

    class _NoopTracer:
        def start_as_current_span(self, name: str):
            return _NoopSpan()

    class _TraceShim:
        def get_tracer(self, name: str):
            return _NoopTracer()

    trace = _TraceShim()  # type: ignore[assignment]

from .agents import (
    appeals,
    cycle_orchestrator,
    data_extraction,
    evaluation_drafting,
    policy_ontology,
    reporting,
    voting,
    working_group,
)
from .graph import build_graph
from .human_gate import human_gate, release_human_gate
from .state import PCHState, initial_state

tracer = trace.get_tracer(__name__)


async def run_pipeline(state: PCHState | None = None) -> PCHState:
    """Execute all agents sequentially with human gates."""

    state = state or initial_state()
    workflow_order = [
        cycle_orchestrator.run,
        data_extraction.run,
        policy_ontology.run,
        working_group.run,
        evaluation_drafting.run,
        voting.run,
        appeals.run,
        reporting.run,
    ]

    for agent in workflow_order:
        with tracer.start_as_current_span(agent.__module__):
            state = await agent(state)
            if agent in (working_group.run, evaluation_drafting.run):
                decision = human_gate(state)
                if decision == "await_human":
                    # TODO: Replace with Slack/HRIS callback to resume flow.
                    state = release_human_gate(state)

    return state


def main() -> None:
    """CLI entrypoint that builds the graph and runs the workflow once."""

    build_graph()  # Construct LangGraph topology for orchestration services.
    final_state = asyncio.run(run_pipeline())
    print("Workflow completed", final_state)


if __name__ == "__main__":
    main()
