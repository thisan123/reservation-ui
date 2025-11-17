"""Pytest scaffolding for the PCH workflow."""

import asyncio
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from pch_agentic.main import run_pipeline
from pch_agentic.state import initial_state


def test_run_pipeline_completes():
    state = asyncio.run(run_pipeline(initial_state()))
    assert state["metadata"]["status"] == "completed"
    assert state["analytics"]["dashboards"]
