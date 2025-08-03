(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4200],
  {
    10238: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("gift", [
        [
          "rect",
          { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" },
        ],
        ["path", { d: "M12 8v13", key: "1c76mn" }],
        [
          "path",
          { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" },
        ],
        [
          "path",
          {
            d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
            key: "1ihvrl",
          },
        ],
      ]);
    },
    19946: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => x });
      var t = a(12115);
      let l = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
        r = (e) =>
          e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, s, a) =>
            a ? a.toUpperCase() : s.toLowerCase()
          ),
        i = (e) => {
          let s = r(e);
          return s.charAt(0).toUpperCase() + s.slice(1);
        },
        n = function () {
          for (var e = arguments.length, s = Array(e), a = 0; a < e; a++)
            s[a] = arguments[a];
          return s
            .filter((e, s, a) => !!e && "" !== e.trim() && a.indexOf(e) === s)
            .join(" ")
            .trim();
        },
        d = (e) => {
          for (let s in e)
            if (s.startsWith("aria-") || "role" === s || "title" === s)
              return !0;
        };
      var o = {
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
      let c = (0, t.forwardRef)((e, s) => {
          let {
            color: a = "currentColor",
            size: l = 24,
            strokeWidth: r = 2,
            absoluteStrokeWidth: i,
            className: c = "",
            children: x,
            iconNode: m,
            ...h
          } = e;
          return (0, t.createElement)(
            "svg",
            {
              ref: s,
              ...o,
              width: l,
              height: l,
              stroke: a,
              strokeWidth: i ? (24 * Number(r)) / Number(l) : r,
              className: n("lucide", c),
              ...(!x && !d(h) && { "aria-hidden": "true" }),
              ...h,
            },
            [
              ...m.map((e) => {
                let [s, a] = e;
                return (0, t.createElement)(s, a);
              }),
              ...(Array.isArray(x) ? x : [x]),
            ]
          );
        }),
        x = (e, s) => {
          let a = (0, t.forwardRef)((a, r) => {
            let { className: d, ...o } = a;
            return (0, t.createElement)(c, {
              ref: r,
              iconNode: s,
              className: n("lucide-".concat(l(i(e))), "lucide-".concat(e), d),
              ...o,
            });
          });
          return (a.displayName = i(e)), a;
        };
    },
    33109: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("trending-up", [
        ["path", { d: "M16 7h6v6", key: "box55l" }],
        ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
      ]);
    },
    33720: (e, s, a) => {
      Promise.resolve().then(a.bind(a, 82030));
    },
    40646: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("circle-check-big", [
        ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
        ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
      ]);
    },
    51154: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("loader-circle", [
        ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }],
      ]);
    },
    54416: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("x", [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
      ]);
    },
    71539: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("zap", [
        [
          "path",
          {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db",
          },
        ],
      ]);
    },
    82030: (e, s, a) => {
      "use strict";
      a.r(s), a.d(s, { default: () => w });
      var t = a(95155),
        l = a(12115),
        r = a(2145),
        i = a(56043),
        n = a(19946);
      let d = (0, n.A)("coins", [
        ["circle", { cx: "8", cy: "8", r: "6", key: "3yglwk" }],
        ["path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18", key: "t5s6rm" }],
        ["path", { d: "M7 6h1v4", key: "1obek4" }],
        ["path", { d: "m16.71 13.88.7.71-2.82 2.82", key: "1rbuyh" }],
      ]);
      var o = a(33109);
      let c = (0, n.A)("award", [
          [
            "path",
            {
              d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
              key: "1yiouv",
            },
          ],
          ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
        ]),
        x = (0, n.A)("clock", [
          ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
          ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
        ]);
      function m(e) {
        let {
            totalStaked: s,
            apy: a,
            totalRewards: l,
            stakingPeriod: r,
            isLoading: i = !1,
          } = e,
          n = [
            {
              label: "Total Value Staked",
              value: 0,
              icon: d,
              color: "text-orange-400",
              bgColor: "bg-orange-500/10",
            },
            {
              label: "Current APY",
              value: a,
              icon: o.A,
              color: "text-lime-400",
              bgColor: "bg-lime-500/10",
            },
            {
              label: "Total Rewards",
              value: l,
              icon: c,
              color: "text-purple-400",
              bgColor: "bg-purple-500/10",
            },
            {
              label: "Lock Period",
              value: r,
              icon: x,
              color: "text-blue-400",
              bgColor: "bg-blue-500/10",
            },
          ];
        return (0, t.jsx)("div", {
          className:
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8",
          children: n.map((e, s) => {
            let a = e.icon;
            return (0, t.jsxs)(
              "div",
              {
                className:
                  "border-2 border-[#1c1c1c] rounded-xl p-6 bg-[#0a0a0a] transition-all duration-300 hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] group",
                children: [
                  (0, t.jsx)("div", {
                    className: "flex items-center justify-between mb-4",
                    children: (0, t.jsx)("div", {
                      className: "p-3 rounded-lg "
                        .concat(e.bgColor, " ")
                        .concat(
                          e.color,
                          " transition-all duration-300 group-hover:scale-110"
                        ),
                      children: (0, t.jsx)(a, { size: 24 }),
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    className: "space-y-1",
                    children: [
                      (0, t.jsx)("p", {
                        className: "text-gray-400 text-sm font-corporate",
                        children: e.label,
                      }),
                      i
                        ? (0, t.jsx)("div", {
                            className: "h-8 bg-gray-800 rounded animate-pulse",
                          })
                        : (0, t.jsx)("p", {
                            className:
                              "text-2xl font-bold text-white font-paul-grotesk",
                            children: e.value,
                          }),
                    ],
                  }),
                ],
              },
              s
            );
          }),
        });
      }
      let h = (0, n.A)("info", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 16v-4", key: "1dtifu" }],
        ["path", { d: "M12 8h.01", key: "e9boi3" }],
      ]);
      function g(e) {
        let {
            totalStaked: s,
            dynamicAPY: a,
            userStaked: r,
            pendingRewards: i,
            canUnstake: n,
            timeUntilUnstake: o,
            onStake: c,
            onUnstake: m,
            onClaim: g,
          } = e,
          [b, p] = (0, l.useState)(!1),
          u = parseFloat(r) > 0,
          j = parseFloat(i) > 0;
        return (0, t.jsxs)("div", {
          className:
            "border-2 border-[#1c1c1c] rounded-xl bg-[#0a0a0a] transition-all duration-300 hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] overflow-hidden",
          children: [
            (0, t.jsxs)("div", {
              className: "p-6 lg:p-8",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("h2", {
                          className:
                            "text-2xl lg:text-3xl font-bold text-white font-paul-grotesk mb-2",
                          children: "DATAI Staking Pool",
                        }),
                        (0, t.jsx)("p", {
                          className: "text-gray-400 font-corporate",
                          children:
                            "Stake DATAI to earn rewards with dynamic APY",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "text-left lg:text-right",
                      children: [
                        (0, t.jsx)("p", {
                          className:
                            "text-gray-400 text-sm font-corporate mb-1",
                          children: "Current APY",
                        }),
                        (0, t.jsxs)("p", {
                          className:
                            "text-3xl lg:text-4xl font-bold text-lime-400",
                          children: [a, "%"],
                        }),
                        (0, t.jsx)("p", {
                          className: "text-xs text-gray-500 mt-1",
                          children: "Dynamic rate",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "bg-[#050505] rounded-lg p-4",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "flex items-center gap-2 text-gray-400 text-sm mb-2",
                          children: [
                            (0, t.jsx)(d, { size: 18 }),
                            (0, t.jsx)("span", {
                              className: "font-corporate",
                              children: "Total Staked",
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          className: "text-xl font-bold text-white",
                          children: "0 DATAI",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "bg-[#050505] rounded-lg p-4",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "flex items-center gap-2 text-gray-400 text-sm mb-2",
                          children: [
                            (0, t.jsx)(x, { size: 18 }),
                            (0, t.jsx)("span", {
                              className: "font-corporate",
                              children: "Unstake Cooldown",
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          className: "text-xl font-bold text-white",
                          children: "24 hours",
                        }),
                      ],
                    }),
                  ],
                }),
                u &&
                  (0, t.jsxs)("div", {
                    className: "border-t border-[#1c1c1c] pt-6 mb-6",
                    children: [
                      (0, t.jsx)("h3", {
                        className: "text-lg font-semibold text-white mb-4",
                        children: "Your Position",
                      }),
                      (0, t.jsxs)("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "bg-[#050505] rounded-lg p-4",
                            children: [
                              (0, t.jsx)("p", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Staked Amount",
                              }),
                              (0, t.jsxs)("p", {
                                className: "text-xl font-bold text-white",
                                children: [r, " DATAI"],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "bg-[#050505] rounded-lg p-4",
                            children: [
                              (0, t.jsx)("p", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Pending Rewards",
                              }),
                              (0, t.jsxs)("p", {
                                className: "text-xl font-bold text-lime-400",
                                children: [i, " DATAI"],
                              }),
                            ],
                          }),
                        ],
                      }),
                      !n &&
                        o &&
                        (0, t.jsx)("div", {
                          className:
                            "mt-4 bg-orange-500/10 border border-orange-500/20 rounded-lg p-4",
                          children: (0, t.jsxs)("div", {
                            className: "flex items-start gap-2",
                            children: [
                              (0, t.jsx)(x, {
                                size: 18,
                                className: "text-orange-400 mt-0.5",
                              }),
                              (0, t.jsxs)("div", {
                                className: "flex-1",
                                children: [
                                  (0, t.jsx)("p", {
                                    className:
                                      "text-orange-400 text-sm font-semibold",
                                    children: "Unstake Cooldown Active",
                                  }),
                                  (0, t.jsxs)("p", {
                                    className: "text-gray-300 text-xs mt-1",
                                    children: ["You can unstake again in ", o],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                    ],
                  }),
                (0, t.jsxs)("div", {
                  className: "flex flex-col sm:flex-row gap-3",
                  children: [
                    (0, t.jsx)("button", {
                      onClick: c,
                      className:
                        "flex-1 px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-600 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]",
                      children: "Stake DATAI",
                    }),
                    u &&
                      (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)("button", {
                            onClick: m,
                            disabled: !n,
                            className:
                              "flex-1 px-6 py-3 bg-[#1c1c1c] text-white rounded-xl font-semibold transition-all duration-300 hover:bg-[#2c2c2c] border border-[#2c2c2c] disabled:bg-gray-800 disabled:text-gray-500 disabled:border-gray-700 disabled:cursor-not-allowed",
                            children: "Unstake",
                          }),
                          (0, t.jsx)("button", {
                            onClick: g,
                            disabled: !j,
                            className:
                              "flex-1 px-6 py-3 bg-lime-500 text-black rounded-xl font-semibold transition-all duration-300 hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.5)] disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed",
                            children: "Claim Rewards",
                          }),
                        ],
                      }),
                  ],
                }),
                (0, t.jsx)("button", {
                  onClick: () => p(!b),
                  className:
                    "w-full mt-6 text-gray-400 text-sm font-corporate hover:text-white transition-colors",
                  children: b ? "View Less" : "View Pool Details",
                }),
              ],
            }),
            b &&
              (0, t.jsxs)("div", {
                className: "border-t border-[#1c1c1c] p-6 lg:p-8 bg-[#050505]",
                children: [
                  (0, t.jsx)("h4", {
                    className: "text-white font-semibold mb-4",
                    children: "Pool Information",
                  }),
                  (0, t.jsxs)("div", {
                    className: "space-y-3 text-sm",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex justify-between",
                        children: [
                          (0, t.jsx)("span", {
                            className: "text-gray-400",
                            children: "Reward Distribution",
                          }),
                          (0, t.jsx)("span", {
                            className: "text-white",
                            children: "Continuous (per second)",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex justify-between",
                        children: [
                          (0, t.jsx)("span", {
                            className: "text-gray-400",
                            children: "Unstake Cooldown",
                          }),
                          (0, t.jsx)("span", {
                            className: "text-orange-400",
                            children: "24 hours between unstakes",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex justify-between",
                        children: [
                          (0, t.jsx)("span", {
                            className: "text-gray-400",
                            children: "Minimum Stake",
                          }),
                          (0, t.jsx)("span", {
                            className: "text-white",
                            children: "No minimum",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex justify-between",
                        children: [
                          (0, t.jsx)("span", {
                            className: "text-gray-400",
                            children: "APY Formula",
                          }),
                          (0, t.jsx)("span", {
                            className: "text-white",
                            children: "Dynamic (30% max, decreases with TVL)",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className:
                      "mt-6 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4",
                    children: (0, t.jsxs)("div", {
                      className: "flex items-start gap-2",
                      children: [
                        (0, t.jsx)(h, {
                          size: 18,
                          className: "text-blue-400 mt-0.5",
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex-1",
                          children: [
                            (0, t.jsx)("p", {
                              className:
                                "text-blue-400 text-sm font-semibold mb-1",
                              children: "Dynamic APY",
                            }),
                            (0, t.jsx)("p", {
                              className: "text-gray-300 text-xs",
                              children:
                                "APY starts at 30% and decreases as more DATAI is staked. The formula ensures sustainable rewards: APY = min(30%, 2.8%/√(TVL) + 1.6%)",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
          ],
        });
      }
      var b = a(54416),
        p = a(51154),
        u = a(40646),
        j = a(92138);
      function N(e) {
        let {
            isOpen: s,
            onClose: a,
            poolName: r,
            apy: i,
            userBalance: n,
            mode: d,
            currentStake: o = "0",
            hasAllowance: c,
            onApprove: x,
            onStake: m,
            onUnstake: g,
            isApproving: N,
            isStaking: f,
            isUnstaking: y,
          } = e,
          [v, k] = (0, l.useState)(""),
          [w, A] = (0, l.useState)(""),
          [R, C] = (0, l.useState)(!1);
        if (
          ((0, l.useEffect)(() => {
            v && "stake" === d ? C(!c(v)) : C(!1);
          }, [v, d, c]),
          !s)
        )
          return null;
        let F = (e) => {
            if (/^\d*\.?\d*$/.test(e)) {
              k(e), A("");
              let s = "stake" === d ? n : o;
              parseFloat(e) > parseFloat(s) && A("Insufficient balance");
            }
          },
          S = async () => {
            v && 0 !== parseFloat(v) && (await x(v));
          },
          _ = async () => {
            if (!v || 0 === parseFloat(v))
              return void A("Please enter an amount");
            "stake" === d ? await m(v) : await g(v), f || y || a();
          },
          X = N || f || y;
        return (0, t.jsx)("div", {
          className:
            "fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4",
          children: (0, t.jsx)("div", {
            className:
              "bg-black border-2 border-[#1c1c1c] rounded-xl shadow-lg w-full max-w-md",
            children: (0, t.jsxs)("div", {
              className: "p-6",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex items-center justify-between mb-6",
                  children: [
                    (0, t.jsx)("h3", {
                      className:
                        "text-xl font-bold text-white font-paul-grotesk",
                      children: "stake" === d ? "Stake DATAI" : "Unstake DATAI",
                    }),
                    (0, t.jsx)("button", {
                      onClick: a,
                      disabled: X,
                      className:
                        "text-gray-500 hover:text-white transition-colors disabled:opacity-50",
                      children: (0, t.jsx)(b.A, { size: 20 }),
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "bg-[#0a0a0a] border border-[#1c1c1c] rounded-lg p-4 mb-6",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex justify-between items-center",
                      children: [
                        (0, t.jsx)("span", {
                          className: "text-gray-400 text-sm",
                          children: "Pool",
                        }),
                        (0, t.jsx)("span", {
                          className: "text-white font-semibold",
                          children: r,
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex justify-between items-center mt-2",
                      children: [
                        (0, t.jsx)("span", {
                          className: "text-gray-400 text-sm",
                          children: "APY",
                        }),
                        (0, t.jsx)("span", {
                          className: "text-lime-400 font-semibold",
                          children: i,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "mb-6",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex justify-between items-center mb-2",
                      children: [
                        (0, t.jsx)("label", {
                          className: "text-gray-400 text-sm font-corporate",
                          children: "Amount",
                        }),
                        (0, t.jsxs)("span", {
                          className: "text-gray-400 text-sm",
                          children: [
                            "Balance: ",
                            "stake" === d ? n : o,
                            " DATAI",
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "relative",
                      children: [
                        (0, t.jsx)("input", {
                          type: "text",
                          value: v,
                          onChange: (e) => F(e.target.value),
                          placeholder: "0.0",
                          disabled: X,
                          className:
                            "w-full bg-[#0a0a0a] border-2 border-[#1c1c1c] rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-orange-500 pr-20 disabled:opacity-50",
                        }),
                        (0, t.jsx)("button", {
                          onClick: () => {
                            "stake" === d ? k(n) : k(o), A("");
                          },
                          disabled: X,
                          className:
                            "absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-orange-500/20 text-orange-400 rounded text-sm font-semibold hover:bg-orange-500/30 transition-colors disabled:opacity-50",
                          children: "MAX",
                        }),
                      ],
                    }),
                    w &&
                      (0, t.jsx)("p", {
                        className: "text-red-400 text-sm mt-2",
                        children: w,
                      }),
                  ],
                }),
                "stake" === d &&
                  v &&
                  parseFloat(v) > 0 &&
                  (0, t.jsx)("div", {
                    className:
                      "bg-[#0a0a0a] border border-lime-500/20 rounded-lg p-4 mb-6",
                    children: (0, t.jsxs)("div", {
                      className: "flex items-start gap-2",
                      children: [
                        (0, t.jsx)(h, {
                          size: 16,
                          className: "text-lime-400 mt-0.5",
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex-1",
                          children: [
                            (0, t.jsx)("p", {
                              className:
                                "text-lime-400 text-sm font-semibold mb-1",
                              children: "Estimated Daily Rewards",
                            }),
                            (0, t.jsxs)("p", {
                              className: "text-white text-lg font-bold",
                              children: [
                                v && 0 !== parseFloat(v)
                                  ? (
                                      (parseFloat(v) * (parseFloat(i) / 100)) /
                                      365
                                    ).toFixed(4)
                                  : "0",
                                " DATAI",
                              ],
                            }),
                            (0, t.jsx)("p", {
                              className: "text-gray-400 text-xs mt-1",
                              children: "Based on current APY",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                "unstake" === d &&
                  (0, t.jsx)("div", {
                    className:
                      "bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6",
                    children: (0, t.jsxs)("div", {
                      className: "flex items-start gap-2",
                      children: [
                        (0, t.jsx)(h, {
                          size: 16,
                          className: "text-blue-400 mt-0.5",
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex-1",
                          children: [
                            (0, t.jsx)("p", {
                              className:
                                "text-blue-400 text-sm font-semibold mb-1",
                              children: "Unstake Information",
                            }),
                            (0, t.jsx)("p", {
                              className: "text-gray-300 text-xs",
                              children:
                                "After unstaking, there is a 24-hour cooldown period before you can unstake again.",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                "stake" === d && R
                  ? (0, t.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        (0, t.jsx)("button", {
                          onClick: S,
                          disabled: N || !v || 0 === parseFloat(v) || !!w,
                          className:
                            "w-full px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold transition-all duration-300 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                          children: N
                            ? (0, t.jsxs)(t.Fragment, {
                                children: [
                                  (0, t.jsx)(p.A, {
                                    size: 20,
                                    className: "animate-spin",
                                  }),
                                  "Approving...",
                                ],
                              })
                            : (0, t.jsxs)(t.Fragment, {
                                children: [
                                  (0, t.jsx)(u.A, { size: 20 }),
                                  "Approve DATAI",
                                ],
                              }),
                        }),
                        (0, t.jsx)("p", {
                          className: "text-gray-400 text-xs text-center",
                          children:
                            "You need to approve the staking contract to spend your DATAI tokens",
                        }),
                      ],
                    })
                  : (0, t.jsx)("button", {
                      onClick: _,
                      disabled: X || !!w || !v || 0 === parseFloat(v),
                      className:
                        "w-full px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-600 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                      children: X
                        ? (0, t.jsxs)(t.Fragment, {
                            children: [
                              (0, t.jsx)(p.A, {
                                size: 20,
                                className: "animate-spin",
                              }),
                              N
                                ? "Approving..."
                                : "stake" === d
                                ? "Staking..."
                                : "Unstaking...",
                            ],
                          })
                        : (0, t.jsxs)(t.Fragment, {
                            children: [
                              "stake" === d ? "Stake DATAI" : "Unstake DATAI",
                              (0, t.jsx)(j.A, { size: 20 }),
                            ],
                          }),
                    }),
              ],
            }),
          }),
        });
      }
      var f = a(10238),
        y = a(71539);
      function v(e) {
        let {
            totalRewards: s,
            claimableRewards: a,
            rewardRate: l,
            nextRewardTime: r,
            isLoading: i = !1,
            isClaiming: n = !1,
            onClaim: d,
          } = e,
          c = async () => {
            d && (await d());
          };
        return (0, t.jsxs)("div", {
          className:
            "border-2 border-[#1c1c1c] rounded-xl bg-[#0a0a0a] p-6 transition-all duration-300 hover:border-orange-500/50",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between mb-6",
              children: [
                (0, t.jsx)("h2", {
                  className: "text-xl font-bold text-white font-paul-grotesk",
                  children: "Your Rewards",
                }),
                (0, t.jsx)("div", {
                  className: "p-2 bg-orange-500/10 rounded-lg text-orange-400",
                  children: (0, t.jsx)(f.A, { size: 24 }),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-6",
              children: [
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex items-center gap-2 text-gray-400 text-sm mb-2",
                      children: [
                        (0, t.jsx)(o.A, { size: 16 }),
                        (0, t.jsx)("span", {
                          className: "font-corporate",
                          children: "Total Earned",
                        }),
                      ],
                    }),
                    i
                      ? (0, t.jsx)("div", {
                          className: "h-8 bg-gray-800 rounded animate-pulse",
                        })
                      : (0, t.jsxs)("p", {
                          className: "text-2xl font-bold text-white",
                          children: [s, " DATAI"],
                        }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex items-center gap-2 text-gray-400 text-sm mb-2",
                      children: [
                        (0, t.jsx)(y.A, { size: 16 }),
                        (0, t.jsx)("span", {
                          className: "font-corporate",
                          children: "Claimable Now",
                        }),
                      ],
                    }),
                    i
                      ? (0, t.jsx)("div", {
                          className: "h-8 bg-gray-800 rounded animate-pulse",
                        })
                      : (0, t.jsxs)("p", {
                          className: "text-2xl font-bold text-lime-400",
                          children: [a, " DATAI"],
                        }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex items-center gap-2 text-gray-400 text-sm mb-2",
                      children: [
                        (0, t.jsx)(o.A, { size: 16 }),
                        (0, t.jsx)("span", {
                          className: "font-corporate",
                          children: "Daily Rate",
                        }),
                      ],
                    }),
                    i
                      ? (0, t.jsx)("div", {
                          className: "h-6 bg-gray-800 rounded animate-pulse",
                        })
                      : (0, t.jsxs)("p", {
                          className: "text-lg font-semibold text-white",
                          children: [l, " DATAI/day"],
                        }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex items-center gap-2 text-gray-400 text-sm mb-2",
                      children: [
                        (0, t.jsx)(x, { size: 16 }),
                        (0, t.jsx)("span", {
                          className: "font-corporate",
                          children: "Next Reward",
                        }),
                      ],
                    }),
                    i
                      ? (0, t.jsx)("div", {
                          className: "h-6 bg-gray-800 rounded animate-pulse",
                        })
                      : (0, t.jsx)("p", {
                          className: "text-lg font-semibold text-white",
                          children: r,
                        }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)("button", {
              onClick: c,
              disabled: n || 0 === parseFloat(a),
              className:
                "w-full px-6 py-3 bg-lime-500 text-black rounded-xl font-semibold transition-all duration-300 hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.5)] disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2",
              children: n
                ? (0, t.jsxs)(t.Fragment, {
                    children: [
                      (0, t.jsx)(p.A, { size: 20, className: "animate-spin" }),
                      "Claiming Rewards...",
                    ],
                  })
                : (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)(f.A, { size: 20 }), "Claim Rewards"],
                  }),
            }),
          ],
        });
      }
      var k = a(49961);
      function w() {
        let { isConnected: e, chain: s } = (0, r.F)(),
          [a, n] = (0, l.useState)("stake"),
          [d, o] = (0, l.useState)(!1),
          [c, x] = (0, l.useState)("0"),
          {
            totalStaked: h,
            dynamicAPY: b,
            userStaked: p,
            pendingRewards: u,
            nrxBalance: j,
            canUnstake: f,
            timeUntilUnstake: y,
            hasAllowance: w,
            isApproving: A,
            isStaking: R,
            isUnstaking: C,
            isClaiming: F,
            approveNRX: S,
            stake: _,
            unstake: X,
            claim: z,
            nrxTokenAddress: P,
          } = (0, k.T)();
        if (
          ((0, l.useEffect)(() => {
            u &&
              x((e) =>
                ((parseFloat(e) || 0) + (parseFloat(u) || 0)).toFixed(4)
              );
          }, [u]),
          !e)
        )
          return (0, t.jsx)("div", {
            className:
              "min-h-screen bg-black text-white flex items-center justify-center",
            children: (0, t.jsxs)("div", {
              className: "text-center p-8",
              children: [
                (0, t.jsx)("h1", {
                  className: "text-3xl font-bold mb-4 font-paul-grotesk",
                  children: "Connect Your Wallet",
                }),
                (0, t.jsx)("p", {
                  className: "text-gray-400 mb-6 font-corporate",
                  children:
                    "Please connect your wallet to access the staking page.",
                }),
                (0, t.jsx)(i.Lw.Custom, {
                  children: (e) => {
                    let { show: s } = e;
                    return (0, t.jsx)("button", {
                      onClick: s,
                      className:
                        "px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold transition-all hover:bg-orange-600 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]",
                      children: "Connect Wallet",
                    });
                  },
                }),
              ],
            }),
          });
        let L = async () => {
          await z();
        };
        return (0, t.jsxs)("div", {
          className: "min-h-screen bg-black text-white",
          children: [
            (0, t.jsx)("main", {
              className: "px-4 sm:px-8 lg:px-12 py-6",
              children: (0, t.jsxs)("div", {
                className: "max-w-7xl mx-auto",
                children: [
                  (0, t.jsxs)("div", {
                    className: "mb-8",
                    children: [
                      (0, t.jsx)("h1", {
                        className:
                          "text-3xl sm:text-4xl font-bold mb-2 font-paul-grotesk",
                        children: "DATAI Staking",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-400 font-corporate",
                        children:
                          "Stake your DATAI tokens to earn rewards with dynamic APY up to 30%.",
                      }),
                    ],
                  }),
                  !P &&
                    (0, t.jsx)("div", {
                      className:
                        "mb-6 bg-orange-500/10 border border-orange-500/20 rounded-lg p-4",
                      children: (0, t.jsx)("p", {
                        className: "text-orange-400 text-sm",
                        children:
                          "⚠️ DATAI token address not configured. Please set NEXT_PUBLIC_NRX_TOKEN_ADDRESS in your environment variables.",
                      }),
                    }),
                  s &&
                    1 !== s.id &&
                    (0, t.jsx)("div", {
                      className:
                        "mb-6 bg-red-500/10 border border-red-500/20 rounded-lg p-4",
                      children: (0, t.jsxs)("p", {
                        className: "text-red-400 text-sm",
                        children: [
                          "⚠️ Please switch to Ethereum Mainnet to use the staking feature. You are currently connected to ",
                          s.name,
                          ".",
                        ],
                      }),
                    }),
                  (0, t.jsx)(m, {
                    totalStaked: h
                      ? "".concat(parseFloat(h).toLocaleString(), " DATAI")
                      : "Loading...",
                    apy: "".concat(b, "%"),
                    totalRewards: c + " DATAI",
                    stakingPeriod: "No Lock",
                    isLoading: !h,
                  }),
                  (0, t.jsxs)("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
                    children: [
                      (0, t.jsx)("div", {
                        className: "lg:col-span-2",
                        children: (0, t.jsx)(g, {
                          totalStaked: h
                            ? "".concat(parseFloat(h).toLocaleString(), " DATAI")
                            : "0 DATAI",
                          dynamicAPY: b,
                          userStaked: parseFloat(p).toLocaleString(),
                          pendingRewards: parseFloat(u).toFixed(4),
                          canUnstake: f,
                          timeUntilUnstake: y,
                          onStake: () => {
                            n("stake"), o(!0);
                          },
                          onUnstake: () => {
                            n("unstake"), o(!0);
                          },
                          onClaim: L,
                        }),
                      }),
                      (0, t.jsx)("div", {
                        children: (0, t.jsx)(v, {
                          totalRewards: c,
                          claimableRewards: parseFloat(u).toFixed(4),
                          rewardRate: (
                            (parseFloat(p) * parseFloat(b)) /
                            100 /
                            365
                          ).toFixed(4),
                          nextRewardTime: "Real-time",
                          isClaiming: F,
                          onClaim: L,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, t.jsx)(N, {
              isOpen: d,
              onClose: () => o(!1),
              poolName: "DATAI Staking Pool",
              apy: "".concat(b, "%"),
              userBalance: j,
              mode: a,
              currentStake: p,
              hasAllowance: w,
              onApprove: S,
              onStake: _,
              onUnstake: X,
              isApproving: A,
              isStaking: R,
              isUnstaking: C,
            }),
          ],
        });
      }
    },
    92138: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => t });
      let t = (0, a(19946).A)("arrow-right", [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
      ]);
    },
  },
  (e) => {
    var s = (s) => e((e.s = s));
    e.O(
      0,
      [
        5018, 2145, 7212, 2657, 4134, 4065, 2288, 3272, 789, 2342, 8441, 1684,
        7358,
      ],
      () => s(33720)
    ),
      (_N_E = e.O());
  },
]);
