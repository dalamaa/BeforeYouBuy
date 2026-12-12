"""Run the BeforeYouBuy CoinGecko feasibility checks.

This script is intentionally not wired to the frontend. It is a server-side
test harness and will refuse to run until .env contains a real key.
"""

from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from coingecko_client import get_api_key, get_json  # noqa: E402


TEST_CASES = [
    {
        "case": "established_token",
        "name": "Wrapped SOL",
        "address": "So11111111111111111111111111111111111111112",
        "selection_note": "Established Solana token; the usual USDC mint returned 404 from these endpoints, so Wrapped SOL was used as the indexed substitute.",
    },
    {
        "case": "popular_meme_token",
        "name": "Bonk",
        "address": "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
        "selection_note": "Popular meme token; Solana address resolved from CoinGecko's Bonk metadata.",
    },
    {
        "case": "recently_launched_token",
        "name": "Coca-Cola",
        "address": "zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump",
        "selection_note": "Token from the latest Solana pools response; pool created 2026-12-12.",
    },
    {
        "case": "low_liquidity_token",
        "name": "neggy9000",
        "address": "6oPDmmj8zknwyLeEcLiSwqoJR4SMoKZYLaWWYCuRpump",
        "selection_note": "Token from the latest Solana pools response with about $106 reserve.",
    },
    {
        "case": "invalid_token_address",
        "name": "Invalid / nonexistent token",
        "address": "11111111111111111111111111111111",
        "selection_note": "Syntactically valid Solana address that is not a token mint.",
    },
]

INFO_FIELDS = (
    "address",
    "name",
    "symbol",
    "decimals",
    "coingecko_coin_id",
    "gt_verified",
    "holders",
    "mint_authority",
    "freeze_authority",
    "is_honeypot",
    "developer_address",
    "developer_holding_percentage",
    "launchpad_details",
)

DATA_FIELDS = (
    "address",
    "name",
    "symbol",
    "total_supply",
    "normalized_total_supply",
    "price_usd",
    "fdv_usd",
    "market_cap_usd",
    "total_reserve_in_usd",
    "volume_usd",
    "last_trade_timestamp",
)


def field_snapshot(attributes: dict[str, Any], fields: tuple[str, ...]) -> dict[str, Any]:
    snapshot: dict[str, Any] = {}
    for field in fields:
        value = attributes.get(field)
        snapshot[field] = {
            "present": field in attributes,
            "value": value,
            "type": type(value).__name__ if field in attributes else None,
        }
    return snapshot


def pool_snapshot(pool: dict[str, Any]) -> dict[str, Any]:
    attributes = pool.get("attributes", {})
    transactions = attributes.get("transactions", {})
    volume = attributes.get("volume_usd", {})
    return {
        "id": pool.get("id"),
        "name": attributes.get("name"),
        "address": attributes.get("address"),
        "pool_created_at": attributes.get("pool_created_at"),
        "reserve_in_usd": attributes.get("reserve_in_usd"),
        "base_token_liquidity_usd": attributes.get("base_token_liquidity_usd"),
        "quote_token_liquidity_usd": attributes.get("quote_token_liquidity_usd"),
        "volume_usd": volume,
        "transactions": {
            timeframe: transactions.get(timeframe)
            for timeframe in ("m5", "h1", "h24")
            if timeframe in transactions
        },
        "last_trade_timestamp": attributes.get("last_trade_timestamp"),
    }


def run_endpoint(address: str, endpoint: str) -> dict[str, Any]:
    path = f"/onchain/networks/solana/tokens/{address}"
    params = {"include": "top_pools"} if endpoint == "token_data" else None

    try:
        payload = get_json(f"{path}/info" if endpoint == "token_info" else path, params=params)
    except RuntimeError as error:
        return {"status": "error", "error": str(error)}

    data = payload.get("data") or {}
    attributes = data.get("attributes") or {}
    summary: dict[str, Any] = {
        "status": "ok",
        "resource_type": data.get("type"),
    }

    if endpoint == "token_info":
        summary["fields"] = field_snapshot(attributes, INFO_FIELDS)
    else:
        summary["fields"] = field_snapshot(attributes, DATA_FIELDS)
        summary["top_pools_relationship_count"] = len(
            (data.get("relationships") or {}).get("top_pools", {}).get("data", [])
        )
        summary["included_pool_count"] = len(
            [item for item in payload.get("included", []) if item.get("type") == "pool"]
        )
        summary["pools"] = [
            pool_snapshot(item)
            for item in payload.get("included", [])
            if item.get("type") == "pool"
        ]

    return summary


def main() -> int:
    try:
        get_api_key()
    except RuntimeError as error:
        print(error, file=sys.stderr)
        return 2

    report: dict[str, Any] = {
        "tested_at_utc": datetime.now(timezone.utc).isoformat(),
        "base_url": "https://pro-api.coingecko.com/api/v3",
        "authentication": "COINGECKO_API_KEY loaded; x-cg-pro-api-key header used server-side",
        "cases": [],
    }

    for test_case in TEST_CASES:
        address = test_case["address"]
        report["cases"].append(
            {
                **test_case,
                "token_info": run_endpoint(address, "token_info"),
                "token_data": run_endpoint(address, "token_data"),
            }
        )

    print(json.dumps(report, indent=2, sort_keys=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
