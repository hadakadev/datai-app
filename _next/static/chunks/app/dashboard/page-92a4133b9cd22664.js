(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5105],
  {
    18224: (e, r, s) => {
      "use strict";
      function t(e) {
        return e.state.chainId;
      }
      s.d(r, { i: () => n });
      var l = s(12115),
        o = s(53031);
      function n() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          r = (0, o.U)(e);
        return (0, l.useSyncExternalStore)(
          (e) =>
            (function (e, r) {
              let { onChange: s } = r;
              return e.subscribe((e) => e.chainId, s);
            })(r, { onChange: e }),
          () => t(r),
          () => t(r)
        );
      }
    },
    33095: (e, r, s) => {
      Promise.resolve().then(s.bind(s, 73195));
    },
    73195: (e, r, s) => {
      "use strict";
      s.r(r), s.d(r, { default: () => j });
      var t = s(95155),
        l = s(12115),
        o = s(2145),
        n = s(79074);
      let a = (e) => {
        let { width: r = "w-16" } = e;
        return (0, t.jsx)("div", {
          className: "".concat(
            r,
            " h-6 sm:h-7 lg:h-8 bg-orange-500/20 rounded-lg animate-pulse"
          ),
        });
      };
      function d(e) {
        let {
            earningsToday: r,
            activeAgents: s,
            totalTvl: l,
            isConnected: o,
            isLoading: n = !1,
          } = e,
          d = function (e) {
            let r =
              !(arguments.length > 1) ||
              void 0 === arguments[1] ||
              arguments[1];
            return n && o
              ? (0, t.jsx)(a, {})
              : o || r
              ? (0, t.jsx)("span", { children: e })
              : (0, t.jsx)("span", {
                  className: "text-gray-500",
                  children: "N/A",
                });
          };
        return (0, t.jsxs)("div", {
          className: "grid grid-cols-6 gap-4",
          children: [
            (0, t.jsxs)("div", {
              className:
                "col-span-6 sm:col-span-3 lg:col-span-2 border-2 border-[#130f0f] border-glow-hover-subtle py-6 px-6 rounded-xl bg-gradient-to-br from-orange-500/5 to-transparent",
              children: [
                (0, t.jsx)("div", {
                  className:
                    "text-orange-400 text-sm sm:text-base lg:text-lg mb-2 font-corporate uppercase tracking-wider",
                  children: "Earnings Today",
                }),
                (0, t.jsx)("div", {
                  className:
                    "text-2xl sm:text-3xl lg:text-4xl font-bold font-paul-grotesk",
                  children: d(r, !1),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "col-span-6 sm:col-span-3 lg:col-span-2 border-2 border-[#130f0f] border-glow-hover-subtle py-6 px-6 rounded-xl bg-gradient-to-br from-blue-500/5 to-transparent",
              children: [
                (0, t.jsx)("div", {
                  className:
                    "text-blue-400 text-sm sm:text-base lg:text-lg mb-2 font-corporate uppercase tracking-wider",
                  children: "Active Agents",
                }),
                (0, t.jsx)("div", {
                  className:
                    "text-2xl sm:text-3xl lg:text-4xl font-bold font-paul-grotesk",
                  children: d(s, !1),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "col-span-6 sm:col-span-3 lg:col-span-2 border-2 border-[#130f0f] border-glow-hover-subtle py-6 px-6 rounded-xl bg-gradient-to-br from-green-500/5 to-transparent",
              children: [
                (0, t.jsx)("div", {
                  className:
                    "text-green-400 text-sm sm:text-base lg:text-lg mb-2 font-corporate uppercase tracking-wider",
                  children: "Total TVL",
                }),
                (0, t.jsx)("div", {
                  className:
                    "text-2xl sm:text-3xl lg:text-4xl font-bold font-paul-grotesk",
                  children: d(l, !0),
                }),
              ],
            }),
          ],
        });
      }
      let i = (0, s(19946).A)("lock", [
          [
            "rect",
            {
              width: "18",
              height: "11",
              x: "3",
              y: "11",
              rx: "2",
              ry: "2",
              key: "1w4ew1",
            },
          ],
          ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
        ]),
        c = (e) => {
          let { title: r } = e;
          return (0, t.jsx)("div", {
            className:
              "relative border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6 bg-black min-h-[300px] flex flex-col items-center justify-center",
            children: (0, t.jsxs)("div", {
              className: "text-center",
              children: [
                (0, t.jsx)(i, {
                  className: "w-12 h-12 text-orange-500/50 mx-auto mb-4",
                }),
                (0, t.jsx)("h3", {
                  className: "text-xl font-bold text-white mb-2 font-corporate",
                  children: r,
                }),
                (0, t.jsx)("p", {
                  className: "text-lg font-bold text-orange-400",
                  children: "Coming Soon",
                }),
                (0, t.jsx)("p", {
                  className: "text-gray-400 mt-2",
                  children: "This feature is currently under development.",
                }),
              ],
            }),
          });
        };
      function x() {
        return (0, t.jsx)(c, { title: "Portfolio Growth" });
      }
      function u() {
        return (0, t.jsx)(c, { title: "Exposure Breakdown" });
      }
      function b() {
        return (0, t.jsx)(c, { title: "Per-Agent ROI Heatmap" });
      }
      function g() {
        return (0, t.jsx)(c, { title: "Upcoming Actions Queue" });
      }
      var m = s(29804);
      function h() {
        return (0, t.jsx)(c, { title: "Rewards Breakdown" });
      }
      function p() {
        return (0, t.jsx)(c, { title: "Bond Health Meter" });
      }
      function f() {
        return (0, t.jsx)(c, { title: "Security Alerts" });
      }
      var v = s(67537);
      function j() {
        let { isConnected: e } = (0, o.F)(),
          { stats: r, tokenBalances: s, activities: a } = (0, n.e)(),
          [i, c] = (0, l.useState)(!1),
          [j, N] = (0, l.useState)(e);
        return (
          (0, l.useEffect)(() => {
            if (e && !j) {
              c(!0);
              let e = setTimeout(() => {
                c(!1);
              }, 1500 * Math.random() + 1500);
              return () => clearTimeout(e);
            }
            N(e);
          }, [e, j]),
          (0, t.jsxs)("div", {
            className: "min-h-screen bg-black text-white",
            children: [
              (0, t.jsx)("main", {
                className: "px-4 sm:px-8 lg:px-12 py-6 sm:py-8",
                children: (0, t.jsxs)("div", {
                  className: "grid grid-cols-12 gap-6",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "col-span-12 lg:col-span-6 space-y-6",
                      children: [
                        (0, t.jsx)(d, {
                          earningsToday: r.earningsToday,
                          activeAgents: r.activeAgents,
                          totalTvl: r.totalTvl,
                          isConnected: e,
                          isLoading: i,
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                          children: (0, t.jsx)(x, {}),
                        }),
                        (0, t.jsxs)("div", {
                          className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                              children: (0, t.jsx)(u, {}),
                            }),
                            (0, t.jsx)("div", {
                              className:
                                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4",
                              children: (0, t.jsx)(v.A, {
                                activities: a,
                                isConnected: e,
                                isLoading: i,
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                          children: (0, t.jsx)(b, {}),
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                          children: (0, t.jsx)(g, {}),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "col-span-12 lg:col-span-6 space-y-6",
                      children: [
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-4",
                          children: (0, t.jsx)(m.A, {
                            balances: s,
                            isConnected: e,
                            isLoading: i,
                          }),
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                          children: (0, t.jsx)(h, {}),
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                          children: (0, t.jsx)(p, {}),
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl p-6",
                          children: (0, t.jsx)(f, {}),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.jsx)("footer", {
                className: "px-4 sm:px-8 lg:px-12 py-6",
                children: (0, t.jsx)("div", {
                  className:
                    "text-gray-400 text-sm sm:text-base text-center lg:text-right",
                  children: "\xa9 2025 Datai Network",
                }),
              }),
            ],
          })
        );
      }
    },
  },
  (e) => {
    var r = (r) => e((e.s = r));
    e.O(
      0,
      [7546, 2145, 4134, 6766, 6503, 660, 2226, 4082, 8441, 1684, 7358],
      () => r(33095)
    ),
      (_N_E = e.O());
  },
]);
