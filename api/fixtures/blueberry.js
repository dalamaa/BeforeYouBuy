const BLUEBERRY_ADDRESS = "BlueB3rry11111111111111111111111111111111";

// This is intentionally raw fixture data. It is never sent to CoinGecko and is
// passed through the same report interpretation code as a live response.
const BLUEBERRY_INFO = {
  status: "ok",
  payload: {
    data: {
      type: "token",
      id: `solana_${BLUEBERRY_ADDRESS}`,
      attributes: {
        address: BLUEBERRY_ADDRESS,
        name: "Blueberry Token",
        symbol: "BBY",
        mint_authority: "no",
        freeze_authority: "no",
        is_honeypot: null,
        holders: {
          count: null,
          distribution_percentage: { top_10: "78" },
        },
        developer_holding_percentage: null,
      },
    },
  },
};

const BLUEBERRY_DATA = {
  status: "ok",
  payload: {
    data: {
      type: "token",
      id: `solana_${BLUEBERRY_ADDRESS}`,
      attributes: {
        name: "Blueberry Token",
        symbol: "BBY",
        normalized_total_supply: "1000000",
        price_usd: "0.0236153846153846",
        total_reserve_in_usd: "18420",
        volume_usd: { h24: "4720" },
        last_updated: "2026-12-12T00:00:00Z",
      },
    },
    included: [
      {
        type: "pool",
        id: "solana_blueberry_pool_one",
        attributes: {
          name: "BBY / SOL",
          address: "BluePool11111111111111111111111111111111111",
          reserve_in_usd: "18420",
          transactions: { h24: { buys: 70, sells: 90, buyers: 41, sellers: 29 } },
          volume_usd: { h24: "2800" },
        },
        relationships: {
          base_token: { data: { id: `solana_${BLUEBERRY_ADDRESS}` } },
          quote_token: { data: { id: "solana_So11111111111111111111111111111111111111112" } },
        },
      },
      {
        type: "pool",
        id: "solana_blueberry_pool_two",
        attributes: {
          name: "BBY / USDC",
          address: "BluePool22222222222222222222222222222222222",
          reserve_in_usd: "18420",
          transactions: { h24: { buys: 51, sells: 56, buyers: 32, sellers: 33 } },
          volume_usd: { h24: "1920" },
        },
        relationships: {
          base_token: { data: { id: `solana_${BLUEBERRY_ADDRESS}` } },
          quote_token: { data: { id: "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v" } },
        },
      },
    ],
  },
};

module.exports = {
  BLUEBERRY_ADDRESS,
  BLUEBERRY_INFO,
  BLUEBERRY_DATA,
};
