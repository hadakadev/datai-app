(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5094],
  {
    11638: (e, a, t) => {
      Promise.resolve().then(t.bind(t, 38960));
    },
    19946: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => m });
      var s = t(12115);
      let r = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
        l = (e) =>
          e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, a, t) =>
            t ? t.toUpperCase() : a.toLowerCase()
          ),
        n = (e) => {
          let a = l(e);
          return a.charAt(0).toUpperCase() + a.slice(1);
        },
        i = function () {
          for (var e = arguments.length, a = Array(e), t = 0; t < e; t++)
            a[t] = arguments[t];
          return a
            .filter((e, a, t) => !!e && "" !== e.trim() && t.indexOf(e) === a)
            .join(" ")
            .trim();
        },
        o = (e) => {
          for (let a in e)
            if (a.startsWith("aria-") || "role" === a || "title" === a)
              return !0;
        };
      var c = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      };
      let d = (0, s.forwardRef)((e, a) => {
          let {
            color: t = "currentColor",
            size: r = 24,
            strokeWidth: l = 2,
            absoluteStrokeWidth: n,
            className: d = "",
            children: m,
            iconNode: g,
            ...u
          } = e;
          return (0, s.createElement)(
            "svg",
            {
              ref: a,
              ...c,
              width: r,
              height: r,
              stroke: t,
              strokeWidth: n ? (24 * Number(l)) / Number(r) : l,
              className: i("lucide", d),
              ...(!m && !o(u) && { "aria-hidden": "true" }),
              ...u,
            },
            [
              ...g.map((e) => {
                let [a, t] = e;
                return (0, s.createElement)(a, t);
              }),
              ...(Array.isArray(m) ? m : [m]),
            ]
          );
        }),
        m = (e, a) => {
          let t = (0, s.forwardRef)((t, l) => {
            let { className: o, ...c } = t;
            return (0, s.createElement)(d, {
              ref: l,
              iconNode: a,
              className: i("lucide-".concat(r(n(e))), "lucide-".concat(e), o),
              ...c,
            });
          });
          return (t.displayName = n(e)), t;
        };
    },
    33109: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => s });
      let s = (0, t(19946).A)("trending-up", [
        ["path", { d: "M16 7h6v6", key: "box55l" }],
        ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
      ]);
    },
    35695: (e, a, t) => {
      "use strict";
      var s = t(18999);
      t.o(s, "useParams") &&
        t.d(a, {
          useParams: function () {
            return s.useParams;
          },
        }),
        t.o(s, "usePathname") &&
          t.d(a, {
            usePathname: function () {
              return s.usePathname;
            },
          }),
        t.o(s, "useRouter") &&
          t.d(a, {
            useRouter: function () {
              return s.useRouter;
            },
          });
    },
    38960: (e, a, t) => {
      "use strict";
      t.r(a), t.d(a, { default: () => A });
      var s = t(95155),
        r = t(12115),
        l = t(35695),
        n = t(47924),
        i = t(19946);
      let o = (0, i.A)("chevron-down", [
        ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }],
      ]);
      function c(e) {
        let { filters: a, onFiltersChange: t } = e;
        return (0, s.jsx)("div", {
          className: "w-full mb-6",
          children: (0, s.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [
              (0, s.jsxs)("div", {
                className: "w-full relative",
                children: [
                  (0, s.jsx)(n.A, {
                    className:
                      "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5",
                  }),
                  (0, s.jsx)("input", {
                    type: "text",
                    placeholder: "Search agents...",
                    value: a.search,
                    onChange: (e) => t({ search: e.target.value }),
                    className:
                      "w-full pl-10 pr-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors font-corporate",
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className:
                  "grid grid-cols-2 sm:grid-cols-2 lg:flex gap-3 lg:gap-4 lg:justify-center",
                children: [
                  (0, s.jsxs)("div", {
                    className: "relative",
                    children: [
                      (0, s.jsx)("select", {
                        value: "".concat(a.sortBy, "-").concat(a.sortOrder),
                        onChange: (e) => {
                          let [a, s] = e.target.value.split("-");
                          t({ sortBy: a, sortOrder: s });
                        },
                        className:
                          "w-full appearance-none bg-transparent border border-gray-600 rounded-lg px-3 py-2 pr-8 text-white text-sm focus:border-orange-500 focus:outline-none cursor-pointer font-corporate",
                        children: [
                          { value: "roi30d", label: "ROI (30d)" },
                          { value: "apy", label: "APY" },
                          { value: "tvl", label: "TVL" },
                          { value: "sharpe", label: "Sharpe Ratio" },
                          { value: "name", label: "Name" },
                        ].map((e) =>
                          (0, s.jsxs)(
                            r.Fragment,
                            {
                              children: [
                                (0, s.jsxs)("option", {
                                  value: "".concat(e.value, "-desc"),
                                  className: "bg-black",
                                  children: [e.label, " ↓"],
                                }),
                                (0, s.jsxs)("option", {
                                  value: "".concat(e.value, "-asc"),
                                  className: "bg-black",
                                  children: [e.label, " ↑"],
                                }),
                              ],
                            },
                            e.value
                          )
                        ),
                      }),
                      (0, s.jsx)(o, {
                        className:
                          "absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none",
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "relative",
                    children: [
                      (0, s.jsx)("select", {
                        value: a.riskLevel,
                        onChange: (e) => t({ riskLevel: e.target.value }),
                        className:
                          "w-full appearance-none bg-transparent border border-gray-600 rounded-lg px-3 py-2 pr-8 text-white text-sm focus:border-orange-500 focus:outline-none cursor-pointer font-corporate",
                        children: [
                          { value: "all", label: "All Risk" },
                          { value: "low", label: "Low Risk" },
                          { value: "medium", label: "Medium Risk" },
                          { value: "high", label: "High Risk" },
                        ].map((e) =>
                          (0, s.jsx)(
                            "option",
                            {
                              value: e.value,
                              className: "bg-black",
                              children: e.label,
                            },
                            e.value
                          )
                        ),
                      }),
                      (0, s.jsx)(o, {
                        className:
                          "absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none",
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "relative",
                    children: [
                      (0, s.jsx)("select", {
                        value: a.type,
                        onChange: (e) => t({ type: e.target.value }),
                        className:
                          "w-full appearance-none bg-transparent border border-gray-600 rounded-lg px-3 py-2 pr-8 text-white text-sm focus:border-orange-500 focus:outline-none cursor-pointer font-corporate",
                        children: [
                          { value: "all", label: "All Types" },
                          { value: "yield", label: "Yield Farming" },
                          { value: "arbitrage", label: "Arbitrage" },
                          { value: "governance", label: "Governance" },
                          { value: "rebalancing", label: "Rebalancing" },
                        ].map((e) =>
                          (0, s.jsx)(
                            "option",
                            {
                              value: e.value,
                              className: "bg-black",
                              children: e.label,
                            },
                            e.value
                          )
                        ),
                      }),
                      (0, s.jsx)(o, {
                        className:
                          "absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none",
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "relative",
                    children: [
                      (0, s.jsx)("select", {
                        value: a.chain,
                        onChange: (e) => t({ chain: e.target.value }),
                        className:
                          "w-full appearance-none bg-transparent border border-gray-600 rounded-lg px-3 py-2 pr-8 text-white text-sm focus:border-orange-500 focus:outline-none cursor-pointer font-corporate",
                        children: [
                          { value: "all", label: "All Chains" },
                          { value: "ethereum", label: "Ethereum" },
                          { value: "arbitrum", label: "Arbitrum" },
                          { value: "polygon", label: "Polygon" },
                          { value: "base", label: "Base" },
                        ].map((e) =>
                          (0, s.jsx)(
                            "option",
                            {
                              value: e.value,
                              className: "bg-black",
                              children: e.label,
                            },
                            e.value
                          )
                        ),
                      }),
                      (0, s.jsx)(o, {
                        className:
                          "absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }
      let d = (0, i.A)("star", [
        [
          "path",
          {
            d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
            key: "r04s7s",
          },
        ],
      ]);
      var m = t(33109),
        g = t(75525);
      let u = (0, i.A)("settings", [
        [
          "path",
          {
            d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
            key: "1qme2f",
          },
        ],
        ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
      ]);
      function h(e) {
        let { stats: a, onFiltersChange: t } = e,
          r = [
            {
              id: "favourites",
              label: "My favourites",
              icon: d,
              onClick: () => {
                console.log("Filter by favourites");
              },
            },
            {
              id: "high-roi",
              label: "High ROI (>12%)",
              icon: m.A,
              onClick: () => {
                t({ sortBy: "roi30d", sortOrder: "desc" });
              },
            },
            {
              id: "low-risk",
              label: "Low risk",
              icon: g.A,
              onClick: () => {
                t({ riskLevel: "low" });
              },
            },
            {
              id: "governance",
              label: "Governance bots",
              icon: u,
              onClick: () => {
                t({ type: "governance" });
              },
            },
          ];
        return (0, s.jsxs)("div", {
          className: "space-y-2",
          children: [
            (0, s.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4",
              children: [
                (0, s.jsx)("h3", {
                  className: "text-lg font-semibold mb-4 font-corporate",
                  children: "Quick Filters",
                }),
                (0, s.jsx)("div", {
                  className:
                    "h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2",
                  children: (0, s.jsx)("div", {
                    className: "space-y-2",
                    children: r.map((e) =>
                      (0, s.jsxs)(
                        "button",
                        {
                          onClick: e.onClick,
                          className:
                            "w-full flex items-center gap-3 p-3 rounded-lg text-left hover:bg-orange-500/10 transition-colors group font-corporate",
                          children: [
                            (0, s.jsx)(e.icon, {
                              className:
                                "w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-colors",
                            }),
                            (0, s.jsx)("span", {
                              className:
                                "text-sm text-gray-300 group-hover:text-white transition-colors",
                              children: e.label,
                            }),
                          ],
                        },
                        e.id
                      )
                    ),
                  }),
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4",
              children: [
                (0, s.jsx)("h3", {
                  className: "text-lg font-semibold mb-4 font-corporate",
                  children: "Stats Snapshot",
                }),
                (0, s.jsxs)("div", {
                  className: "space-y-4",
                  children: [
                    (0, s.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, s.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Agents live:",
                        }),
                        (0, s.jsx)("span", {
                          className: "font-semibold text-white",
                          children: a.liveAgents,
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, s.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Total agents:",
                        }),
                        (0, s.jsx)("span", {
                          className: "font-semibold text-white",
                          children: a.totalAgents,
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, s.jsx)("span", {
                          className: "text-sm text-gray-400",
                          children: "Avg 30d ROI:",
                        }),
                        (0, s.jsxs)("span", {
                          className: "font-semibold text-orange-400",
                          children: [
                            a.avgRoi30d > 0 ? "+" : "",
                            a.avgRoi30d.toFixed(1),
                            "%",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      let x = (0, i.A)("heart", [
          [
            "path",
            {
              d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
              key: "c3ymky",
            },
          ],
        ]),
        p = (0, i.A)("ellipsis", [
          ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
          ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
          ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }],
        ]);
      var b = t(68500),
        v = t(79397);
      function y(e) {
        var a;
        let t,
          { agent: r, onSelect: l, onFavorite: n, isFavorited: i = !1 } = e,
          o = "smart-rebalancer-01" !== r.id;
        return (0, s.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] rounded-xl p-4 transition-all duration-300 bg-black ".concat(
              o
                ? "cursor-default"
                : "border-glow-hover-subtle cursor-pointer hover:scale-[1.02]"
            ),
          // onClick: () => {
          //   o || null == l || l(r);
          // },
          children: [
            (0, s.jsxs)("div", {
              className: "flex items-start justify-between mb-3",
              children: [
                (0, s.jsxs)("div", {
                  children: [
                    (0, s.jsx)("h3", {
                      className:
                        "font-semibold text-lg text-white font-corporate",
                      children: r.name,
                    }),
                    (0, s.jsx)("p", {
                      className: "text-sm text-gray-400 capitalize",
                      children: r.type,
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, s.jsx)("button", {
                      onClick: (e) => {
                        e.stopPropagation(), null == n || n(r.id);
                      },
                      className: "p-1 rounded-full transition-colors ".concat(
                        i
                          ? "text-orange-400 hover:text-orange-500"
                          : "text-gray-400 hover:text-orange-400"
                      ),
                      children: (0, s.jsx)(x, {
                        className: "w-4 h-4 ".concat(i ? "fill-current" : ""),
                      }),
                    }),
                    (0, s.jsx)("button", {
                      className:
                        "p-1 rounded-full text-gray-400 hover:text-white transition-colors",
                      children: (0, s.jsx)(p, { className: "w-4 h-4" }),
                    }),
                  ],
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "grid grid-cols-2 gap-3 mb-4",
              children: [
                "smart-rebalancer-01" === r.id &&
                  (0, s.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      null === r.roi30d
                        ? (0, s.jsx)(m.A, {
                            className: "w-4 h-4 text-gray-400",
                          })
                        : r.roi30d >= 0
                        ? (0, s.jsx)(m.A, {
                            className: "w-4 h-4 text-green-400",
                          })
                        : (0, s.jsx)(b.A, {
                            className: "w-4 h-4 text-red-400",
                          }),
                      (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("div", {
                            className: "text-xs text-gray-400",
                            children: "30d ROI",
                          }),
                          (0, s.jsx)("div", {
                            className: "font-semibold ".concat(
                              null === (a = r.roi30d)
                                ? "text-gray-400"
                                : a > 0
                                ? "text-green-400"
                                : a < 0
                                ? "text-red-400"
                                : "text-gray-400"
                            ),
                            children:
                              null === r.roi30d
                                ? "N/A"
                                : ((t = r.roi30d),
                                  ""
                                    .concat(t > 0 ? "+" : "")
                                    .concat(t.toFixed(1), "%")),
                          }),
                        ],
                      }),
                    ],
                  }),
                (0, s.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, s.jsx)(v.A, { className: "w-4 h-4 text-blue-400" }),
                    (0, s.jsxs)("div", {
                      children: [
                        (0, s.jsx)("div", {
                          className: "text-xs text-gray-400",
                          children: "Sharpe",
                        }),
                        (0, s.jsx)("div", {
                          className: "font-semibold text-white",
                          children: r.sharpeRatio.toFixed(1),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "mb-4",
              children: [
                (0, s.jsx)("div", {
                  className: "text-xs text-gray-400 mb-1",
                  children: "Bond",
                }),
                (0, s.jsx)("div", {
                  className: "font-semibold text-white",
                  children: r.bondAmount,
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "flex items-center justify-between",
              children: [
                (0, s.jsx)("div", {
                  className: "flex flex-wrap items-center gap-1",
                  children:
                  // o ?
                    (0, s.jsx)("span", {
                        className:
                          "px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full font-medium",
                        children: "Coming Soon",
                      })
                    // : (0, s.jsxs)(s.Fragment, {
                    //     children: [
                    //       r.tags
                    //         .slice(0, 2)
                    //         .map((e, a) =>
                    //           (0, s.jsx)(
                    //             "span",
                    //             {
                    //               className:
                    //                 "px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full font-medium",
                    //               children: e,
                    //             },
                    //             a
                    //           )
                    //         ),
                    //       r.tags.length > 2 &&
                    //         (0, s.jsxs)("span", {
                    //           className:
                    //             "px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded-full font-medium",
                    //           children: ["+", r.tags.length - 2],
                    //         }),
                    //     ],
                    //   }),
                }),
                (0, s.jsxs)("div", {
                  className: "flex items-center gap-1",
                  children: [
                    (0, s.jsx)(g.A, { className: "w-3 h-3 text-gray-400" }),
                    (0, s.jsx)("span", {
                      className:
                        "px-2 py-1 text-xs rounded-full font-medium capitalize ".concat(
                          ((e) => {
                            switch (e) {
                              case "low":
                                return "text-green-400 bg-green-400/10";
                              case "medium":
                                return "text-yellow-400 bg-yellow-400/10";
                              case "high":
                                return "text-red-400 bg-red-400/10";
                              default:
                                return "text-gray-400 bg-gray-400/10";
                            }
                          })(r.riskLevel)
                        ),
                      children: r.riskLevel,
                    }),
                  ],
                }),
              ],
            }),
            "smart-rebalancer-01" === r.id &&
              (0, s.jsx)("div", {
                className: "mt-3 pt-3 border-t border-gray-700",
                children: (0, s.jsxs)("div", {
                  className: "flex justify-between items-center",
                  children: [
                    (0, s.jsx)("span", {
                      className: "text-xs text-gray-400",
                      children: "TVL",
                    }),
                    (0, s.jsx)("span", {
                      className: "text-sm font-semibold text-white",
                      children: r.tvl,
                    }),
                  ],
                }),
              }),
            (0, s.jsx)("div", {
              className: "mt-2",
              children: (0, s.jsx)("span", {
                className:
                  "inline-block px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-full capitalize",
                children: r.chain,
              }),
            }),
          ],
        });
      }
      let f = (0, i.A)("chevron-left", [
          ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
        ]),
        j = (0, i.A)("chevron-right", [
          ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
        ]),
        w = () =>
          (0, s.jsxs)("div", {
            className:
              "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4 bg-black",
            children: [
              (0, s.jsxs)("div", {
                className: "flex items-start justify-between mb-3",
                children: [
                  (0, s.jsxs)("div", {
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-24 h-5 bg-orange-500/20 rounded-lg animate-pulse mb-2",
                      }),
                      (0, s.jsx)("div", {
                        className:
                          "w-16 h-4 bg-orange-500/20 rounded-lg animate-pulse",
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "flex gap-2",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-6 h-6 bg-orange-500/20 rounded-full animate-pulse",
                      }),
                      (0, s.jsx)("div", {
                        className:
                          "w-6 h-6 bg-orange-500/20 rounded-full animate-pulse",
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "grid grid-cols-2 gap-3 mb-4",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-4 h-4 bg-orange-500/20 rounded animate-pulse",
                      }),
                      (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "w-12 h-3 bg-orange-500/20 rounded animate-pulse mb-1",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "w-16 h-4 bg-orange-500/20 rounded animate-pulse",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-4 h-4 bg-orange-500/20 rounded animate-pulse",
                      }),
                      (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "w-12 h-3 bg-orange-500/20 rounded animate-pulse mb-1",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "w-16 h-4 bg-orange-500/20 rounded animate-pulse",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "mb-4",
                children: [
                  (0, s.jsx)("div", {
                    className:
                      "w-10 h-3 bg-orange-500/20 rounded animate-pulse mb-1",
                  }),
                  (0, s.jsx)("div", {
                    className:
                      "w-20 h-4 bg-orange-500/20 rounded animate-pulse",
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "flex justify-between items-center mb-3",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex gap-1",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-12 h-6 bg-orange-500/20 rounded-full animate-pulse",
                      }),
                      (0, s.jsx)("div", {
                        className:
                          "w-16 h-6 bg-orange-500/20 rounded-full animate-pulse",
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className:
                      "w-14 h-6 bg-orange-500/20 rounded-full animate-pulse",
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "pt-3 border-t border-gray-700",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex justify-between items-center mb-2",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "w-8 h-3 bg-orange-500/20 rounded animate-pulse",
                      }),
                      (0, s.jsx)("div", {
                        className:
                          "w-16 h-4 bg-orange-500/20 rounded animate-pulse",
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className:
                      "w-16 h-6 bg-orange-500/20 rounded-full animate-pulse",
                  }),
                ],
              }),
            ],
          });
      function N(e) {
        let {
            agents: a,
            isLoading: t = !1,
            onAgentSelect: l,
            onAgentFavorite: n,
            favoriteAgentIds: i = [],
            hasMore: o = !1,
            onLoadMore: c,
          } = e,
          [d, m] = (0, r.useState)(!1),
          [g, u] = (0, r.useState)(0),
          [h, x] = (0, r.useState)(0),
          [p, b] = (0, r.useState)(0),
          [v, N] = (0, r.useState)(!1),
          k = (0, r.useRef)(null),
          A = (0, r.useCallback)(() => {
            g < a.length - 1 ? u((e) => e + 1) : o && c && c();
          }, [g, a.length, o, c]),
          R = (0, r.useCallback)(() => {
            g > 0 && u((e) => e - 1);
          }, [g]);
        (0, r.useEffect)(() => {
          0 === a.length && u(0);
        }, [a.length]),
          (0, r.useEffect)(() => {
            let e = async () => {
                c && o && !d && (m(!0), await c(), m(!1));
              },
              a = (a) => {
                let s = a.target;
                o &&
                  !t &&
                  !d &&
                  s.scrollTop + s.clientHeight >= s.scrollHeight - 100 &&
                  e();
              },
              s = document.getElementById("agent-grid-container");
            if (s)
              return (
                s.addEventListener("scroll", a),
                () => s.removeEventListener("scroll", a)
              );
          }, [o, t, d, c]);
        let C = async () => {
          c && o && !d && (m(!0), await c(), m(!1));
        };
        return t && 0 === a.length
          ? (0, s.jsxs)("div", {
              className: "w-full",
              children: [
                (0, s.jsx)("div", {
                  className: "block md:hidden mt-4",
                  children: (0, s.jsx)("div", {
                    className: "px-4",
                    children: (0, s.jsx)(w, {}),
                  }),
                }),
                (0, s.jsx)("div", {
                  id: "agent-grid-container",
                  className:
                    "hidden md:block h-[calc(100vh-300px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2 p-4",
                  children: (0, s.jsx)("div", {
                    className:
                      "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
                    children: Array.from({ length: 6 }).map((e, a) =>
                      (0, s.jsx)(w, {}, "skeleton-".concat(a))
                    ),
                  }),
                }),
              ],
            })
          : t || 0 !== a.length
          ? (0, s.jsxs)("div", {
              className: "w-full",
              children: [
                (0, s.jsxs)("div", {
                  className: "block md:hidden mt-4",
                  children: [
                    (0, s.jsxs)("div", {
                      className: "relative px-4",
                      children: [
                        (0, s.jsx)("div", {
                          ref: k,
                          className: "overflow-hidden",
                          onTouchStart: (e) => {
                            x(e.targetTouches[0].clientX), N(!0);
                          },
                          onTouchMove: (e) => {
                            b(e.targetTouches[0].clientX);
                          },
                          onTouchEnd: () => {
                            if (!h || !p) return;
                            let e = h - p;
                            e > 50 && g < a.length - 1
                              ? u((e) => e + 1)
                              : e < -50 && g > 0 && u((e) => e - 1),
                              N(!1),
                              x(0),
                              b(0);
                          },
                          children: (0, s.jsx)("div", {
                            className:
                              "flex transition-transform duration-300 ease-out",
                            style: {
                              transform: "translateX(-".concat(100 * g, "%)"),
                              opacity: v ? 0.8 : 1,
                            },
                            children: a.map((e) =>
                              (0, s.jsx)(
                                "div",
                                {
                                  className: "w-full flex-shrink-0",
                                  children: (0, s.jsx)(y, {
                                    agent: e,
                                    onSelect: l,
                                    onFavorite: n,
                                    isFavorited: i.includes(e.id),
                                  }),
                                },
                                e.id
                              )
                            ),
                          }),
                        }),
                        (0, s.jsx)("button", {
                          onClick: R,
                          disabled: 0 === g,
                          className:
                            "absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 border border-gray-600 transition-all ".concat(
                              0 === g
                                ? "opacity-30 cursor-not-allowed"
                                : "hover:bg-gray-800 active:scale-95"
                            ),
                          children: (0, s.jsx)(f, {
                            className: "w-5 h-5 text-white",
                          }),
                        }),
                        (0, s.jsx)("button", {
                          onClick: A,
                          disabled: g === a.length - 1 && !o,
                          className:
                            "absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 border border-gray-600 transition-all ".concat(
                              g !== a.length - 1 || o
                                ? "hover:bg-gray-800 active:scale-95"
                                : "opacity-30 cursor-not-allowed"
                            ),
                          children: (0, s.jsx)(j, {
                            className: "w-5 h-5 text-white",
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "flex justify-center items-center mt-4 space-x-2",
                      children: a.map((e, a) =>
                        (0, s.jsx)(
                          "button",
                          {
                            onClick: () => u(a),
                            className:
                              "w-2 h-2 rounded-full transition-all ".concat(
                                a === g
                                  ? "bg-orange-500 w-6"
                                  : "bg-gray-600 hover:bg-gray-500"
                              ),
                          },
                          a
                        )
                      ),
                    }),
                    (0, s.jsxs)("div", {
                      className: "flex flex-col items-center mt-4 space-y-3",
                      children: [
                        (0, s.jsxs)("div", {
                          className: "text-sm text-gray-400",
                          children: [
                            g + 1,
                            " of ",
                            a.length,
                            o && " (Loading more available)",
                          ],
                        }),
                        o &&
                          g >= a.length - 2 &&
                          (0, s.jsx)("button", {
                            onClick: C,
                            disabled: d,
                            className:
                              "px-6 py-2  text-white font-medium border border-orange-700 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:border-orange-500 shadow-[0_0_20px_rgba(242,147,84,0.4)] hover:shadow-[0_5px_25px_rgba(246,112,20,0.6)] cursor-pointer font-corporate disabled:opacity-50 disabled:cursor-not-allowed",
                            children: d ? "Loading..." : "Load More Agents",
                          }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsx)("div", {
                  id: "agent-grid-container",
                  className:
                    "hidden md:block h-[calc(100vh-300px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2 p-4",
                  children: (0, s.jsxs)("div", {
                    className: "space-y-6",
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
                        children: a.map((e) =>
                          (0, s.jsx)(
                            y,
                            {
                              agent: e,
                              onSelect: l,
                              onFavorite: n,
                              isFavorited: i.includes(e.id),
                            },
                            e.id
                          )
                        ),
                      }),
                      o &&
                        (0, s.jsx)("div", {
                          className: "flex justify-center pt-8 pb-4",
                          children: d
                            ? (0, s.jsx)("div", {
                                className:
                                  "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full",
                                children: Array.from({ length: 3 }).map(
                                  (e, a) =>
                                    (0, s.jsx)(w, {}, "loading-more-".concat(a))
                                ),
                              })
                            : (0, s.jsx)("button", {
                                onClick: C,
                                className:
                                  "px-8 py-3  text-white font-medium border border-orange-700 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:border-orange-500 shadow-[0_0_20px_rgba(242,147,84,0.4)] hover:shadow-[0_5px_25px_rgba(246,112,20,0.6)] cursor-pointer font-corporate",
                                children: "Load More Agents",
                              }),
                        }),
                    ],
                  }),
                }),
              ],
            })
          : (0, s.jsx)("div", {
              className: "w-full",
              children: (0, s.jsxs)("div", {
                className:
                  "flex flex-col items-center justify-center h-64 text-center px-4",
                children: [
                  (0, s.jsx)("div", {
                    className:
                      "w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mb-4",
                    children: (0, s.jsx)("span", {
                      className: "text-3xl text-gray-400",
                      children: "\uD83E\uDD16",
                    }),
                  }),
                  (0, s.jsx)("h3", {
                    className:
                      "text-xl font-semibold text-white mb-2 font-corporate",
                    children: "No agents found",
                  }),
                  (0, s.jsx)("p", {
                    className: "text-gray-400 max-w-md",
                    children:
                      "Try adjusting your filters or search terms to find the perfect trading agents.",
                  }),
                ],
              }),
            });
      }
      var k = t(85055);
      function A() {
        let e = (0, l.useRouter)(),
          [a, t] = (0, r.useState)(!1),
          [n, i] = (0, r.useState)([]),
          [o, d] = (0, r.useState)([]),
          [m, g] = (0, r.useState)(!0),
          [u, x] = (0, r.useState)(1),
          [p, b] = (0, r.useState)({
            search: "",
            sortBy: "roi30d",
            sortOrder: "desc",
            riskLevel: "all",
            type: "all",
            chain: "all",
          }),
          v = (0, r.useMemo)(
            () =>
              (0, k.As)(
                k.bl,
                p.search,
                p.sortBy,
                p.sortOrder,
                p.riskLevel,
                p.type,
                p.chain
              ),
            [p]
          );
        (0, r.useMemo)(() => {
          let e = 6 * u;
          d(v.slice(0, e)), g(e < v.length);
        }, [v, u]),
          (0, r.useEffect)(() => {
            x(1);
          }, [p]);
        let y = (0, r.useCallback)((e) => {
            b((a) => ({ ...a, ...e }));
          }, []),
          f = (0, r.useCallback)(async () => {
            m &&
              !a &&
              (t(!0),
              await new Promise((e) => setTimeout(e, 1e3)),
              x((e) => e + 1),
              t(!1));
          }, [m, a]),
          j = (0, r.useCallback)(
            (a) => {
              console.log("Selected agent:", a),
                e.push("/marketplace/agent/".concat(a.id));
            },
            [e]
          ),
          w = (0, r.useCallback)((e) => {
            i((a) => (a.includes(e) ? a.filter((a) => a !== e) : [...a, e]));
          }, []),
          A = (0, r.useCallback)(() => {
            console.log("Deploy new agent");
          }, []);
        return (0, s.jsx)("div", {
          className: "bg-black text-white",
          children: (0, s.jsxs)("main", {
            className: "px-4 sm:px-8 lg:px-12 py-6",
            children: [
              (0, s.jsx)(c, { filters: p, onFiltersChange: y }),
              (0, s.jsxs)("div", {
                className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8",
                children: [
                  (0, s.jsx)("div", {
                    className: "hidden lg:block lg:col-span-3",
                    children: (0, s.jsx)(h, {
                      stats: k.hm,
                      onFiltersChange: y,
                      onDeployAgent: A,
                    }),
                  }),
                  (0, s.jsxs)("div", {
                    className: "lg:col-span-9",
                    children: [
                      (0, s.jsx)("div", {
                        className: "mb-0",
                        children: (0, s.jsx)("div", {
                          className:
                            "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                          children: (0, s.jsx)("div", {
                            className: "lg:hidden",
                            children: (0, s.jsx)("button", {
                              onClick: () => {},
                              className:
                                "px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-sm font-corporate hover:bg-gray-700 transition-colors",
                              children: "Filters & Stats",
                            }),
                          }),
                        }),
                      }),
                      (0, s.jsx)(N, {
                        agents: o,
                        isLoading: a && 0 === o.length,
                        onAgentSelect: j,
                        onAgentFavorite: w,
                        favoriteAgentIds: n,
                        hasMore: m,
                        onLoadMore: f,
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsx)("div", { className: "lg:hidden" }),
            ],
          }),
        });
      }
    },
    47924: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => s });
      let s = (0, t(19946).A)("search", [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
      ]);
    },
    68500: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => s });
      let s = (0, t(19946).A)("trending-down", [
        ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
        ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }],
      ]);
    },
    75525: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => s });
      let s = (0, t(19946).A)("shield", [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y",
          },
        ],
      ]);
    },
    79397: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => s });
      let s = (0, t(19946).A)("activity", [
        [
          "path",
          {
            d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
            key: "169zse",
          },
        ],
      ]);
    },
    85055: (e, a, t) => {
      "use strict";
      t.d(a, { As: () => l, bl: () => s, hm: () => r });
      let s = [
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
      function l(e, a, t, s, r, l, n) {
        let i = [...e];
        if (a.trim()) {
          let e = a.toLowerCase().trim();
          i = i.filter(
            (a) =>
              a.name.toLowerCase().includes(e) ||
              a.description.toLowerCase().includes(e) ||
              a.tags.some((a) => a.toLowerCase().includes(e)) ||
              a.strategy.toLowerCase().includes(e)
          );
        }
        return (
          "all" !== r && (i = i.filter((e) => e.riskLevel === r)),
          "all" !== l && (i = i.filter((e) => e.type === l)),
          "all" !== n && (i = i.filter((e) => e.chain === n)),
          i.sort((e, a) => {
            var r, l, n, i;
            let o, c;
            if ("smart-rebalancer-01" === e.id) return -1;
            if ("smart-rebalancer-01" === a.id) return 1;
            switch (t) {
              case "roi30d":
                (o = null != (r = e.roi30d) ? r : -1 / 0),
                  (c = null != (l = a.roi30d) ? l : -1 / 0);
                break;
              case "apy":
                (o = parseFloat(e.apy.replace("%", ""))),
                  (c = parseFloat(a.apy.replace("%", "")));
                break;
              case "tvl":
                (o =
                  parseFloat(e.tvl.replace(/[$M,K]/g, "").replace("M", "")) *
                  (e.tvl.includes("M") ? 1e6 : 1e3)),
                  (c =
                    parseFloat(a.tvl.replace(/[$M,K]/g, "").replace("M", "")) *
                    (a.tvl.includes("M") ? 1e6 : 1e3));
                break;
              case "sharpe":
                (o = e.sharpeRatio), (c = a.sharpeRatio);
                break;
              case "name":
                (o = e.name.toLowerCase()), (c = a.name.toLowerCase());
                break;
              default:
                (o = null != (n = e.roi30d) ? n : -1 / 0),
                  (c = null != (i = a.roi30d) ? i : -1 / 0);
            }
            return "asc" === s
              ? o > c
                ? 1
                : o < c
                ? -1
                : 0
              : o < c
              ? 1
              : o > c
              ? -1
              : 0;
          }),
          i
        );
      }
    },
  },
  (e) => {
    var a = (a) => e((e.s = a));
    e.O(0, [8441, 1684, 7358], () => a(11638)), (_N_E = e.O());
  },
]);
