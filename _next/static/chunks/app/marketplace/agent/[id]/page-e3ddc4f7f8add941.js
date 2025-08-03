(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5798],
  {
    47995: (e, s, t) => {
      "use strict";
      t.r(s), t.d(s, { default: () => el });
      var a = t(95155),
        r = t(12115),
        l = t(35695),
        i = t(85055),
        n = t(37929);
      function d(e) {
        let { activeTab: s, onTabChange: t } = e,
          r = [
            { id: "overview", label: "Overview", enabled: !0 },
            { id: "performance", label: "Performance", enabled: !0 },
            { id: "vault", label: "Vault", enabled: !0 },
            { id: "logs", label: "Logs", enabled: !0 },
            { id: "settings", label: "Settings", enabled: !1 },
          ];
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)("div", {
              className: "hidden md:block border-b border-gray-700",
              children: (0, a.jsx)("nav", {
                className: "flex space-x-8",
                children: r.map((e) =>
                  (0, a.jsxs)(
                    "button",
                    {
                      onClick: () => e.enabled && t(e.id),
                      disabled: !e.enabled,
                      className:
                        "py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ".concat(
                          s === e.id
                            ? "border-orange-400 text-orange-400"
                            : e.enabled
                            ? "border-transparent text-gray-400 hover:text-white hover:border-gray-300"
                            : "border-transparent text-gray-600 cursor-not-allowed"
                        ),
                      children: [
                        e.label,
                        "settings" === e.id &&
                          !e.enabled &&
                          (0, a.jsx)("span", {
                            className: "ml-1 text-xs",
                            children: "(Owner Only)",
                          }),
                      ],
                    },
                    e.id
                  )
                ),
              }),
            }),
            (0, a.jsx)("div", {
              className: "md:hidden space-y-2",
              children: r.map((e) =>
                (0, a.jsx)(
                  "button",
                  {
                    onClick: () => e.enabled && t(e.id),
                    disabled: !e.enabled,
                    className:
                      "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ".concat(
                        s === e.id
                          ? "border-orange-400 bg-orange-400/10 text-orange-400"
                          : e.enabled
                          ? "border-[#130f0f] border-glow-hover-subtle text-gray-400 hover:text-white"
                          : "border-gray-700 text-gray-600 cursor-not-allowed bg-gray-900/50"
                      ),
                    children: (0, a.jsxs)("div", {
                      className: "flex items-center justify-between",
                      children: [
                        (0, a.jsxs)("span", {
                          className: "font-medium",
                          children: [
                            e.label,
                            "settings" === e.id &&
                              !e.enabled &&
                              (0, a.jsx)("span", {
                                className: "ml-2 text-xs",
                                children: "(Owner Only)",
                              }),
                          ],
                        }),
                        s === e.id &&
                          (0, a.jsx)("div", {
                            className: "w-2 h-2 rounded-full bg-orange-400",
                          }),
                      ],
                    }),
                  },
                  e.id
                )
              ),
            }),
          ],
        });
      }
      var c = t(57434);
      function o(e) {
        let { agent: s } = e,
          t =
            s.strategyDescription ||
            "\n    ## Strategy Summary\n    \n    Scans Uniswap v3 vs Sushi for ≥0.3% spreads, rebalances hourly to maximize yield efficiency.\n    \n    ### Key Features:\n    - **Automated Arbitrage**: Continuously monitors price differences across DEXs\n    - **Risk Management**: Built-in slippage protection and position sizing\n    - **Gas Optimization**: Batches transactions during low-fee periods\n    - **Rebalancing**: Hourly rebalancing to maintain optimal portfolio allocation\n    \n    ### Target Returns:\n    - Expected APY: 12-18%\n    - Maximum Drawdown: 5%\n    - Sharpe Ratio Target: >1.5\n    \n    This strategy has been backtested over 12 months with consistent performance across various market conditions.\n  ";
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center gap-3 mb-4",
              children: [
                (0, a.jsx)(c.A, { className: "w-5 h-5 text-orange-400" }),
                (0, a.jsx)("h2", {
                  className: "text-xl font-bold font-corporate text-white",
                  children: "Strategy Summary",
                }),
              ],
            }),
            (0, a.jsx)("div", {
              className: "prose prose-invert max-w-none",
              children: (0, a.jsx)("div", {
                className: "text-gray-300 leading-relaxed font-corporate",
                children: t.split("\n").map((e, s) => {
                  if (e.startsWith("## "))
                    return (0, a.jsx)(
                      "h3",
                      {
                        className: "text-lg font-semibold text-white mt-4 mb-2",
                        children: e.replace("## ", ""),
                      },
                      s
                    );
                  if (e.startsWith("### "))
                    return (0, a.jsx)(
                      "h4",
                      {
                        className:
                          "text-base font-medium text-orange-400 mt-3 mb-2",
                        children: e.replace("### ", ""),
                      },
                      s
                    );
                  if (e.includes("**")) {
                    let t = e.split("**");
                    return (0, a.jsx)(
                      "p",
                      {
                        className: "mb-2",
                        children: t.map((e, s) =>
                          s % 2 == 1
                            ? (0, a.jsx)(
                                "strong",
                                {
                                  className: "text-white font-semibold",
                                  children: e,
                                },
                                s
                              )
                            : e
                        ),
                      },
                      s
                    );
                  }
                  return e.trim().startsWith("- ")
                    ? (0, a.jsxs)(
                        "div",
                        {
                          className: "flex items-start gap-2 mb-1 ml-4",
                          children: [
                            (0, a.jsx)("div", {
                              className:
                                "w-1.5 h-1.5 bg-orange-400 rounded-full mt-2 flex-shrink-0",
                            }),
                            (0, a.jsx)("span", {
                              children: e.trim().replace("- ", ""),
                            }),
                          ],
                        },
                        s
                      )
                    : e.trim()
                    ? (0, a.jsx)(
                        "p",
                        { className: "mb-2", children: e.trim() },
                        s
                      )
                    : (0, a.jsx)("br", {}, s);
                }),
              }),
            }),
            (0, a.jsx)("div", {
              className:
                "flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-700",
              children: s.tags.map((e, s) =>
                (0, a.jsx)(
                  "span",
                  {
                    className:
                      "px-3 py-1 bg-orange-500/20 text-orange-400 text-sm rounded-full font-medium",
                    children: e,
                  },
                  s
                )
              ),
            }),
          ],
        });
      }
      var x = t(84355);
      function m(e) {
        let { agent: s } = e,
          t = s.protocolAllocations || [
            { name: "Uniswap", percentage: 65, color: "#e91e63" },
            { name: "Sushi", percentage: 35, color: "#03dac6" },
          ];
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center gap-3 mb-6",
              children: [
                (0, a.jsx)(x.A, { className: "w-5 h-5 text-orange-400" }),
                (0, a.jsx)("h2", {
                  className: "text-xl font-bold font-corporate text-white",
                  children: "Protocol Allocation",
                }),
              ],
            }),
            (0, a.jsx)("div", {
              className: "mb-6",
              children: (0, a.jsx)("div", {
                className: "flex rounded-lg overflow-hidden h-4 bg-gray-800",
                children: t.map((e, s) =>
                  (0, a.jsx)(
                    "div",
                    {
                      className:
                        "h-full transition-all duration-500 ease-in-out",
                      style: {
                        width: "".concat(e.percentage, "%"),
                        backgroundColor: e.color,
                      },
                    },
                    s
                  )
                ),
              }),
            }),
            (0, a.jsx)("div", {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
              children: t.map((e, s) =>
                (0, a.jsxs)(
                  "div",
                  {
                    className: "flex items-center gap-3",
                    children: [
                      (0, a.jsx)("div", {
                        className: "w-4 h-4 rounded-sm",
                        style: { backgroundColor: e.color },
                      }),
                      (0, a.jsx)("div", {
                        className: "flex-1",
                        children: (0, a.jsxs)("div", {
                          className: "flex items-center justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "font-medium text-white",
                              children: e.name,
                            }),
                            (0, a.jsxs)("span", {
                              className: "font-bold text-white",
                              children: [e.percentage, "%"],
                            }),
                          ],
                        }),
                      }),
                    ],
                  },
                  s
                )
              ),
            }),
            (0, a.jsx)("div", {
              className: "mt-6 pt-4 border-t border-gray-700",
              children: (0, a.jsxs)("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm",
                children: [
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)("div", {
                        className: "text-gray-400",
                        children: "Rebalance Frequency",
                      }),
                      (0, a.jsx)("div", {
                        className: "text-white font-medium",
                        children: "Hourly",
                      }),
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)("div", {
                        className: "text-gray-400",
                        children: "Last Rebalance",
                      }),
                      (0, a.jsx)("div", {
                        className: "text-white font-medium",
                        children: "2 mins ago",
                      }),
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)("div", {
                        className: "text-gray-400",
                        children: "Min Spread",
                      }),
                      (0, a.jsx)("div", {
                        className: "text-white font-medium",
                        children: "0.3%",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var h = t(33109),
        g = t(68500),
        b = t(79397),
        p = t(33786);
      function u(e) {
        let { agent: s } = e,
          t = s.recentTrades || [
            {
              id: "1",
              txHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
              pair: "ETH/USDC",
              profit: "+$127.34",
              gas: "$12.45",
              timestamp: "2 mins ago",
              type: "arbitrage",
            },
            {
              id: "2",
              txHash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234",
              pair: "WBTC/ETH",
              profit: "+$89.21",
              gas: "$18.32",
              timestamp: "5 mins ago",
              type: "buy",
            },
            {
              id: "3",
              txHash: "0x3c4d5e6f7890abcdef1234567890abcdef123456",
              pair: "UNI/ETH",
              profit: "-$23.45",
              gas: "$9.87",
              timestamp: "12 mins ago",
              type: "sell",
            },
            {
              id: "4",
              txHash: "0x4d5e6f7890abcdef1234567890abcdef12345678",
              pair: "LINK/USDC",
              profit: "+$156.78",
              gas: "$15.23",
              timestamp: "18 mins ago",
              type: "arbitrage",
            },
            {
              id: "5",
              txHash: "0x5e6f7890abcdef1234567890abcdef123456789a",
              pair: "AAVE/ETH",
              profit: "+$45.67",
              gas: "$11.34",
              timestamp: "25 mins ago",
              type: "buy",
            },
          ],
          r = (e) => "".concat(e.slice(0, 6), "...").concat(e.slice(-4)),
          l = (e) =>
            e.startsWith("+")
              ? "text-green-400"
              : e.startsWith("-")
              ? "text-red-400"
              : "text-gray-400",
          i = (e) =>
            e.startsWith("+")
              ? (0, a.jsx)(h.A, { className: "w-3 h-3" })
              : e.startsWith("-")
              ? (0, a.jsx)(g.A, { className: "w-3 h-3" })
              : null,
          n = (e) => {
            switch (e) {
              case "arbitrage":
                return "bg-purple-500/20 text-purple-400";
              case "buy":
                return "bg-green-500/20 text-green-400";
              case "sell":
                return "bg-red-500/20 text-red-400";
              default:
                return "bg-gray-500/20 text-gray-400";
            }
          };
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center justify-between mb-6",
              children: [
                (0, a.jsxs)("div", {
                  className: "flex items-center gap-3",
                  children: [
                    (0, a.jsx)(b.A, { className: "w-5 h-5 text-orange-400" }),
                    (0, a.jsx)("h2", {
                      className: "text-xl font-bold font-corporate text-white",
                      children: "Recent Trades",
                    }),
                  ],
                }),
                (0, a.jsx)("button", {
                  className:
                    "text-sm text-orange-400 hover:text-orange-300 transition-colors",
                  children: "View All",
                }),
              ],
            }),
            (0, a.jsx)("div", {
              className: "hidden md:block overflow-x-auto",
              children: (0, a.jsxs)("table", {
                className: "w-full",
                children: [
                  (0, a.jsx)("thead", {
                    children: (0, a.jsxs)("tr", {
                      className: "border-b border-gray-700",
                      children: [
                        (0, a.jsx)("th", {
                          className:
                            "text-left py-3 text-sm font-medium text-gray-400",
                          children: "Tx Hash",
                        }),
                        (0, a.jsx)("th", {
                          className:
                            "text-left py-3 text-sm font-medium text-gray-400",
                          children: "Pair",
                        }),
                        (0, a.jsx)("th", {
                          className:
                            "text-left py-3 text-sm font-medium text-gray-400",
                          children: "Type",
                        }),
                        (0, a.jsx)("th", {
                          className:
                            "text-left py-3 text-sm font-medium text-gray-400",
                          children: "Profit",
                        }),
                        (0, a.jsx)("th", {
                          className:
                            "text-left py-3 text-sm font-medium text-gray-400",
                          children: "Gas",
                        }),
                        (0, a.jsx)("th", {
                          className:
                            "text-left py-3 text-sm font-medium text-gray-400",
                          children: "Time",
                        }),
                        (0, a.jsx)("th", {
                          className:
                            "text-right py-3 text-sm font-medium text-gray-400",
                          children: "Action",
                        }),
                      ],
                    }),
                  }),
                  (0, a.jsx)("tbody", {
                    children: t.map((e) =>
                      (0, a.jsxs)(
                        "tr",
                        {
                          className:
                            "border-b border-gray-800 hover:bg-gray-900/50 transition-colors",
                          children: [
                            (0, a.jsx)("td", {
                              className: "py-4",
                              children: (0, a.jsx)("span", {
                                className: "font-mono text-sm text-gray-300",
                                children: r(e.txHash),
                              }),
                            }),
                            (0, a.jsx)("td", {
                              className: "py-4",
                              children: (0, a.jsx)("span", {
                                className: "font-medium text-white",
                                children: e.pair,
                              }),
                            }),
                            (0, a.jsx)("td", {
                              className: "py-4",
                              children: (0, a.jsx)("span", {
                                className:
                                  "px-2 py-1 rounded-full text-xs font-medium capitalize ".concat(
                                    n(e.type)
                                  ),
                                children: e.type,
                              }),
                            }),
                            (0, a.jsx)("td", {
                              className: "py-4",
                              children: (0, a.jsxs)("div", {
                                className:
                                  "flex items-center gap-1 font-medium ".concat(
                                    l(e.profit)
                                  ),
                                children: [
                                  i(e.profit),
                                  (0, a.jsx)("span", { children: e.profit }),
                                ],
                              }),
                            }),
                            (0, a.jsx)("td", {
                              className: "py-4",
                              children: (0, a.jsx)("span", {
                                className: "text-gray-400",
                                children: e.gas,
                              }),
                            }),
                            (0, a.jsx)("td", {
                              className: "py-4",
                              children: (0, a.jsx)("span", {
                                className: "text-sm text-gray-400",
                                children: e.timestamp,
                              }),
                            }),
                            (0, a.jsx)("td", {
                              className: "py-4 text-right",
                              children: (0, a.jsx)("button", {
                                className:
                                  "text-gray-400 hover:text-orange-400 transition-colors",
                                children: (0, a.jsx)(p.A, {
                                  className: "w-4 h-4",
                                }),
                              }),
                            }),
                          ],
                        },
                        e.id
                      )
                    ),
                  }),
                ],
              }),
            }),
            (0, a.jsx)("div", {
              className: "md:hidden space-y-4",
              children: t.map((e) =>
                (0, a.jsxs)(
                  "div",
                  {
                    className:
                      "border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors",
                    children: [
                      (0, a.jsxs)("div", {
                        className: "flex items-center justify-between mb-2",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, a.jsx)("span", {
                                className: "font-medium text-white",
                                children: e.pair,
                              }),
                              (0, a.jsx)("span", {
                                className:
                                  "px-2 py-1 rounded-full text-xs font-medium capitalize ".concat(
                                    n(e.type)
                                  ),
                                children: e.type,
                              }),
                            ],
                          }),
                          (0, a.jsx)("button", {
                            className:
                              "text-gray-400 hover:text-orange-400 transition-colors",
                            children: (0, a.jsx)(p.A, { className: "w-4 h-4" }),
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className: "grid grid-cols-2 gap-4 text-sm",
                        children: [
                          (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("div", {
                                className: "text-gray-400",
                                children: "Profit",
                              }),
                              (0, a.jsxs)("div", {
                                className:
                                  "flex items-center gap-1 font-medium ".concat(
                                    l(e.profit)
                                  ),
                                children: [
                                  i(e.profit),
                                  (0, a.jsx)("span", { children: e.profit }),
                                ],
                              }),
                            ],
                          }),
                          (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("div", {
                                className: "text-gray-400",
                                children: "Gas",
                              }),
                              (0, a.jsx)("div", {
                                className: "text-white",
                                children: e.gas,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className:
                          "flex items-center justify-between mt-2 pt-2 border-t border-gray-800",
                        children: [
                          (0, a.jsx)("span", {
                            className: "font-mono text-xs text-gray-400",
                            children: r(e.txHash),
                          }),
                          (0, a.jsx)("span", {
                            className: "text-xs text-gray-400",
                            children: e.timestamp,
                          }),
                        ],
                      }),
                    ],
                  },
                  e.id
                )
              ),
            }),
          ],
        });
      }
      var j = t(39785),
        f = t(84616),
        y = t(87712),
        N = t(18648);
      function v(e) {
        let {} = e,
          s = () => {
            console.log("Deposit clicked");
          },
          t = () => {
            console.log("Withdraw clicked");
          };
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center gap-3 mb-6",
              children: [
                (0, a.jsx)(j.A, { className: "w-5 h-5 text-orange-400" }),
                (0, a.jsx)("h2", {
                  className: "text-xl font-bold font-corporate text-white",
                  children: "Quick Actions",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "space-y-4",
              children: [
                (0, a.jsxs)("button", {
                  onClick: s,
                  className:
                    "w-full flex items-center justify-center gap-3 px-6 py-4  text-white font-medium border border-orange-700 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:border-orange-500 shadow-[0_0_30px_rgba(242,147,84,0.6)] hover:shadow-[0_7px_30px_rgba(246,112,20,0.6)]",
                  children: [
                    (0, a.jsx)(f.A, { className: "w-5 h-5" }),
                    (0, a.jsx)("span", { children: "Deposit" }),
                  ],
                }),
                (0, a.jsxs)("button", {
                  onClick: t,
                  className:
                    "w-full flex items-center justify-center gap-3 px-6 py-4 bg-gray-800 text-white font-medium border border-gray-600 rounded-xl transition-all duration-300 hover:bg-gray-700 hover:border-gray-500 hover:scale-105",
                  children: [
                    (0, a.jsx)(y.A, { className: "w-5 h-5" }),
                    (0, a.jsx)("span", { children: "Withdraw" }),
                  ],
                }),
                (0, a.jsxs)("button", {
                  onClick: () => {
                    console.log("Delegate votes");
                  },
                  className:
                    "w-full flex items-center justify-center gap-3 px-6 py-4 bg-purple-800/50 text-purple-300 font-medium border border-purple-600/50 rounded-xl transition-all duration-300 hover:bg-purple-700/50 hover:border-purple-500 hover:scale-105 hover:text-purple-200",
                  children: [
                    (0, a.jsx)(N.A, { className: "w-5 h-5" }),
                    (0, a.jsx)("span", { children: "Delegate Votes" }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "mt-6 pt-6 border-t border-gray-700",
              children: [
                (0, a.jsx)("div", {
                  className: "text-sm text-gray-400 mb-3",
                  children: "Your Position",
                }),
                (0, a.jsxs)("div", {
                  className: "space-y-3",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, a.jsx)("span", {
                          className: "text-gray-400",
                          children: "Deposited",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-white font-medium",
                          children: "$0.00",
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, a.jsx)("span", {
                          className: "text-gray-400",
                          children: "Share",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-white font-medium",
                          children: "0.00%",
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, a.jsx)("span", {
                          className: "text-gray-400",
                          children: "Claimable Rewards",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-green-400 font-medium",
                          children: "$0.00",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "mt-4 grid grid-cols-2 gap-3",
              children: [
                (0, a.jsx)("button", {
                  className:
                    "px-4 py-2 text-sm bg-green-600/20 text-green-400 border border-green-600/50 rounded-lg hover:bg-green-600/30 transition-colors",
                  children: "Claim Rewards",
                }),
                (0, a.jsx)("button", {
                  className:
                    "px-4 py-2 text-sm bg-gray-800 text-gray-400 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors",
                  children: "Compound",
                }),
              ],
            }),
            (0, a.jsx)("div", {
              className:
                "md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-gray-700 p-4 z-40",
              children: (0, a.jsxs)("div", {
                className: "grid grid-cols-2 gap-3",
                children: [
                  (0, a.jsxs)("button", {
                    onClick: s,
                    className:
                      "flex items-center justify-center gap-2 px-4 py-3  text-white font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(242,147,84,0.4)]",
                    children: [
                      (0, a.jsx)(f.A, { className: "w-4 h-4" }),
                      (0, a.jsx)("span", { children: "Deposit" }),
                    ],
                  }),
                  (0, a.jsxs)("button", {
                    onClick: t,
                    className:
                      "flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 text-white font-medium border border-gray-600 rounded-xl transition-all duration-300 hover:bg-gray-700",
                    children: [
                      (0, a.jsx)(y.A, { className: "w-4 h-4" }),
                      (0, a.jsx)("span", { children: "Withdraw" }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var w = t(40646),
        A = t(1243),
        k = t(75525);
      function R(e) {
        var s;
        let { agent: t } = e,
          r = t.maxDrawdownPercent || 5.2,
          l = t.var95 || 3.8,
          i = t.audit || {
            auditor: "CertiK",
            date: "2024-01-15",
            report: "https://certik.com/reports/agent-01",
            score: 92,
          };
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center gap-3 mb-6",
              children: [
                (0, a.jsx)(k.A, { className: "w-5 h-5 text-orange-400" }),
                (0, a.jsx)("h2", {
                  className: "text-xl font-bold font-corporate text-white",
                  children: "Risk Panel",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "mb-6",
              children: [
                (0, a.jsx)("div", {
                  className: "text-sm text-gray-400 mb-2",
                  children: "Risk Level",
                }),
                (0, a.jsxs)("div", {
                  className:
                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 font-medium capitalize ".concat(
                      ((e) => {
                        switch (e) {
                          case "low":
                            return "text-green-400 bg-green-400/10 border-green-400/20";
                          case "medium":
                            return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
                          case "high":
                            return "text-red-400 bg-red-400/10 border-red-400/20";
                          default:
                            return "text-gray-400 bg-gray-400/10 border-gray-400/20";
                        }
                      })(t.riskLevel)
                    ),
                  children: [
                    (0, a.jsx)(k.A, { className: "w-4 h-4" }),
                    (0, a.jsxs)("span", { children: [t.riskLevel, " Risk"] }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "space-y-4 mb-6",
              children: [
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex justify-between items-center mb-2",
                      children: [
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Max Drawdown",
                        }),
                        (0, a.jsxs)("span", {
                          className: "text-red-400 font-medium",
                          children: [r.toFixed(1), "%"],
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "w-full bg-gray-800 rounded-full h-2",
                      children: (0, a.jsx)("div", {
                        className:
                          "bg-red-400 h-2 rounded-full transition-all duration-500",
                        style: { width: "".concat(Math.min(2 * r, 100), "%") },
                      }),
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex justify-between items-center mb-2",
                      children: [
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "VaR (95%)",
                        }),
                        (0, a.jsxs)("span", {
                          className: "text-orange-400 font-medium",
                          children: [l.toFixed(1), "%"],
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "w-full bg-gray-800 rounded-full h-2",
                      children: (0, a.jsx)("div", {
                        className:
                          "bg-orange-400 h-2 rounded-full transition-all duration-500",
                        style: {
                          width: "".concat(Math.min(2.5 * l, 100), "%"),
                        },
                      }),
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex justify-between items-center mb-2",
                      children: [
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Sharpe Ratio",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-green-400 font-medium",
                          children: t.sharpeRatio.toFixed(1),
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "w-full bg-gray-800 rounded-full h-2",
                      children: (0, a.jsx)("div", {
                        className:
                          "bg-green-400 h-2 rounded-full transition-all duration-500",
                        style: {
                          width: "".concat(
                            Math.min(40 * t.sharpeRatio, 100),
                            "%"
                          ),
                        },
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "border-t border-gray-700 pt-6",
              children: [
                (0, a.jsx)("div", {
                  className: "text-sm text-gray-400 mb-3",
                  children: "Security Audit",
                }),
                (0, a.jsxs)("div", {
                  className: "flex items-center justify-between mb-3",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        i.score >= 80
                          ? (0, a.jsx)(w.A, {
                              className: "w-4 h-4 text-green-400",
                            })
                          : (0, a.jsx)(A.A, {
                              className: "w-4 h-4 text-yellow-400",
                            }),
                        (0, a.jsx)("span", {
                          className: "font-medium text-white",
                          children: i.auditor,
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: "font-bold ".concat(
                        (s = i.score) >= 90
                          ? "text-green-400"
                          : s >= 80
                          ? "text-yellow-400"
                          : s >= 70
                          ? "text-orange-400"
                          : "text-red-400"
                      ),
                      children: [i.score, "/100"],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "flex items-center justify-between text-sm mb-4",
                  children: [
                    (0, a.jsx)("span", {
                      className: "text-gray-400",
                      children: "Audit Date",
                    }),
                    (0, a.jsx)("span", {
                      className: "text-gray-300",
                      children: new Date(i.date).toLocaleDateString(),
                    }),
                  ],
                }),
                (0, a.jsxs)("button", {
                  onClick: () => window.open(i.report, "_blank"),
                  className:
                    "w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600/20 text-blue-400 border border-blue-600/50 rounded-xl hover:bg-blue-600/30 hover:border-blue-500 transition-all duration-300",
                  children: [
                    (0, a.jsx)("span", { children: "View Audit Report" }),
                    (0, a.jsx)(p.A, { className: "w-4 h-4" }),
                  ],
                }),
              ],
            }),
            (0, a.jsx)("div", {
              className:
                "mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl",
              children: (0, a.jsxs)("div", {
                className: "flex items-start gap-3",
                children: [
                  (0, a.jsx)(A.A, {
                    className: "w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5",
                  }),
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)("div", {
                        className: "text-sm font-medium text-yellow-400 mb-1",
                        children: "Risk Warning",
                      }),
                      (0, a.jsx)("div", {
                        className: "text-xs text-gray-300 leading-relaxed",
                        children:
                          "All trading involves risk. Past performance does not guarantee future results. Only invest what you can afford to lose.",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var D = t(71007),
        C = t(18175),
        S = t(59099),
        T = t(71366);
      function L(e) {
        let { agent: s } = e,
          t = s.creator || {
            name: "AlgoTrader Pro",
            avatar: "/avatars/creator-1.png",
            totalAgents: 5,
            followers: 1247,
            verified: !0,
            socialLinks: {
              twitter: "https://twitter.com/algotraderpro",
              github: "https://github.com/algotraderpro",
              discord: "https://discord.gg/algotraderpro",
            },
          },
          r = (e) => {
            window.open(e, "_blank");
          };
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center gap-3 mb-6",
              children: [
                (0, a.jsx)(D.A, { className: "w-5 h-5 text-orange-400" }),
                (0, a.jsx)("h2", {
                  className: "text-xl font-bold font-corporate text-white",
                  children: "Agent Creator",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "flex items-center gap-4 mb-6",
              children: [
                (0, a.jsxs)("div", {
                  className: "relative",
                  children: [
                    (0, a.jsx)("div", {
                      className:
                        "w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center",
                      children: (0, a.jsx)("span", {
                        className: "text-white font-bold text-xl",
                        children: t.name.charAt(0),
                      }),
                    }),
                    t.verified &&
                      (0, a.jsx)("div", {
                        className:
                          "absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center",
                        children: (0, a.jsx)(w.A, {
                          className: "w-4 h-4 text-white",
                        }),
                      }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "flex-1",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center gap-2 mb-1",
                      children: [
                        (0, a.jsx)("h3", {
                          className: "font-bold text-white",
                          children: t.name,
                        }),
                        t.verified &&
                          (0, a.jsx)(w.A, {
                            className: "w-4 h-4 text-green-400",
                          }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className:
                        "flex items-center gap-4 text-sm text-gray-400",
                      children: [
                        (0, a.jsxs)("span", {
                          children: [t.totalAgents, " agents"],
                        }),
                        (0, a.jsxs)("span", {
                          children: [
                            t.followers.toLocaleString(),
                            " followers",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "flex items-center gap-3 mb-6",
              children: [
                t.socialLinks.twitter &&
                  (0, a.jsx)("button", {
                    onClick: () => r(t.socialLinks.twitter),
                    className:
                      "flex items-center justify-center w-10 h-10 bg-blue-600/20 text-blue-400 rounded-full hover:bg-blue-600/30 transition-colors",
                    children: (0, a.jsx)(C.A, { className: "w-4 h-4" }),
                  }),
                t.socialLinks.github &&
                  (0, a.jsx)("button", {
                    onClick: () => r(t.socialLinks.github),
                    className:
                      "flex items-center justify-center w-10 h-10 bg-gray-600/20 text-gray-400 rounded-full hover:bg-gray-600/30 transition-colors",
                    children: (0, a.jsx)(S.A, { className: "w-4 h-4" }),
                  }),
                t.socialLinks.discord &&
                  (0, a.jsx)("button", {
                    onClick: () => r(t.socialLinks.discord),
                    className:
                      "flex items-center justify-center w-10 h-10 bg-purple-600/20 text-purple-400 rounded-full hover:bg-purple-600/30 transition-colors",
                    children: (0, a.jsx)(T.A, { className: "w-4 h-4" }),
                  }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "grid grid-cols-2 gap-4 mb-6",
              children: [
                (0, a.jsxs)("div", {
                  className: "text-center p-3 bg-gray-800/50 rounded-lg",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-lg font-bold text-white",
                      children: t.totalAgents,
                    }),
                    (0, a.jsx)("div", {
                      className: "text-xs text-gray-400",
                      children: "Total Agents",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "text-center p-3 bg-gray-800/50 rounded-lg",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-lg font-bold text-white",
                      children: t.followers.toLocaleString(),
                    }),
                    (0, a.jsx)("div", {
                      className: "text-xs text-gray-400",
                      children: "Followers",
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "space-y-3",
              children: [
                (0, a.jsxs)("button", {
                  onClick: () => {
                    console.log("View other agents by", t.name);
                  },
                  className:
                    "w-full flex items-center justify-center gap-2 px-4 py-3 bg-orange-600/20 text-orange-400 border border-orange-600/50 rounded-xl hover:bg-orange-600/30 hover:border-orange-500 transition-all duration-300",
                  children: [
                    (0, a.jsx)("span", { children: "View Other Agents" }),
                    (0, a.jsx)(p.A, { className: "w-4 h-4" }),
                  ],
                }),
                (0, a.jsxs)("button", {
                  className:
                    "w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 text-gray-300 border border-gray-600 rounded-xl hover:bg-gray-700 hover:border-gray-500 transition-all duration-300",
                  children: [
                    (0, a.jsx)(D.A, { className: "w-4 h-4" }),
                    (0, a.jsx)("span", { children: "Follow Creator" }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "mt-6 pt-4 border-t border-gray-700",
              children: [
                (0, a.jsx)("div", {
                  className: "text-sm text-gray-400 mb-2",
                  children: "About",
                }),
                (0, a.jsx)("div", {
                  className: "text-sm text-gray-300 leading-relaxed",
                  children:
                    "Experienced algorithmic trader with 8+ years in DeFi. Specializes in arbitrage and yield optimization strategies across multiple DEXs.",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "mt-4 flex flex-wrap gap-2",
              children: [
                (0, a.jsx)("span", {
                  className:
                    "px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full",
                  children: "✓ Verified Creator",
                }),
                (0, a.jsx)("span", {
                  className:
                    "px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full",
                  children: "✓ KYC Verified",
                }),
                (0, a.jsx)("span", {
                  className:
                    "px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full",
                  children: "✓ 2+ Years Active",
                }),
              ],
            }),
          ],
        });
      }
      function M(e) {
        let { agent: s } = e;
        return (0, a.jsxs)("div", {
          className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8",
          children: [
            (0, a.jsxs)("div", {
              className: "lg:col-span-8 space-y-6",
              children: [
                (0, a.jsx)(o, { agent: s }),
                (0, a.jsx)(m, { agent: s }),
                (0, a.jsx)(u, { agent: s }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "lg:col-span-4 space-y-6",
              children: [
                (0, a.jsx)(v, { agent: s }),
                (0, a.jsx)(R, { agent: s }),
                (0, a.jsx)(L, { agent: s }),
              ],
            }),
          ],
        });
      }
      var $ = t(72713),
        H = t(69074);
      function P(e) {
        let { agent: s } = e,
          [t, l] = (0, r.useState)("30d"),
          [i, n] = (0, r.useState)("roi"),
          d = [
            { id: "roi", label: "ROI Chart", icon: h.A },
            { id: "pnl", label: "Daily PnL", icon: $.A },
            { id: "drawdown", label: "Drawdown", icon: b.A },
          ],
          c = {
            totalReturn: "+142.5%",
            annualizedReturn: "+18.2%",
            volatility: "12.4%",
            maxDrawdown: "-5.2%",
            sharpeRatio: s.sharpeRatio.toFixed(1),
            winRate: "68.5%",
            avgWin: "+$157.34",
            avgLoss: "-$89.12",
            totalTrades: 1247,
            profitableTrades: 854,
          };
        return (0, a.jsxs)("div", {
          className: "space-y-6",
          children: [
            (0, a.jsxs)("div", {
              className:
                "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4",
              children: [
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsx)("h2", {
                      className:
                        "text-2xl font-bold text-white font-corporate mb-2",
                      children: "Performance Analytics",
                    }),
                    (0, a.jsx)("p", {
                      className: "text-gray-400",
                      children:
                        "Detailed performance metrics and historical analysis",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, a.jsx)(H.A, { className: "w-4 h-4 text-gray-400" }),
                    (0, a.jsx)("div", {
                      className: "flex bg-gray-800 rounded-lg p-1",
                      children: [
                        { id: "7d", label: "7 Days" },
                        { id: "30d", label: "30 Days" },
                        { id: "90d", label: "3 Months" },
                        { id: "1y", label: "1 Year" },
                        { id: "all", label: "All Time" },
                      ].map((e) =>
                        (0, a.jsx)(
                          "button",
                          {
                            onClick: () => l(e.id),
                            className:
                              "px-3 py-1 text-sm rounded-md transition-colors ".concat(
                                t === e.id
                                  ? "bg-orange-500 text-white"
                                  : "text-gray-400 hover:text-white"
                              ),
                            children: e.label,
                          },
                          e.id
                        )
                      ),
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
              children: [
                (0, a.jsx)("div", {
                  className: "flex items-center gap-4 mb-6",
                  children: d.map((e) => {
                    let s = e.icon;
                    return (0, a.jsxs)(
                      "button",
                      {
                        onClick: () => n(e.id),
                        className:
                          "flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ".concat(
                            i === e.id
                              ? "bg-orange-500/20 text-orange-400 border border-orange-500/50"
                              : "text-gray-400 hover:text-white hover:bg-gray-800"
                          ),
                        children: [
                          (0, a.jsx)(s, { className: "w-4 h-4" }),
                          (0, a.jsx)("span", {
                            className: "text-sm font-medium",
                            children: e.label,
                          }),
                        ],
                      },
                      e.id
                    );
                  }),
                }),
                (0, a.jsx)("div", {
                  className:
                    "h-80 bg-gray-900/50 rounded-lg flex items-center justify-center border border-gray-700",
                  children: (0, a.jsxs)("div", {
                    className: "text-center",
                    children: [
                      (0, a.jsx)($.A, {
                        className: "w-12 h-12 text-gray-600 mx-auto mb-3",
                      }),
                      (0, a.jsx)("div", {
                        className: "text-gray-400 font-medium mb-2",
                        children: "Interactive Chart",
                      }),
                      (0, a.jsxs)("div", {
                        className: "text-sm text-gray-500",
                        children: [
                          "roi" === i && "ROI performance over time",
                          "pnl" === i && "Daily profit & loss histogram",
                          "drawdown" === i && "Maximum drawdown analysis",
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsx)("h3", {
                      className:
                        "text-lg font-bold text-white mb-4 font-corporate",
                      children: "Returns",
                    }),
                    (0, a.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Total Return",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-green-400 font-medium",
                              children: c.totalReturn,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Annualized",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-green-400 font-medium",
                              children: c.annualizedReturn,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Volatility",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-yellow-400 font-medium",
                              children: c.volatility,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsx)("h3", {
                      className:
                        "text-lg font-bold text-white mb-4 font-corporate",
                      children: "Risk Metrics",
                    }),
                    (0, a.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Max Drawdown",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-red-400 font-medium",
                              children: c.maxDrawdown,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Sharpe Ratio",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-blue-400 font-medium",
                              children: c.sharpeRatio,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Win Rate",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-green-400 font-medium",
                              children: c.winRate,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsx)("h3", {
                      className:
                        "text-lg font-bold text-white mb-4 font-corporate",
                      children: "Trading Stats",
                    }),
                    (0, a.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Total Trades",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-white font-medium",
                              children: c.totalTrades.toLocaleString(),
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Profitable",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-green-400 font-medium",
                              children: c.profitableTrades.toLocaleString(),
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "flex justify-between",
                          children: [
                            (0, a.jsx)("span", {
                              className: "text-gray-400",
                              children: "Avg Win",
                            }),
                            (0, a.jsx)("span", {
                              className: "text-green-400 font-medium",
                              children: c.avgWin,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
              children: [
                (0, a.jsx)("h3", {
                  className: "text-lg font-bold text-white mb-4 font-corporate",
                  children: "Monthly Performance",
                }),
                (0, a.jsx)("div", {
                  className: "hidden md:block overflow-x-auto",
                  children: (0, a.jsxs)("table", {
                    className: "w-full",
                    children: [
                      (0, a.jsx)("thead", {
                        children: (0, a.jsxs)("tr", {
                          className: "border-b border-gray-700",
                          children: [
                            (0, a.jsx)("th", {
                              className:
                                "text-left py-3 text-sm font-medium text-gray-400",
                              children: "Month",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-right py-3 text-sm font-medium text-gray-400",
                              children: "Return",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-right py-3 text-sm font-medium text-gray-400",
                              children: "Trades",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-right py-3 text-sm font-medium text-gray-400",
                              children: "Win Rate",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-right py-3 text-sm font-medium text-gray-400",
                              children: "Max DD",
                            }),
                          ],
                        }),
                      }),
                      (0, a.jsx)("tbody", {
                        children: [
                          {
                            month: "Dec 2024",
                            return: "+12.3%",
                            trades: 156,
                            winRate: "71%",
                            maxDD: "-2.1%",
                          },
                          {
                            month: "Nov 2024",
                            return: "+8.7%",
                            trades: 143,
                            winRate: "68%",
                            maxDD: "-3.4%",
                          },
                          {
                            month: "Oct 2024",
                            return: "+15.2%",
                            trades: 167,
                            winRate: "73%",
                            maxDD: "-1.8%",
                          },
                          {
                            month: "Sep 2024",
                            return: "-2.1%",
                            trades: 134,
                            winRate: "62%",
                            maxDD: "-5.2%",
                          },
                          {
                            month: "Aug 2024",
                            return: "+9.8%",
                            trades: 152,
                            winRate: "69%",
                            maxDD: "-2.7%",
                          },
                        ].map((e, s) =>
                          (0, a.jsxs)(
                            "tr",
                            {
                              className:
                                "border-b border-gray-800 hover:bg-gray-900/50",
                              children: [
                                (0, a.jsx)("td", {
                                  className: "py-3 text-white font-medium",
                                  children: e.month,
                                }),
                                (0, a.jsx)("td", {
                                  className:
                                    "py-3 text-right font-medium ".concat(
                                      e.return.startsWith("+")
                                        ? "text-green-400"
                                        : "text-red-400"
                                    ),
                                  children: e.return,
                                }),
                                (0, a.jsx)("td", {
                                  className: "py-3 text-right text-gray-300",
                                  children: e.trades,
                                }),
                                (0, a.jsx)("td", {
                                  className: "py-3 text-right text-gray-300",
                                  children: e.winRate,
                                }),
                                (0, a.jsx)("td", {
                                  className: "py-3 text-right text-red-400",
                                  children: e.maxDD,
                                }),
                              ],
                            },
                            s
                          )
                        ),
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)("div", {
                  className: "md:hidden space-y-4",
                  children: [
                    {
                      month: "Dec 2024",
                      return: "+12.3%",
                      trades: 156,
                      winRate: "71%",
                      maxDD: "-2.1%",
                    },
                    {
                      month: "Nov 2024",
                      return: "+8.7%",
                      trades: 143,
                      winRate: "68%",
                      maxDD: "-3.4%",
                    },
                    {
                      month: "Oct 2024",
                      return: "+15.2%",
                      trades: 167,
                      winRate: "73%",
                      maxDD: "-1.8%",
                    },
                  ].map((e, s) =>
                    (0, a.jsxs)(
                      "div",
                      {
                        className: "border border-gray-700 rounded-lg p-4",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "flex justify-between items-center mb-2",
                            children: [
                              (0, a.jsx)("span", {
                                className: "font-medium text-white",
                                children: e.month,
                              }),
                              (0, a.jsx)("span", {
                                className: "font-medium ".concat(
                                  e.return.startsWith("+")
                                    ? "text-green-400"
                                    : "text-red-400"
                                ),
                                children: e.return,
                              }),
                            ],
                          }),
                          (0, a.jsxs)("div", {
                            className: "grid grid-cols-3 gap-2 text-sm",
                            children: [
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("div", {
                                    className: "text-gray-400",
                                    children: "Trades",
                                  }),
                                  (0, a.jsx)("div", {
                                    className: "text-white",
                                    children: e.trades,
                                  }),
                                ],
                              }),
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("div", {
                                    className: "text-gray-400",
                                    children: "Win Rate",
                                  }),
                                  (0, a.jsx)("div", {
                                    className: "text-white",
                                    children: e.winRate,
                                  }),
                                ],
                              }),
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("div", {
                                    className: "text-gray-400",
                                    children: "Max DD",
                                  }),
                                  (0, a.jsx)("div", {
                                    className: "text-red-400",
                                    children: e.maxDD,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      s
                    )
                  ),
                }),
              ],
            }),
          ],
        });
      }
      var z = t(10238);
      function E(e) {
        let {} = e,
          s = "$89.34",
          t = [
            {
              date: "2024-12-15",
              amount: "$1,000.00",
              type: "deposit",
              txHash: "0x1234...5678",
            },
            {
              date: "2024-12-10",
              amount: "$2,500.00",
              type: "deposit",
              txHash: "0x2345...6789",
            },
            {
              date: "2024-12-05",
              amount: "$1,734.56",
              type: "deposit",
              txHash: "0x3456...789a",
            },
            {
              date: "2024-12-01",
              amount: "$150.00",
              type: "withdrawal",
              txHash: "0x4567...89ab",
            },
          ],
          r = (e) => {
            console.log("".concat(e, " action triggered"));
          };
        return (0, a.jsxs)("div", {
          className: "space-y-6",
          children: [
            (0, a.jsxs)("div", {
              children: [
                (0, a.jsx)("h2", {
                  className:
                    "text-2xl font-bold text-white font-corporate mb-2",
                  children: "Your Vault Position",
                }),
                (0, a.jsx)("p", {
                  className: "text-gray-400",
                  children:
                    "Manage your deposits and track earnings in this agent",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center gap-3 mb-2",
                      children: [
                        (0, a.jsx)(j.A, { className: "w-5 h-5 text-blue-400" }),
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Total Deposited",
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: "$5,234.56",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center gap-3 mb-2",
                      children: [
                        (0, a.jsx)(h.A, {
                          className: "w-5 h-5 text-green-400",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Current Value",
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: "$5,789.23",
                    }),
                    (0, a.jsx)("div", {
                      className: "text-sm text-green-400 mt-1",
                      children: "+$554.67",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center gap-3 mb-2",
                      children: [
                        (0, a.jsx)(z.A, {
                          className: "w-5 h-5 text-purple-400",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Claimable",
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: s,
                    }),
                    (0, a.jsxs)("div", {
                      className: "text-sm text-purple-400 mt-1",
                      children: ["+", "$23.45", " staking"],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center gap-3 mb-2",
                      children: [
                        (0, a.jsx)("span", {
                          className:
                            "w-5 h-5 text-orange-400 font-bold text-lg",
                          children: "%",
                        }),
                        (0, a.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Vault Share",
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: "0.0234%",
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
              children: [
                (0, a.jsx)("h3", {
                  className: "text-lg font-bold text-white mb-4 font-corporate",
                  children: "Quick Actions",
                }),
                (0, a.jsxs)("div", {
                  className:
                    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",
                  children: [
                    (0, a.jsxs)("button", {
                      onClick: () => r("deposit"),
                      className:
                        "flex items-center justify-center gap-3 px-6 py-4  text-white font-medium border border-orange-700 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:border-orange-500 shadow-[0_0_30px_rgba(242,147,84,0.6)] hover:shadow-[0_7px_30px_rgba(246,112,20,0.6)]",
                      children: [
                        (0, a.jsx)(f.A, { className: "w-5 h-5" }),
                        (0, a.jsx)("span", { children: "Deposit" }),
                      ],
                    }),
                    (0, a.jsxs)("button", {
                      onClick: () => r("withdraw"),
                      className:
                        "flex items-center justify-center gap-3 px-6 py-4 bg-gray-800 text-white font-medium border border-gray-600 rounded-xl transition-all duration-300 hover:bg-gray-700 hover:border-gray-500 hover:scale-105",
                      children: [
                        (0, a.jsx)(y.A, { className: "w-5 h-5" }),
                        (0, a.jsx)("span", { children: "Withdraw" }),
                      ],
                    }),
                    (0, a.jsxs)("button", {
                      onClick: () => r("claim"),
                      className:
                        "flex items-center justify-center gap-3 px-6 py-4 bg-purple-600/20 text-purple-400 font-medium border border-purple-600/50 rounded-xl transition-all duration-300 hover:bg-purple-600/30 hover:border-purple-500 hover:scale-105",
                      children: [
                        (0, a.jsx)(z.A, { className: "w-5 h-5" }),
                        (0, a.jsx)("span", { children: "Claim Rewards" }),
                      ],
                    }),
                    (0, a.jsxs)("button", {
                      onClick: () => r("compound"),
                      className:
                        "flex items-center justify-center gap-3 px-6 py-4 bg-green-600/20 text-green-400 font-medium border border-green-600/50 rounded-xl transition-all duration-300 hover:bg-green-600/30 hover:border-green-500 hover:scale-105",
                      children: [
                        (0, a.jsx)(h.A, { className: "w-5 h-5" }),
                        (0, a.jsx)("span", { children: "Compound" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsx)("h3", {
                      className:
                        "text-lg font-bold text-white mb-4 font-corporate",
                      children: "Position Performance",
                    }),
                    (0, a.jsx)("div", {
                      className:
                        "h-64 bg-gray-900/50 rounded-lg flex items-center justify-center border border-gray-700 mb-4",
                      children: (0, a.jsxs)("div", {
                        className: "text-center",
                        children: [
                          (0, a.jsx)(h.A, {
                            className: "w-12 h-12 text-gray-600 mx-auto mb-3",
                          }),
                          (0, a.jsx)("div", {
                            className: "text-gray-400 font-medium mb-2",
                            children: "Performance Chart",
                          }),
                          (0, a.jsx)("div", {
                            className: "text-sm text-gray-500",
                            children: "Your position value over time",
                          }),
                        ],
                      }),
                    }),
                    (0, a.jsxs)("div", {
                      className: "grid grid-cols-2 gap-4",
                      children: [
                        (0, a.jsxs)("div", {
                          children: [
                            (0, a.jsx)("div", {
                              className: "text-sm text-gray-400 mb-1",
                              children: "24h Change",
                            }),
                            (0, a.jsx)("div", {
                              className: "text-green-400 font-medium",
                              children: "+$12.34 (+0.21%)",
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          children: [
                            (0, a.jsx)("div", {
                              className: "text-sm text-gray-400 mb-1",
                              children: "7d Change",
                            }),
                            (0, a.jsx)("div", {
                              className: "text-green-400 font-medium",
                              children: "+$89.45 (+1.57%)",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsx)("h3", {
                      className:
                        "text-lg font-bold text-white mb-4 font-corporate",
                      children: "Rewards Breakdown",
                    }),
                    (0, a.jsxs)("div", {
                      className: "space-y-4",
                      children: [
                        (0, a.jsxs)("div", {
                          className:
                            "flex justify-between items-center p-3 bg-gray-800/50 rounded-lg",
                          children: [
                            (0, a.jsxs)("div", {
                              children: [
                                (0, a.jsx)("div", {
                                  className: "text-white font-medium",
                                  children: "Trading Rewards",
                                }),
                                (0, a.jsx)("div", {
                                  className: "text-sm text-gray-400",
                                  children: "From profitable trades",
                                }),
                              ],
                            }),
                            (0, a.jsx)("div", {
                              className: "text-green-400 font-bold",
                              children: "$65.89",
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "flex justify-between items-center p-3 bg-gray-800/50 rounded-lg",
                          children: [
                            (0, a.jsxs)("div", {
                              children: [
                                (0, a.jsx)("div", {
                                  className: "text-white font-medium",
                                  children: "Staking Rewards",
                                }),
                                (0, a.jsx)("div", {
                                  className: "text-sm text-gray-400",
                                  children: "DATAI token rewards",
                                }),
                              ],
                            }),
                            (0, a.jsx)("div", {
                              className: "text-purple-400 font-bold",
                              children: "$23.45",
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "flex justify-between items-center p-3 bg-gray-800/50 rounded-lg",
                          children: [
                            (0, a.jsxs)("div", {
                              children: [
                                (0, a.jsx)("div", {
                                  className: "text-white font-medium",
                                  children: "Performance Bonus",
                                }),
                                (0, a.jsx)("div", {
                                  className: "text-sm text-gray-400",
                                  children: "Quarterly bonus",
                                }),
                              ],
                            }),
                            (0, a.jsx)("div", {
                              className: "text-blue-400 font-bold",
                              children: "$0.00",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "mt-6 pt-4 border-t border-gray-700",
                      children: (0, a.jsxs)("div", {
                        className: "flex justify-between items-center",
                        children: [
                          (0, a.jsx)("span", {
                            className: "text-gray-400",
                            children: "Total Claimable",
                          }),
                          (0, a.jsx)("span", {
                            className: "text-xl font-bold text-white",
                            children: s,
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
              children: [
                (0, a.jsxs)("div", {
                  className: "flex items-center justify-between mb-6",
                  children: [
                    (0, a.jsx)("h3", {
                      className: "text-lg font-bold text-white font-corporate",
                      children: "Transaction History",
                    }),
                    (0, a.jsx)("button", {
                      className:
                        "text-sm text-orange-400 hover:text-orange-300 transition-colors",
                      children: "View All",
                    }),
                  ],
                }),
                (0, a.jsx)("div", {
                  className: "hidden md:block overflow-x-auto",
                  children: (0, a.jsxs)("table", {
                    className: "w-full",
                    children: [
                      (0, a.jsx)("thead", {
                        children: (0, a.jsxs)("tr", {
                          className: "border-b border-gray-700",
                          children: [
                            (0, a.jsx)("th", {
                              className:
                                "text-left py-3 text-sm font-medium text-gray-400",
                              children: "Date",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-left py-3 text-sm font-medium text-gray-400",
                              children: "Type",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-right py-3 text-sm font-medium text-gray-400",
                              children: "Amount",
                            }),
                            (0, a.jsx)("th", {
                              className:
                                "text-left py-3 text-sm font-medium text-gray-400",
                              children: "Transaction",
                            }),
                          ],
                        }),
                      }),
                      (0, a.jsx)("tbody", {
                        children: t.map((e, s) =>
                          (0, a.jsxs)(
                            "tr",
                            {
                              className:
                                "border-b border-gray-800 hover:bg-gray-900/50",
                              children: [
                                (0, a.jsx)("td", {
                                  className: "py-3 text-gray-300",
                                  children: e.date,
                                }),
                                (0, a.jsx)("td", {
                                  className: "py-3",
                                  children: (0, a.jsx)("span", {
                                    className:
                                      "px-2 py-1 rounded-full text-xs font-medium capitalize ".concat(
                                        "deposit" === e.type
                                          ? "bg-green-500/20 text-green-400"
                                          : "bg-red-500/20 text-red-400"
                                      ),
                                    children: e.type,
                                  }),
                                }),
                                (0, a.jsxs)("td", {
                                  className:
                                    "py-3 text-right font-medium ".concat(
                                      "deposit" === e.type
                                        ? "text-green-400"
                                        : "text-red-400"
                                    ),
                                  children: [
                                    "deposit" === e.type ? "+" : "-",
                                    e.amount,
                                  ],
                                }),
                                (0, a.jsx)("td", {
                                  className: "py-3",
                                  children: (0, a.jsx)("span", {
                                    className:
                                      "font-mono text-sm text-gray-400",
                                    children: e.txHash,
                                  }),
                                }),
                              ],
                            },
                            s
                          )
                        ),
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)("div", {
                  className: "md:hidden space-y-4",
                  children: t.map((e, s) =>
                    (0, a.jsxs)(
                      "div",
                      {
                        className: "border border-gray-700 rounded-lg p-4",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "flex justify-between items-center mb-2",
                            children: [
                              (0, a.jsx)("span", {
                                className:
                                  "px-2 py-1 rounded-full text-xs font-medium capitalize ".concat(
                                    "deposit" === e.type
                                      ? "bg-green-500/20 text-green-400"
                                      : "bg-red-500/20 text-red-400"
                                  ),
                                children: e.type,
                              }),
                              (0, a.jsxs)("span", {
                                className: "font-medium ".concat(
                                  "deposit" === e.type
                                    ? "text-green-400"
                                    : "text-red-400"
                                ),
                                children: [
                                  "deposit" === e.type ? "+" : "-",
                                  e.amount,
                                ],
                              }),
                            ],
                          }),
                          (0, a.jsx)("div", {
                            className: "text-sm text-gray-400 mb-2",
                            children: e.date,
                          }),
                          (0, a.jsx)("div", {
                            className: "font-mono text-xs text-gray-500",
                            children: e.txHash,
                          }),
                        ],
                      },
                      s
                    )
                  ),
                }),
              ],
            }),
          ],
        });
      }
      var W = t(47924),
        F = t(66932),
        V = t(91788),
        Y = t(24357);
      function _(e) {
        let {} = e,
          [s, t] = (0, r.useState)("all"),
          [l, i] = (0, r.useState)(""),
          [n, d] = (0, r.useState)(null),
          o = [
            {
              timestamp: "2024-12-15T14:30:25.123Z",
              type: "trades",
              level: "info",
              message: "Trade executed successfully: ETH/USDC swap",
              txHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
              ipfsHash: "QmX8Y9Z1A2B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S",
              data: {
                pair: "ETH/USDC",
                amount: "1.5 ETH",
                price: "$2,345.67",
                slippage: "0.12%",
                gas: "$12.45",
              },
            },
            {
              timestamp: "2024-12-15T14:25:15.456Z",
              type: "rebalance",
              level: "info",
              message: "Portfolio rebalancing initiated",
              txHash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234",
              ipfsHash: "QmY9Z0A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T",
              data: {
                oldAllocation: { uniswap: "70%", sushi: "30%" },
                newAllocation: { uniswap: "65%", sushi: "35%" },
                reason: "Better yield opportunity detected",
              },
            },
            {
              timestamp: "2024-12-15T14:20:05.789Z",
              type: "system",
              level: "warn",
              message:
                "High gas fees detected, delaying non-urgent transactions",
              data: {
                gasPrice: "45 gwei",
                threshold: "30 gwei",
                delayMinutes: 15,
              },
            },
            {
              timestamp: "2024-12-15T14:15:33.012Z",
              type: "trades",
              level: "info",
              message: "Arbitrage opportunity identified",
              data: {
                pools: ["Uniswap V3", "SushiSwap"],
                spread: "0.45%",
                expectedProfit: "$234.56",
              },
            },
            {
              timestamp: "2024-12-15T14:10:42.345Z",
              type: "error",
              level: "error",
              message: "Transaction failed: Insufficient slippage tolerance",
              data: {
                expectedSlippage: "0.5%",
                actualSlippage: "0.8%",
                retryAttempt: 1,
              },
            },
          ],
          x = o.filter((e) => {
            let t = "all" === s || e.type === s,
              a =
                "" === l ||
                e.message.toLowerCase().includes(l.toLowerCase()) ||
                e.type.toLowerCase().includes(l.toLowerCase());
            return t && a;
          }),
          m = (e) => {
            switch (e) {
              case "error":
                return "text-red-400 bg-red-400/10";
              case "warn":
                return "text-yellow-400 bg-yellow-400/10";
              case "info":
                return "text-blue-400 bg-blue-400/10";
              default:
                return "text-gray-400 bg-gray-400/10";
            }
          },
          h = (e) => {
            switch (e) {
              case "trades":
                return "text-green-400 bg-green-400/10";
              case "rebalance":
                return "text-purple-400 bg-purple-400/10";
              case "error":
                return "text-red-400 bg-red-400/10";
              case "system":
                return "text-blue-400 bg-blue-400/10";
              default:
                return "text-gray-400 bg-gray-400/10";
            }
          },
          g = (e) => new Date(e).toLocaleString(),
          b = (e) => {
            navigator.clipboard.writeText(JSON.stringify(e, null, 2));
          },
          u = (e) => {
            window.open("https://ipfs.io/ipfs/".concat(e), "_blank");
          },
          j = (e) => {
            window.open("https://etherscan.io/tx/".concat(e), "_blank");
          };
        return (0, a.jsxs)("div", {
          className: "space-y-6",
          children: [
            (0, a.jsxs)("div", {
              children: [
                (0, a.jsx)("h2", {
                  className:
                    "text-2xl font-bold text-white font-corporate mb-2",
                  children: "Agent Logs",
                }),
                (0, a.jsx)("p", {
                  className: "text-gray-400",
                  children:
                    "Raw IPFS logs and transaction history for developers",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "flex flex-col lg:flex-row gap-4",
              children: [
                (0, a.jsxs)("div", {
                  className: "flex-1 relative",
                  children: [
                    (0, a.jsx)(W.A, {
                      className:
                        "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400",
                    }),
                    (0, a.jsx)("input", {
                      type: "text",
                      placeholder: "Search logs...",
                      value: l,
                      onChange: (e) => i(e.target.value),
                      className:
                        "w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, a.jsx)(F.A, { className: "w-4 h-4 text-gray-400" }),
                    (0, a.jsx)("select", {
                      value: s,
                      onChange: (e) => t(e.target.value),
                      className:
                        "px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500",
                      children: [
                        { id: "all", label: "All Logs" },
                        { id: "trades", label: "Trade Execution" },
                        { id: "rebalance", label: "Rebalancing" },
                        { id: "error", label: "Errors" },
                        { id: "system", label: "System Events" },
                      ].map((e) =>
                        (0, a.jsx)(
                          "option",
                          { value: e.id, children: e.label },
                          e.id
                        )
                      ),
                    }),
                  ],
                }),
                (0, a.jsxs)("button", {
                  className:
                    "flex items-center gap-2 px-4 py-3 bg-orange-600/20 text-orange-400 border border-orange-600/50 rounded-xl hover:bg-orange-600/30 transition-colors",
                  children: [
                    (0, a.jsx)(V.A, { className: "w-4 h-4" }),
                    (0, a.jsx)("span", { children: "Export" }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsx)("h3", {
                      className:
                        "text-lg font-bold text-white mb-4 font-corporate",
                      children: "Recent Logs",
                    }),
                    (0, a.jsx)("div", {
                      className: "space-y-3 max-h-96 overflow-y-auto",
                      children: x.map((e, s) =>
                        (0, a.jsxs)(
                          "div",
                          {
                            onClick: () => d(e),
                            className:
                              "p-4 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors cursor-pointer",
                            children: [
                              (0, a.jsxs)("div", {
                                className:
                                  "flex items-center justify-between mb-2",
                                children: [
                                  (0, a.jsxs)("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "px-2 py-1 rounded-full text-xs font-medium ".concat(
                                            m(e.level)
                                          ),
                                        children: e.level.toUpperCase(),
                                      }),
                                      (0, a.jsx)("span", {
                                        className:
                                          "px-2 py-1 rounded-full text-xs font-medium ".concat(
                                            h(e.type)
                                          ),
                                        children: e.type,
                                      }),
                                    ],
                                  }),
                                  (0, a.jsx)("span", {
                                    className: "text-xs text-gray-400",
                                    children: g(e.timestamp),
                                  }),
                                ],
                              }),
                              (0, a.jsx)("div", {
                                className:
                                  "text-sm text-white mb-2 line-clamp-2",
                                children: e.message,
                              }),
                              e.txHash &&
                                (0, a.jsxs)("div", {
                                  className:
                                    "flex items-center gap-2 text-xs text-gray-400",
                                  children: [
                                    (0, a.jsx)("span", { children: "TX:" }),
                                    (0, a.jsxs)("span", {
                                      className: "font-mono",
                                      children: [e.txHash.slice(0, 10), "..."],
                                    }),
                                  ],
                                }),
                            ],
                          },
                          s
                        )
                      ),
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex items-center justify-between mb-4",
                      children: [
                        (0, a.jsx)("h3", {
                          className:
                            "text-lg font-bold text-white font-corporate",
                          children: "Log Details",
                        }),
                        n &&
                          (0, a.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, a.jsx)("button", {
                                onClick: () => b(n),
                                className:
                                  "p-2 text-gray-400 hover:text-white transition-colors",
                                title: "Copy JSON",
                                children: (0, a.jsx)(Y.A, {
                                  className: "w-4 h-4",
                                }),
                              }),
                              n.ipfsHash &&
                                (0, a.jsx)("button", {
                                  onClick: () => u(n.ipfsHash),
                                  className:
                                    "p-2 text-gray-400 hover:text-orange-400 transition-colors",
                                  title: "View on IPFS",
                                  children: (0, a.jsx)(p.A, {
                                    className: "w-4 h-4",
                                  }),
                                }),
                            ],
                          }),
                      ],
                    }),
                    n
                      ? (0, a.jsxs)("div", {
                          className: "space-y-4",
                          children: [
                            (0, a.jsxs)("div", {
                              className: "border-b border-gray-700 pb-4",
                              children: [
                                (0, a.jsxs)("div", {
                                  className: "flex items-center gap-2 mb-2",
                                  children: [
                                    (0, a.jsx)("span", {
                                      className:
                                        "px-2 py-1 rounded-full text-xs font-medium ".concat(
                                          m(n.level)
                                        ),
                                      children: n.level.toUpperCase(),
                                    }),
                                    (0, a.jsx)("span", {
                                      className:
                                        "px-2 py-1 rounded-full text-xs font-medium ".concat(
                                          h(n.type)
                                        ),
                                      children: n.type,
                                    }),
                                  ],
                                }),
                                (0, a.jsx)("div", {
                                  className: "text-white font-medium mb-1",
                                  children: n.message,
                                }),
                                (0, a.jsx)("div", {
                                  className: "text-sm text-gray-400",
                                  children: g(n.timestamp),
                                }),
                              ],
                            }),
                            n.txHash &&
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("div", {
                                    className:
                                      "text-sm font-medium text-gray-400 mb-2",
                                    children: "Transaction",
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex items-center gap-2 p-3 bg-gray-800/50 rounded-lg",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "font-mono text-sm text-white",
                                        children: n.txHash,
                                      }),
                                      (0, a.jsx)("button", {
                                        onClick: () => j(n.txHash),
                                        className:
                                          "text-blue-400 hover:text-blue-300 transition-colors",
                                        children: (0, a.jsx)(p.A, {
                                          className: "w-4 h-4",
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            n.ipfsHash &&
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("div", {
                                    className:
                                      "text-sm font-medium text-gray-400 mb-2",
                                    children: "IPFS Hash",
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex items-center gap-2 p-3 bg-gray-800/50 rounded-lg",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "font-mono text-sm text-white",
                                        children: n.ipfsHash,
                                      }),
                                      (0, a.jsx)("button", {
                                        onClick: () => u(n.ipfsHash),
                                        className:
                                          "text-orange-400 hover:text-orange-300 transition-colors",
                                        children: (0, a.jsx)(p.A, {
                                          className: "w-4 h-4",
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            (0, a.jsxs)("div", {
                              children: [
                                (0, a.jsx)("div", {
                                  className:
                                    "text-sm font-medium text-gray-400 mb-2",
                                  children: "Raw Data",
                                }),
                                (0, a.jsx)("pre", {
                                  className:
                                    "p-4 bg-gray-900 border border-gray-700 rounded-lg text-xs text-gray-300 overflow-x-auto max-h-64 overflow-y-auto",
                                  children: JSON.stringify(
                                    n.data || n,
                                    null,
                                    2
                                  ),
                                }),
                              ],
                            }),
                          ],
                        })
                      : (0, a.jsx)("div", {
                          className:
                            "flex items-center justify-center h-64 text-gray-400",
                          children: (0, a.jsxs)("div", {
                            className: "text-center",
                            children: [
                              (0, a.jsx)(c.A, {
                                className:
                                  "w-12 h-12 mx-auto mb-3 text-gray-600",
                              }),
                              (0, a.jsx)("div", {
                                className: "font-medium mb-1",
                                children: "No log selected",
                              }),
                              (0, a.jsx)("div", {
                                className: "text-sm",
                                children:
                                  "Click on a log entry to view details",
                              }),
                            ],
                          }),
                        }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "grid grid-cols-2 md:grid-cols-4 gap-4",
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4 bg-black text-center",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: o.filter((e) => "trades" === e.type).length,
                    }),
                    (0, a.jsx)("div", {
                      className: "text-sm text-gray-400",
                      children: "Trade Logs",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4 bg-black text-center",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: o.filter((e) => "rebalance" === e.type).length,
                    }),
                    (0, a.jsx)("div", {
                      className: "text-sm text-gray-400",
                      children: "Rebalance Events",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4 bg-black text-center",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: o.filter((e) => "error" === e.level).length,
                    }),
                    (0, a.jsx)("div", {
                      className: "text-sm text-gray-400",
                      children: "Errors",
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className:
                    "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4 bg-black text-center",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-2xl font-bold text-white",
                      children: o.length,
                    }),
                    (0, a.jsx)("div", {
                      className: "text-sm text-gray-400",
                      children: "Total Logs",
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      var O = t(6874),
        X = t.n(O),
        G = t(50056),
        I = t(73314),
        U = t(51154),
        B = t(35169);
      function K(e) {
        let { pageName: s } = e;
        return (0, a.jsxs)("div", {
          className: "flex items-center gap-4 mb-8",
          children: [
            (0, a.jsxs)(X(), {
              href: "/marketplace",
              className:
                "flex items-center gap-2 text-gray-400 hover:text-white transition-colors group",
              children: [
                (0, a.jsx)(B.A, {
                  className:
                    "w-5 h-5 group-hover:-translate-x-1 transition-transform",
                }),
                (0, a.jsx)("span", {
                  className: "font-corporate",
                  children: "Marketplace",
                }),
              ],
            }),
            (0, a.jsx)("span", { className: "text-gray-600", children: "/" }),
            (0, a.jsx)("h1", {
              className: "text-xl font-bold font-corporate text-white",
              children: s,
            }),
          ],
        });
      }
      var Q = t(95778),
        Z = t(54416),
        J = t(92138);
      function q(e) {
        let { show: s, onClose: t, strategy: l, hook: i } = e,
          [n, d] = (0, r.useState)(""),
          {
            step: c,
            status: o,
            error: x,
            newlyDeployedAgent: m,
            authenticate: h,
            createAgent: g,
            nextStaticStep: b,
          } = i;
        if (!s || "idle" === c) return null;
        let p = "loading" === o;
        return (0, a.jsx)("div", {
          className:
            "fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50",
          children: (0, a.jsx)("div", {
            className:
              "bg-black border-2 border-[#1c1c1c] rounded-xl shadow-lg w-full max-w-md m-4",
            children: (0, a.jsxs)("div", {
              className: "p-6 relative",
              children: [
                (0, a.jsx)("button", {
                  onClick: t,
                  className:
                    "absolute top-4 right-4 text-gray-500 hover:text-white transition-colors",
                  children: (0, a.jsx)(Z.A, { size: 20 }),
                }),
                (0, a.jsxs)("div", {
                  className: "min-h-[250px] flex flex-col justify-center",
                  children: [
                    x &&
                      (0, a.jsx)("div", {
                        className:
                          "text-red-400 bg-red-900/20 p-3 rounded-lg mb-4 text-sm",
                        children: x,
                      }),
                    (() => {
                      switch (c) {
                        case "authentication":
                          return (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("div", {
                                className: "flex justify-center mb-4",
                                children: (0, a.jsx)(j.A, {
                                  size: 48,
                                  className: "text-orange-400",
                                }),
                              }),
                              (0, a.jsx)("h3", {
                                className:
                                  "text-xl font-semibold text-white mb-2 text-center",
                                children: "Wallet Authentication",
                              }),
                              (0, a.jsx)("p", {
                                className: "text-gray-400 text-center mb-6",
                                children:
                                  "To secure your agent, you need to sign a message with your wallet. This is a free action and does not cost any gas.",
                              }),
                              (0, a.jsxs)("button", {
                                onClick: h,
                                disabled: p,
                                className:
                                  "w-full px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold transition-all hover:bg-orange-600 flex items-center justify-center gap-2 disabled:bg-gray-700",
                                children: [
                                  p &&
                                    (0, a.jsx)(U.A, {
                                      size: 20,
                                      className: "animate-spin",
                                    }),
                                  "Sign Authentication Message",
                                ],
                              }),
                            ],
                          });
                        case "creation":
                          return (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("h3", {
                                className:
                                  "text-xl font-semibold text-white mb-4",
                                children: "Name Your Agent",
                              }),
                              (0, a.jsx)("p", {
                                className: "text-gray-400 mb-4",
                                children:
                                  "Give your new agent a recognizable name. This can be changed later.",
                              }),
                              (0, a.jsx)("input", {
                                type: "text",
                                value: n,
                                onChange: (e) => d(e.target.value),
                                placeholder: "e.g., My ".concat(
                                  l,
                                  " Portfolio"
                                ),
                                className:
                                  "w-full bg-[#0a0a0a] border-2 border-[#1c1c1c] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500",
                              }),
                            ],
                          });
                        case "wallet":
                          return (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("div", {
                                className: "flex justify-center mb-4",
                                children: (0, a.jsx)(j.A, {
                                  size: 48,
                                  className: "text-orange-400",
                                }),
                              }),
                              (0, a.jsx)("h3", {
                                className:
                                  "text-xl font-semibold text-white mb-2",
                                children:
                                  "Your Agent's Managed Wallet is Ready",
                              }),
                              (0, a.jsx)("p", {
                                className: "text-gray-400 mb-4",
                                children:
                                  "A secure, managed wallet has been created for your agent. Your funds are protected by enterprise-grade encryption and managed by our secure infrastructure.",
                              }),
                              (0, a.jsxs)("div", {
                                className:
                                  "bg-[#0a0a0a] border-2 border-[#1c1c1c] rounded-lg p-3 mb-4",
                                children: [
                                  (0, a.jsx)("div", {
                                    className: "text-xs text-gray-400 mb-1",
                                    children: "Managed Wallet Address",
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex items-center justify-between",
                                    children: [
                                      (
                                        null == m
                                          ? void 0
                                          : m.managedWalletAddress
                                      )
                                        ? (0, a.jsx)("span", {
                                            className:
                                              "font-mono text-sm text-white",
                                            children:
                                              null == m
                                                ? void 0
                                                : m.managedWalletAddress,
                                          })
                                        : (0, a.jsxs)("span", {
                                            className:
                                              "flex items-center gap-2 text-gray-400 text-sm",
                                            children: [
                                              (0, a.jsx)(U.A, {
                                                size: 16,
                                                className: "animate-spin",
                                              }),
                                              "Generating…",
                                            ],
                                          }),
                                      (0, a.jsx)("button", {
                                        onClick: () =>
                                          navigator.clipboard.writeText(
                                            (null == m
                                              ? void 0
                                              : m.managedWalletAddress) || ""
                                          ),
                                        className:
                                          "p-1 text-gray-400 hover:text-white",
                                        disabled: !(null == m
                                          ? void 0
                                          : m.managedWalletAddress),
                                        children: (0, a.jsx)(Y.A, { size: 16 }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, a.jsxs)("div", {
                                className:
                                  "bg-green-900/20 border border-green-500/30 rounded-lg p-3 text-green-300 flex gap-3",
                                children: [
                                  (0, a.jsx)(Q.A, {
                                    size: 20,
                                    className: "flex-shrink-0",
                                  }),
                                  (0, a.jsxs)("p", {
                                    className: "text-xs",
                                    children: [
                                      (0, a.jsx)("b", {
                                        children: "Secure & Managed:",
                                      }),
                                      " Your wallet is secured with AES-256-GCM encryption. Private keys are never exposed and remain safely managed by our infrastructure.",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          });
                        case "deposit":
                          return (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("h3", {
                                className:
                                  "text-xl font-semibold text-white mb-2",
                                children: "Fund Your Agent",
                              }),
                              (0, a.jsxs)("p", {
                                className: "text-gray-400 mb-4",
                                children: [
                                  "Deposit funds into the managed wallet address to activate the agent. A minimum of ",
                                  (0, a.jsx)("strong", {
                                    children: "$15 in POL",
                                  }),
                                  " is required.",
                                ],
                              }),
                              (0, a.jsxs)("div", {
                                className:
                                  "bg-[#0a0a0a] border-2 border-lime-500/20 rounded-lg p-4 text-center",
                                children: [
                                  (0, a.jsx)("div", {
                                    className: "text-sm text-gray-400",
                                    children: "Send POL to this address:",
                                  }),
                                  (0, a.jsx)("div", {
                                    className:
                                      "font-mono text-lg text-white my-2 break-all",
                                    children:
                                      null == m
                                        ? void 0
                                        : m.managedWalletAddress,
                                  }),
                                  (0, a.jsx)("p", {
                                    className: "text-xs text-lime-400",
                                    children: "Waiting for deposit...",
                                  }),
                                ],
                              }),
                            ],
                          });
                        case "success":
                          return (0, a.jsxs)("div", {
                            className: "text-center",
                            children: [
                              (0, a.jsx)(w.A, {
                                size: 48,
                                className: "text-green-400 mx-auto mb-4",
                              }),
                              (0, a.jsx)("h3", {
                                className:
                                  "text-xl font-semibold text-white mb-2",
                                children: "Deployment Successful!",
                              }),
                              (0, a.jsxs)("p", {
                                className: "text-gray-400 mb-6",
                                children: [
                                  "Your agent is now active and will begin rebalancing according to the '",
                                  l,
                                  "' strategy.",
                                ],
                              }),
                              (0, a.jsx)("button", {
                                onClick: t,
                                className:
                                  "w-full px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600",
                                children: "View Agent Dashboard",
                              }),
                            ],
                          });
                        default:
                          return null;
                      }
                    })(),
                  ],
                }),
                "success" !== c &&
                  "authentication" !== c &&
                  (0, a.jsx)("div", {
                    className: "mt-6 flex justify-end",
                    children: (0, a.jsxs)("button", {
                      onClick: () => {
                        p || ("creation" === c && l ? g(l, n) : b());
                      },
                      disabled: p,
                      className:
                        "px-6 py-2 bg-white text-black rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-200 disabled:bg-gray-400",
                      children: [
                        p
                          ? (0, a.jsx)(U.A, {
                              size: 16,
                              className: "animate-spin",
                            })
                          : "Next",
                        !p && (0, a.jsx)(J.A, { size: 16 }),
                      ],
                    }),
                  }),
              ],
            }),
          }),
        });
      }
      var ee = t(37775);
      let es = new G.v();
      function et(e) {
        let { deployedAgent: s } = e;
        return (0, a.jsxs)("div", {
          className:
            "border-2 border-[#1c1c1c] rounded-xl p-5 bg-[#0a0a0a] transition-all duration-300 hover:border-orange-500/50 hover:bg-orange-500/10 group",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center justify-between mb-4",
              children: [
                (0, a.jsx)("h3", {
                  className:
                    "font-semibold text-lg text-white font-corporate group-hover:text-orange-400 transition-colors",
                  children: s.name,
                }),
                (0, a.jsx)("span", {
                  className:
                    "text-sm font-medium px-3 py-1 rounded-full bg-lime-500/10 text-lime-400 border border-lime-500/20",
                  children: "Active",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "flex items-center gap-2 text-gray-500 mb-5",
              children: [
                (0, a.jsx)(I.A, { size: 16 }),
                (0, a.jsx)("span", {
                  className: "font-mono text-xs",
                  children: s.id,
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "space-y-3",
              children: [
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-sm text-gray-400 mb-1",
                      children: "Total Value",
                    }),
                    (0, a.jsxs)("div", {
                      className: "font-bold text-xl text-white",
                      children: ["$", s.totalValueUsd.toLocaleString()],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-sm text-gray-400 mb-1",
                      children: "Managed Address",
                    }),
                    (0, a.jsx)("div", {
                      className:
                        "font-mono text-sm text-gray-300 bg-[#1c1c1c] px-3 py-2 rounded-lg truncate",
                      children: s.managedWalletAddress,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function ea(e) {
        let {
          title: s,
          description: t,
          apy: r,
          onSelect: l,
          isSelected: i,
        } = e;
        return (0, a.jsxs)("div", {
          className:
            "border-2 rounded-xl p-5 cursor-pointer transition-all duration-300 ".concat(
              i
                ? "border-orange-500 bg-orange-500/10"
                : "border-[#1c1c1c] hover:border-orange-500/50 bg-[#0a0a0a]"
            ),
          onClick: l,
          children: [
            (0, a.jsx)("h3", {
              className: "font-semibold text-lg text-white mb-2",
              children: s,
            }),
            (0, a.jsx)("p", {
              className: "text-sm text-gray-400 mb-3",
              children: t,
            }),
            (0, a.jsxs)("div", {
              className: "flex items-center justify-between",
              children: [
                (0, a.jsx)("span", {
                  className: "text-xs text-gray-400",
                  children: "Expected APY",
                }),
                (0, a.jsx)("span", {
                  className: "font-semibold text-lime-400",
                  children: r,
                }),
              ],
            }),
          ],
        });
      }
      function er() {
        let [e, s] = (0, r.useState)([]),
          [t, l] = (0, r.useState)(!0),
          [i, n] = (0, r.useState)(null),
          d = (0, ee.O)();
        (0, r.useEffect)(() => {
          (async () => {
            if (!d.authenticated) return l(!1);
            try {
              l(!0);
              let e = await es.getAgents();
              s(e);
            } catch (e) {
              console.error("Failed to fetch deployed agents:", e);
            } finally {
              l(!1);
            }
          })();
        }, [d.authenticated]);
        let c = e.length < 2;
        return (0, a.jsxs)("div", {
          className: "bg-black text-white min-h-screen",
          children: [
            (0, a.jsxs)("div", {
              className: "px-4 sm:px-8 lg:px-12 py-6 max-w-7xl mx-auto",
              children: [
                (0, a.jsx)(K, { pageName: "Smart Rebalancer Hub" }),
                d.authInitializing
                  ? (0, a.jsx)("div", {
                      className: "flex items-center justify-center py-20",
                      children: (0, a.jsx)(U.A, {
                        className: "animate-spin text-orange-500",
                        size: 40,
                      }),
                    })
                  : d.authenticated
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsxs)("div", {
                          className: "mb-8",
                          children: [
                            (0, a.jsxs)("h2", {
                              className:
                                "text-xl font-semibold text-white mb-4",
                              children: [
                                "Your Deployed Agents (",
                                e.length,
                                "/",
                                2,
                                ")",
                              ],
                            }),
                            t
                              ? (0, a.jsx)("div", {
                                  className: "text-gray-400",
                                  children: "Loading your agents...",
                                })
                              : e.length > 0
                              ? (0, a.jsx)("div", {
                                  className:
                                    "grid grid-cols-1 md:grid-cols-2 gap-4",
                                  children: e.map((e) =>
                                    (0, a.jsx)(
                                      X(),
                                      {
                                        href: "/dashboard/my-agents/".concat(
                                          e.id
                                        ),
                                        passHref: !0,
                                        children: (0, a.jsx)(et, {
                                          deployedAgent: e,
                                        }),
                                      },
                                      e.id
                                    )
                                  ),
                                })
                              : (0, a.jsx)("div", {
                                  className:
                                    "text-center py-10 border-2 border-dashed border-gray-800 rounded-xl",
                                  children: (0, a.jsx)("p", {
                                    className: "text-gray-500",
                                    children:
                                      "You have no active Smart Rebalancer agents.",
                                  }),
                                }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          children: [
                            (0, a.jsx)("h2", {
                              className:
                                "text-xl font-semibold text-white mb-4",
                              children: "Deploy a New Agent",
                            }),
                            c
                              ? (0, a.jsxs)("div", {
                                  className: "space-y-6",
                                  children: [
                                    (0, a.jsxs)("div", {
                                      children: [
                                        (0, a.jsx)("h3", {
                                          className:
                                            "text-base font-medium text-white mb-1",
                                          children: "1. Choose a Strategy",
                                        }),
                                        (0, a.jsx)("p", {
                                          className:
                                            "text-sm text-gray-400 mb-4",
                                          children:
                                            "Select a risk profile for your new agent. You can only change this by deploying a new agent.",
                                        }),
                                        (0, a.jsx)("div", {
                                          className:
                                            "grid grid-cols-1 md:grid-cols-3 gap-4",
                                          children: [
                                            {
                                              key: "conservative",
                                              title: "Conservative",
                                              description:
                                                "Lower risk, aims for steady returns with high-capitalization assets.",
                                              apy: "2-4%",
                                            },
                                            {
                                              key: "balanced",
                                              title: "Balanced",
                                              description:
                                                "A mix of stable and growth assets for moderate risk and return.",
                                              apy: "4-7%",
                                            },
                                            {
                                              key: "aggressive",
                                              title: "Aggressive",
                                              description:
                                                "Higher risk, aims for maximum returns with volatile assets.",
                                              apy: "7-12%",
                                            },
                                          ].map((e) =>
                                            (0, a.jsx)(
                                              ea,
                                              {
                                                title: e.title,
                                                description: e.description,
                                                apy: e.apy,
                                                isSelected: i === e.key,
                                                onSelect: () => n(e.key),
                                              },
                                              e.key
                                            )
                                          ),
                                        }),
                                      ],
                                    }),
                                    (0, a.jsxs)("div", {
                                      children: [
                                        (0, a.jsx)("h3", {
                                          className:
                                            "text-base font-medium text-white mb-1",
                                          children: "2. Deploy",
                                        }),
                                        (0, a.jsx)("p", {
                                          className:
                                            "text-sm text-gray-400 mb-4",
                                          children:
                                            "Once you have selected a strategy, you can deploy your agent.",
                                        }),
                                        (0, a.jsx)("button", {
                                          onClick: d.startDeployment,
                                          disabled: !i,
                                          className:
                                            "w-full md:w-auto px-6 py-2.5 bg-orange-500 text-white rounded-xl font-semibold transition-all duration-300 enabled:hover:bg-orange-600 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed",
                                          children: "Deploy New Agent",
                                        }),
                                      ],
                                    }),
                                  ],
                                })
                              : (0, a.jsxs)("div", {
                                  className:
                                    "text-center py-10 bg-[#0a0a0a] border-2 border-dashed border-gray-800 rounded-xl",
                                  children: [
                                    (0, a.jsxs)("p", {
                                      className: "text-lg text-gray-400",
                                      children: [
                                        "You have reached the maximum of ",
                                        2,
                                        " deployed agents.",
                                      ],
                                    }),
                                    (0, a.jsx)("p", {
                                      className: "text-sm text-gray-500 mt-2",
                                      children:
                                        "To deploy a new one, you must first decommission an existing agent.",
                                    }),
                                  ],
                                }),
                          ],
                        }),
                      ],
                    })
                  : (0, a.jsxs)("div", {
                      className:
                        "text-center py-20 bg-[#0a0a0a] border-2 border-dashed border-gray-800 rounded-xl",
                      children: [
                        (0, a.jsx)(I.A, {
                          size: 48,
                          className: "mx-auto text-gray-600 mb-4",
                        }),
                        (0, a.jsx)("h2", {
                          className: "text-2xl font-semibold text-white mb-2",
                          children: "View Your Agents",
                        }),
                        (0, a.jsx)("p", {
                          className: "text-gray-400 mb-6 max-w-md mx-auto",
                          children:
                            "Sign a message with your wallet to securely view your deployed agents or create a new one.",
                        }),
                        (0, a.jsxs)("button", {
                          onClick: d.login,
                          disabled: "loading" === d.status,
                          className:
                            "w-full sm:w-auto px-8 py-3 bg-orange-500 text-white rounded-xl font-semibold transition-all duration-300 enabled:hover:bg-orange-600 disabled:bg-gray-700 disabled:text-gray-400 flex items-center justify-center gap-2 mx-auto",
                          children: [
                            "loading" === d.status &&
                              (0, a.jsx)(U.A, {
                                size: 20,
                                className: "animate-spin",
                              }),
                            "Sign Message to View Agents",
                          ],
                        }),
                        d.error &&
                          (0, a.jsx)("p", {
                            className: "text-red-400 mt-4 text-sm",
                            children: d.error,
                          }),
                      ],
                    }),
              ],
            }),
            (0, a.jsx)(q, {
              show: "idle" !== d.step,
              onClose: d.reset,
              strategy: i,
              hook: d,
            }),
          ],
        });
      }
      function el() {
        let e = (0, l.useParams)().id,
          [s, t] = (0, r.useState)("overview"),
          c = i.bl.find((s) => s.id === e);
        return c
          ? "smart-rebalancer" === c.deploymentType
            ? (0, a.jsx)(er, {})
            : (0, a.jsx)("div", {
                className: "bg-black text-white min-h-screen",
                children: (0, a.jsxs)("div", {
                  className: "px-4 sm:px-8 lg:px-12 py-6",
                  children: [
                    (0, a.jsx)(n.A, { agent: c }),
                    (0, a.jsx)(d, { activeTab: s, onTabChange: t, agent: c }),
                    (0, a.jsx)("div", {
                      className: "mt-6",
                      children: (() => {
                        switch (s) {
                          case "overview":
                          default:
                            return (0, a.jsx)(M, { agent: c });
                          case "performance":
                            return (0, a.jsx)(P, { agent: c });
                          case "vault":
                            return (0, a.jsx)(E, { agent: c });
                          case "logs":
                            return (0, a.jsx)(_, { agent: c });
                        }
                      })(),
                    }),
                  ],
                }),
              })
          : (0, a.jsx)("div", {
              className: "bg-black text-white min-h-screen",
              children: (0, a.jsx)("div", {
                className: "px-4 sm:px-8 lg:px-12 py-8",
                children: (0, a.jsxs)("div", {
                  className: "text-center",
                  children: [
                    (0, a.jsx)("h1", {
                      className: "text-2xl font-bold mb-4",
                      children: "Agent Not Found",
                    }),
                    (0, a.jsx)("p", {
                      className: "text-gray-400 mb-6",
                      children:
                        "The agent you're looking for doesn't exist or has been removed.",
                    }),
                    (0, a.jsx)("button", {
                      onClick: () => window.history.back(),
                      className:
                        "px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors",
                      children: "Go Back",
                    }),
                  ],
                }),
              }),
            });
      }
    },
    56856: (e, s, t) => {
      Promise.resolve().then(t.bind(t, 47995));
    },
    85055: (e, s, t) => {
      "use strict";
      t.d(s, { As: () => l, bl: () => a, hm: () => r });
      let a = [
          {
            id: "smart-rebalancer-01",
            name: "Smart Rebalancer",
            description:
              "Automated multi-token portfolio rebalancing on Polygon",
            apy: "8-15%",
            tvl: "Personal",
            strategy: "Dynamic Rebalancing",
            riskLevel: "medium",
            isActive: !1,
            roi30d: null,
            sharpeRatio: 1.5,
            bondAmount: "N/A",
            tags: ["Portfolio", "Auto-Rebalance", "Polygon"],
            chain: "polygon",
            type: "portfolio-manager",
            deployedDate: "2024-01-01",
            isDeployable: !0,
            deploymentType: "smart-rebalancer",
          },
          {
            id: "agent-001",
            name: "Yield Hunter Pro",
            description:
              "Automated yield farming across multiple DeFi protocols",
            apy: "15.2%",
            tvl: "$2.4M",
            strategy: "Yield Farming",
            riskLevel: "low",
            isActive: !1,
            roi30d: 14.5,
            sharpeRatio: 1.8,
            bondAmount: "10k $DATAI",
            tags: ["Yield", "Stable", "DeFi"],
            chain: "ethereum",
            type: "yield",
            deployedDate: "2024-01-15",
            performance7d: 3.2,
            maxDrawdown: -2.1,
            winRate: 78,
          },
          {
            id: "agent-002",
            name: "Arbitrage Master",
            description: "Cross-chain arbitrage opportunities finder",
            apy: "8.7%",
            tvl: "$1.8M",
            strategy: "Arbitrage",
            riskLevel: "medium",
            isActive: !1,
            roi30d: -2.3,
            sharpeRatio: 0.9,
            bondAmount: "5k $DATAI",
            tags: ["Arb", "MEV", "Cross-chain"],
            chain: "arbitrum",
            type: "arbitrage",
            deployedDate: "2024-02-03",
            performance7d: -0.8,
            maxDrawdown: -8.4,
            winRate: 62,
          },
          {
            id: "agent-003",
            name: "Smart Rebalancer",
            description: "Portfolio rebalancing with risk management",
            apy: "11.8%",
            tvl: "$3.1M",
            strategy: "Rebalancing",
            riskLevel: "low",
            isActive: !1,
            roi30d: 9.4,
            sharpeRatio: 1.5,
            bondAmount: "8k $DATAI",
            tags: ["Rebal", "Risk Mgmt"],
            chain: "polygon",
            type: "rebalancing",
            deployedDate: "2024-01-28",
            performance7d: 2.1,
            maxDrawdown: -3.7,
            winRate: 71,
          },
          {
            id: "agent-004",
            name: "Governance Maximizer",
            description: "Automated governance participation and rewards",
            apy: "6.3%",
            tvl: "$892K",
            strategy: "Governance",
            riskLevel: "low",
            isActive: !1,
            roi30d: 7.2,
            sharpeRatio: 2.1,
            bondAmount: "12k $DATAI",
            tags: ["Gov", "Rewards", "Voting"],
            chain: "ethereum",
            type: "governance",
            deployedDate: "2024-02-12",
            performance7d: 1.4,
            maxDrawdown: -1.2,
            winRate: 85,
          },
          {
            id: "agent-005",
            name: "DeFi Pulse Trader",
            description: "Momentum-based trading on DeFi tokens",
            apy: "22.4%",
            tvl: "$1.3M",
            strategy: "Momentum Trading",
            riskLevel: "high",
            isActive: !1,
            roi30d: 18.7,
            sharpeRatio: 1.2,
            bondAmount: "15k $DATAI",
            tags: ["Trading", "Momentum", "High-yield"],
            chain: "base",
            type: "trading",
            deployedDate: "2024-01-05",
            performance7d: 4.8,
            maxDrawdown: -12.3,
            winRate: 58,
          },
          {
            id: "agent-006",
            name: "Stable Coin Farmer",
            description: "Low-risk stable coin yield optimization",
            apy: "5.8%",
            tvl: "$4.2M",
            strategy: "Stable Yield",
            riskLevel: "low",
            isActive: !1,
            roi30d: 5.1,
            sharpeRatio: 3.2,
            bondAmount: "6k $DATAI",
            tags: ["Stable", "Low-risk", "USDC"],
            chain: "ethereum",
            type: "yield",
            deployedDate: "2024-02-20",
            performance7d: 1.2,
            maxDrawdown: -0.8,
            winRate: 94,
          },
          {
            id: "agent-007",
            name: "MEV Searcher",
            description: "Advanced MEV extraction strategies",
            apy: "31.2%",
            tvl: "$680K",
            strategy: "MEV",
            riskLevel: "high",
            isActive: !1,
            roi30d: 28.4,
            sharpeRatio: 0.8,
            bondAmount: "20k $DATAI",
            tags: ["MEV", "Sandwich", "Advanced"],
            chain: "ethereum",
            type: "arbitrage",
            deployedDate: "2024-01-12",
            performance7d: 6.7,
            maxDrawdown: -18.2,
            winRate: 45,
          },
          {
            id: "agent-008",
            name: "Layer 2 Optimizer",
            description: "Multi-layer 2 yield optimization",
            apy: "13.6%",
            tvl: "$1.9M",
            strategy: "L2 Yield",
            riskLevel: "medium",
            isActive: !1,
            roi30d: 11.8,
            sharpeRatio: 1.4,
            bondAmount: "9k $DATAI",
            tags: ["L2", "Scaling", "Multi-chain"],
            chain: "arbitrum",
            type: "yield",
            deployedDate: "2024-02-08",
            performance7d: 2.8,
            maxDrawdown: -5.3,
            winRate: 68,
          },
          {
            id: "agent-009",
            name: "Risk Parity Bot",
            description: "Risk-balanced portfolio management",
            apy: "9.4%",
            tvl: "$2.7M",
            strategy: "Risk Parity",
            riskLevel: "low",
            isActive: !1,
            roi30d: 8.9,
            sharpeRatio: 2.3,
            bondAmount: "7k $DATAI",
            tags: ["Risk-balanced", "Diversified"],
            chain: "polygon",
            type: "rebalancing",
            deployedDate: "2024-01-22",
            performance7d: 1.8,
            maxDrawdown: -2.9,
            winRate: 76,
          },
        ],
        r = {
          totalAgents: 10,
          liveAgents: 1,
          avgRoi30d: 8.7,
          totalTvl: "$24.8M",
        };
      function l(e, s, t, a, r, l, i) {
        let n = [...e];
        if (s.trim()) {
          let e = s.toLowerCase().trim();
          n = n.filter(
            (s) =>
              s.name.toLowerCase().includes(e) ||
              s.description.toLowerCase().includes(e) ||
              s.tags.some((s) => s.toLowerCase().includes(e)) ||
              s.strategy.toLowerCase().includes(e)
          );
        }
        return (
          "all" !== r && (n = n.filter((e) => e.riskLevel === r)),
          "all" !== l && (n = n.filter((e) => e.type === l)),
          "all" !== i && (n = n.filter((e) => e.chain === i)),
          n.sort((e, s) => {
            var r, l, i, n;
            let d, c;
            if ("smart-rebalancer-01" === e.id) return -1;
            if ("smart-rebalancer-01" === s.id) return 1;
            switch (t) {
              case "roi30d":
                (d = null != (r = e.roi30d) ? r : -1 / 0),
                  (c = null != (l = s.roi30d) ? l : -1 / 0);
                break;
              case "apy":
                (d = parseFloat(e.apy.replace("%", ""))),
                  (c = parseFloat(s.apy.replace("%", "")));
                break;
              case "tvl":
                (d =
                  parseFloat(e.tvl.replace(/[$M,K]/g, "").replace("M", "")) *
                  (e.tvl.includes("M") ? 1e6 : 1e3)),
                  (c =
                    parseFloat(s.tvl.replace(/[$M,K]/g, "").replace("M", "")) *
                    (s.tvl.includes("M") ? 1e6 : 1e3));
                break;
              case "sharpe":
                (d = e.sharpeRatio), (c = s.sharpeRatio);
                break;
              case "name":
                (d = e.name.toLowerCase()), (c = s.name.toLowerCase());
                break;
              default:
                (d = null != (i = e.roi30d) ? i : -1 / 0),
                  (c = null != (n = s.roi30d) ? n : -1 / 0);
            }
            return "asc" === a
              ? d > c
                ? 1
                : d < c
                ? -1
                : 0
              : d < c
              ? 1
              : d > c
              ? -1
              : 0;
          }),
          n
        );
      }
    },
  },
  (e) => {
    var s = (s) => e((e.s = s));
    e.O(0, [2145, 7212, 9077, 1111, 8441, 1684, 7358], () => s(56856)),
      (_N_E = e.O());
  },
]);
