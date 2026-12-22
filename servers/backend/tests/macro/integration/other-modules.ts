export const otherModules = {
  news: { listArticlesAsync: async () => ({ articles: [], unavailableSources: [] }) },
  positioning: { listPositionsAsync: async () => [] },
  equity: {
    getCompanyAsync: async () => {
      throw new Error("No company is expected in this test");
    },
    listEarningsAsync: async () => [],
    listInsiderTradesAsync: async () => {
      throw new Error("No insider trade is expected in this test");
    },
    listFundsAsync: async () => [],
    listPricesAsync: async () => ({ isConnected: false, prices: [] }),
    getScreenerAsync: async () => ({ isConnected: false, rows: [] }),
    getFundHoldingsAsync: async () => {
      throw new Error("No fund is expected in this test");
    },
  },
  workspace: {
    getProfileAsync: async () => ({
      watchlist: [],
      pins: [],
      alerts: [],
      hiddenSources: [],
      followedKeywords: [],
      mutedKeywords: [],
    }),
    saveProfileAsync: async () => ({
      watchlist: [],
      pins: [],
      alerts: [],
      hiddenSources: [],
      followedKeywords: [],
      mutedKeywords: [],
    }),
    listTradesAsync: async () => [],
    openTradeAsync: async () => ({ id: "" }),
    closeTradeAsync: async () => undefined,
    deleteTradeAsync: async () => undefined,
  },
};
