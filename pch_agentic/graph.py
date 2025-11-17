"""LangGraph workflow for Partner Committee Hub."""

from __future__ import annotations

import inspect
from typing import Awaitable, Callable, Dict

try:
    from langgraph.graph import Graph as LangGraph
except ImportError:  # pragma: no cover - fallback for local testing
    class LangGraph:  # type: ignore[misc]
        """Minimal Graph stub mimicking LangGraph behavior."""

        def __init__(self) -> None:
            self.nodes: Dict[str, Callable] = {}
            self.edges: Dict[str, str] = {}
            self.entry_point: str | None = None

        def add_node(self, name: str, fn: Callable) -> None:
            self.nodes[name] = fn

        def add_edge(self, start: str, end: str) -> None:
            self.edges[start] = end

        def set_entry_point(self, name: str) -> None:
            self.entry_point = name

        def compile(self) -> "_CompiledGraph":
            return _CompiledGraph(self)

    class _CompiledGraph:
        def __init__(self, graph: "LangGraph") -> None:
            self.graph = graph

        async def ainvoke(self, state: "PCHState") -> "PCHState":
            node = self.graph.entry_point
            while node:
                handler = self.graph.nodes[node]
                result = handler(state)
                if inspect.isawaitable(result):
                    state = await result  # type: ignore[assignment]
                else:
                    state = result
                node = self.graph.edges.get(node)
            return state

    Graph = LangGraph
else:  # pragma: no cover
    Graph = LangGraph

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
from .human_gate import human_gate
from .state import PCHState

AgentFn = Callable[[PCHState], Awaitable[PCHState]]


def build_graph() -> Graph:
    """Build and return the LangGraph workflow."""

    workflow = Graph()
    workflow.add_node("cycle_orchestrator", cycle_orchestrator.run)
    workflow.add_node("data_extraction", data_extraction.run)
    workflow.add_node("policy_validation", policy_ontology.run)
    workflow.add_node("wg_formation", working_group.run)
    workflow.add_node("evaluation_drafting", evaluation_drafting.run)
    workflow.add_node("voting", voting.run)
    workflow.add_node("appeals", appeals.run)
    workflow.add_node("reporting", reporting.run)

    workflow.set_entry_point("cycle_orchestrator")
    workflow.add_edge("cycle_orchestrator", "data_extraction")
    workflow.add_edge("data_extraction", "policy_validation")
    workflow.add_edge("policy_validation", "wg_formation")
    workflow.add_edge("wg_formation", "evaluation_drafting")
    workflow.add_edge("evaluation_drafting", "voting")
    workflow.add_edge("voting", "appeals")
    workflow.add_edge("appeals", "reporting")

    return workflow
