(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8974],
  {
    7676: (e, t, s) => {
      Promise.resolve().then(s.bind(s, 63319));
    },
    32610: (e, t, s) => {
      "use strict";
      s.d(t, { X: () => x });
      var a = s(2145),
        l = s(76149),
        r = s(26719),
        n = s(18224),
        o = s(75887),
        i = s(18969),
        c = s(1405),
        d = s(12115);
      function x() {
        let { address: e, isConnected: t, status: s } = (0, a.F)(),
          { connect: x, connectors: m } = (0, l.e)(),
          { disconnect: u } = (0, r.u)(),
          [h, g] = (0, d.useState)(!1),
          b = (0, n.i)(),
          { switchChain: p } = (0, o.R)(),
          { data: f } = (0, i.A)({ address: e }),
          v = f ? (0, c.J)(f.value, f.decimals) : "0";
        return (
          (0, d.useEffect)(() => {
            "reconnecting" !== s && g(!0);
          }, [s]),
          {
            address: e,
            isConnected: t && h,
            isReady: h,
            status: s,
            connect: x,
            disconnect: u,
            connectors: m,
            chainId: b,
            balance: v,
            balanceData: f,
            switchNetwork: async (e) => {
              try {
                return await p({ chainId: e }), !0;
              } catch (e) {
                return console.error("Failed to switch network:", e), !1;
              }
            },
          }
        );
      }
    },
    35695: (e, t, s) => {
      "use strict";
      var a = s(18999);
      s.o(a, "useParams") &&
        s.d(t, {
          useParams: function () {
            return a.useParams;
          },
        }),
        s.o(a, "usePathname") &&
          s.d(t, {
            usePathname: function () {
              return a.usePathname;
            },
          }),
        s.o(a, "useRouter") &&
          s.d(t, {
            useRouter: function () {
              return a.useRouter;
            },
          });
    },
    63319: (e, t, s) => {
      "use strict";
      s.r(t), s.d(t, { default: () => f });
      var a = s(95155),
        l = s(12115),
        r = s(35695),
        n = s(32610),
        o = s(79074),
        i = s(49961);
      let c = (e) => {
        let { width: t = "w-16" } = e;
        return (0, a.jsx)("div", {
          className: "".concat(
            t,
            " h-6 sm:h-7 lg:h-8 bg-orange-500/20 rounded-lg animate-pulse"
          ),
        });
      };
      function d(e) {
        let {
            totalValueStaked: t,
            currentAPY: s,
            activeAgents: l,
            totalTVL: r = 238,
            isConnected: n,
            isLoading: o = !1,
          } = e,
          i = function (e) {
            let t =
              !(arguments.length > 1) ||
              void 0 === arguments[1] ||
              arguments[1];
            return o && n
              ? (0, a.jsx)(c, {})
              : n || t
              ? (0, a.jsx)("span", { children: e })
              : (0, a.jsx)("span", {
                  className: "text-gray-500",
                  children: "N/A",
                });
          };
        return (0, a.jsxs)("div", {
          className: "grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6",
          children: [
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle py-4 px-6 rounded-xl",
              children: [
                (0, a.jsx)("div", {
                  className: "text-gray-400 text-sm sm:text-base mb-1 sm:mb-2",
                  children: "TVL",
                }),
                (0, a.jsx)("div", {
                  className: "text-xl sm:text-2xl lg:text-3xl font-bold",
                  children: i("$".concat(r), !0),
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle py-4 px-6 rounded-xl",
              children: [
                (0, a.jsx)("div", {
                  className: "text-gray-400 text-sm sm:text-base mb-1 sm:mb-2",
                  children: "TVS",
                }),
                (0, a.jsx)("div", {
                  className: "text-xl sm:text-2xl lg:text-3xl font-bold",
                  children: "0 DATAI",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle py-4 px-6 rounded-xl",
              children: [
                (0, a.jsx)("div", {
                  className: "text-gray-400 text-sm sm:text-base mb-1 sm:mb-2",
                  children: "Current APY",
                }),
                (0, a.jsx)("div", {
                  className: "text-xl sm:text-2xl lg:text-3xl font-bold",
                  children: i(s, !0),
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "border-2 border-[#130f0f] border-glow-hover-subtle py-4 px-6 rounded-xl",
              children: [
                (0, a.jsx)("div", {
                  className: "text-gray-400 text-sm sm:text-base mb-1 sm:mb-2",
                  children: "Active Agents",
                }),
                (0, a.jsx)("div", {
                  className: "text-xl sm:text-2xl lg:text-3xl font-bold",
                  children: 0,
                }),
              ],
            }),
          ],
        });
      }
      var x = s(39881);
      let m = (0, s(19946).A)("arrow-down", [
        ["path", { d: "M12 5v14", key: "s699le" }],
        ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }],
      ]);
      function u(e) {
        let { onDeposit: t, onWithdraw: s, onExploreAgents: l } = e;
        return (0, a.jsx)("div", {
          className: "p-2 sm:p-4 h-full",
          children: (0, a.jsxs)("div", {
            className: "space-y-3",
            children: [
              (0, a.jsxs)("button", {
                onClick: t,
                className:
                  "flex items-center space-x-3 text-white text-lg sm:text-xl hover:text-gray-300 transition-colors py-4 px-6 rounded-lg w-full font-paul-grotesk font-bold bg-[#0a0a0a] hover:bg-[#131313]",
                children: [
                  (0, a.jsx)(x.A, {
                    className: "w-5 h-5 sm:w-6 sm:h-6 text-orange-500",
                  }),
                  (0, a.jsx)("span", { children: "Deposit" }),
                ],
              }),
              (0, a.jsxs)("button", {
                onClick: s,
                className:
                  "flex items-center space-x-3 text-white text-lg sm:text-xl hover:text-gray-300 transition-colors py-4 px-6 rounded-lg w-full font-paul-grotesk font-bold bg-[#0a0a0a] hover:bg-[#131313]",
                children: [
                  (0, a.jsx)(m, {
                    className: "w-5 h-5 sm:w-6 sm:h-6 text-orange-500",
                  }),
                  (0, a.jsx)("span", { children: "Withdraw" }),
                ],
              }),
              (0, a.jsxs)("button", {
                onClick: l,
                className:
                  "flex items-center space-x-3 text-white text-lg sm:text-xl hover:text-gray-300 transition-colors py-4 px-6 rounded-lg w-full font-paul-grotesk font-bold bg-[#0a0a0a] hover:bg-[#131313]",
                children: [
                  (0, a.jsx)("div", {
                    className:
                      "w-5 h-5 sm:w-6 sm:h-6 border-2 border-orange-500 rounded flex items-center justify-center",
                    children: (0, a.jsx)("div", {
                      className:
                        "w-2.5 h-2.5 sm:w-3 sm:h-3 bg-orange-500 rounded-sm",
                    }),
                  }),
                  (0, a.jsx)("span", { children: "Explore Agents" }),
                ],
              }),
            ],
          }),
        });
      }
      var h = s(29804),
        g = s(67537),
        b = s(49509);
      function p(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4;
        return e ? "".concat(e.slice(0, t + 2), "...").concat(e.slice(-t)) : "";
      }
      function f() {
        let e = (0, r.useRouter)(),
          { address: t, isConnected: s, isReady: c } = (0, n.X)(),
          { tokenBalances: x, activities: m, addActivity: b } = (0, o.e)(),
          { totalStaked: f, dynamicAPY: v } = (0, i.T)(),
          [j, N] = (0, l.useState)(!1),
          [w, y] = (0, l.useState)(s),
          [k, A] = (0, l.useState)(!1),
          [S, _] = (0, l.useState)(""),
          [E, T] = (0, l.useState)(0),
          [C, P] = (0, l.useState)(!1),
          D = "Welcome Back";
        return ((0, l.useEffect)(() => {
          A(!0);
        }, []),
        (0, l.useEffect)(() => {
          if (k && c) {
            if (s && !w) {
              N(!0);
              let e = setTimeout(() => {
                N(!1);
              }, 1500 * Math.random() + 1500);
              return () => clearTimeout(e);
            }
            y(s);
          }
        }, [s, w, k, c]),
        (0, l.useEffect)(() => {
          if (k && c && E < D.length && !C) {
            let e = setTimeout(
              () => {
                _(D.slice(0, E + 1)),
                  T(E + 1),
                  E + 1 === D.length && setTimeout(() => P(!0), 300);
              },
              (() => {
                let e = D[E],
                  t = 40 * Math.random();
                return " " === e ? 180 : "," === e || "." === e ? 280 : 80 + t;
              })()
            );
            return () => clearTimeout(e);
          }
        }, [E, D, C, k, c]),
        k && c)
          ? (0, a.jsxs)("div", {
              className: "bg-black text-white",
              children: [
                (0, a.jsxs)("main", {
                  className: "px-4 sm:px-8 lg:px-36 py-4 sm:py-6",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "mb-4 sm:mb-8",
                      children: [
                        (0, a.jsxs)("h1", {
                          className:
                            "text-3xl sm:text-4xl lg:text-7xl font-bold mb-2 sm:mb-4 break-words font-paul-grotesk lg:mt-8",
                          children: [
                            (0, a.jsxs)("span", {
                              className: "block sm:hidden",
                              children: [
                                "Welcome,",
                                " ",
                                s && t ? p(t) : "Guest",
                              ],
                            }),
                            (0, a.jsxs)("span", {
                              className: "hidden sm:block",
                              children: [
                                (0, a.jsxs)("span", {
                                  className:
                                    "inline-block min-h-[1em] relative",
                                  children: [
                                    (0, a.jsx)("span", {
                                      className:
                                        "inline-block transition-all duration-300 ease-out",
                                      children: S,
                                    }),
                                    !C &&
                                      (0, a.jsx)("span", {
                                        className:
                                          "inline-block w-0.5 bg-white ml-1 align-bottom",
                                        style: {
                                          height: "0.8em",
                                          animation: "blink 1s infinite",
                                          marginLeft: "3px",
                                        },
                                      }),
                                  ],
                                }),
                                C &&
                                  (0, a.jsxs)("span", {
                                    className:
                                      "inline-block transition-all duration-500 ease-out transform",
                                    style: {
                                      opacity: +!!C,
                                      transform: C
                                        ? "translateY(0)"
                                        : "translateY(10px)",
                                      transitionDelay: "0.3s",
                                    },
                                    children: [
                                      ",",
                                      " ",
                                      (0, a.jsx)("span", {
                                        className:
                                          "text-[#fb46ff] transition-all duration-500",
                                        style: {
                                          textShadow: s
                                            ? "\n                           0 0 4px rgba(249, 99, 21, 0.8),\n                           0 0 8px rgba(249, 99, 21, 0.6),\n                           0 0 16px rgba(249, 99, 21, 0.4),\n                           0 0 24px rgba(249, 99, 21, 0.3),\n                           0 0 32px rgba(249, 99, 21, 0.2),\n                           0 0 40px rgba(249, 99, 21, 0.1)\n                         "
                                                .replace(/\s+/g, " ")
                                                .trim()
                                            : "none",
                                          filter: s
                                            ? "brightness(1.1)"
                                            : "none",
                                        },
                                        children: s && t ? p(t) : "Guest",
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          ],
                        }),
                        (0, a.jsx)("style", {
                          dangerouslySetInnerHTML: {
                            __html:
                              "\n              @keyframes blink {\n                0%, 50% { opacity: 1; }\n                51%, 100% { opacity: 0; }\n              }\n            ",
                          },
                        }),
                        (0, a.jsx)("p", {
                          className:
                            " text-white text-base sm:text-lg lg:text-2xl font-corporate",
                          children: "Autonomous DeFi Solutions",
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: "space-y-4 sm:space-y-6",
                      children: [
                        (0, a.jsx)(d, {
                          totalValueStaked: f
                            ? "".concat(
                                Math.floor(parseFloat(f)).toLocaleString(),
                                " DATAI"
                              )
                            : "$0",
                          currentAPY: v ? "".concat(v, "%") : "0%",
                          activeAgents: 1,
                          totalTVL: 238,
                          isConnected: s,
                          isLoading: j,
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6",
                          children: [
                            (0, a.jsx)("div", {
                              className:
                                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl min-h-[350px]",
                              children: (0, a.jsx)(u, {
                                onDeposit: () => {
                                  console.log("Deposit clicked"),
                                    b({
                                      type: "deposit",
                                      title: "Deposit Initiated",
                                      subtitle: "Processing...",
                                      timeAgo: "now",
                                    });
                                },
                                onWithdraw: () => {
                                  console.log("Withdraw clicked"),
                                    b({
                                      type: "withdrawal",
                                      title: "Withdrawal Initiated",
                                      subtitle: "Processing...",
                                      timeAgo: "now",
                                    });
                                },
                                onExploreAgents: () => {
                                  e.push("/marketplace");
                                },
                              }),
                            }),
                            (0, a.jsx)("div", {
                              className:
                                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl min-h-[350px]",
                              children: (0, a.jsx)(h.A, {
                                balances: x,
                                isConnected: s,
                                isLoading: j,
                              }),
                            }),
                            (0, a.jsx)("div", {
                              className:
                                "border-2 border-[#130f0f] border-glow-hover-subtle rounded-xl min-h-[350px]",
                              children: (0, a.jsx)(g.A, {
                                activities: m,
                                isConnected: s,
                                isLoading: j,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsx)("footer", {
                  className: "px-4 sm:px-8 lg:px-12 py-4",
                  children: (0, a.jsx)("div", {
                    className:
                      "text-gray-400 text-sm sm:text-base text-center lg:text-right",
                    children: "\xa9 2025 Datai Network",
                  }),
                }),
              ],
            })
          : null;
      }
      b.env.NEXT_PUBLIC_VAULT_ADDRESS,
        b.env.NEXT_PUBLIC_TOKEN_ADDRESS,
        b.env.NEXT_PUBLIC_AGENT_FACTORY_ADDRESS;
    },
  },
  (e) => {
    var t = (t) => e((e.s = t));
    e.O(
      0,
      [
        7546, 2145, 7212, 2657, 4134, 6766, 6503, 4065, 2288, 660, 789, 2226,
        4082, 2342, 8441, 1684, 7358,
      ],
      () => t(7676)
    ),
      (_N_E = e.O());
  },
]);
