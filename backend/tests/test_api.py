"""
Integration tests for the FastAPI RAG backend.
Requires the server to be running at TEST_BACKEND_URL (default: http://localhost:8000).
Each test run is tagged with a unique UUID to isolate test traffic.
"""
import json
import os
import uuid

import pytest
import requests

BASE_URL = os.environ.get("TEST_BACKEND_URL", "http://localhost:8000")
RUN_TAG = str(uuid.uuid4())


def test_health():
    resp = requests.get(f"{BASE_URL}/health", timeout=5)
    assert resp.status_code == 200
    assert resp.json() == {"status": "ok"}


def test_chat_stream_returns_tokens():
    payload = {"message": f"[test:{RUN_TAG}] What is Andrew's background?"}
    resp = requests.post(
        f"{BASE_URL}/chat/stream",
        json=payload,
        stream=True,
        timeout=30,
    )
    assert resp.status_code == 200
    assert "text/event-stream" in resp.headers.get("content-type", "")

    events = []
    for line in resp.iter_lines():
        if line and line.startswith("data: "):
            data = line[len("data: "):]
            if data == "[DONE]":
                events.append("[DONE]")
                break
            parsed = json.loads(data)
            assert "token" in parsed
            events.append(parsed["token"])

    assert "[DONE]" in events
    assert len(events) > 1, "expected at least one token before [DONE]"


def test_chat_stream_empty_message_rejected():
    resp = requests.post(
        f"{BASE_URL}/chat/stream",
        json={"message": "   "},
        timeout=5,
    )
    assert resp.status_code == 422


def test_chat_stream_missing_message_rejected():
    resp = requests.post(
        f"{BASE_URL}/chat/stream",
        json={},
        timeout=5,
    )
    assert resp.status_code == 422
