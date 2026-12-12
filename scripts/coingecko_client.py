"""Small server-side CoinGecko client used by the feasibility test.

The same COINGECKO_API_KEY variable can be provided by Vercel Functions later.
This module never prints the key or includes it in a URL.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


PROJECT_ROOT = Path(__file__).resolve().parents[1]
COINGECKO_BASE_URL = "https://pro-api.coingecko.com/api/v3"


def load_project_env() -> None:
    """Load simple KEY=VALUE pairs from the project-root .env file.

    Explicitly provided process environment variables win over .env values,
    which matches how hosted environments such as Vercel behave.
    """

    env_path = PROJECT_ROOT / ".env"
    if not env_path.is_file():
        return

    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue

        name, value = line.split("=", 1)
        name = name.strip()
        value = value.strip().strip("\"'")
        if name and name not in os.environ:
            os.environ[name] = value


def get_api_key() -> str:
    load_project_env()
    api_key = os.getenv("COINGECKO_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError(
            "COINGECKO_API_KEY is empty. Add the key to the project-root .env "
            "file before running the feasibility test."
        )
    return api_key


def get_json(path: str, *, params: dict[str, str] | None = None) -> dict[str, Any]:
    """Make one authenticated CoinGecko Pro API request server-side."""

    api_key = get_api_key()
    query = ""
    if params:
        from urllib.parse import urlencode

        query = "?" + urlencode(params)

    request = Request(
        f"{COINGECKO_BASE_URL}{path}{query}",
        headers={
            "Accept": "application/json",
            "x-cg-pro-api-key": api_key,
        },
        method="GET",
    )

    try:
        with urlopen(request, timeout=30) as response:
            return json.load(response)
    except HTTPError as error:
        # Keep response details useful without ever echoing request headers.
        body = error.read().decode("utf-8", errors="replace")
        try:
            payload = json.loads(body)
        except json.JSONDecodeError:
            payload = {"error": body[:500]}
        raise RuntimeError(f"CoinGecko returned HTTP {error.code}: {payload}") from error
    except URLError as error:
        raise RuntimeError(f"CoinGecko request failed: {error.reason}") from error
