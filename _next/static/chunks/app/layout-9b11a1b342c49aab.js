(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7177],
  {
    15430: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => l });
      var n = r(95155),
        o = r(12115),
        a = r(35695),
        s = r(32610),
        i = r(66766),
        c = r(56043);
      function l() {
        let e = (0, a.useRouter)(),
          t = (0, a.usePathname)(),
          { address: r, isConnected: l, isReady: d, status: h } = (0, s.X)(),
          [u, m] = (0, o.useState)("home"),
          [p, x] = (0, o.useState)(!1);
        (0, o.useEffect)(() => {
          "/" === t
            ? m("home")
            : "/marketplace" === t
            ? m("marketplace")
            : "/dashboard" === t
            ? m("dashboard")
            : "/staking" === t && m("staking");
        }, [t]),
          (0, o.useEffect)(() => {
            console.log("Header - Connection state:", {
              isConnected: l,
              address: r,
              isReady: d,
              status: h,
            });
          }, [l, r, d, h]);
        let b = (t) => {
          m(t),
            x(!1),
            "home" === t
              ? e.push("/")
              : "marketplace" === t
              ? e.push("/marketplace")
              : "dashboard" === t
              ? e.push("/dashboard")
              : "staking" === t && e.push("/staking");
        };
        return (0, n.jsxs)(n.Fragment, {
          children: [
            (0, n.jsxs)("header", {
              className:
                "bg-black flex items-center justify-between px-4 sm:px-8 lg:px-12 py-4 sm:py-6 border-b-2 border-[#130f0f] border-glow-hover relative font-corporate",
              children: [
                (0, n.jsx)("div", {
                  className: "flex items-center",
                  children: (0, n.jsx)(i.default, {
                    src: "/logo.svg",
                    alt: "Norexa Logo",
                    width: 160,
                    height: 40,
                    className: "",
                  }),
                }),
                (0, n.jsx)("nav", {
                  className:
                    "hidden md:flex items-center space-x-8 lg:space-x-12",
                  children: ["home", "marketplace", "dashboard", "staking"].map(
                    (e) =>
                      (0, n.jsxs)(
                        "div",
                        {
                          className: "relative",
                          children: [
                            (0, n.jsx)("button", {
                              onClick: () => b(e),
                              className:
                                "text-sm sm:text-base lg:text-lg font-medium capitalize cursor-pointer ".concat(
                                  u === e
                                    ? "text-white"
                                    : "text-gray-300 hover:text-white"
                                ),
                              children: e,
                            }),
                            u === e &&
                              (0, n.jsx)("div", {
                                className:
                                  "absolute -bottom-2 left-0 right-0 h-0.5 bg-orange-500"+u+e,
                              }),
                          ],
                        },
                        e
                      )
                  ),
                }),
                (0, n.jsx)("div", {
                  className: "hidden md:block",
                  children: (0, n.jsx)(c.Lw.Custom, {
                    children: (e) => {
                      let {
                          isConnected: t,
                          show: o,
                          address: a,
                          ensName: s,
                        } = e,
                        i = l || t,
                        c = r || a;
                      return (0, n.jsxs)("button", {
                        type: "button",
                        onClick: (e) => {
                          e.preventDefault(),
                            e.stopPropagation(),
                            console.log("Button clicked - States:", {
                              walletInfoConnected: l,
                              ckConnected: t,
                              displayConnected: i,
                              walletInfoAddress: r,
                              ckAddress: a,
                            }),
                            null == o || o();
                        },
                        className:
                          "inline-flex items-center justify-center gap-2 px-3.5 py-2.5  text-white text-sm font-normal border border-orange-700 rounded-2xl transition-all duration-300 ease-in-out hover:scale-105 hover:border-orange-500 shadow-[0_0_30px_rgba(242,147,84,0.6)] hover:shadow-[0_7px_30px_rgba(246,112,20,0.6)] cursor-pointer",
                        children: [
                          (0, n.jsx)("span", {
                            children:
                              i && c
                                ? s ||
                                  ""
                                    .concat(c.slice(0, 6), "...")
                                    .concat(c.slice(-4))
                                : "Connect Wallet",
                          }),
                          (0, n.jsx)("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 16 16",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            className: "w-4 h-4",
                            children: (0, n.jsx)("path", {
                              d: "M3.33334 8H12.6667M12.6667 8L8.00001 3.33333M12.6667 8L8.00001 12.6667",
                              stroke: "currentColor",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                            }),
                          }),
                        ],
                      });
                    },
                  }),
                }),
                (0, n.jsxs)("button", {
                  onClick: () => x(!p),
                  className:
                    "md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 cursor-pointer",
                  children: [
                    (0, n.jsx)("span", {
                      className:
                        "w-6 h-0.5 bg-white transition-all duration-300 ".concat(
                          p ? "rotate-45 translate-y-2" : ""
                        ),
                    }),
                    (0, n.jsx)("span", {
                      className:
                        "w-6 h-0.5 bg-white transition-all duration-300 ".concat(
                          p ? "opacity-0" : ""
                        ),
                    }),
                    (0, n.jsx)("span", {
                      className:
                        "w-6 h-0.5 bg-white transition-all duration-300 ".concat(
                          p ? "-rotate-45 -translate-y-2" : ""
                        ),
                    }),
                  ],
                }),
              ],
            }),
            p &&
              (0, n.jsx)("div", {
                className:
                  "md:hidden fixed inset-0 z-50 flex items-center justify-center p-4",
                children: (0, n.jsx)("div", {
                  className:
                    "bg-black border-2 border-[#130f0f] border-glow-hover-subtle rounded-2xl w-full max-w-sm transform transition-all duration-300 ease-out font-corporate",
                  children: (0, n.jsxs)("div", {
                    className: "px-6 py-8",
                    children: [
                      (0, n.jsx)("nav", {
                        className: "space-y-4",
                        children: [
                          "home",
                          "marketplace",
                          "dashboard",
                          "staking",
                        ].map((e) =>
                          (0, n.jsx)(
                            "button",
                            {
                              onClick: () => b(e),
                              className:
                                "block w-full text-center text-lg font-medium capitalize py-4 rounded-xl transition-all text-gray-300 hover:text-white hover:bg-orange-500/20 border border-[#130f0f] border-glow-hover-subtle cursor-pointer",
                              children: e,
                            },
                            e
                          )
                        ),
                      }),
                      (0, n.jsx)("div", {
                        className: "mt-8",
                        children: (0, n.jsx)(c.Lw.Custom, {
                          children: (e) => {
                            let {
                                isConnected: t,
                                show: o,
                                ensName: a,
                                truncatedAddress: s,
                                address: i,
                              } = e,
                              c = l || t,
                              d = r || i;
                            return (0, n.jsxs)("button", {
                              onClick: () => {
                                x(!1), null == o || o();
                              },
                              className:
                                "w-full inline-flex items-center justify-center gap-2 px-6 py-4  text-white text-lg font-normal border border-orange-700 rounded-2xl transition-all duration-300 ease-in-out hover:scale-105 hover:border-orange-500 shadow-[0_0_30px_rgba(242,147,84,0.6)] hover:shadow-[0_7px_30px_rgba(246,112,20,0.6)] cursor-pointer",
                              children: [
                                (0, n.jsx)("span", {
                                  children: c
                                    ? a ||
                                      s ||
                                      (d
                                        ? ""
                                            .concat(d.slice(0, 6), "...")
                                            .concat(d.slice(-4))
                                        : "Connected")
                                    : "Connect Wallet",
                                }),
                                (0, n.jsx)("svg", {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 16 16",
                                  fill: "none",
                                  xmlns: "http://www.w3.org/2000/svg",
                                  className: "w-4 h-4",
                                  children: (0, n.jsx)("path", {
                                    d: "M3.33334 8H12.6667M12.6667 8L8.00001 3.33333M12.6667 8L8.00001 12.6667",
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                  }),
                                }),
                              ],
                            });
                          },
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            p &&
              (0, n.jsx)("div", {
                className:
                  "md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40",
                onClick: () => x(!1),
              }),
          ],
        });
      }
    },
    30347: () => {},
    32610: (e, t, r) => {
      "use strict";
      r.d(t, { X: () => h });
      var n = r(2145),
        o = r(76149),
        a = r(26719),
        s = r(18224),
        i = r(75887),
        c = r(18969),
        l = r(1405),
        d = r(12115);
      function h() {
        let { address: e, isConnected: t, status: r } = (0, n.F)(),
          { connect: h, connectors: u } = (0, o.e)(),
          { disconnect: m } = (0, a.u)(),
          [p, x] = (0, d.useState)(!1),
          b = (0, s.i)(),
          { switchChain: g } = (0, i.R)(),
          { data: f } = (0, c.A)({ address: e }),
          v = f ? (0, l.J)(f.value, f.decimals) : "0";
        return (
          (0, d.useEffect)(() => {
            "reconnecting" !== r && x(!0);
          }, [r]),
          {
            address: e,
            isConnected: t && p,
            isReady: p,
            status: r,
            connect: h,
            disconnect: m,
            connectors: u,
            chainId: b,
            balance: v,
            balanceData: f,
            switchNetwork: async (e) => {
              try {
                return await g({ chainId: e }), !0;
              } catch (e) {
                return console.error("Failed to switch network:", e), !1;
              }
            },
          }
        );
      }
    },
    39222: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => a });
      var n = r(95155),
        o = r(12115);
      function a() {
        let e = (0, o.useRef)(null),
          t = (0, o.useRef)(void 0),
          r = (0, o.useCallback)((r) => {
            t.current && cancelAnimationFrame(t.current),
              (t.current = requestAnimationFrame(() => {
                let t = e.current;
                if (!t) return;
                let { clientX: n, clientY: o } = r,
                  { innerWidth: a, innerHeight: s } = window;
                (t.style.transform = "translate("
                  .concat((n / a) * 100 - 50, "vw, ")
                  .concat((o / s) * 100 - 50, "vh)")),
                  (t.style.opacity = "1");
              }));
          }, []),
          a = (0, o.useCallback)(() => {
            let t = e.current;
            t && (t.style.opacity = "0");
          }, []);
        return (
          (0, o.useEffect)(
            () => (
              document.addEventListener("mousemove", r),
              document.addEventListener("mouseleave", a),
              () => {
                document.removeEventListener("mousemove", r),
                  document.removeEventListener("mouseleave", a),
                  t.current && cancelAnimationFrame(t.current);
              }
            ),
            [r, a]
          ),
          (0, n.jsx)("div", {
            className: "cursor-light",
            children: (0, n.jsx)("div", {
              ref: e,
              className: "cursor-light-holder",
            }),
          })
        );
      }
    },
    43846: (e, t, r) => {
      Promise.resolve().then(r.t.bind(r, 4147, 23)),
        Promise.resolve().then(r.t.bind(r, 38489, 23)),
        Promise.resolve().then(r.t.bind(r, 91094, 23)),
        Promise.resolve().then(r.t.bind(r, 99973, 23)),
        Promise.resolve().then(r.bind(r, 56671)),
        Promise.resolve().then(r.t.bind(r, 30347, 23)),
        Promise.resolve().then(r.bind(r, 39222)),
        Promise.resolve().then(r.bind(r, 15430)),
        Promise.resolve().then(r.bind(r, 78072));
    },
    78072: (e, t, r) => {
      "use strict";
      r.d(t, { Web3Provider: () => v });
      var n = r(95155),
        o = r(83415),
        a = r(87017),
        s = r(26715),
        i = r(56043),
        c = r(39975),
        l = r(36241),
        d = r(37200),
        h = r(55557),
        u = r(65730),
        m = r(1607),
        p = r(46056),
        x = r(16860);
      let b = "CzIWcSc4w0EbTQbsqCtxfArM_7-9JA09",
        g = (0, c.Z)({
          chains: [d.r, h.G, u.n],
          connectors: [
            (0, m.b)({ shimDisconnect: !0 }),
            (0, p.u)({
              projectId: "e5cda6cf1f0c9210bbae80bbf3ee877f",
              metadata: {
                name: "Norexa DApp",
                description: "Autonomous DeFi Solutions",
                url: window.location.origin,
                icons: ["/logo.svg"],
              },
              showQrModal: !1,
            }),
            (0, x.m)({
              appName: "Norexa DApp",
              appLogoUrl: "/logo.svg",
            }),
          ],
          transports: {
            [d.r.id]: (0, l.L)(
              b ? "https://eth-mainnet.g.alchemy.com/v2/".concat(b) : void 0
            ),
            [h.G.id]: (0, l.L)(
              b ? "https://eth-sepolia.g.alchemy.com/v2/".concat(b) : void 0
            ),
            [u.n.id]: (0, l.L)(
              b ? "https://polygon-mainnet.g.alchemy.com/v2/".concat(b) : void 0
            ),
          },
          ssr: !0,
        });
      var f = r(12115);
      function v(e) {
        let { children: t } = e,
          [r] = (0, f.useState)(
            () =>
              new a.E({
                defaultOptions: {
                  queries: { refetchOnWindowFocus: !1, retry: !1 },
                },
              })
          );
        return (0, n.jsx)(o.x, {
          config: g,
          reconnectOnMount: !0,
          children: (0, n.jsx)(s.Ht, {
            client: r,
            children: (0, n.jsx)(i.yr, {
              theme: "midnight",
              mode: "dark",
              options: {
                initialChainId: 0,
                hideBalance: !1,
                hideTooltips: !1,
                hideQuestionMarkCTA: !1,
                hideNoWalletCTA: !1,
                walletConnectCTA: "link",
                enforceSupportedChains: !1,
                embedGoogleFonts: !1,
              },
              customTheme: {
                "--ck-border-radius": "16px",
                "--ck-primary-button-background":
                  "linear-gradient(135deg, #f97316, #ea580c)",
                "--ck-primary-button-hover-background":
                  "linear-gradient(135deg, #ea580c, #c2410c)",
                "--ck-accent-color": "#f97316",
                "--ck-accent-text-color": "#ffffff",
                "--ck-modal-z-index": "9999",
              },
              children: t,
            }),
          }),
        });
      }
    },
  },
  (e) => {
    var t = (t) => e((e.s = t));
    e.O(
      0,
      [
        719, 5018, 2145, 7212, 2657, 4134, 6766, 4065, 3272, 2700, 8441, 1684,
        7358,
      ],
      () => t(43846)
    ),
      (_N_E = e.O());
  },
]);
