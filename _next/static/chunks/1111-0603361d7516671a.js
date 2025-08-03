"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1111],
  {
    37775: (e, t, a) => {
      a.d(t, { O: () => c });
      var s = a(12115),
        r = a(35695),
        n = a(2145),
        i = a(22930);
      let l = new (a(50056).v)();
      function c() {
        let e = (0, r.useRouter)(),
          [t, a] = (0, s.useState)("idle"),
          [c, o] = (0, s.useState)("idle"),
          [d, u] = (0, s.useState)(null),
          [h, g] = (0, s.useState)(null),
          [m, x] = (0, s.useState)(!1),
          [p, f] = (0, s.useState)(!0),
          { address: w, isConnected: y } = (0, n.F)(),
          { signMessageAsync: v } = (0, i.Y)();
        (0, s.useEffect)(() => {
          l.isAuthenticated() && x(!0), f(!1);
        }, []),
          (0, s.useEffect)(() => {
            !y && m && (l.logout(), x(!1));
          }, [y, m]);
        let b = async (e) => {
          if (e)
            try {
              for (let t = 0; t < 20; t++) {
                let t = await l.getAgent(e);
                if (t.managedWalletAddress) return g(t), t;
                await new Promise((e) => setTimeout(e, 500));
              }
              u(
                "Wallet address is still being generated. Please try again in a few seconds."
              );
            } catch (e) {
              u(
                e instanceof Error
                  ? e.message
                  : "Failed to fetch wallet address."
              );
            }
        };
        return {
          step: t,
          status: c,
          error: d,
          newlyDeployedAgent: h,
          authenticated: m,
          authInitializing: p,
          login: async () => {
            if (!w) return void u("Please connect your wallet first.");
            o("loading"), u(null);
            try {
              let { challenge: e } = await l.getChallenge(w),
                t = await v({ message: e });
              await l.verifySignature(w, t, e), x(!0), o("success");
            } catch (e) {
              u(e instanceof Error ? e.message : "Authentication failed."),
                o("error");
            }
          },
          startDeployment: () => {
            if (!m || !w) return void u("Please authenticate to continue.");
            a("authentication");
          },
          authenticate: async () => {
            if (w) {
              o("loading"), u(null);
              try {
                let { challenge: e } = await l.getChallenge(w),
                  t = await v({ message: e });
                await l.verifySignature(w, t, e),
                  x(!0),
                  o("success"),
                  a("creation");
              } catch (e) {
                u(e instanceof Error ? e.message : "Authentication failed."),
                  o("error");
              }
            }
          },
          createAgent: async (e, t) => {
            o("loading"), u(null);
            try {
              let s = await l.quickSetup(e, t);
              console.log("quickSetup returned", s),
                g(s),
                o("success"),
                a("wallet"),
                !s.managedWalletAddress && s.id && (await b(s.id));
            } catch (e) {
              u(e instanceof Error ? e.message : "Agent creation failed."),
                o("error");
            }
          },
          nextStaticStep: () => {
            "wallet" === t ? a("deposit") : "deposit" === t && a("success");
          },
          reset: () => {
            "success" === t &&
              (null == h ? void 0 : h.id) &&
              e.push("/dashboard/my-agents/".concat(h.id)),
              a("idle"),
              o("idle"),
              u(null),
              g(null);
          },
          logout: () => {
            l.logout(), x(!1);
          },
        };
      }
    },
    37929: (e, t, a) => {
      a.d(t, { A: () => u });
      var s = a(95155),
        r = a(40646),
        n = a(1243),
        i = a(35169),
        l = a(71539),
        c = a(33109),
        o = a(79397),
        d = a(35695);
      function u(e) {
        let t,
          { agent: a } = e,
          u = (0, d.useRouter)(),
          h = (0, d.usePathname)().includes("/dashboard/my-agents/");
        return (0, s.jsxs)("div", {
          className:
            "border-2 border-[#130f0f] border-glow-hover rounded-xl p-4 sm:p-6 mb-6 bg-black",
          children: [
            (0, s.jsxs)("div", {
              className:
                "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4",
              children: [
                (0, s.jsxs)("div", {
                  className: "flex items-center gap-4",
                  children: [
                    (0, s.jsxs)("button", {
                      onClick: () =>
                        u.push(
                          h
                            ? "/marketplace/agent/smart-rebalancer-01"
                            : "/marketplace"
                        ),
                      className:
                        "flex items-center gap-2 text-gray-400 hover:text-white transition-colors group",
                      children: [
                        (0, s.jsx)(i.A, {
                          className:
                            "w-5 h-5 group-hover:-translate-x-1 transition-transform",
                        }),
                        (0, s.jsx)("span", {
                          className: "font-corporate",
                          children: h ? "Smart Rebalancer Hub" : "Marketplace",
                        }),
                      ],
                    }),
                    (0, s.jsx)("span", {
                      className: "text-gray-600",
                      children: "/",
                    }),
                    (0, s.jsxs)("div", {
                      className: "flex items-center gap-3",
                      children: [
                        (0, s.jsx)("h1", {
                          className:
                            "text-xl sm:text-2xl font-bold font-corporate text-white",
                          children: a.name,
                        }),
                        (0, s.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, s.jsx)(l.A, {
                              className: "w-5 h-5 text-orange-400",
                            }),
                            (0, s.jsxs)("span", {
                              className: "text-sm text-gray-400 capitalize",
                              children: ["(", a.type, ")"],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                !h &&
                  (0, s.jsx)("div", {
                    className:
                      "flex flex-col sm:flex-row sm:items-center gap-4",
                    children: (0, s.jsxs)("div", {
                      className: "text-right",
                      children: [
                        (0, s.jsx)("div", {
                          className: "text-sm text-gray-400",
                          children: "Bond",
                        }),
                        (0, s.jsxs)("div", {
                          className: "font-bold text-white font-corporate",
                          children: [
                            ((e) => {
                              let t = e.match(/[\d\s]+/);
                              if (t) {
                                let e = t[0].replace(/\s/g, "");
                                return "".concat(parseInt(e).toLocaleString());
                              }
                              return e;
                            })(a.bondAmount),
                            " DATAI",
                            (0, s.jsx)("span", {
                              className: "text-sm text-gray-400 ml-2",
                              children: "($12k)",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
              ],
            }),
            !h &&
              (0, s.jsxs)("div", {
                className:
                  "grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-700",
                children: [
                  "smart-rebalancer-01" === a.id &&
                    (0, s.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, s.jsx)(c.A, {
                          className: "w-4 h-4 text-green-400",
                        }),
                        (0, s.jsxs)("div", {
                          children: [
                            (0, s.jsx)("div", {
                              className: "text-xs text-gray-400",
                              children: "ROI 30d",
                            }),
                            (0, s.jsx)("div", {
                              className: "font-semibold ".concat(
                                null !== a.roi30d && a.roi30d >= 0
                                  ? "text-green-400"
                                  : null !== a.roi30d
                                  ? "text-red-400"
                                  : "text-gray-400"
                              ),
                              children:
                                null !== a.roi30d
                                  ? ((t = a.roi30d),
                                    ""
                                      .concat(t > 0 ? "+" : "")
                                      .concat(t.toFixed(1), "%"))
                                  : "N/A",
                            }),
                          ],
                        }),
                      ],
                    }),
                  (0, s.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, s.jsx)(o.A, { className: "w-4 h-4 text-blue-400" }),
                      (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("div", {
                            className: "text-xs text-gray-400",
                            children: "Sharpe",
                          }),
                          (0, s.jsx)("div", {
                            className: "font-semibold text-white",
                            children: a.sharpeRatio.toFixed(1),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      a.isActive
                        ? (0, s.jsx)(r.A, {
                            className: "w-5 h-5 text-green-400",
                          })
                        : (0, s.jsx)(n.A, {
                            className: "w-5 h-5 text-yellow-400",
                          }),
                      (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("div", {
                            className: "text-xs text-gray-400",
                            children: "Status",
                          }),
                          (0, s.jsx)("div", {
                            className: "font-semibold ".concat(
                              a.isActive ? "text-green-400" : "text-yellow-400"
                            ),
                            children: a.isActive ? "✅ Active" : "⏸️ Paused",
                          }),
                        ],
                      }),
                    ],
                  }),
                  "smart-rebalancer-01" === a.id &&
                    (0, s.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, s.jsx)("div", {
                          className: "w-4 h-4 rounded-full bg-purple-400",
                        }),
                        (0, s.jsxs)("div", {
                          children: [
                            (0, s.jsx)("div", {
                              className: "text-xs text-gray-400",
                              children: "TVL",
                            }),
                            (0, s.jsx)("div", {
                              className: "font-semibold text-white",
                              children: a.tvl,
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
    },
    50056: (e, t, a) => {
      a.d(t, { v: () => s });
      class s {
        setToken(e) {
          (this.token = e), localStorage.setItem("smart_rebalancer_token", e);
        }
        isAuthenticated() {
          return !!this.token;
        }
        logout() {
          (this.token = null),
            localStorage.removeItem("smart_rebalancer_token");
        }
        unwrap(e) {
          return e && "object" == typeof e && "data" in e ? e.data : e;
        }
        async request(e) {
          let t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : {},
            a = "".concat(this.baseURL).concat(e),
            s = { "Content-Type": "application/json", ...t.headers };
          this.token && (s.Authorization = "Bearer ".concat(this.token));
          let r = await fetch(a, { ...t, headers: s });
          if (!r.ok)
            throw Error(
              (await r.json().catch(() => ({}))).error ||
                "HTTP error! status: ".concat(r.status)
            );
          return r.json();
        }
        async getChallenge(e) {
          let t = await this.request("/auth/challenge", {
            method: "POST",
            body: JSON.stringify({ walletAddress: e }),
          });
          return { challenge: this.unwrap(t).challenge };
        }
        async verifySignature(e, t, a) {
          let s = await this.request("/auth/verify", {
              method: "POST",
              body: JSON.stringify({
                walletAddress: e,
                signature: t,
                message: a,
              }),
            }),
            r = this.unwrap(s);
          return r.token && this.setToken(r.token), r;
        }
        async getStrategies() {
          return this.unwrap(await this.request("/marketplace/strategies"));
        }
        async getAgents() {
          return this.unwrap(await this.request("/agents"));
        }
        async quickSetup(e, t) {
          var a, s, r, n;
          let i = await this.request("/marketplace/quick-setup", {
              method: "POST",
              body: JSON.stringify({ strategyType: e, name: t }),
            }),
            l = this.unwrap(i),
            c = null != (s = null != (a = l.agentId) ? a : l.id) ? s : "";
          return {
            id: c,
            name: t,
            managedWalletAddress:
              null !=
              (n = null != (r = l.depositAddress) ? r : l.managedWalletAddress)
                ? n
                : "",
            networkId: 137,
            totalValueUsd: 0,
            isActive: !1,
          };
        }
        async getPortfolio(e) {
          return this.unwrap(
            await this.request("/agents/".concat(e, "/portfolio"))
          );
        }
        async triggerRebalance(e) {
          return this.unwrap(
            await this.request("/agents/".concat(e, "/rebalance"), {
              method: "POST",
              body: JSON.stringify({ reason: "manual" }),
            })
          );
        }
        async getAgent(e) {
          return this.unwrap(await this.request("/agents/".concat(e)));
        }
        async executeWithdrawal(e, t) {
          return this.unwrap(
            await this.request("/agents/".concat(e, "/withdraw"), {
              method: "POST",
              body: JSON.stringify({ withdrawAll: !0, recipient: t }),
            })
          );
        }
        constructor() {
          (this.baseURL = "https://rebalancer-api.norexa.ai/api/v1"),
            (this.token = null),
            (this.token = localStorage.getItem("smart_rebalancer_token"));
        }
      }
    },
  },
]);
