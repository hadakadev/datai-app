(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4082],
  {
    29804: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => c });
      var s = t(95155),
        l = t(52226);
      let n = (e) => {
          let { width: a = "w-12" } = e;
          return (0, s.jsx)("div", {
            className: "".concat(
              a,
              " h-5 sm:h-6 bg-orange-500/20 rounded-lg animate-pulse"
            ),
          });
        },
        r = () =>
          (0, s.jsx)("div", {
            className:
              "w-6 h-6 sm:w-8 sm:h-8 bg-orange-500/20 rounded-full animate-pulse",
          });
      function c(e) {
        let { balances: a, isConnected: t = !0, isLoading: c = !1 } = e,
          o = (e, a) =>
            c && t
              ? (0, s.jsxs)(
                  "div",
                  {
                    className: "flex items-center justify-between py-1.5",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center space-x-3",
                        children: [
                          (0, s.jsx)(r, {}),
                          (0, s.jsx)(n, { width: "w-10" }),
                        ],
                      }),
                      (0, s.jsx)(n, { width: "w-14" }),
                    ],
                  },
                  "loading-".concat(a)
                )
              : t
              ? (0, s.jsxs)(
                  "div",
                  {
                    className: "flex items-center justify-between py-1.5",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center space-x-3",
                        children: [
                          (0, s.jsx)(l.x, {
                            symbol: e.symbol,
                            logoUrl: e.logo,
                            size: "md",
                          }),
                          (0, s.jsxs)("div", {
                            className: "flex flex-col",
                            children: [
                              (0, s.jsx)("span", {
                                className:
                                  "text-base sm:text-lg text-white font-paul-grotesk font-medium",
                                children: e.symbol,
                              }),
                              e.name &&
                                e.name !== e.symbol &&
                                (0, s.jsx)("span", {
                                  className:
                                    "text-xs text-gray-400 font-paul-grotesk",
                                  children: e.name,
                                }),
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className: "flex flex-col items-end",
                        children: [
                          (0, s.jsx)("span", {
                            className:
                              "text-base sm:text-lg font-medium text-white font-paul-grotesk",
                            children: parseFloat(e.balance).toLocaleString(
                              void 0,
                              {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 6,
                              }
                            ),
                          }),
                          e.usdValue &&
                            (0, s.jsx)("span", {
                              className:
                                "text-xs text-gray-400 font-paul-grotesk",
                              children: e.usdValue,
                            }),
                        ],
                      }),
                    ],
                  },
                  e.symbol || "token-".concat(a)
                )
              : (0, s.jsxs)(
                  "div",
                  {
                    className: "flex items-center justify-between py-1.5",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center space-x-3",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-600 flex items-center justify-center",
                            children: (0, s.jsx)("span", {
                              className: "text-xs text-gray-400",
                              children: "?",
                            }),
                          }),
                          (0, s.jsx)("span", {
                            className:
                              "text-base sm:text-lg text-gray-500 font-paul-grotesk font-medium",
                            children: "---",
                          }),
                        ],
                      }),
                      (0, s.jsx)("span", {
                        className:
                          "text-base sm:text-lg font-medium text-gray-500 font-paul-grotesk",
                        children: "N/A",
                      }),
                    ],
                  },
                  "disconnected-".concat(a)
                );
        return (0, s.jsxs)("div", {
          className: "p-4 sm:p-6 h-full",
          children: [
            (0, s.jsxs)("div", {
              className: "flex items-center space-x-4 mb-4",
              children: [
                (0, s.jsx)("div", {
                  className:
                    "w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 rounded-lg flex items-center justify-center",
                  children: (0, s.jsx)("svg", {
                    fill: "#ffffff",
                    version: "1.1",
                    id: "Capa_1",
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 969.486 969.486",
                    className: "w-4 h-4 sm:w-5 sm:h-5",
                    children: (0, s.jsx)("g", {
                      children: (0, s.jsxs)("g", {
                        children: [
                          (0, s.jsx)("path", {
                            d: "M806.582,235.309L766.137,87.125l-137.434,37.51L571.451,9.072L114.798,235.309H0v725.105h907.137V764.973h62.35v-337.53 h-62.352V235.309H806.582z M718.441,170.63l17.654,64.68h-52.561h-75.887h-126.19l111.159-30.339l66.848-18.245L718.441,170.63z M839.135,892.414H68V522.062v-129.13v-10.233v-69.787v-9.602h35.181h27.538h101.592h409.025h75.889h37.43h35.242h35.244h13.994 v51.272v72.86h-15.357h-35.244h-87.85H547.508h-55.217v27.356v75.888v8.758v35.244v35.244v155.039h346.846v127.441H839.135z M901.486,696.973h-28.352h-34H560.291V591.375v-35.244v-35.244v-23.889v-1.555h3.139h90.086h129.129h56.492h34h4.445h23.904 V696.973z M540.707,100.191l21.15,42.688l-238.955,65.218L540.707,100.191z",
                          }),
                          (0, s.jsx)("polygon", {
                            points:
                              "614.146,564.57 614.146,576.676 614.146,631.152 680.73,631.152 680.73,564.57 658.498,564.57 ",
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
                (0, s.jsx)("div", {
                  children: (0, s.jsx)("div", {
                    className:
                      "text-xl sm:text-2xl font-bold text-white font-paul-grotesk",
                    children: "Wallet Balance",
                  }),
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className:
                "max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 space-y-2 sm:space-y-3",
              children: [
                t || c
                  ? a.length > 0
                    ? a.map((e, a) => o(e, a))
                    : !c &&
                      (0, s.jsx)("div", {
                        className: "flex items-center justify-center py-4",
                        children: (0, s.jsx)("span", {
                          className: "text-gray-400 text-sm font-paul-grotesk",
                          children: "No tokens found",
                        }),
                      })
                  : Array.from({ length: 3 }).map((e, a) => o({}, a)),
                c && Array.from({ length: 3 }).map((e, a) => o({}, a)),
              ],
            }),
          ],
        });
      }
    },
    47790: () => {},
    67537: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => o });
      var s = t(95155),
        l = t(39881);
      let n = () =>
          (0, s.jsxs)("div", {
            className:
              "flex items-start space-x-3 border-2 border-[#130f0f] border-glow-hover-subtle py-3 px-4 rounded-xl",
            children: [
              (0, s.jsx)("div", {
                className:
                  "w-4 h-4 sm:w-5 sm:h-5 bg-orange-500/20 rounded mt-1 flex-shrink-0 animate-pulse",
              }),
              (0, s.jsxs)("div", {
                className: "flex-1 min-w-0",
                children: [
                  (0, s.jsx)("div", {
                    className:
                      "w-24 h-4 bg-orange-500/20 rounded-lg animate-pulse mb-2",
                  }),
                  (0, s.jsx)("div", {
                    className:
                      "w-16 h-3 bg-orange-500/20 rounded-lg animate-pulse",
                  }),
                ],
              }),
              (0, s.jsx)("div", {
                className:
                  "w-8 h-3 bg-orange-500/20 rounded-lg animate-pulse flex-shrink-0 mt-0.5",
              }),
            ],
          }),
        r = () =>
          (0, s.jsxs)("div", {
            className:
              "flex items-start space-x-3 border-2 border-[#130f0f] border-glow-hover-subtle py-3 px-4 rounded-xl",
            children: [
              (0, s.jsx)("div", {
                className:
                  "w-4 h-4 sm:w-5 sm:h-5 bg-gray-600 rounded mt-1 flex-shrink-0 flex items-center justify-center",
                children: (0, s.jsx)("span", {
                  className: "text-xs text-gray-400",
                  children: "?",
                }),
              }),
              (0, s.jsxs)("div", {
                className: "flex-1 min-w-0",
                children: [
                  (0, s.jsx)("div", {
                    className: "text-sm sm:text-base font-medium text-gray-500",
                    children: "No activity",
                  }),
                  (0, s.jsx)("div", {
                    className: "text-gray-500 text-xs sm:text-sm",
                    children: "Connect wallet to view",
                  }),
                ],
              }),
              (0, s.jsx)("div", {
                className: "text-gray-500 text-xs sm:text-sm flex-shrink-0",
                children: "--",
              }),
            ],
          }),
        c = () =>
          (0, s.jsxs)("div", {
            className:
              "flex flex-col items-center justify-center py-8 px-4 text-center",
            children: [
              (0, s.jsx)("div", {
                className:
                  "w-12 h-12 bg-gray-700/50 rounded-full flex items-center justify-center mb-4",
                children: (0, s.jsx)("span", {
                  className: "text-2xl text-gray-400",
                  children: "\uD83D\uDCC8",
                }),
              }),
              (0, s.jsx)("h3", {
                className: "text-lg font-medium text-gray-300 mb-2",
                children: "No Recent Activity",
              }),
              (0, s.jsx)("p", {
                className: "text-gray-500 text-sm max-w-xs",
                children:
                  "Start trading or interacting with agents to see your activity here",
              }),
            ],
          });
      function o(e) {
        let { activities: a, isConnected: t = !0, isLoading: o = !1 } = e,
          i = (e, a) =>
            o && t
              ? (0, s.jsx)(n, {}, "loading-".concat(a))
              : t
              ? (0, s.jsxs)(
                  "div",
                  {
                    className:
                      "flex items-start space-x-3 border-2 border-[#130f0f] border-glow-hover-subtle py-3 px-4 rounded-xl",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-1 flex-shrink-0",
                        children: e.icon || (0, s.jsx)(l.A, {}),
                      }),
                      (0, s.jsxs)("div", {
                        className: "flex-1 min-w-0",
                        children: [
                          (0, s.jsx)("div", {
                            className: "text-sm sm:text-base font-medium",
                            children: e.title,
                          }),
                          (0, s.jsx)("div", {
                            className: "text-gray-400 text-xs sm:text-sm",
                            children: e.subtitle,
                          }),
                        ],
                      }),
                      (0, s.jsx)("div", {
                        className:
                          "text-gray-400 text-xs sm:text-sm flex-shrink-0",
                        children: e.timeAgo,
                      }),
                    ],
                  },
                  e.id
                )
              : (0, s.jsx)(r, {}, "disconnected-".concat(a));
        return (0, s.jsx)("div", {
          className: "h-full",
          children: (0, s.jsxs)("div", {
            className: "p-4 sm:p-6",
            children: [
              (0, s.jsx)("h2", {
                className: "text-xl sm:text-2xl font-bold mb-4",
                children: "Recent Activity",
              }),
              (0, s.jsx)("div", {
                className:
                  "max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 space-y-3",
                children:
                  o && t
                    ? Array.from({ length: 3 }).map((e, a) =>
                        (0, s.jsx)(n, {}, "loading-".concat(a))
                      )
                    : t
                    ? t && 0 === a.length
                      ? (0, s.jsx)(c, {})
                      : a.map((e, a) => i(e, a))
                    : Array.from({ length: 3 }).map((e, a) =>
                        (0, s.jsx)(r, {}, "placeholder-".concat(a))
                      ),
              }),
            ],
          }),
        });
      }
    },
    79074: (e, a, t) => {
      "use strict";
      t.d(a, { e: () => h });
      var s = t(12115),
        l = t(40492),
        n = t(2145),
        r = t(18224);
      let c = {
          [l.N.ETH_MAINNET]: [
            "0xdAC17F958D2ee523a2206206994597C13D831ec7",
            "0xA0b86a33E6441D2Eb0D8E32B1d68B3Ae5AEc8bb0",
            "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
            "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
            "0x514910771AF9Ca656af840dff83E8264EcF986CA",
            "0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0",
            "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
            "0x6B175474E89094C44Da98b954EedeAC495271d0F",
          ],
          [l.N.ETH_SEPOLIA]: [],
          [l.N.MATIC_MAINNET]: [
            "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
            "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
            "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6",
            "0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063",
          ],
        },
        o = [
          "ETH",
          "MATIC",
          "BNB",
          "AVAX",
          "SOL",
          "USDC",
          "USDT",
          "DAI",
          "BUSD",
          "TUSD",
          "FRAX",
          "BTC",
          "WBTC",
          "WETH",
          "UNI",
          "LINK",
          "AAVE",
          "COMP",
          "CRV",
          "SNX",
          "YFI",
          "SUSHI",
          "SHIB",
          "DOGE",
          "ADA",
          "DOT",
          "ATOM",
          "FTM",
          "NEAR",
        ],
        i = (e) => {
          let a = o.indexOf(e.toUpperCase());
          return -1 === a ? 1e3 : a;
        },
        d = (e) => {
          switch (e) {
            case 1:
            default:
              return l.N.ETH_MAINNET;
            case 0xaa36a7:
              return l.N.ETH_SEPOLIA;
            case 137:
              return l.N.MATIC_MAINNET;
          }
        },
        m = [],
        x = {
          totalTvl: "N/A",
          earningsToday: "N/A",
          activeAgents: 1,
          totalEarnings: "N/A",
          apy: "12.5%",
        };
      function h() {
        let [e, a] = (0, s.useState)(!0),
          [t] = (0, s.useState)(x),
          [o, h] = (0, s.useState)(m),
          {
            tokenBalances: f,
            isLoading: u,
            error: g,
          } = (function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              { includeNativeToken: a = !0, maxTokens: t = 10 } = e,
              { address: o, isConnected: m } = (0, n.F)(),
              x = (0, r.i)(),
              [h, f] = (0, s.useState)([]),
              [u, g] = (0, s.useState)(!1),
              [b, N] = (0, s.useState)(null),
              v = (0, s.useCallback)(async () => {
                if (!o || !m) return void f([]);
                g(!0), N(null);
                try {
                  let e = "CzIWcSc4w0EbTQbsqCtxfArM_7-9JA09";
                  if (!e)
                    throw Error(
                      "Alchemy API key not found. Please add NEXT_PUBLIC_ALCHEMY_API_KEY to your .env file"
                    );
                  let s = d(x),
                    n = new l.m({ apiKey: e, network: s }),
                    r = await n.core.getTokenBalances(o);
                  if (!r.tokenBalances) return void f([]);
                  let c = r.tokenBalances
                    .filter((e) => e.tokenBalance && "0x0" !== e.tokenBalance)
                    .slice(0, t)
                    .map(async (e) => {
                      try {
                        let a = await n.core.getTokenMetadata(
                            e.contractAddress
                          ),
                          t = parseInt(e.tokenBalance || "0", 16),
                          s = a.decimals || 18,
                          l = (t / Math.pow(10, s)).toFixed(6),
                          r = parseFloat(l).toString();
                        return {
                          symbol: a.symbol || "UNKNOWN",
                          balance: r,
                          iconName: a.symbol || "UNKNOWN",
                          address: e.contractAddress,
                          decimals: a.decimals || 18,
                          name: a.name || "Unknown Token",
                          logo: a.logo || void 0,
                          usdValue: void 0,
                        };
                      } catch (a) {
                        return (
                          console.warn(
                            "Failed to get metadata for token ".concat(
                              e.contractAddress,
                              ":"
                            ),
                            a
                          ),
                          null
                        );
                      }
                    });
                  if (a)
                    try {
                      let e = await n.core.getBalance(o),
                        a = 137 === x ? "MATIC" : "ETH",
                        t = (parseInt(e.toString()) / 1e18).toFixed(6),
                        s = parseFloat(t).toString();
                      parseFloat(s) > 0 &&
                        c.unshift(
                          Promise.resolve({
                            symbol: a,
                            balance: s,
                            iconName: a,
                            address:
                              "0x0000000000000000000000000000000000000000",
                            decimals: 18,
                            name: 137 === x ? "Matic" : "Ethereum",
                            usdValue: void 0,
                          })
                        );
                    } catch (e) {
                      console.warn("Failed to get native token balance:", e);
                    }
                  let m = (await Promise.all(c))
                    .filter((e) => null !== e)
                    .filter((e) => parseFloat(e.balance) > 0)
                    .sort((e, a) => {
                      let t = i(e.symbol),
                        s = i(a.symbol);
                      return t !== s
                        ? t - s
                        : parseFloat(a.balance) - parseFloat(e.balance);
                    })
                    .slice(0, t);
                  f(m);
                } catch (e) {
                  console.error("Error fetching token balances:", e),
                    N(
                      e instanceof Error
                        ? e.message
                        : "Failed to fetch token balances"
                    ),
                    f([]);
                } finally {
                  g(!1);
                }
              }, [o, m, x, a, t]),
              p = (0, s.useCallback)(async () => {
                if (!o || !m) return void f([]);
                g(!0), N(null);
                try {
                  let e = "CzIWcSc4w0EbTQbsqCtxfArM_7-9JA09";
                  if (!e) throw Error("Alchemy API key not found");
                  let s = d(x),
                    n = new l.m({ apiKey: e, network: s }),
                    r = c[s] || [],
                    m = await n.core.getTokenBalances(o, r);
                  if (!m.tokenBalances) return void f([]);
                  let h = m.tokenBalances
                    .filter((e) => e.tokenBalance && "0x0" !== e.tokenBalance)
                    .map(async (e) => {
                      try {
                        let a = await n.core.getTokenMetadata(
                            e.contractAddress
                          ),
                          t = parseInt(e.tokenBalance || "0", 16),
                          s = a.decimals || 18,
                          l = (t / Math.pow(10, s)).toFixed(6),
                          r = parseFloat(l).toString();
                        return {
                          symbol: a.symbol || "UNKNOWN",
                          balance: r,
                          iconName: a.symbol || "UNKNOWN",
                          address: e.contractAddress,
                          decimals: a.decimals || 18,
                          name: a.name || "Unknown Token",
                          logo: a.logo || void 0,
                          usdValue: void 0,
                        };
                      } catch (a) {
                        return (
                          console.warn(
                            "Failed to get metadata for token ".concat(
                              e.contractAddress,
                              ":"
                            ),
                            a
                          ),
                          null
                        );
                      }
                    });
                  if (a)
                    try {
                      let e = await n.core.getBalance(o),
                        a = 137 === x ? "MATIC" : "ETH",
                        t = (parseInt(e.toString()) / 1e18).toFixed(6),
                        s = parseFloat(t).toString();
                      parseFloat(s) > 0 &&
                        h.unshift(
                          Promise.resolve({
                            symbol: a,
                            balance: s,
                            iconName: a,
                            address:
                              "0x0000000000000000000000000000000000000000",
                            decimals: 18,
                            name: 137 === x ? "Matic" : "Ethereum",
                            usdValue: void 0,
                          })
                        );
                    } catch (e) {
                      console.warn("Failed to get native token balance:", e);
                    }
                  let u = (await Promise.all(h))
                    .filter((e) => null !== e)
                    .filter((e) => parseFloat(e.balance) > 0)
                    .sort((e, a) => {
                      let t = i(e.symbol),
                        s = i(a.symbol);
                      return t !== s
                        ? t - s
                        : parseFloat(a.balance) - parseFloat(e.balance);
                    })
                    .slice(0, t);
                  f(u);
                } catch (e) {
                  console.error("Error fetching popular token balances:", e),
                    N(
                      e instanceof Error
                        ? e.message
                        : "Failed to fetch token balances"
                    ),
                    f([]);
                } finally {
                  g(!1);
                }
              }, [o, m, x, a, t]);
            return (
              (0, s.useEffect)(() => {
                m && o
                  ? v().catch(() => {
                      console.log("Falling back to popular tokens"), p();
                    })
                  : (f([]), N(null));
              }, [o, m, x, v, p]),
              {
                tokenBalances: h,
                isLoading: u,
                error: b,
                refetch: (0, s.useCallback)(() => {
                  v().catch(() => p());
                }, [v, p]),
                chainId: x,
                isConnected: m,
              }
            );
          })({ includeNativeToken: !0, maxTokens: 10 });
        return (
          (0, s.useEffect)(() => {
            let e = setTimeout(() => {
              a(!1);
            }, 1e3);
            return () => clearTimeout(e);
          }, []),
          {
            stats: t,
            tokenBalances: f,
            activities: o,
            isLoading: e || u,
            tokenBalancesError: g,
            refreshData: async () => {
              a(!0), await new Promise((e) => setTimeout(e, 1e3)), a(!1);
            },
            addActivity: (e) => {
              let a = { ...e, id: Date.now().toString() };
              h((e) => [a, ...e.slice(0, 9)]);
            },
          }
        );
      }
    },
  },
]);
