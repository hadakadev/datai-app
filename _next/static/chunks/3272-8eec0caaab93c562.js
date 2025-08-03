(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3272],
  {
    645: (t, e, n) => {
      let r = n(46087).getSymbolSize;
      e.getPositions = function (t) {
        let e = r(t);
        return [
          [0, 0],
          [e - 7, 0],
          [0, e - 7],
        ];
      };
    },
    1072: (t) => {
      t.exports = function (t, e, n, r) {
        var i = n ? n.call(r, t, e) : void 0;
        if (void 0 !== i) return !!i;
        if (t === e) return !0;
        if ("object" != typeof t || !t || "object" != typeof e || !e) return !1;
        var o = Object.keys(t),
          a = Object.keys(e);
        if (o.length !== a.length) return !1;
        for (
          var s = Object.prototype.hasOwnProperty.bind(e), u = 0;
          u < o.length;
          u++
        ) {
          var c = o[u];
          if (!s(c)) return !1;
          var l = t[c],
            d = e[c];
          if (
            !1 === (i = n ? n.call(r, l, d, c) : void 0) ||
            (void 0 === i && l !== d)
          )
            return !1;
        }
        return !0;
      };
    },
    1607: (t, e, n) => {
      "use strict";
      n.d(e, { b: () => d });
      var r = n(35883),
        i = n(81379),
        o = n(78519),
        a = n(42142),
        s = n(67622),
        u = n(77752),
        c = n(90113),
        l = n(9894);
      function d(t = {}) {
        let e,
          n,
          p,
          m,
          { shimDisconnect: g = !0, unstable_shimAsyncInject: v } = t;
        function y() {
          let e = t.target;
          if ("function" == typeof e) {
            let t = e();
            if (t) return t;
          }
          return "object" == typeof e
            ? e
            : "string" == typeof e
            ? {
                ...(f[e] ?? {
                  id: e,
                  name: `${e[0].toUpperCase()}${e.slice(1)}`,
                  provider: `is${e[0].toUpperCase()}${e.slice(1)}`,
                }),
              }
            : {
                id: "injected",
                name: "Injected",
                provider: (t) => t?.ethereum,
              };
        }
        return (0, l.U)((l) => ({
          get icon() {
            return y().icon;
          },
          get id() {
            return y().id;
          },
          get name() {
            return y().name;
          },
          get supportsSimulation() {
            return !0;
          },
          type: d.type,
          async setup() {
            let n = await this.getProvider();
            n?.on &&
              t.target &&
              (p || ((p = this.onConnect.bind(this)), n.on("connect", p)),
              e ||
                ((e = this.onAccountsChanged.bind(this)),
                n.on("accountsChanged", e)));
          },
          async connect({ chainId: o, isReconnecting: a } = {}) {
            let s = await this.getProvider();
            if (!s) throw new c.N();
            let u = [];
            if (a) u = await this.getAccounts().catch(() => []);
            else if (g)
              try {
                let t = await s.request({
                  method: "wallet_requestPermissions",
                  params: [{ eth_accounts: {} }],
                });
                (u = t[0]?.caveats?.[0]?.value?.map((t) => (0, r.b)(t)))
                  .length > 0 && (u = await this.getAccounts());
              } catch (t) {
                if (t.code === i.vx.code) throw new i.vx(t);
                if (t.code === i.qZ.code) throw t;
              }
            try {
              u?.length ||
                a ||
                (u = (await s.request({ method: "eth_requestAccounts" })).map(
                  (t) => (0, r.b)(t)
                )),
                p && (s.removeListener("connect", p), (p = void 0)),
                e ||
                  ((e = this.onAccountsChanged.bind(this)),
                  s.on("accountsChanged", e)),
                n ||
                  ((n = this.onChainChanged.bind(this)),
                  s.on("chainChanged", n)),
                m ||
                  ((m = this.onDisconnect.bind(this)), s.on("disconnect", m));
              let c = await this.getChainId();
              if (o && c !== o) {
                let t = await this.switchChain({ chainId: o }).catch((t) => {
                  if (t.code === i.vx.code) throw t;
                  return { id: c };
                });
                c = t?.id ?? c;
              }
              return (
                g && (await l.storage?.removeItem(`${this.id}.disconnected`)),
                t.target ||
                  (await l.storage?.setItem("injected.connected", !0)),
                { accounts: u, chainId: c }
              );
            } catch (t) {
              if (t.code === i.vx.code) throw new i.vx(t);
              if (t.code === i.qZ.code) throw new i.qZ(t);
              throw t;
            }
          },
          async disconnect() {
            let e = await this.getProvider();
            if (!e) throw new c.N();
            n && (e.removeListener("chainChanged", n), (n = void 0)),
              m && (e.removeListener("disconnect", m), (m = void 0)),
              p || ((p = this.onConnect.bind(this)), e.on("connect", p));
            try {
              await (0, o.w)(
                () =>
                  e.request({
                    method: "wallet_revokePermissions",
                    params: [{ eth_accounts: {} }],
                  }),
                { timeout: 100 }
              );
            } catch {}
            g && (await l.storage?.setItem(`${this.id}.disconnected`, !0)),
              t.target || (await l.storage?.removeItem("injected.connected"));
          },
          async getAccounts() {
            let t = await this.getProvider();
            if (!t) throw new c.N();
            return (await t.request({ method: "eth_accounts" })).map((t) =>
              (0, r.b)(t)
            );
          },
          async getChainId() {
            let t = await this.getProvider();
            if (!t) throw new c.N();
            return Number(await t.request({ method: "eth_chainId" }));
          },
          async getProvider() {
            let t;
            if ("undefined" == typeof window) return;
            let e = y();
            return (
              (t =
                "function" == typeof e.provider
                  ? e.provider(window)
                  : "string" == typeof e.provider
                  ? h(window, e.provider)
                  : e.provider) &&
                !t.removeListener &&
                ("off" in t && "function" == typeof t.off
                  ? (t.removeListener = t.off)
                  : (t.removeListener = () => {})),
              t
            );
          },
          async isAuthorized() {
            try {
              if (
                (g && (await l.storage?.getItem(`${this.id}.disconnected`))) ||
                (!t.target && !(await l.storage?.getItem("injected.connected")))
              )
                return !1;
              if (!(await this.getProvider())) {
                if (void 0 !== v && !1 !== v) {
                  let t = async () => (
                      "undefined" != typeof window &&
                        window.removeEventListener("ethereum#initialized", t),
                      !!(await this.getProvider())
                    ),
                    e = "number" == typeof v ? v : 1e3;
                  if (
                    await Promise.race([
                      ...("undefined" != typeof window
                        ? [
                            new Promise((e) =>
                              window.addEventListener(
                                "ethereum#initialized",
                                () => e(t()),
                                { once: !0 }
                              )
                            ),
                          ]
                        : []),
                      new Promise((n) => setTimeout(() => n(t()), e)),
                    ])
                  )
                    return !0;
                }
                throw new c.N();
              }
              return !!(await (0, a.b)(() => this.getAccounts())).length;
            } catch {
              return !1;
            }
          },
          async switchChain({ addEthereumChainParameter: t, chainId: e }) {
            let n = await this.getProvider();
            if (!n) throw new c.N();
            let r = l.chains.find((t) => t.id === e);
            if (!r) throw new i.ch(new u.nk());
            let o = new Promise((t) => {
              let n = (r) => {
                "chainId" in r &&
                  r.chainId === e &&
                  (l.emitter.off("change", n), t());
              };
              l.emitter.on("change", n);
            });
            try {
              return (
                await Promise.all([
                  n
                    .request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, s.cK)(e) }],
                    })
                    .then(async () => {
                      (await this.getChainId()) === e &&
                        l.emitter.emit("change", { chainId: e });
                    }),
                  o,
                ]),
                r
              );
            } catch (a) {
              if (4902 === a.code || a?.data?.originalError?.code === 4902)
                try {
                  let a,
                    u,
                    { default: c, ...d } = r.blockExplorers ?? {};
                  t?.blockExplorerUrls
                    ? (a = t.blockExplorerUrls)
                    : c && (a = [c.url, ...Object.values(d).map((t) => t.url)]),
                    (u = t?.rpcUrls?.length
                      ? t.rpcUrls
                      : [r.rpcUrls.default?.http[0] ?? ""]);
                  let f = {
                    blockExplorerUrls: a,
                    chainId: (0, s.cK)(e),
                    chainName: t?.chainName ?? r.name,
                    iconUrls: t?.iconUrls,
                    nativeCurrency: t?.nativeCurrency ?? r.nativeCurrency,
                    rpcUrls: u,
                  };
                  return (
                    await Promise.all([
                      n
                        .request({
                          method: "wallet_addEthereumChain",
                          params: [f],
                        })
                        .then(async () => {
                          if ((await this.getChainId()) === e)
                            l.emitter.emit("change", { chainId: e });
                          else
                            throw new i.vx(
                              Error(
                                "User rejected switch after adding network."
                              )
                            );
                        }),
                      o,
                    ]),
                    r
                  );
                } catch (t) {
                  throw new i.vx(t);
                }
              if (a.code === i.vx.code) throw new i.vx(a);
              throw new i.ch(a);
            }
          },
          async onAccountsChanged(t) {
            if (0 === t.length) this.onDisconnect();
            else if (l.emitter.listenerCount("connect")) {
              let t = (await this.getChainId()).toString();
              this.onConnect({ chainId: t }),
                g && (await l.storage?.removeItem(`${this.id}.disconnected`));
            } else
              l.emitter.emit("change", { accounts: t.map((t) => (0, r.b)(t)) });
          },
          onChainChanged(t) {
            let e = Number(t);
            l.emitter.emit("change", { chainId: e });
          },
          async onConnect(t) {
            let r = await this.getAccounts();
            if (0 === r.length) return;
            let i = Number(t.chainId);
            l.emitter.emit("connect", { accounts: r, chainId: i });
            let o = await this.getProvider();
            o &&
              (p && (o.removeListener("connect", p), (p = void 0)),
              e ||
                ((e = this.onAccountsChanged.bind(this)),
                o.on("accountsChanged", e)),
              n ||
                ((n = this.onChainChanged.bind(this)), o.on("chainChanged", n)),
              m || ((m = this.onDisconnect.bind(this)), o.on("disconnect", m)));
          },
          async onDisconnect(t) {
            let e = await this.getProvider();
            (t && 1013 === t.code && e && (await this.getAccounts()).length) ||
              (l.emitter.emit("disconnect"),
              e &&
                (n && (e.removeListener("chainChanged", n), (n = void 0)),
                m && (e.removeListener("disconnect", m), (m = void 0)),
                p || ((p = this.onConnect.bind(this)), e.on("connect", p))));
          },
        }));
      }
      d.type = "injected";
      let f = {
        coinbaseWallet: {
          id: "coinbaseWallet",
          name: "Coinbase Wallet",
          provider: (t) =>
            t?.coinbaseWalletExtension
              ? t.coinbaseWalletExtension
              : h(t, "isCoinbaseWallet"),
        },
        metaMask: {
          id: "metaMask",
          name: "MetaMask",
          provider: (t) =>
            h(t, (t) => {
              if (!t.isMetaMask || (t.isBraveWallet && !t._events && !t._state))
                return !1;
              for (let e of [
                "isApexWallet",
                "isAvalanche",
                "isBitKeep",
                "isBlockWallet",
                "isKuCoinWallet",
                "isMathWallet",
                "isOkxWallet",
                "isOKExWallet",
                "isOneInchIOSWallet",
                "isOneInchAndroidWallet",
                "isOpera",
                "isPhantom",
                "isPortal",
                "isRabby",
                "isTokenPocket",
                "isTokenary",
                "isUniswapWallet",
                "isZerion",
              ])
                if (t[e]) return !1;
              return !0;
            }),
        },
        phantom: {
          id: "phantom",
          name: "Phantom",
          provider: (t) =>
            t?.phantom?.ethereum ? t.phantom?.ethereum : h(t, "isPhantom"),
        },
      };
      function h(t, e) {
        function n(t) {
          return "function" == typeof e ? e(t) : "string" != typeof e || t[e];
        }
        let r = t.ethereum;
        return r?.providers
          ? r.providers.find((t) => n(t))
          : r && n(r)
          ? r
          : void 0;
      }
    },
    2091: (t, e, n) => {
      "use strict";
      let r, i, o, a, s, u, c, l, d, f, h, p, m, g, v, y;
      n.d(e, { S: () => G });
      let A = new Map([
        [8217, "apostrophe"],
        [8260, "fraction slash"],
        [12539, "middle dot"],
      ]);
      function w(t) {
        var e;
        let n;
        return (
          (e = (function (t) {
            let e = 0;
            function n() {
              return (t[e++] << 8) | t[e++];
            }
            let r = n(),
              i = 1,
              o = [0, 1];
            for (let t = 1; t < r; t++) o.push((i += n()));
            let a = n(),
              s = e;
            e += a;
            let u = 0,
              c = 0;
            function l() {
              return (
                0 == u && ((c = (c << 8) | t[e++]), (u = 8)), (c >> --u) & 1
              );
            }
            let d = 0x80000000 - 1,
              f = 0;
            for (let t = 0; t < 31; t++) f = (f << 1) | l();
            let h = [],
              p = 0,
              m = 0x80000000;
            for (;;) {
              let t = Math.floor(((f - p + 1) * i - 1) / m),
                e = 0,
                n = r;
              for (; n - e > 1; ) {
                let r = (e + n) >>> 1;
                t < o[r] ? (n = r) : (e = r);
              }
              if (0 == e) break;
              h.push(e);
              let a = p + Math.floor((m * o[e]) / i),
                s = p + Math.floor((m * o[e + 1]) / i) - 1;
              for (; ((a ^ s) & 0x40000000) == 0; )
                (f = ((f << 1) & d) | l()),
                  (a = (a << 1) & d),
                  (s = ((s << 1) & d) | 1);
              for (; a & ~s & 0x20000000; )
                (f = (0x40000000 & f) | ((f << 1) & (d >>> 1)) | l()),
                  (a = (a << 1) ^ 0x40000000),
                  (s = ((0x40000000 ^ s) << 1) | 0x40000001);
              (p = a), (m = 1 + s - a);
            }
            let g = r - 4;
            return h.map((e) => {
              switch (e - g) {
                case 3:
                  return g + 65792 + ((t[s++] << 16) | (t[s++] << 8) | t[s++]);
                case 2:
                  return g + 256 + ((t[s++] << 8) | t[s++]);
                case 1:
                  return g + t[s++];
                default:
                  return e - 1;
              }
            });
          })(
            (function (t) {
              let e = [];
              [
                ..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
              ].forEach((t, n) => (e[t.charCodeAt(0)] = n));
              let n = t.length,
                r = new Uint8Array((6 * n) >> 3);
              for (let i = 0, o = 0, a = 0, s = 0; i < n; i++)
                (s = (s << 6) | e[t.charCodeAt(i)]),
                  (a += 6) >= 8 && (r[o++] = s >> (a -= 8));
              return r;
            })(t)
          )),
          (n = 0),
          () => e[n++]
        );
      }
      function b(t, e = 0) {
        let n = [];
        for (;;) {
          let r = t(),
            i = t();
          if (!i) break;
          e += r;
          for (let t = 0; t < i; t++) n.push(e + t);
          e += i + 1;
        }
        return n;
      }
      function E(t) {
        return x(() => {
          let e = b(t);
          if (e.length) return e;
        });
      }
      function C(t) {
        let e = [];
        for (;;) {
          let n = t();
          if (0 == n) break;
          e.push(
            (function (t, e) {
              let n = 1 + e(),
                r = e(),
                i = x(e);
              return S(i.length, 1 + t, e).flatMap((t, e) => {
                let [o, ...a] = t;
                return Array(i[e])
                  .fill()
                  .map((t, e) => {
                    let i = e * r;
                    return [o + e * n, a.map((t) => t + i)];
                  });
              });
            })(n, t)
          );
        }
        for (;;) {
          var n, r;
          let i = t() - 1;
          if (i < 0) break;
          e.push(
            ((n = i), S(1 + (r = t)(), 1 + n, r).map((t) => [t[0], t.slice(1)]))
          );
        }
        return e.flat();
      }
      function x(t) {
        let e = [];
        for (;;) {
          let n = t(e.length);
          if (!n) break;
          e.push(n);
        }
        return e;
      }
      function S(t, e, n) {
        let r = Array(t)
          .fill()
          .map(() => []);
        for (let i = 0; i < e; i++)
          (function (t, e) {
            let n = Array(t);
            for (let i = 0, o = 0; i < t; i++) {
              var r;
              n[i] = o += 1 & (r = e()) ? ~r >> 1 : r >> 1;
            }
            return n;
          })(t, n).forEach((t, e) => r[e].push(t));
        return r;
      }
      function I(t) {
        return `{${t.toString(16).toUpperCase().padStart(2, "0")}}`;
      }
      function P(t) {
        let e = t.length;
        if (e < 4096) return String.fromCodePoint(...t);
        let n = [];
        for (let r = 0; r < e; )
          n.push(String.fromCodePoint(...t.slice(r, (r += 4096))));
        return n.join("");
      }
      function T(t, e) {
        let n = t.length,
          r = n - e.length;
        for (let i = 0; 0 == r && i < n; i++) r = t[i] - e[i];
        return r;
      }
      let k = 55204;
      function M(t) {
        return (t >> 24) & 255;
      }
      function B(t) {
        return 0xffffff & t;
      }
      function R(t) {
        return t >= 44032 && t < k;
      }
      function O(t) {
        r ||
          (function () {
            let t = w(
              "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"
            );
            for (let [e, n] of ((r = new Map(
              E(t).flatMap((t, e) => t.map((t) => [t, (e + 1) << 24]))
            )),
            (i = new Set(b(t))),
            (o = new Map()),
            (a = new Map()),
            C(t))) {
              if (!i.has(e) && 2 == n.length) {
                let [t, r] = n,
                  i = a.get(t);
                i || ((i = new Map()), a.set(t, i)), i.set(r, e);
              }
              o.set(e, n.reverse());
            }
          })();
        let e = [],
          n = [],
          s = !1;
        function u(t) {
          let n = r.get(t);
          n && ((s = !0), (t |= n)), e.push(t);
        }
        for (let r of t)
          for (;;) {
            if (r < 128) e.push(r);
            else if (R(r)) {
              let t = r - 44032,
                e = (t / 588) | 0,
                n = ((t % 588) / 28) | 0,
                i = t % 28;
              u(4352 + e), u(4449 + n), i > 0 && u(4519 + i);
            } else {
              let t = o.get(r);
              t ? n.push(...t) : u(r);
            }
            if (!n.length) break;
            r = n.pop();
          }
        if (s && e.length > 1) {
          let t = M(e[0]);
          for (let n = 1; n < e.length; n++) {
            let r = M(e[n]);
            if (0 == r || t <= r) {
              t = r;
              continue;
            }
            let i = n - 1;
            for (;;) {
              let n = e[i + 1];
              if (((e[i + 1] = e[i]), (e[i] = n), !i || (t = M(e[--i])) <= r))
                break;
            }
            t = M(e[n]);
          }
        }
        return e;
      }
      function D(t) {
        return O(t).map(B);
      }
      function L(t) {
        return (function (t) {
          let e = [],
            n = [],
            r = -1,
            i = 0;
          for (let o of t) {
            let t = M(o),
              s = B(o);
            if (-1 == r) 0 == t ? (r = s) : e.push(s);
            else if (i > 0 && i >= t)
              0 == t ? (e.push(r, ...n), (n.length = 0), (r = s)) : n.push(s),
                (i = t);
            else {
              let o = (function (t, e) {
                if (t >= 4352 && t < 4371 && e >= 4449 && e < 4470)
                  return 44032 + (t - 4352) * 588 + (e - 4449) * 28;
                {
                  if (R(t) && e > 4519 && e < 4547 && (t - 44032) % 28 == 0)
                    return t + (e - 4519);
                  let n = a.get(t);
                  return n && (n = n.get(e)) ? n : -1;
                }
              })(r, s);
              o >= 0
                ? (r = o)
                : 0 == i && 0 == t
                ? (e.push(r), (r = s))
                : (n.push(s), (i = t));
            }
          }
          return r >= 0 && e.push(r, ...n), e;
        })(O(t));
      }
      let N = (t) => Array.from(t);
      function _(t, e) {
        return t.P.has(e) || t.Q.has(e);
      }
      class U extends Array {
        get is_emoji() {
          return !0;
        }
      }
      function j() {
        let t, e;
        if (s) return;
        let n = w(
            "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"
          ),
          r = () => b(n),
          i = () => new Set(r()),
          o = (t, e) => e.forEach((e) => t.add(e));
        (s = new Map(C(n))),
          (u = i()),
          (c = r()),
          (l = new Set(r().map((t) => c[t]))),
          (c = new Set(c)),
          (d = i()),
          (f = i());
        let a = E(n),
          A = n(),
          S = () => {
            let t = new Set();
            return r().forEach((e) => o(t, a[e])), o(t, r()), t;
          };
        (h = x((t) => {
          let e = x(n).map((t) => t + 96);
          if (e.length) {
            let r = t >= A;
            (e[0] -= 32), (e = P(e)), r && (e = `Restricted[${e}]`);
            let i = S();
            return { N: e, P: i, Q: S(), M: !n(), R: r };
          }
        })),
          (p = i()),
          (m = new Map());
        let I = r()
          .concat(N(p))
          .sort((t, e) => t - e);
        for (let { V: t, M: e } of (I.forEach((t, e) => {
          let r = n(),
            i = (I[e] = r ? I[e - r] : { V: [], M: new Map() });
          i.V.push(t), p.has(t) || m.set(t, i);
        }),
        new Set(m.values()))) {
          let n = [];
          for (let e of t) {
            let t = h.filter((t) => _(t, e)),
              r = n.find(({ G: e }) => t.some((t) => e.has(t)));
            r || ((r = { G: new Set(), V: [] }), n.push(r)),
              r.V.push(e),
              o(r.G, t);
          }
          let r = n.flatMap((t) => N(t.G));
          for (let { G: t, V: i } of n) {
            let n = new Set(r.filter((e) => !t.has(e)));
            for (let t of i) e.set(t, n);
          }
        }
        g = new Set();
        let k = new Set(),
          M = (t) => (g.has(t) ? k.add(t) : g.add(t));
        for (let t of h) {
          for (let e of t.P) M(e);
          for (let e of t.Q) M(e);
        }
        for (let t of g) m.has(t) || k.has(t) || m.set(t, 1);
        for (let r of (o(g, O(g).map(B)),
        (v = ((t = []),
        (e = b(n)),
        (function e({ S: n, B: r }, i, o) {
          if (!(4 & n) || o !== i[i.length - 1])
            for (let a of (2 & n && (o = i[i.length - 1]),
            1 & n && t.push(i),
            r))
              for (let t of a.Q) e(a, [...i, t], o);
        })(
          (function t(r) {
            return {
              S: n(),
              B: x(() => {
                let r = b(n).map((t) => e[t]);
                if (r.length) return t(r);
              }),
              Q: r,
            };
          })([]),
          []
        ),
        t)
          .map((t) => U.from(t))
          .sort(T)),
        (y = new Map()),
        v)) {
          let t = [y];
          for (let e of r) {
            let n = t.map((t) => {
              let n = t.get(e);
              return n || ((n = new Map()), t.set(e, n)), n;
            });
            65039 === e ? t.push(...n) : (t = n);
          }
          for (let e of t) e.V = r;
        }
      }
      function F(t) {
        return (H(t) ? "" : `${V(Q([t]))} `) + I(t);
      }
      function V(t) {
        return `"${t}"\u200E`;
      }
      function Q(t, e = 1 / 0, n = I) {
        var r, i;
        let o = [];
        (r = t[0]),
          j(),
          c.has(r) && o.push("◌"),
          t.length > e &&
            ((e >>= 1), (t = [...t.slice(0, e), 8230, ...t.slice(-e)]));
        let a = 0,
          s = t.length;
        for (let e = 0; e < s; e++) {
          let r = t[e];
          H(r) && (o.push(P(t.slice(a, e))), o.push(n(r)), (a = e + 1));
        }
        return o.push(P(t.slice(a, s))), o.join("");
      }
      function H(t) {
        return j(), d.has(t);
      }
      function z(t) {
        return Error(`disallowed character: ${F(t)}`);
      }
      function K(t, e) {
        let n = F(e),
          r = h.find((t) => t.P.has(e));
        return (
          r && (n = `${r.N} ${n}`), Error(`illegal mixture: ${t.N} + ${n}`)
        );
      }
      function J(t) {
        return Error(`illegal placement: ${t}`);
      }
      function W(t) {
        return t.filter((t) => 65039 != t);
      }
      let q = "valid";
      function G(t) {
        var e;
        return (e = (function (t, e, n) {
          if (!t) return [];
          j();
          let r = 0;
          return t.split(".").map((t) => {
            let i = (function (t) {
                let e = [];
                for (let n = 0, r = t.length; n < r; ) {
                  let r = t.codePointAt(n);
                  (n += r < 65536 ? 1 : 2), e.push(r);
                }
                return e;
              })(t),
              o = { input: i, offset: r };
            r += i.length + 1;
            try {
              let t,
                r = (o.tokens = (function (t, e, n) {
                  let r = [],
                    i = [];
                  for (t = t.slice().reverse(); t.length; ) {
                    let o = (function (t, e) {
                      let n,
                        r = y,
                        i = t.length;
                      for (; i && (r = r.get(t[--i])); ) {
                        let { V: o } = r;
                        o &&
                          ((n = o),
                          e && e.push(...t.slice(i).reverse()),
                          (t.length = i));
                      }
                      return n;
                    })(t);
                    if (o) i.length && (r.push(e(i)), (i = [])), r.push(n(o));
                    else {
                      let e = t.pop();
                      if (g.has(e)) i.push(e);
                      else {
                        let t = s.get(e);
                        if (t) i.push(...t);
                        else if (!u.has(e)) throw z(e);
                      }
                    }
                  }
                  return i.length && r.push(e(i)), r;
                })(i, e, n)),
                a = r.length;
              if (!a) throw Error("empty label");
              let d = (o.output = r.flat());
              for (let t = d.lastIndexOf(95); t > 0; )
                if (95 !== d[--t])
                  throw Error("underscore allowed only at start");
              if (
                !(o.emoji = a > 1 || r[0].is_emoji) &&
                d.every((t) => t < 128)
              ) {
                if (d.length >= 4 && 45 == d[2] && 45 == d[3])
                  throw Error(`invalid label extension: "${P(d.slice(0, 4))}"`);
                t = "ASCII";
              } else {
                let e = r.flatMap((t) => (t.is_emoji ? [] : t));
                if (e.length) {
                  if (c.has(d[0])) throw J("leading combining mark");
                  for (let t = 1; t < a; t++) {
                    let e = r[t];
                    if (!e.is_emoji && c.has(e[0]))
                      throw J(
                        `emoji + combining mark: "${P(r[t - 1])} + ${Q([
                          e[0],
                        ])}"`
                      );
                  }
                  !(function (t) {
                    let e = t[0],
                      n = A.get(e);
                    if (n) throw J(`leading ${n}`);
                    let r = t.length,
                      i = -1;
                    for (let o = 1; o < r; o++) {
                      e = t[o];
                      let r = A.get(e);
                      if (r) {
                        if (i == o) throw J(`${n} + ${r}`);
                        (i = o + 1), (n = r);
                      }
                    }
                    if (i == r) throw J(`trailing ${n}`);
                  })(d);
                  let n = N(new Set(e)),
                    [i] = (function (t) {
                      let e = h;
                      for (let n of t) {
                        let t = e.filter((t) => _(t, n));
                        if (!t.length)
                          if (h.some((t) => _(t, n))) throw K(e[0], n);
                          else throw z(n);
                        if (((e = t), 1 == t.length)) break;
                      }
                      return e;
                    })(n);
                  (function (t, e) {
                    for (let n of e) if (!_(t, n)) throw K(t, n);
                    if (t.M) {
                      var n;
                      let t = ((n = e), O(n).map(B));
                      for (let e = 1, n = t.length; e < n; e++)
                        if (l.has(t[e])) {
                          let r = e + 1;
                          for (let i; r < n && l.has((i = t[r])); r++)
                            for (let n = e; n < r; n++)
                              if (t[n] == i)
                                throw Error(
                                  `duplicate non-spacing marks: ${F(i)}`
                                );
                          if (r - e > 4)
                            throw Error(
                              `excessive non-spacing marks: ${V(
                                Q(t.slice(e - 1, r))
                              )} (${r - e}/4)`
                            );
                          e = r;
                        }
                    }
                  })(i, e),
                    (function (t, e) {
                      let n,
                        r = [];
                      for (let t of e) {
                        let e = m.get(t);
                        if (1 === e) return;
                        if (e) {
                          let r = e.M.get(t);
                          if (
                            !(n = n ? n.filter((t) => r.has(t)) : N(r)).length
                          )
                            return;
                        } else r.push(t);
                      }
                      if (n) {
                        for (let e of n)
                          if (r.every((t) => _(e, t)))
                            throw Error(
                              `whole-script confusable: ${t.N}/${e.N}`
                            );
                      }
                    })(i, n),
                    (t = i.N);
                } else t = "Emoji";
              }
              o.type = t;
            } catch (t) {
              o.error = t;
            }
            return o;
          });
        })(t, L, W))
          .map(({ input: t, error: n, output: r }) => {
            if (n) {
              let r = n.message;
              throw Error(
                1 == e.length ? r : `Invalid label ${V(Q(t, 63))}: ${r}`
              );
            }
            return P(r);
          })
          .join(".");
      }
    },
    5102: (t, e, n) => {
      "use strict";
      n.d(e, { A: () => E });
      var r = (function () {
          if ("undefined" != typeof Map) return Map;
          function t(t, e) {
            var n = -1;
            return (
              t.some(function (t, r) {
                return t[0] === e && ((n = r), !0);
              }),
              n
            );
          }
          function e() {
            this.__entries__ = [];
          }
          return (
            Object.defineProperty(e.prototype, "size", {
              get: function () {
                return this.__entries__.length;
              },
              enumerable: !0,
              configurable: !0,
            }),
            (e.prototype.get = function (e) {
              var n = t(this.__entries__, e),
                r = this.__entries__[n];
              return r && r[1];
            }),
            (e.prototype.set = function (e, n) {
              var r = t(this.__entries__, e);
              ~r ? (this.__entries__[r][1] = n) : this.__entries__.push([e, n]);
            }),
            (e.prototype.delete = function (e) {
              var n = this.__entries__,
                r = t(n, e);
              ~r && n.splice(r, 1);
            }),
            (e.prototype.has = function (e) {
              return !!~t(this.__entries__, e);
            }),
            (e.prototype.clear = function () {
              this.__entries__.splice(0);
            }),
            (e.prototype.forEach = function (t, e) {
              void 0 === e && (e = null);
              for (var n = 0, r = this.__entries__; n < r.length; n++) {
                var i = r[n];
                t.call(e, i[1], i[0]);
              }
            }),
            e
          );
        })(),
        i =
          "undefined" != typeof window &&
          "undefined" != typeof document &&
          window.document === document,
        o =
          void 0 !== n.g && n.g.Math === Math
            ? n.g
            : "undefined" != typeof self && self.Math === Math
            ? self
            : "undefined" != typeof window && window.Math === Math
            ? window
            : Function("return this")(),
        a =
          "function" == typeof requestAnimationFrame
            ? requestAnimationFrame.bind(o)
            : function (t) {
                return setTimeout(function () {
                  return t(Date.now());
                }, 1e3 / 60);
              },
        s = [
          "top",
          "right",
          "bottom",
          "left",
          "width",
          "height",
          "size",
          "weight",
        ],
        u = "undefined" != typeof MutationObserver,
        c = (function () {
          function t() {
            (this.connected_ = !1),
              (this.mutationEventsAdded_ = !1),
              (this.mutationsObserver_ = null),
              (this.observers_ = []),
              (this.onTransitionEnd_ = this.onTransitionEnd_.bind(this)),
              (this.refresh = (function (t, e) {
                var n = !1,
                  r = !1,
                  i = 0;
                function o() {
                  n && ((n = !1), t()), r && u();
                }
                function s() {
                  a(o);
                }
                function u() {
                  var t = Date.now();
                  if (n) {
                    if (t - i < 2) return;
                    r = !0;
                  } else (n = !0), (r = !1), setTimeout(s, 20);
                  i = t;
                }
                return u;
              })(this.refresh.bind(this), 0));
          }
          return (
            (t.prototype.addObserver = function (t) {
              ~this.observers_.indexOf(t) || this.observers_.push(t),
                this.connected_ || this.connect_();
            }),
            (t.prototype.removeObserver = function (t) {
              var e = this.observers_,
                n = e.indexOf(t);
              ~n && e.splice(n, 1),
                !e.length && this.connected_ && this.disconnect_();
            }),
            (t.prototype.refresh = function () {
              this.updateObservers_() && this.refresh();
            }),
            (t.prototype.updateObservers_ = function () {
              var t = this.observers_.filter(function (t) {
                return t.gatherActive(), t.hasActive();
              });
              return (
                t.forEach(function (t) {
                  return t.broadcastActive();
                }),
                t.length > 0
              );
            }),
            (t.prototype.connect_ = function () {
              i &&
                !this.connected_ &&
                (document.addEventListener(
                  "transitionend",
                  this.onTransitionEnd_
                ),
                window.addEventListener("resize", this.refresh),
                u
                  ? ((this.mutationsObserver_ = new MutationObserver(
                      this.refresh
                    )),
                    this.mutationsObserver_.observe(document, {
                      attributes: !0,
                      childList: !0,
                      characterData: !0,
                      subtree: !0,
                    }))
                  : (document.addEventListener(
                      "DOMSubtreeModified",
                      this.refresh
                    ),
                    (this.mutationEventsAdded_ = !0)),
                (this.connected_ = !0));
            }),
            (t.prototype.disconnect_ = function () {
              i &&
                this.connected_ &&
                (document.removeEventListener(
                  "transitionend",
                  this.onTransitionEnd_
                ),
                window.removeEventListener("resize", this.refresh),
                this.mutationsObserver_ && this.mutationsObserver_.disconnect(),
                this.mutationEventsAdded_ &&
                  document.removeEventListener(
                    "DOMSubtreeModified",
                    this.refresh
                  ),
                (this.mutationsObserver_ = null),
                (this.mutationEventsAdded_ = !1),
                (this.connected_ = !1));
            }),
            (t.prototype.onTransitionEnd_ = function (t) {
              var e = t.propertyName,
                n = void 0 === e ? "" : e;
              s.some(function (t) {
                return !!~n.indexOf(t);
              }) && this.refresh();
            }),
            (t.getInstance = function () {
              return (
                this.instance_ || (this.instance_ = new t()), this.instance_
              );
            }),
            (t.instance_ = null),
            t
          );
        })(),
        l = function (t, e) {
          for (var n = 0, r = Object.keys(e); n < r.length; n++) {
            var i = r[n];
            Object.defineProperty(t, i, {
              value: e[i],
              enumerable: !1,
              writable: !1,
              configurable: !0,
            });
          }
          return t;
        },
        d = function (t) {
          return (t && t.ownerDocument && t.ownerDocument.defaultView) || o;
        },
        f = g(0, 0, 0, 0);
      function h(t) {
        return parseFloat(t) || 0;
      }
      function p(t) {
        for (var e = [], n = 1; n < arguments.length; n++)
          e[n - 1] = arguments[n];
        return e.reduce(function (e, n) {
          return e + h(t["border-" + n + "-width"]);
        }, 0);
      }
      var m =
        "undefined" != typeof SVGGraphicsElement
          ? function (t) {
              return t instanceof d(t).SVGGraphicsElement;
            }
          : function (t) {
              return (
                t instanceof d(t).SVGElement && "function" == typeof t.getBBox
              );
            };
      function g(t, e, n, r) {
        return { x: t, y: e, width: n, height: r };
      }
      var v = (function () {
          function t(t) {
            (this.broadcastWidth = 0),
              (this.broadcastHeight = 0),
              (this.contentRect_ = g(0, 0, 0, 0)),
              (this.target = t);
          }
          return (
            (t.prototype.isActive = function () {
              var t = (function (t) {
                if (!i) return f;
                if (m(t)) {
                  var e;
                  return g(0, 0, (e = t.getBBox()).width, e.height);
                }
                return (function (t) {
                  var e,
                    n = t.clientWidth,
                    r = t.clientHeight;
                  if (!n && !r) return f;
                  var i = d(t).getComputedStyle(t),
                    o = (function (t) {
                      for (
                        var e = {},
                          n = 0,
                          r = ["top", "right", "bottom", "left"];
                        n < r.length;
                        n++
                      ) {
                        var i = r[n],
                          o = t["padding-" + i];
                        e[i] = h(o);
                      }
                      return e;
                    })(i),
                    a = o.left + o.right,
                    s = o.top + o.bottom,
                    u = h(i.width),
                    c = h(i.height);
                  if (
                    ("border-box" === i.boxSizing &&
                      (Math.round(u + a) !== n &&
                        (u -= p(i, "left", "right") + a),
                      Math.round(c + s) !== r &&
                        (c -= p(i, "top", "bottom") + s)),
                    (e = t) !== d(e).document.documentElement)
                  ) {
                    var l = Math.round(u + a) - n,
                      m = Math.round(c + s) - r;
                    1 !== Math.abs(l) && (u -= l),
                      1 !== Math.abs(m) && (c -= m);
                  }
                  return g(o.left, o.top, u, c);
                })(t);
              })(this.target);
              return (
                (this.contentRect_ = t),
                t.width !== this.broadcastWidth ||
                  t.height !== this.broadcastHeight
              );
            }),
            (t.prototype.broadcastRect = function () {
              var t = this.contentRect_;
              return (
                (this.broadcastWidth = t.width),
                (this.broadcastHeight = t.height),
                t
              );
            }),
            t
          );
        })(),
        y = function (t, e) {
          var n,
            r,
            i,
            o,
            a,
            s =
              ((n = e.x),
              (r = e.y),
              (i = e.width),
              (o = e.height),
              l(
                (a = Object.create(
                  ("undefined" != typeof DOMRectReadOnly
                    ? DOMRectReadOnly
                    : Object
                  ).prototype
                )),
                {
                  x: n,
                  y: r,
                  width: i,
                  height: o,
                  top: r,
                  right: n + i,
                  bottom: o + r,
                  left: n,
                }
              ),
              a);
          l(this, { target: t, contentRect: s });
        },
        A = (function () {
          function t(t, e, n) {
            if (
              ((this.activeObservations_ = []),
              (this.observations_ = new r()),
              "function" != typeof t)
            )
              throw TypeError(
                "The callback provided as parameter 1 is not a function."
              );
            (this.callback_ = t),
              (this.controller_ = e),
              (this.callbackCtx_ = n);
          }
          return (
            (t.prototype.observe = function (t) {
              if (!arguments.length)
                throw TypeError("1 argument required, but only 0 present.");
              if ("undefined" != typeof Element && Element instanceof Object) {
                if (!(t instanceof d(t).Element))
                  throw TypeError('parameter 1 is not of type "Element".');
                var e = this.observations_;
                e.has(t) ||
                  (e.set(t, new v(t)),
                  this.controller_.addObserver(this),
                  this.controller_.refresh());
              }
            }),
            (t.prototype.unobserve = function (t) {
              if (!arguments.length)
                throw TypeError("1 argument required, but only 0 present.");
              if ("undefined" != typeof Element && Element instanceof Object) {
                if (!(t instanceof d(t).Element))
                  throw TypeError('parameter 1 is not of type "Element".');
                var e = this.observations_;
                e.has(t) &&
                  (e.delete(t),
                  e.size || this.controller_.removeObserver(this));
              }
            }),
            (t.prototype.disconnect = function () {
              this.clearActive(),
                this.observations_.clear(),
                this.controller_.removeObserver(this);
            }),
            (t.prototype.gatherActive = function () {
              var t = this;
              this.clearActive(),
                this.observations_.forEach(function (e) {
                  e.isActive() && t.activeObservations_.push(e);
                });
            }),
            (t.prototype.broadcastActive = function () {
              if (this.hasActive()) {
                var t = this.callbackCtx_,
                  e = this.activeObservations_.map(function (t) {
                    return new y(t.target, t.broadcastRect());
                  });
                this.callback_.call(t, e, t), this.clearActive();
              }
            }),
            (t.prototype.clearActive = function () {
              this.activeObservations_.splice(0);
            }),
            (t.prototype.hasActive = function () {
              return this.activeObservations_.length > 0;
            }),
            t
          );
        })(),
        w = "undefined" != typeof WeakMap ? new WeakMap() : new r(),
        b = function t(e) {
          if (!(this instanceof t))
            throw TypeError("Cannot call a class as a function.");
          if (!arguments.length)
            throw TypeError("1 argument required, but only 0 present.");
          var n = new A(e, c.getInstance(), this);
          w.set(this, n);
        };
      ["observe", "unobserve", "disconnect"].forEach(function (t) {
        b.prototype[t] = function () {
          var e;
          return (e = w.get(this))[t].apply(e, arguments);
        };
      });
      let E = void 0 !== o.ResizeObserver ? o.ResizeObserver : b;
    },
    7022: (t, e, n) => {
      "use strict";
      n.d(e, { NP: () => tx, AH: () => tg, Ay: () => tT, i7: () => tP });
      var r = n(50330),
        i = n(12115),
        o = n(1072),
        a = n.n(o);
      let s = function (t) {
          function e(t, e, r) {
            var i = e.trim().split(p);
            e = i;
            var o = i.length,
              a = t.length;
            switch (a) {
              case 0:
              case 1:
                var s = 0;
                for (t = 0 === a ? "" : t[0] + " "; s < o; ++s)
                  e[s] = n(t, e[s], r).trim();
                break;
              default:
                var u = (s = 0);
                for (e = []; s < o; ++s)
                  for (var c = 0; c < a; ++c)
                    e[u++] = n(t[c] + " ", i[s], r).trim();
            }
            return e;
          }
          function n(t, e, n) {
            var r = e.charCodeAt(0);
            switch ((33 > r && (r = (e = e.trim()).charCodeAt(0)), r)) {
              case 38:
                return e.replace(m, "$1" + t.trim());
              case 58:
                return t.trim() + e.replace(m, "$1" + t.trim());
              default:
                if (0 < +n && 0 < e.indexOf("\f"))
                  return e.replace(
                    m,
                    (58 === t.charCodeAt(0) ? "" : "$1") + t.trim()
                  );
            }
            return t + e;
          }
          function r(t, e, n, o) {
            var a = t + ";",
              s = 2 * e + 3 * n + 4 * o;
            if (944 === s) {
              t = a.indexOf(":", 9) + 1;
              var u = a.substring(t, a.length - 1).trim();
              return (
                (u = a.substring(0, t).trim() + u + ";"),
                1 === k || (2 === k && i(u, 1)) ? "-webkit-" + u + u : u
              );
            }
            if (0 === k || (2 === k && !i(a, 1))) return a;
            switch (s) {
              case 1015:
                return 97 === a.charCodeAt(10) ? "-webkit-" + a + a : a;
              case 951:
                return 116 === a.charCodeAt(3) ? "-webkit-" + a + a : a;
              case 963:
                return 110 === a.charCodeAt(5) ? "-webkit-" + a + a : a;
              case 1009:
                if (100 !== a.charCodeAt(4)) break;
              case 969:
              case 942:
                return "-webkit-" + a + a;
              case 978:
                return "-webkit-" + a + "-moz-" + a + a;
              case 1019:
              case 983:
                return "-webkit-" + a + "-moz-" + a + "-ms-" + a + a;
              case 883:
                if (45 === a.charCodeAt(8)) return "-webkit-" + a + a;
                if (0 < a.indexOf("image-set(", 11))
                  return a.replace(S, "$1-webkit-$2") + a;
                break;
              case 932:
                if (45 === a.charCodeAt(4))
                  switch (a.charCodeAt(5)) {
                    case 103:
                      return (
                        "-webkit-box-" +
                        a.replace("-grow", "") +
                        "-webkit-" +
                        a +
                        "-ms-" +
                        a.replace("grow", "positive") +
                        a
                      );
                    case 115:
                      return (
                        "-webkit-" +
                        a +
                        "-ms-" +
                        a.replace("shrink", "negative") +
                        a
                      );
                    case 98:
                      return (
                        "-webkit-" +
                        a +
                        "-ms-" +
                        a.replace("basis", "preferred-size") +
                        a
                      );
                  }
                return "-webkit-" + a + "-ms-" + a + a;
              case 964:
                return "-webkit-" + a + "-ms-flex-" + a + a;
              case 1023:
                if (99 !== a.charCodeAt(8)) break;
                return (
                  "-webkit-box-pack" +
                  (u = a
                    .substring(a.indexOf(":", 15))
                    .replace("flex-", "")
                    .replace("space-between", "justify")) +
                  "-webkit-" +
                  a +
                  "-ms-flex-pack" +
                  u +
                  a
                );
              case 1005:
                return f.test(a)
                  ? a.replace(d, ":-webkit-") + a.replace(d, ":-moz-") + a
                  : a;
              case 1e3:
                switch (
                  ((e = (u = a.substring(13).trim()).indexOf("-") + 1),
                  u.charCodeAt(0) + u.charCodeAt(e))
                ) {
                  case 226:
                    u = a.replace(A, "tb");
                    break;
                  case 232:
                    u = a.replace(A, "tb-rl");
                    break;
                  case 220:
                    u = a.replace(A, "lr");
                    break;
                  default:
                    return a;
                }
                return "-webkit-" + a + "-ms-" + u + a;
              case 1017:
                if (-1 === a.indexOf("sticky", 9)) break;
              case 975:
                switch (
                  ((e = (a = t).length - 10),
                  (s =
                    (u = (33 === a.charCodeAt(e) ? a.substring(0, e) : a)
                      .substring(t.indexOf(":", 7) + 1)
                      .trim()).charCodeAt(0) +
                    (0 | u.charCodeAt(7))))
                ) {
                  case 203:
                    if (111 > u.charCodeAt(8)) break;
                  case 115:
                    a = a.replace(u, "-webkit-" + u) + ";" + a;
                    break;
                  case 207:
                  case 102:
                    a =
                      a.replace(
                        u,
                        "-webkit-" + (102 < s ? "inline-" : "") + "box"
                      ) +
                      ";" +
                      a.replace(u, "-webkit-" + u) +
                      ";" +
                      a.replace(u, "-ms-" + u + "box") +
                      ";" +
                      a;
                }
                return a + ";";
              case 938:
                if (45 === a.charCodeAt(5))
                  switch (a.charCodeAt(6)) {
                    case 105:
                      return (
                        (u = a.replace("-items", "")),
                        "-webkit-" +
                          a +
                          "-webkit-box-" +
                          u +
                          "-ms-flex-" +
                          u +
                          a
                      );
                    case 115:
                      return (
                        "-webkit-" + a + "-ms-flex-item-" + a.replace(E, "") + a
                      );
                    default:
                      return (
                        "-webkit-" +
                        a +
                        "-ms-flex-line-pack" +
                        a.replace("align-content", "").replace(E, "") +
                        a
                      );
                  }
                break;
              case 973:
              case 989:
                if (45 !== a.charCodeAt(3) || 122 === a.charCodeAt(4)) break;
              case 931:
              case 953:
                if (!0 === x.test(t))
                  return 115 ===
                    (u = t.substring(t.indexOf(":") + 1)).charCodeAt(0)
                    ? r(
                        t.replace("stretch", "fill-available"),
                        e,
                        n,
                        o
                      ).replace(":fill-available", ":stretch")
                    : a.replace(u, "-webkit-" + u) +
                        a.replace(u, "-moz-" + u.replace("fill-", "")) +
                        a;
                break;
              case 962:
                if (
                  ((a =
                    "-webkit-" +
                    a +
                    (102 === a.charCodeAt(5) ? "-ms-" + a : "") +
                    a),
                  211 === n + o &&
                    105 === a.charCodeAt(13) &&
                    0 < a.indexOf("transform", 10))
                )
                  return (
                    a
                      .substring(0, a.indexOf(";", 27) + 1)
                      .replace(h, "$1-webkit-$2") + a
                  );
            }
            return a;
          }
          function i(t, e) {
            var n = t.indexOf(1 === e ? ":" : "{"),
              r = t.substring(0, 3 !== e ? n : 10);
            return (
              (n = t.substring(n + 1, t.length - 1)),
              O(2 !== e ? r : r.replace(C, "$1"), n, e)
            );
          }
          function o(t, e) {
            var n = r(e, e.charCodeAt(0), e.charCodeAt(1), e.charCodeAt(2));
            return n !== e + ";"
              ? n.replace(b, " or ($1)").substring(4)
              : "(" + e + ")";
          }
          function a(t, e, n, r, i, o, a, s, c, l) {
            for (var d, f = 0, h = e; f < R; ++f)
              switch ((d = B[f].call(u, t, h, n, r, i, o, a, s, c, l))) {
                case void 0:
                case !1:
                case !0:
                case null:
                  break;
                default:
                  h = d;
              }
            if (h !== e) return h;
          }
          function s(t) {
            return (
              void 0 !== (t = t.prefix) &&
                ((O = null),
                t
                  ? "function" != typeof t
                    ? (k = 1)
                    : ((k = 2), (O = t))
                  : (k = 0)),
              s
            );
          }
          function u(t, n) {
            var s = t;
            if ((33 > s.charCodeAt(0) && (s = s.trim()), (s = [s]), 0 < R)) {
              var u = a(-1, n, s, s, P, I, 0, 0, 0, 0);
              void 0 !== u && "string" == typeof u && (n = u);
            }
            var d = (function t(n, s, u, d, f) {
              for (
                var h,
                  p,
                  m,
                  A,
                  b,
                  E = 0,
                  C = 0,
                  x = 0,
                  S = 0,
                  B = 0,
                  O = 0,
                  L = (m = h = 0),
                  N = 0,
                  _ = 0,
                  U = 0,
                  j = 0,
                  F = u.length,
                  V = F - 1,
                  Q = "",
                  H = "",
                  z = "",
                  K = "";
                N < F;

              ) {
                if (
                  ((p = u.charCodeAt(N)),
                  N === V &&
                    0 !== C + S + x + E &&
                    (0 !== C && (p = 47 === C ? 10 : 47),
                    (S = x = E = 0),
                    F++,
                    V++),
                  0 === C + S + x + E)
                ) {
                  if (
                    N === V &&
                    (0 < _ && (Q = Q.replace(l, "")), 0 < Q.trim().length)
                  ) {
                    switch (p) {
                      case 32:
                      case 9:
                      case 59:
                      case 13:
                      case 10:
                        break;
                      default:
                        Q += u.charAt(N);
                    }
                    p = 59;
                  }
                  switch (p) {
                    case 123:
                      for (
                        h = (Q = Q.trim()).charCodeAt(0), m = 1, j = ++N;
                        N < F;

                      ) {
                        switch ((p = u.charCodeAt(N))) {
                          case 123:
                            m++;
                            break;
                          case 125:
                            m--;
                            break;
                          case 47:
                            switch ((p = u.charCodeAt(N + 1))) {
                              case 42:
                              case 47:
                                t: {
                                  for (L = N + 1; L < V; ++L)
                                    switch (u.charCodeAt(L)) {
                                      case 47:
                                        if (
                                          42 === p &&
                                          42 === u.charCodeAt(L - 1) &&
                                          N + 2 !== L
                                        ) {
                                          N = L + 1;
                                          break t;
                                        }
                                        break;
                                      case 10:
                                        if (47 === p) {
                                          N = L + 1;
                                          break t;
                                        }
                                    }
                                  N = L;
                                }
                            }
                            break;
                          case 91:
                            p++;
                          case 40:
                            p++;
                          case 34:
                          case 39:
                            for (; N++ < V && u.charCodeAt(N) !== p; );
                        }
                        if (0 === m) break;
                        N++;
                      }
                      if (
                        ((m = u.substring(j, N)),
                        0 === h &&
                          (h = (Q = Q.replace(c, "").trim()).charCodeAt(0)),
                        64 === h)
                      ) {
                        switch (
                          (0 < _ && (Q = Q.replace(l, "")),
                          (p = Q.charCodeAt(1)))
                        ) {
                          case 100:
                          case 109:
                          case 115:
                          case 45:
                            _ = s;
                            break;
                          default:
                            _ = M;
                        }
                        if (
                          ((j = (m = t(s, _, m, p, f + 1)).length),
                          0 < R &&
                            ((b = a(
                              3,
                              m,
                              (_ = e(M, Q, U)),
                              s,
                              P,
                              I,
                              j,
                              p,
                              f,
                              d
                            )),
                            (Q = _.join("")),
                            void 0 !== b &&
                              0 === (j = (m = b.trim()).length) &&
                              ((p = 0), (m = ""))),
                          0 < j)
                        )
                          switch (p) {
                            case 115:
                              Q = Q.replace(w, o);
                            case 100:
                            case 109:
                            case 45:
                              m = Q + "{" + m + "}";
                              break;
                            case 107:
                              (m = (Q = Q.replace(g, "$1 $2")) + "{" + m + "}"),
                                (m =
                                  1 === k || (2 === k && i("@" + m, 3))
                                    ? "@-webkit-" + m + "@" + m
                                    : "@" + m);
                              break;
                            default:
                              (m = Q + m), 112 === d && ((H += m), (m = ""));
                          }
                        else m = "";
                      } else m = t(s, e(s, Q, U), m, d, f + 1);
                      (z += m),
                        (m = U = _ = L = h = 0),
                        (Q = ""),
                        (p = u.charCodeAt(++N));
                      break;
                    case 125:
                    case 59:
                      if (
                        1 <
                        (j = (Q = (0 < _ ? Q.replace(l, "") : Q).trim()).length)
                      )
                        switch (
                          (0 === L &&
                            (45 === (h = Q.charCodeAt(0)) ||
                              (96 < h && 123 > h)) &&
                            (j = (Q = Q.replace(" ", ":")).length),
                          0 < R &&
                            void 0 !==
                              (b = a(1, Q, s, n, P, I, H.length, d, f, d)) &&
                            0 === (j = (Q = b.trim()).length) &&
                            (Q = "\0\0"),
                          (h = Q.charCodeAt(0)),
                          (p = Q.charCodeAt(1)),
                          h)
                        ) {
                          case 0:
                            break;
                          case 64:
                            if (105 === p || 99 === p) {
                              K += Q + u.charAt(N);
                              break;
                            }
                          default:
                            58 !== Q.charCodeAt(j - 1) &&
                              (H += r(Q, h, p, Q.charCodeAt(2)));
                        }
                      (U = _ = L = h = 0), (Q = ""), (p = u.charCodeAt(++N));
                  }
                }
                switch (p) {
                  case 13:
                  case 10:
                    47 === C
                      ? (C = 0)
                      : 0 === 1 + h &&
                        107 !== d &&
                        0 < Q.length &&
                        ((_ = 1), (Q += "\0")),
                      0 < R * D && a(0, Q, s, n, P, I, H.length, d, f, d),
                      (I = 1),
                      P++;
                    break;
                  case 59:
                  case 125:
                    if (0 === C + S + x + E) {
                      I++;
                      break;
                    }
                  default:
                    switch ((I++, (A = u.charAt(N)), p)) {
                      case 9:
                      case 32:
                        if (0 === S + E + C)
                          switch (B) {
                            case 44:
                            case 58:
                            case 9:
                            case 32:
                              A = "";
                              break;
                            default:
                              32 !== p && (A = " ");
                          }
                        break;
                      case 0:
                        A = "\\0";
                        break;
                      case 12:
                        A = "\\f";
                        break;
                      case 11:
                        A = "\\v";
                        break;
                      case 38:
                        0 === S + C + E && ((_ = U = 1), (A = "\f" + A));
                        break;
                      case 108:
                        if (0 === S + C + E + T && 0 < L)
                          switch (N - L) {
                            case 2:
                              112 === B &&
                                58 === u.charCodeAt(N - 3) &&
                                (T = B);
                            case 8:
                              111 === O && (T = O);
                          }
                        break;
                      case 58:
                        0 === S + C + E && (L = N);
                        break;
                      case 44:
                        0 === C + x + S + E && ((_ = 1), (A += "\r"));
                        break;
                      case 34:
                      case 39:
                        0 === C && (S = S === p ? 0 : 0 === S ? p : S);
                        break;
                      case 91:
                        0 === S + C + x && E++;
                        break;
                      case 93:
                        0 === S + C + x && E--;
                        break;
                      case 41:
                        0 === S + C + E && x--;
                        break;
                      case 40:
                        0 === S + C + E &&
                          (0 === h && (2 * B + 3 * O == 533 || (h = 1)), x++);
                        break;
                      case 64:
                        0 === C + x + S + E + L + m && (m = 1);
                        break;
                      case 42:
                      case 47:
                        if (!(0 < S + E + x))
                          switch (C) {
                            case 0:
                              switch (2 * p + 3 * u.charCodeAt(N + 1)) {
                                case 235:
                                  C = 47;
                                  break;
                                case 220:
                                  (j = N), (C = 42);
                              }
                              break;
                            case 42:
                              47 === p &&
                                42 === B &&
                                j + 2 !== N &&
                                (33 === u.charCodeAt(j + 2) &&
                                  (H += u.substring(j, N + 1)),
                                (A = ""),
                                (C = 0));
                          }
                    }
                    0 === C && (Q += A);
                }
                (O = B), (B = p), N++;
              }
              if (0 < (j = H.length)) {
                if (
                  ((_ = s),
                  0 < R &&
                    void 0 !== (b = a(2, H, _, n, P, I, j, d, f, d)) &&
                    0 === (H = b).length)
                )
                  return K + H + z;
                if (((H = _.join(",") + "{" + H + "}"), 0 != k * T)) {
                  switch ((2 !== k || i(H, 2) || (T = 0), T)) {
                    case 111:
                      H = H.replace(y, ":-moz-$1") + H;
                      break;
                    case 112:
                      H =
                        H.replace(v, "::-webkit-input-$1") +
                        H.replace(v, "::-moz-$1") +
                        H.replace(v, ":-ms-input-$1") +
                        H;
                  }
                  T = 0;
                }
              }
              return K + H + z;
            })(M, s, n, 0, 0);
            return (
              0 < R &&
                void 0 !== (u = a(-2, d, s, s, P, I, d.length, 0, 0, 0)) &&
                (d = u),
              (T = 0),
              (I = P = 1),
              d
            );
          }
          var c = /^\0+/g,
            l = /[\0\r\f]/g,
            d = /: */g,
            f = /zoo|gra/,
            h = /([,: ])(transform)/g,
            p = /,\r+?/g,
            m = /([\t\r\n ])*\f?&/g,
            g = /@(k\w+)\s*(\S*)\s*/,
            v = /::(place)/g,
            y = /:(read-only)/g,
            A = /[svh]\w+-[tblr]{2}/,
            w = /\(\s*(.*)\s*\)/g,
            b = /([\s\S]*?);/g,
            E = /-self|flex-/g,
            C = /[^]*?(:[rp][el]a[\w-]+)[^]*/,
            x = /stretch|:\s*\w+\-(?:conte|avail)/,
            S = /([^-])(image-set\()/,
            I = 1,
            P = 1,
            T = 0,
            k = 1,
            M = [],
            B = [],
            R = 0,
            O = null,
            D = 0,
            L = "";
          return (
            (u.use = function t(e) {
              switch (e) {
                case void 0:
                case null:
                  R = B.length = 0;
                  break;
                default:
                  if ("function" == typeof e) B[R++] = e;
                  else if ("object" == typeof e)
                    for (var n = 0, r = e.length; n < r; ++n) t(e[n]);
                  else D = 0 | !!e;
              }
              return t;
            }),
            (u.set = s),
            void 0 !== t && s(t),
            u
          );
        },
        u = {
          animationIterationCount: 1,
          borderImageOutset: 1,
          borderImageSlice: 1,
          borderImageWidth: 1,
          boxFlex: 1,
          boxFlexGroup: 1,
          boxOrdinalGroup: 1,
          columnCount: 1,
          columns: 1,
          flex: 1,
          flexGrow: 1,
          flexPositive: 1,
          flexShrink: 1,
          flexNegative: 1,
          flexOrder: 1,
          gridRow: 1,
          gridRowEnd: 1,
          gridRowSpan: 1,
          gridRowStart: 1,
          gridColumn: 1,
          gridColumnEnd: 1,
          gridColumnSpan: 1,
          gridColumnStart: 1,
          msGridRow: 1,
          msGridRowSpan: 1,
          msGridColumn: 1,
          msGridColumnSpan: 1,
          fontWeight: 1,
          lineHeight: 1,
          opacity: 1,
          order: 1,
          orphans: 1,
          tabSize: 1,
          widows: 1,
          zIndex: 1,
          zoom: 1,
          WebkitLineClamp: 1,
          fillOpacity: 1,
          floodOpacity: 1,
          stopOpacity: 1,
          strokeDasharray: 1,
          strokeDashoffset: 1,
          strokeMiterlimit: 1,
          strokeOpacity: 1,
          strokeWidth: 1,
        };
      var c =
          /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,
        l = (function (t) {
          var e = Object.create(null);
          return function (n) {
            return void 0 === e[n] && (e[n] = t(n)), e[n];
          };
        })(function (t) {
          return (
            c.test(t) ||
            (111 === t.charCodeAt(0) &&
              110 === t.charCodeAt(1) &&
              91 > t.charCodeAt(2))
          );
        }),
        d = n(62243),
        f = n.n(d),
        h = n(49509);
      function p() {
        return (p =
          Object.assign ||
          function (t) {
            for (var e = 1; e < arguments.length; e++) {
              var n = arguments[e];
              for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
            }
            return t;
          }).apply(this, arguments);
      }
      var m = function (t, e) {
          for (var n = [t[0]], r = 0, i = e.length; r < i; r += 1)
            n.push(e[r], t[r + 1]);
          return n;
        },
        g = function (t) {
          return (
            null !== t &&
            "object" == typeof t &&
            "[object Object]" ===
              (t.toString ? t.toString() : Object.prototype.toString.call(t)) &&
            !(0, r.typeOf)(t)
          );
        },
        v = Object.freeze([]),
        y = Object.freeze({});
      function A(t) {
        return "function" == typeof t;
      }
      function w(t) {
        return t.displayName || t.name || "Component";
      }
      function b(t) {
        return t && "string" == typeof t.styledComponentId;
      }
      var E =
          (void 0 !== h &&
            void 0 !== h.env &&
            (h.env.REACT_APP_SC_ATTR || h.env.SC_ATTR)) ||
          "data-styled",
        C = "undefined" != typeof window && "HTMLElement" in window,
        x = !!("boolean" == typeof SC_DISABLE_SPEEDY
          ? SC_DISABLE_SPEEDY
          : void 0 !== h &&
            void 0 !== h.env &&
            (void 0 !== h.env.REACT_APP_SC_DISABLE_SPEEDY &&
            "" !== h.env.REACT_APP_SC_DISABLE_SPEEDY
              ? "false" !== h.env.REACT_APP_SC_DISABLE_SPEEDY &&
                h.env.REACT_APP_SC_DISABLE_SPEEDY
              : void 0 !== h.env.SC_DISABLE_SPEEDY &&
                "" !== h.env.SC_DISABLE_SPEEDY &&
                "false" !== h.env.SC_DISABLE_SPEEDY &&
                h.env.SC_DISABLE_SPEEDY));
      function S(t) {
        for (
          var e = arguments.length, n = Array(e > 1 ? e - 1 : 0), r = 1;
          r < e;
          r++
        )
          n[r - 1] = arguments[r];
        throw Error(
          "An error occurred. See https://git.io/JUIaE#" +
            t +
            " for more information." +
            (n.length > 0 ? " Args: " + n.join(", ") : "")
        );
      }
      var I = (function () {
          function t(t) {
            (this.groupSizes = new Uint32Array(512)),
              (this.length = 512),
              (this.tag = t);
          }
          var e = t.prototype;
          return (
            (e.indexOfGroup = function (t) {
              for (var e = 0, n = 0; n < t; n++) e += this.groupSizes[n];
              return e;
            }),
            (e.insertRules = function (t, e) {
              if (t >= this.groupSizes.length) {
                for (var n = this.groupSizes, r = n.length, i = r; t >= i; )
                  (i <<= 1) < 0 && S(16, "" + t);
                (this.groupSizes = new Uint32Array(i)),
                  this.groupSizes.set(n),
                  (this.length = i);
                for (var o = r; o < i; o++) this.groupSizes[o] = 0;
              }
              for (
                var a = this.indexOfGroup(t + 1), s = 0, u = e.length;
                s < u;
                s++
              )
                this.tag.insertRule(a, e[s]) && (this.groupSizes[t]++, a++);
            }),
            (e.clearGroup = function (t) {
              if (t < this.length) {
                var e = this.groupSizes[t],
                  n = this.indexOfGroup(t),
                  r = n + e;
                this.groupSizes[t] = 0;
                for (var i = n; i < r; i++) this.tag.deleteRule(n);
              }
            }),
            (e.getGroup = function (t) {
              var e = "";
              if (t >= this.length || 0 === this.groupSizes[t]) return e;
              for (
                var n = this.groupSizes[t],
                  r = this.indexOfGroup(t),
                  i = r + n,
                  o = r;
                o < i;
                o++
              )
                e += this.tag.getRule(o) + "/*!sc*/\n";
              return e;
            }),
            t
          );
        })(),
        P = new Map(),
        T = new Map(),
        k = 1,
        M = function (t) {
          if (P.has(t)) return P.get(t);
          for (; T.has(k); ) k++;
          var e = k++;
          return P.set(t, e), T.set(e, t), e;
        },
        B = function (t, e) {
          e >= k && (k = e + 1), P.set(t, e), T.set(e, t);
        },
        R = "style[" + E + '][data-styled-version="5.3.11"]',
        O = RegExp("^" + E + '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),
        D = function (t, e, n) {
          for (var r, i = n.split(","), o = 0, a = i.length; o < a; o++)
            (r = i[o]) && t.registerName(e, r);
        },
        L = function (t, e) {
          for (
            var n = (e.textContent || "").split("/*!sc*/\n"),
              r = [],
              i = 0,
              o = n.length;
            i < o;
            i++
          ) {
            var a = n[i].trim();
            if (a) {
              var s = a.match(O);
              if (s) {
                var u = 0 | parseInt(s[1], 10),
                  c = s[2];
                0 !== u &&
                  (B(c, u), D(t, c, s[3]), t.getTag().insertRules(u, r)),
                  (r.length = 0);
              } else r.push(a);
            }
          }
        },
        N = function () {
          return n.nc;
        },
        _ = function (t) {
          var e = document.head,
            n = t || e,
            r = document.createElement("style"),
            i = (function (t) {
              for (var e = t.childNodes, n = e.length; n >= 0; n--) {
                var r = e[n];
                if (r && 1 === r.nodeType && r.hasAttribute(E)) return r;
              }
            })(n),
            o = void 0 !== i ? i.nextSibling : null;
          r.setAttribute(E, "active"),
            r.setAttribute("data-styled-version", "5.3.11");
          var a = N();
          return a && r.setAttribute("nonce", a), n.insertBefore(r, o), r;
        },
        U = (function () {
          function t(t) {
            var e = (this.element = _(t));
            e.appendChild(document.createTextNode("")),
              (this.sheet = (function (t) {
                if (t.sheet) return t.sheet;
                for (
                  var e = document.styleSheets, n = 0, r = e.length;
                  n < r;
                  n++
                ) {
                  var i = e[n];
                  if (i.ownerNode === t) return i;
                }
                S(17);
              })(e)),
              (this.length = 0);
          }
          var e = t.prototype;
          return (
            (e.insertRule = function (t, e) {
              try {
                return this.sheet.insertRule(e, t), this.length++, !0;
              } catch (t) {
                return !1;
              }
            }),
            (e.deleteRule = function (t) {
              this.sheet.deleteRule(t), this.length--;
            }),
            (e.getRule = function (t) {
              var e = this.sheet.cssRules[t];
              return void 0 !== e && "string" == typeof e.cssText
                ? e.cssText
                : "";
            }),
            t
          );
        })(),
        j = (function () {
          function t(t) {
            var e = (this.element = _(t));
            (this.nodes = e.childNodes), (this.length = 0);
          }
          var e = t.prototype;
          return (
            (e.insertRule = function (t, e) {
              if (t <= this.length && t >= 0) {
                var n = document.createTextNode(e),
                  r = this.nodes[t];
                return (
                  this.element.insertBefore(n, r || null), this.length++, !0
                );
              }
              return !1;
            }),
            (e.deleteRule = function (t) {
              this.element.removeChild(this.nodes[t]), this.length--;
            }),
            (e.getRule = function (t) {
              return t < this.length ? this.nodes[t].textContent : "";
            }),
            t
          );
        })(),
        F = (function () {
          function t(t) {
            (this.rules = []), (this.length = 0);
          }
          var e = t.prototype;
          return (
            (e.insertRule = function (t, e) {
              return (
                t <= this.length &&
                (this.rules.splice(t, 0, e), this.length++, !0)
              );
            }),
            (e.deleteRule = function (t) {
              this.rules.splice(t, 1), this.length--;
            }),
            (e.getRule = function (t) {
              return t < this.length ? this.rules[t] : "";
            }),
            t
          );
        })(),
        V = C,
        Q = { isServer: !C, useCSSOMInjection: !x },
        H = (function () {
          function t(t, e, n) {
            void 0 === t && (t = y),
              void 0 === e && (e = {}),
              (this.options = p({}, Q, {}, t)),
              (this.gs = e),
              (this.names = new Map(n)),
              (this.server = !!t.isServer),
              !this.server &&
                C &&
                V &&
                ((V = !1),
                (function (t) {
                  for (
                    var e = document.querySelectorAll(R), n = 0, r = e.length;
                    n < r;
                    n++
                  ) {
                    var i = e[n];
                    i &&
                      "active" !== i.getAttribute(E) &&
                      (L(t, i), i.parentNode && i.parentNode.removeChild(i));
                  }
                })(this));
          }
          t.registerId = function (t) {
            return M(t);
          };
          var e = t.prototype;
          return (
            (e.reconstructWithOptions = function (e, n) {
              return (
                void 0 === n && (n = !0),
                new t(
                  p({}, this.options, {}, e),
                  this.gs,
                  (n && this.names) || void 0
                )
              );
            }),
            (e.allocateGSInstance = function (t) {
              return (this.gs[t] = (this.gs[t] || 0) + 1);
            }),
            (e.getTag = function () {
              var t, e, n, r;
              return (
                this.tag ||
                (this.tag =
                  ((e = (t = this.options).isServer),
                  (n = t.useCSSOMInjection),
                  (r = t.target),
                  new I(e ? new F(r) : n ? new U(r) : new j(r))))
              );
            }),
            (e.hasNameForId = function (t, e) {
              return this.names.has(t) && this.names.get(t).has(e);
            }),
            (e.registerName = function (t, e) {
              if ((M(t), this.names.has(t))) this.names.get(t).add(e);
              else {
                var n = new Set();
                n.add(e), this.names.set(t, n);
              }
            }),
            (e.insertRules = function (t, e, n) {
              this.registerName(t, e), this.getTag().insertRules(M(t), n);
            }),
            (e.clearNames = function (t) {
              this.names.has(t) && this.names.get(t).clear();
            }),
            (e.clearRules = function (t) {
              this.getTag().clearGroup(M(t)), this.clearNames(t);
            }),
            (e.clearTag = function () {
              this.tag = void 0;
            }),
            (e.toString = function () {
              return (function (t) {
                for (
                  var e = t.getTag(), n = e.length, r = "", i = 0;
                  i < n;
                  i++
                ) {
                  var o,
                    a = ((o = i), T.get(o));
                  if (void 0 !== a) {
                    var s = t.names.get(a),
                      u = e.getGroup(i);
                    if (s && u && s.size) {
                      var c = E + ".g" + i + '[id="' + a + '"]',
                        l = "";
                      void 0 !== s &&
                        s.forEach(function (t) {
                          t.length > 0 && (l += t + ",");
                        }),
                        (r += "" + u + c + '{content:"' + l + '"}/*!sc*/\n');
                    }
                  }
                }
                return r;
              })(this);
            }),
            t
          );
        })(),
        z = /(a)(d)/gi,
        K = function (t) {
          return String.fromCharCode(t + (t > 25 ? 39 : 97));
        };
      function J(t) {
        var e,
          n = "";
        for (e = Math.abs(t); e > 52; e = (e / 52) | 0) n = K(e % 52) + n;
        return (K(e % 52) + n).replace(z, "$1-$2");
      }
      var W = function (t, e) {
          for (var n = e.length; n; ) t = (33 * t) ^ e.charCodeAt(--n);
          return t;
        },
        q = function (t) {
          return W(5381, t);
        };
      function G(t) {
        for (var e = 0; e < t.length; e += 1) {
          var n = t[e];
          if (A(n) && !b(n)) return !1;
        }
        return !0;
      }
      var Y = q("5.3.11"),
        X = (function () {
          function t(t, e, n) {
            (this.rules = t),
              (this.staticRulesId = ""),
              (this.isStatic = (void 0 === n || n.isStatic) && G(t)),
              (this.componentId = e),
              (this.baseHash = W(Y, e)),
              (this.baseStyle = n),
              H.registerId(e);
          }
          return (
            (t.prototype.generateAndInjectStyles = function (t, e, n) {
              var r = this.componentId,
                i = [];
              if (
                (this.baseStyle &&
                  i.push(this.baseStyle.generateAndInjectStyles(t, e, n)),
                this.isStatic && !n.hash)
              )
                if (this.staticRulesId && e.hasNameForId(r, this.staticRulesId))
                  i.push(this.staticRulesId);
                else {
                  var o = tp(this.rules, t, e, n).join(""),
                    a = J(W(this.baseHash, o) >>> 0);
                  if (!e.hasNameForId(r, a)) {
                    var s = n(o, "." + a, void 0, r);
                    e.insertRules(r, a, s);
                  }
                  i.push(a), (this.staticRulesId = a);
                }
              else {
                for (
                  var u = this.rules.length,
                    c = W(this.baseHash, n.hash),
                    l = "",
                    d = 0;
                  d < u;
                  d++
                ) {
                  var f = this.rules[d];
                  if ("string" == typeof f) l += f;
                  else if (f) {
                    var h = tp(f, t, e, n),
                      p = Array.isArray(h) ? h.join("") : h;
                    (c = W(c, p + d)), (l += p);
                  }
                }
                if (l) {
                  var m = J(c >>> 0);
                  if (!e.hasNameForId(r, m)) {
                    var g = n(l, "." + m, void 0, r);
                    e.insertRules(r, m, g);
                  }
                  i.push(m);
                }
              }
              return i.join(" ");
            }),
            t
          );
        })(),
        Z = /^\s*\/\/.*$/gm,
        $ = [":", "[", ".", "#"];
      function tt(t) {
        var e,
          n,
          r,
          i,
          o = void 0 === t ? y : t,
          a = o.options,
          u = void 0 === a ? y : a,
          c = o.plugins,
          l = void 0 === c ? v : c,
          d = new s(u),
          f = [],
          h = (function (t) {
            function e(e) {
              if (e)
                try {
                  t(e + "}");
                } catch (t) {}
            }
            return function (n, r, i, o, a, s, u, c, l, d) {
              switch (n) {
                case 1:
                  if (0 === l && 64 === r.charCodeAt(0)) return t(r + ";"), "";
                  break;
                case 2:
                  if (0 === c) return r + "/*|*/";
                  break;
                case 3:
                  switch (c) {
                    case 102:
                    case 112:
                      return t(i[0] + r), "";
                    default:
                      return r + (0 === d ? "/*|*/" : "");
                  }
                case -2:
                  r.split("/*|*/}").forEach(e);
              }
            };
          })(function (t) {
            f.push(t);
          }),
          p = function (t, r, o) {
            return (0 === r && -1 !== $.indexOf(o[n.length])) || o.match(i)
              ? t
              : "." + e;
          };
        function m(t, o, a, s) {
          void 0 === s && (s = "&");
          var u = t.replace(Z, ""),
            c = o && a ? a + " " + o + " { " + u + " }" : u;
          return (
            (e = s),
            (r = RegExp("\\" + (n = o) + "\\b", "g")),
            (i = RegExp("(\\" + n + "\\b){2,}")),
            d(a || !o ? "" : o, c)
          );
        }
        return (
          d.use(
            [].concat(l, [
              function (t, e, i) {
                2 === t &&
                  i.length &&
                  i[0].lastIndexOf(n) > 0 &&
                  (i[0] = i[0].replace(r, p));
              },
              h,
              function (t) {
                if (-2 === t) {
                  var e = f;
                  return (f = []), e;
                }
              },
            ])
          ),
          (m.hash = l.length
            ? l
                .reduce(function (t, e) {
                  return e.name || S(15), W(t, e.name);
                }, 5381)
                .toString()
            : ""),
          m
        );
      }
      var te = i.createContext(),
        tn = (te.Consumer, i.createContext()),
        tr = (tn.Consumer, new H()),
        ti = tt();
      function to() {
        return (0, i.useContext)(te) || tr;
      }
      function ta(t) {
        var e = (0, i.useState)(t.stylisPlugins),
          n = e[0],
          r = e[1],
          o = to(),
          s = (0, i.useMemo)(
            function () {
              var e = o;
              return (
                t.sheet
                  ? (e = t.sheet)
                  : t.target &&
                    (e = e.reconstructWithOptions({ target: t.target }, !1)),
                t.disableCSSOMInjection &&
                  (e = e.reconstructWithOptions({ useCSSOMInjection: !1 })),
                e
              );
            },
            [t.disableCSSOMInjection, t.sheet, t.target]
          ),
          u = (0, i.useMemo)(
            function () {
              return tt({
                options: { prefix: !t.disableVendorPrefixes },
                plugins: n,
              });
            },
            [t.disableVendorPrefixes, n]
          );
        return (
          (0, i.useEffect)(
            function () {
              a()(n, t.stylisPlugins) || r(t.stylisPlugins);
            },
            [t.stylisPlugins]
          ),
          i.createElement(
            te.Provider,
            { value: s },
            i.createElement(tn.Provider, { value: u }, t.children)
          )
        );
      }
      var ts = (function () {
          function t(t, e) {
            var n = this;
            (this.inject = function (t, e) {
              void 0 === e && (e = ti);
              var r = n.name + e.hash;
              t.hasNameForId(n.id, r) ||
                t.insertRules(n.id, r, e(n.rules, r, "@keyframes"));
            }),
              (this.toString = function () {
                return S(12, String(n.name));
              }),
              (this.name = t),
              (this.id = "sc-keyframes-" + t),
              (this.rules = e);
          }
          return (
            (t.prototype.getName = function (t) {
              return void 0 === t && (t = ti), this.name + t.hash;
            }),
            t
          );
        })(),
        tu = /([A-Z])/,
        tc = /([A-Z])/g,
        tl = /^ms-/,
        td = function (t) {
          return "-" + t.toLowerCase();
        };
      function tf(t) {
        return tu.test(t) ? t.replace(tc, td).replace(tl, "-ms-") : t;
      }
      var th = function (t) {
        return null == t || !1 === t || "" === t;
      };
      function tp(t, e, n, r) {
        if (Array.isArray(t)) {
          for (var i, o = [], a = 0, s = t.length; a < s; a += 1)
            "" !== (i = tp(t[a], e, n, r)) &&
              (Array.isArray(i) ? o.push.apply(o, i) : o.push(i));
          return o;
        }
        return th(t)
          ? ""
          : b(t)
          ? "." + t.styledComponentId
          : A(t)
          ? "function" != typeof t ||
            (t.prototype && t.prototype.isReactComponent) ||
            !e
            ? t
            : tp(t(e), e, n, r)
          : t instanceof ts
          ? n
            ? (t.inject(n, r), t.getName(r))
            : t
          : g(t)
          ? (function t(e, n) {
              var r,
                i = [];
              for (var o in e)
                e.hasOwnProperty(o) &&
                  !th(e[o]) &&
                  ((Array.isArray(e[o]) && e[o].isCss) || A(e[o])
                    ? i.push(tf(o) + ":", e[o], ";")
                    : g(e[o])
                    ? i.push.apply(i, t(e[o], o))
                    : i.push(
                        tf(o) +
                          ": " +
                          (null == (r = e[o]) ||
                          "boolean" == typeof r ||
                          "" === r
                            ? ""
                            : "number" != typeof r ||
                              0 === r ||
                              o in u ||
                              o.startsWith("--")
                            ? String(r).trim()
                            : r + "px") +
                          ";"
                      ));
              return n ? [n + " {"].concat(i, ["}"]) : i;
            })(t)
          : t.toString();
      }
      var tm = function (t) {
        return Array.isArray(t) && (t.isCss = !0), t;
      };
      function tg(t) {
        for (
          var e = arguments.length, n = Array(e > 1 ? e - 1 : 0), r = 1;
          r < e;
          r++
        )
          n[r - 1] = arguments[r];
        return A(t) || g(t)
          ? tm(tp(m(v, [t].concat(n))))
          : 0 === n.length && 1 === t.length && "string" == typeof t[0]
          ? t
          : tm(tp(m(t, n)));
      }
      var tv = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,
        ty = /(^-|-$)/g;
      function tA(t) {
        return t.replace(tv, "-").replace(ty, "");
      }
      var tw = function (t) {
        return J(q(t) >>> 0);
      };
      function tb(t) {
        return "string" == typeof t;
      }
      var tE = function (t) {
          return (
            "function" == typeof t ||
            ("object" == typeof t && null !== t && !Array.isArray(t))
          );
        },
        tC = i.createContext();
      function tx(t) {
        var e = (0, i.useContext)(tC),
          n = (0, i.useMemo)(
            function () {
              var n;
              return (
                (n = t.theme),
                n
                  ? A(n)
                    ? n(e)
                    : Array.isArray(n) || "object" != typeof n
                    ? S(8)
                    : e
                    ? p({}, e, {}, n)
                    : n
                  : S(14)
              );
            },
            [t.theme, e]
          );
        return t.children
          ? i.createElement(tC.Provider, { value: n }, t.children)
          : null;
      }
      tC.Consumer;
      var tS = {},
        tI = function (t) {
          return (function t(e, n, i) {
            if ((void 0 === i && (i = y), !(0, r.isValidElementType)(n)))
              return S(1, String(n));
            var o = function () {
              return e(n, i, tg.apply(void 0, arguments));
            };
            return (
              (o.withConfig = function (r) {
                return t(e, n, p({}, i, {}, r));
              }),
              (o.attrs = function (r) {
                return t(
                  e,
                  n,
                  p({}, i, {
                    attrs: Array.prototype.concat(i.attrs, r).filter(Boolean),
                  })
                );
              }),
              o
            );
          })(function t(e, n, r) {
            var o = b(e),
              a = !tb(e),
              s = n.attrs,
              u = void 0 === s ? v : s,
              c = n.componentId,
              d =
                void 0 === c
                  ? ((x = n.displayName),
                    (S = n.parentComponentId),
                    (tS[(I = "string" != typeof x ? "sc" : tA(x))] =
                      (tS[I] || 0) + 1),
                    (P = I + "-" + tw("5.3.11" + I + tS[I])),
                    S ? S + "-" + P : P)
                  : c,
              h = n.displayName,
              m =
                void 0 === h
                  ? tb(e)
                    ? "styled." + e
                    : "Styled(" + w(e) + ")"
                  : h,
              g =
                n.displayName && n.componentId
                  ? tA(n.displayName) + "-" + n.componentId
                  : n.componentId || d,
              E =
                o && e.attrs
                  ? Array.prototype.concat(e.attrs, u).filter(Boolean)
                  : u,
              C = n.shouldForwardProp;
            o &&
              e.shouldForwardProp &&
              (C = n.shouldForwardProp
                ? function (t, r, i) {
                    return (
                      e.shouldForwardProp(t, r, i) &&
                      n.shouldForwardProp(t, r, i)
                    );
                  }
                : e.shouldForwardProp);
            var x,
              S,
              I,
              P,
              T,
              k = new X(r, g, o ? e.componentStyle : void 0),
              M = k.isStatic && 0 === u.length,
              B = function (t, e) {
                return (function (t, e, n, r) {
                  var o,
                    a,
                    s,
                    u,
                    c,
                    d,
                    f,
                    h,
                    m = t.attrs,
                    g = t.componentStyle,
                    v = t.defaultProps,
                    w = t.foldedComponentIds,
                    b = t.shouldForwardProp,
                    E = t.styledComponentId,
                    C = t.target,
                    x =
                      ((u =
                        ((o = e),
                        (a = (0, i.useContext)(tC)),
                        void 0 === (s = v) && (s = y),
                        (o.theme !== s.theme && o.theme) || a || s.theme || y)),
                      void 0 === u && (u = y),
                      (c = p({}, e, { theme: u })),
                      (d = {}),
                      m.forEach(function (t) {
                        var e,
                          n,
                          r,
                          i = t;
                        for (e in (A(i) && (i = i(c)), i))
                          c[e] = d[e] =
                            "className" === e
                              ? ((n = d[e]),
                                (r = i[e]),
                                n && r ? n + " " + r : n || r)
                              : i[e];
                      }),
                      [c, d]),
                    S = x[0],
                    I = x[1],
                    P =
                      ((f = to()),
                      (h = (0, i.useContext)(tn) || ti),
                      r
                        ? g.generateAndInjectStyles(y, f, h)
                        : g.generateAndInjectStyles(S, f, h)),
                    T = I.$as || e.$as || I.as || e.as || C,
                    k = tb(T),
                    M = I !== e ? p({}, e, {}, I) : e,
                    B = {};
                  for (var R in M)
                    "$" !== R[0] &&
                      "as" !== R &&
                      ("forwardedAs" === R
                        ? (B.as = M[R])
                        : (b ? b(R, l, T) : !k || l(R)) && (B[R] = M[R]));
                  return (
                    e.style &&
                      I.style !== e.style &&
                      (B.style = p({}, e.style, {}, I.style)),
                    (B.className = Array.prototype
                      .concat(
                        w,
                        E,
                        P !== E ? P : null,
                        e.className,
                        I.className
                      )
                      .filter(Boolean)
                      .join(" ")),
                    (B.ref = n),
                    (0, i.createElement)(T, B)
                  );
                })(T, t, e, M);
              };
            return (
              (B.displayName = m),
              ((T = i.forwardRef(B)).attrs = E),
              (T.componentStyle = k),
              (T.displayName = m),
              (T.shouldForwardProp = C),
              (T.foldedComponentIds = o
                ? Array.prototype.concat(
                    e.foldedComponentIds,
                    e.styledComponentId
                  )
                : v),
              (T.styledComponentId = g),
              (T.target = o ? e.target : e),
              (T.withComponent = function (e) {
                var i = n.componentId,
                  o = (function (t, e) {
                    if (null == t) return {};
                    var n,
                      r,
                      i = {},
                      o = Object.keys(t);
                    for (r = 0; r < o.length; r++)
                      e.indexOf((n = o[r])) >= 0 || (i[n] = t[n]);
                    return i;
                  })(n, ["componentId"]),
                  a = i && i + "-" + (tb(e) ? e : tA(w(e)));
                return t(e, p({}, o, { attrs: E, componentId: a }), r);
              }),
              Object.defineProperty(T, "defaultProps", {
                get: function () {
                  return this._foldedDefaultProps;
                },
                set: function (t) {
                  this._foldedDefaultProps = o
                    ? (function t(e) {
                        for (
                          var n = arguments.length,
                            r = Array(n > 1 ? n - 1 : 0),
                            i = 1;
                          i < n;
                          i++
                        )
                          r[i - 1] = arguments[i];
                        for (var o = 0; o < r.length; o++) {
                          var a = r[o];
                          if (tE(a))
                            for (var s in a)
                              "__proto__" !== s &&
                                "constructor" !== s &&
                                "prototype" !== s &&
                                (function (e, n, r) {
                                  var i = e[r];
                                  tE(n) && tE(i) ? t(i, n) : (e[r] = n);
                                })(e, a[s], s);
                        }
                        return e;
                      })({}, e.defaultProps, t)
                    : t;
                },
              }),
              Object.defineProperty(T, "toString", {
                value: function () {
                  return "." + T.styledComponentId;
                },
              }),
              a &&
                f()(T, e, {
                  attrs: !0,
                  componentStyle: !0,
                  displayName: !0,
                  foldedComponentIds: !0,
                  shouldForwardProp: !0,
                  styledComponentId: !0,
                  target: !0,
                  withComponent: !0,
                }),
              T
            );
          }, t);
        };
      function tP(t) {
        for (
          var e = arguments.length, n = Array(e > 1 ? e - 1 : 0), r = 1;
          r < e;
          r++
        )
          n[r - 1] = arguments[r];
        var i = tg.apply(void 0, [t].concat(n)).join("");
        return new ts(tw(i), i);
      }
      [
        "a",
        "abbr",
        "address",
        "area",
        "article",
        "aside",
        "audio",
        "b",
        "base",
        "bdi",
        "bdo",
        "big",
        "blockquote",
        "body",
        "br",
        "button",
        "canvas",
        "caption",
        "cite",
        "code",
        "col",
        "colgroup",
        "data",
        "datalist",
        "dd",
        "del",
        "details",
        "dfn",
        "dialog",
        "div",
        "dl",
        "dt",
        "em",
        "embed",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hgroup",
        "hr",
        "html",
        "i",
        "iframe",
        "img",
        "input",
        "ins",
        "kbd",
        "keygen",
        "label",
        "legend",
        "li",
        "link",
        "main",
        "map",
        "mark",
        "marquee",
        "menu",
        "menuitem",
        "meta",
        "meter",
        "nav",
        "noscript",
        "object",
        "ol",
        "optgroup",
        "option",
        "output",
        "p",
        "param",
        "picture",
        "pre",
        "progress",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "script",
        "section",
        "select",
        "small",
        "source",
        "span",
        "strong",
        "style",
        "sub",
        "summary",
        "sup",
        "table",
        "tbody",
        "td",
        "textarea",
        "tfoot",
        "th",
        "thead",
        "time",
        "title",
        "tr",
        "track",
        "u",
        "ul",
        "var",
        "video",
        "wbr",
        "circle",
        "clipPath",
        "defs",
        "ellipse",
        "foreignObject",
        "g",
        "image",
        "line",
        "linearGradient",
        "marker",
        "mask",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "radialGradient",
        "rect",
        "stop",
        "svg",
        "text",
        "textPath",
        "tspan",
      ].forEach(function (t) {
        tI[t] = tI(t);
      }),
        (function () {
          function t(t, e) {
            (this.rules = t),
              (this.componentId = e),
              (this.isStatic = G(t)),
              H.registerId(this.componentId + 1);
          }
          var e = t.prototype;
          (e.createStyles = function (t, e, n, r) {
            var i = r(tp(this.rules, e, n, r).join(""), ""),
              o = this.componentId + t;
            n.insertRules(o, o, i);
          }),
            (e.removeStyles = function (t, e) {
              e.clearRules(this.componentId + t);
            }),
            (e.renderStyles = function (t, e, n, r) {
              t > 2 && H.registerId(this.componentId + t),
                this.removeStyles(t, n),
                this.createStyles(t, e, n, r);
            });
        })(),
        !(function () {
          var t = function () {
            var t = this;
            (this._emitSheetCSS = function () {
              var e = t.instance.toString();
              if (!e) return "";
              var n = N();
              return (
                "<style " +
                [
                  n && 'nonce="' + n + '"',
                  E + '="true"',
                  'data-styled-version="5.3.11"',
                ]
                  .filter(Boolean)
                  .join(" ") +
                ">" +
                e +
                "</style>"
              );
            }),
              (this.getStyleTags = function () {
                return t.sealed ? S(2) : t._emitSheetCSS();
              }),
              (this.getStyleElement = function () {
                if (t.sealed) return S(2);
                var e,
                  n =
                    (((e = {})[E] = ""),
                    (e["data-styled-version"] = "5.3.11"),
                    (e.dangerouslySetInnerHTML = {
                      __html: t.instance.toString(),
                    }),
                    e),
                  r = N();
                return (
                  r && (n.nonce = r),
                  [i.createElement("style", p({}, n, { key: "sc-0-0" }))]
                );
              }),
              (this.seal = function () {
                t.sealed = !0;
              }),
              (this.instance = new H({ isServer: !0 })),
              (this.sealed = !1);
          }.prototype;
          (t.collectStyles = function (t) {
            return this.sealed
              ? S(2)
              : i.createElement(ta, { sheet: this.instance }, t);
          }),
            (t.interleaveWithNodeStream = function (t) {
              return S(3);
            });
        })();
      let tT = tI;
    },
    7246: (t, e, n) => {
      "use strict";
      n.d(e, { p: () => s });
      var r = n(12115),
        i = [
          "preEnter",
          "entering",
          "entered",
          "preExit",
          "exiting",
          "exited",
          "unmounted",
        ],
        o = function (t) {
          return t ? 6 : 5;
        },
        a = function (t, e, n, r, o) {
          clearTimeout(r.current),
            e(t),
            (n.current = t),
            o && o({ state: i[t] });
        },
        s = function (t) {
          var e,
            n,
            s = void 0 === t ? {} : t,
            u = s.enter,
            c = void 0 === u || u,
            l = s.exit,
            d = void 0 === l || l,
            f = s.preEnter,
            h = s.preExit,
            p = s.timeout,
            m = s.initialEntered,
            g = s.mountOnEnter,
            v = s.unmountOnExit,
            y = s.onChange,
            A = (0, r.useState)(m ? 2 : o(g)),
            w = A[0],
            b = A[1],
            E = (0, r.useRef)(w),
            C = (0, r.useRef)();
          "object" == typeof p ? ((e = p.enter), (n = p.exit)) : (e = n = p);
          var x = (0, r.useCallback)(
              function () {
                var t;
                switch (E.current) {
                  case 1:
                  case 0:
                    t = 2;
                    break;
                  case 4:
                  case 3:
                    t = o(v);
                }
                void 0 !== t && a(t, b, E, C, y);
              },
              [y, v]
            ),
            S = (0, r.useCallback)(
              function (t) {
                var r = function t(r) {
                    switch ((a(r, b, E, C, y), r)) {
                      case 1:
                        e >= 0 && (C.current = setTimeout(x, e));
                        break;
                      case 4:
                        n >= 0 && (C.current = setTimeout(x, n));
                        break;
                      case 0:
                      case 3:
                        C.current = setTimeout(function () {
                          return t(r + 1);
                        }, 0);
                    }
                  },
                  i = E.current <= 2;
                "boolean" != typeof t && (t = !i),
                  t ? i || r(c ? +!f : 2) : i && r(d ? (h ? 3 : 4) : o(v));
              },
              [x, y, c, d, f, h, e, n, v]
            );
          return (
            (0, r.useEffect)(function () {
              return function () {
                return clearTimeout(C.current);
              };
            }, []),
            [i[w], S, x]
          );
        };
    },
    7612: (t, e, n) => {
      "use strict";
      n.d(e, { F: () => s });
      var r = n(80844),
        i = n(67622),
        o = n(81777),
        a = n(70872);
      function s(t) {
        let e = t.replace(/^\.|\.$/gm, "");
        if (0 === e.length) return new Uint8Array(1);
        let n = new Uint8Array((0, r.Af)(e).byteLength + 2),
          s = 0,
          u = e.split(".");
        for (let t = 0; t < u.length; t++) {
          var c;
          let e = (0, r.Af)(u[t]);
          e.byteLength > 255 &&
            (e = (0, r.Af)(
              ((c = (function (t) {
                let e = new Uint8Array(32).fill(0);
                return t ? (0, a.q)(t) || (0, o.S)((0, r.Af)(t)) : (0, i.My)(e);
              })(u[t])),
              `[${c.slice(2)}]`)
            )),
            (n[s] = e.length),
            n.set(e, s + 1),
            (s += e.length + 1);
        }
        return n.byteLength !== s + 1 ? n.slice(0, s + 1) : n;
      }
    },
    8080: (t, e, n) => {
      "use strict";
      n.d(e, { P: () => iV });
      var r,
        i,
        o = n(39249),
        a = n(12115),
        s = n(10292),
        u = function (t) {
          return {
            isEnabled: function (e) {
              return t.some(function (t) {
                return !!e[t];
              });
            },
          };
        },
        c = {
          measureLayout: u(["layout", "layoutId", "drag"]),
          animation: u([
            "animate",
            "exit",
            "variants",
            "whileHover",
            "whileTap",
            "whileFocus",
            "whileDrag",
            "whileInView",
          ]),
          exit: u(["exit"]),
          drag: u(["drag", "dragControls"]),
          focus: u(["whileFocus"]),
          hover: u(["whileHover", "onHoverStart", "onHoverEnd"]),
          tap: u(["whileTap", "onTap", "onTapStart", "onTapCancel"]),
          pan: u(["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"]),
          inView: u(["whileInView", "onViewportEnter", "onViewportLeave"]),
        },
        l = function () {},
        d = function () {},
        f = (0, a.createContext)({ strict: !1 }),
        h = Object.keys(c),
        p = h.length,
        m = n(51508),
        g = (0, a.createContext)({}),
        v = n(80845),
        y = n(97494),
        A = n(68972),
        w = { current: null },
        b = !1;
      function E(t) {
        return (
          "object" == typeof t &&
          Object.prototype.hasOwnProperty.call(t, "current")
        );
      }
      function C(t) {
        return Array.isArray(t);
      }
      function x(t) {
        return "string" == typeof t || C(t);
      }
      function S(t, e, n, r, i) {
        var o;
        return (
          void 0 === r && (r = {}),
          void 0 === i && (i = {}),
          "function" == typeof e && (e = e(null != n ? n : t.custom, r, i)),
          "string" == typeof e &&
            (e = null == (o = t.variants) ? void 0 : o[e]),
          "function" == typeof e && (e = e(null != n ? n : t.custom, r, i)),
          e
        );
      }
      function I(t, e, n) {
        var r,
          i,
          o = t.getProps();
        return S(
          o,
          e,
          null != n ? n : o.custom,
          ((r = {}),
          t.forEachValue(function (t, e) {
            return (r[e] = t.get());
          }),
          r),
          ((i = {}),
          t.forEachValue(function (t, e) {
            return (i[e] = t.getVelocity());
          }),
          i)
        );
      }
      function P(t) {
        var e;
        return (
          "function" == typeof (null == (e = t.animate) ? void 0 : e.start) ||
          x(t.initial) ||
          x(t.animate) ||
          x(t.whileHover) ||
          x(t.whileDrag) ||
          x(t.whileTap) ||
          x(t.whileFocus) ||
          x(t.exit)
        );
      }
      function T(t) {
        return !!(P(t) || t.variants);
      }
      function k(t) {
        return Array.isArray(t) ? t.join(" ") : t;
      }
      var M = n(82885),
        B = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
        R = 1,
        O = n(90869),
        D = (0, a.createContext)({}),
        L = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return (
            (0, o.__extends)(e, t),
            (e.prototype.getSnapshotBeforeUpdate = function () {
              return this.updateProps(), null;
            }),
            (e.prototype.componentDidUpdate = function () {}),
            (e.prototype.updateProps = function () {
              var t = this.props,
                e = t.visualElement,
                n = t.props;
              e && e.setProps(n);
            }),
            (e.prototype.render = function () {
              return this.props.children;
            }),
            e
          );
        })(a.Component),
        N = [
          "animate",
          "circle",
          "defs",
          "desc",
          "ellipse",
          "g",
          "image",
          "line",
          "filter",
          "marker",
          "mask",
          "metadata",
          "path",
          "pattern",
          "polygon",
          "polyline",
          "rect",
          "stop",
          "svg",
          "switch",
          "symbol",
          "text",
          "tspan",
          "use",
          "view",
        ];
      function _(t) {
        if ("string" != typeof t || t.includes("-"));
        else if (N.indexOf(t) > -1 || /[A-Z]/.test(t)) return !0;
        return !1;
      }
      var U = {},
        j = ["", "X", "Y", "Z"],
        F = ["transformPerspective", "x", "y", "z"];
      function V(t, e) {
        return F.indexOf(t) - F.indexOf(e);
      }
      ["translate", "scale", "rotate", "skew"].forEach(function (t) {
        return j.forEach(function (e) {
          return F.push(t + e);
        });
      });
      var Q = new Set(F);
      function H(t) {
        return Q.has(t);
      }
      var z = new Set(["originX", "originY", "originZ"]);
      function K(t, e) {
        var n = e.layout,
          r = e.layoutId;
        return (
          H(t) ||
          z.has(t) ||
          ((n || void 0 !== r) && (!!U[t] || "opacity" === t))
        );
      }
      var J = function (t) {
          return !!(null !== t && "object" == typeof t && t.getVelocity);
        },
        W = {
          x: "translateX",
          y: "translateY",
          z: "translateZ",
          transformPerspective: "perspective",
        };
      function q(t) {
        return t.startsWith("--");
      }
      let G = (t, e) => (n) => Math.max(Math.min(n, e), t),
        Y = (t) => (t % 1 ? Number(t.toFixed(5)) : t),
        X = /(-)?([\d]*\.?[\d])+/g,
        Z =
          /(#[0-9a-f]{6}|#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2,3}\s*\/*\s*[\d\.]+%?\))/gi,
        $ =
          /^(#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2,3}\s*\/*\s*[\d\.]+%?\))$/i;
      function tt(t) {
        return "string" == typeof t;
      }
      let te = (t) => ({
          test: (e) => tt(e) && e.endsWith(t) && 1 === e.split(" ").length,
          parse: parseFloat,
          transform: (e) => `${e}${t}`,
        }),
        tn = te("deg"),
        tr = te("%"),
        ti = te("px"),
        to = te("vh"),
        ta = te("vw"),
        ts = Object.assign(Object.assign({}, tr), {
          parse: (t) => tr.parse(t) / 100,
          transform: (t) => tr.transform(100 * t),
        }),
        tu = {
          test: (t) => "number" == typeof t,
          parse: parseFloat,
          transform: (t) => t,
        },
        tc = Object.assign(Object.assign({}, tu), { transform: G(0, 1) }),
        tl = Object.assign(Object.assign({}, tu), { default: 1 });
      var td = (0, o.__assign)((0, o.__assign)({}, tu), {
          transform: Math.round,
        }),
        tf = {
          borderWidth: ti,
          borderTopWidth: ti,
          borderRightWidth: ti,
          borderBottomWidth: ti,
          borderLeftWidth: ti,
          borderRadius: ti,
          radius: ti,
          borderTopLeftRadius: ti,
          borderTopRightRadius: ti,
          borderBottomRightRadius: ti,
          borderBottomLeftRadius: ti,
          width: ti,
          maxWidth: ti,
          height: ti,
          maxHeight: ti,
          size: ti,
          top: ti,
          right: ti,
          bottom: ti,
          left: ti,
          padding: ti,
          paddingTop: ti,
          paddingRight: ti,
          paddingBottom: ti,
          paddingLeft: ti,
          margin: ti,
          marginTop: ti,
          marginRight: ti,
          marginBottom: ti,
          marginLeft: ti,
          rotate: tn,
          rotateX: tn,
          rotateY: tn,
          rotateZ: tn,
          scale: tl,
          scaleX: tl,
          scaleY: tl,
          scaleZ: tl,
          skew: tn,
          skewX: tn,
          skewY: tn,
          distance: ti,
          translateX: ti,
          translateY: ti,
          translateZ: ti,
          x: ti,
          y: ti,
          z: ti,
          perspective: ti,
          transformPerspective: ti,
          opacity: tc,
          originX: ts,
          originY: ts,
          originZ: ti,
          zIndex: td,
          fillOpacity: tc,
          strokeOpacity: tc,
          numOctaves: td,
        };
      function th(t, e, n, r) {
        var i,
          o,
          a,
          s,
          u = t.style,
          c = t.vars,
          l = t.transform,
          d = t.transformKeys,
          f = t.transformOrigin;
        d.length = 0;
        var h = !1,
          p = !1,
          m = !0;
        for (var g in e) {
          var v = e[g];
          if (q(g)) {
            c[g] = v;
            continue;
          }
          var y = tf[g],
            A = y && "number" == typeof v ? y.transform(v) : v;
          if (H(g)) {
            if (((h = !0), (l[g] = A), d.push(g), !m)) continue;
            v !== (null != (s = y.default) ? s : 0) && (m = !1);
          } else z.has(g) ? ((f[g] = A), (p = !0)) : (u[g] = A);
        }
        h
          ? (u.transform = (function (t, e, n, r) {
              var i = t.transform,
                o = t.transformKeys,
                a = e.enableHardwareAcceleration,
                s = e.allowTransformNone,
                u = "";
              o.sort(V);
              for (var c = !1, l = o.length, d = 0; d < l; d++) {
                var f = o[d];
                (u += "".concat(W[f] || f, "(").concat(i[f], ") ")),
                  "z" === f && (c = !0);
              }
              return (
                !c && (void 0 === a || a)
                  ? (u += "translateZ(0)")
                  : (u = u.trim()),
                r
                  ? (u = r(i, n ? "" : u))
                  : (void 0 === s || s) && n && (u = "none"),
                u
              );
            })(t, n, m, r))
          : r
          ? (u.transform = r({}, ""))
          : !e.transform && u.transform && (u.transform = "none"),
          p &&
            ((i = f.originX),
            (o = f.originY),
            (a = f.originZ),
            (u.transformOrigin = ""
              .concat(void 0 === i ? "50%" : i, " ")
              .concat(void 0 === o ? "50%" : o, " ")
              .concat(void 0 === a ? 0 : a)));
      }
      var tp = function () {
        return {
          style: {},
          transform: {},
          transformKeys: [],
          transformOrigin: {},
          vars: {},
        };
      };
      function tm(t, e, n) {
        for (var r in e) J(e[r]) || K(r, n) || (t[r] = e[r]);
      }
      var tg = n(95500);
      function tv(t, e, n) {
        return "string" == typeof t ? t : ti.transform(e + n * t);
      }
      var ty = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
        tA = { offset: "strokeDashoffset", array: "strokeDasharray" };
      function tw(t, e, n, r) {
        var i,
          a,
          s,
          u,
          c,
          l,
          d,
          f,
          h = e.attrX,
          p = e.attrY,
          m = e.originX,
          g = e.originY,
          v = e.pathLength,
          y = e.pathSpacing,
          A = e.pathOffset;
        th(
          t,
          (0, o.__rest)(e, [
            "attrX",
            "attrY",
            "originX",
            "originY",
            "pathLength",
            "pathSpacing",
            "pathOffset",
          ]),
          n,
          r
        ),
          (t.attrs = t.style),
          (t.style = {});
        var w = t.attrs,
          b = t.style,
          E = t.dimensions;
        w.transform && (E && (b.transform = w.transform), delete w.transform),
          E &&
            (void 0 !== m || void 0 !== g || b.transform) &&
            ((i = tv(void 0 !== m ? m : 0.5, E.x, E.width)),
            (a = tv(void 0 !== g ? g : 0.5, E.y, E.height)),
            (b.transformOrigin = "".concat(i, " ").concat(a))),
          void 0 !== h && (w.x = h),
          void 0 !== p && (w.y = p),
          void 0 !== v &&
            ((c = !1),
            void 0 === (s = void 0 === y ? 1 : y) && (s = 1),
            void 0 === (u = void 0 === A ? 0 : A) && (u = 0),
            void 0 === c && (c = !0),
            (w.pathLength = 1),
            (w[(l = c ? ty : tA).offset] = ti.transform(-u)),
            (d = ti.transform(v)),
            (f = ti.transform(s)),
            (w[l.array] = "".concat(d, " ").concat(f)));
      }
      var tb = function () {
          return (0, o.__assign)((0, o.__assign)({}, tp()), { attrs: {} });
        },
        tE = /([a-z])([A-Z])/g,
        tC = function (t) {
          return t.replace(tE, "$1-$2").toLowerCase();
        };
      function tx(t, e, n, r) {
        var i = e.style,
          o = e.vars;
        for (var a in (Object.assign(t.style, i, r && r.getProjectionStyles(n)),
        o))
          t.style.setProperty(a, o[a]);
      }
      var tS = new Set([
        "baseFrequency",
        "diffuseConstant",
        "kernelMatrix",
        "kernelUnitLength",
        "keySplines",
        "keyTimes",
        "limitingConeAngle",
        "markerHeight",
        "markerWidth",
        "numOctaves",
        "targetX",
        "targetY",
        "surfaceScale",
        "specularConstant",
        "specularExponent",
        "stdDeviation",
        "tableValues",
        "viewBox",
        "gradientTransform",
        "pathLength",
      ]);
      function tI(t, e, n, r) {
        for (var i in (tx(t, e, void 0, r), e.attrs))
          t.setAttribute(tS.has(i) ? i : tC(i), e.attrs[i]);
      }
      function tP(t) {
        var e = t.style,
          n = {};
        for (var r in e) (J(e[r]) || K(r, t)) && (n[r] = e[r]);
        return n;
      }
      function tT(t) {
        var e = tP(t);
        for (var n in t)
          J(t[n]) &&
            (e["x" === n || "y" === n ? "attr" + n.toUpperCase() : n] = t[n]);
        return e;
      }
      function tk(t) {
        return "object" == typeof t && "function" == typeof t.start;
      }
      var tM = function (t) {
          return Array.isArray(t);
        },
        tB = function (t) {
          return tM(t) ? t[t.length - 1] || 0 : t;
        };
      function tR(t) {
        var e = J(t) ? t.get() : t;
        return e && "object" == typeof e && e.mix && e.toValue
          ? e.toValue()
          : e;
      }
      function tO(t, e, n, r) {
        var i = t.scrapeMotionValuesFromProps,
          a = t.createRenderState,
          s = t.onMount,
          u = {
            latestValues: (function (t, e, n, r) {
              var i = {},
                a = (null == n ? void 0 : n.initial) === !1,
                s = r(t);
              for (var u in s) i[u] = tR(s[u]);
              var c = t.initial,
                l = t.animate,
                d = P(t),
                f = T(t);
              e &&
                f &&
                !d &&
                !1 !== t.inherit &&
                (null != c || (c = e.initial), null != l || (l = e.animate));
              var h = a || !1 === c,
                p = h ? l : c;
              return (
                p &&
                  "boolean" != typeof p &&
                  !tk(p) &&
                  (Array.isArray(p) ? p : [p]).forEach(function (e) {
                    var n = S(t, e);
                    if (n) {
                      var r = n.transitionEnd;
                      n.transition;
                      var a = (0, o.__rest)(n, ["transitionEnd", "transition"]);
                      for (var s in a) {
                        var u = a[s];
                        if (Array.isArray(u)) {
                          var c = h ? u.length - 1 : 0;
                          u = u[c];
                        }
                        null !== u && (i[s] = u);
                      }
                      for (var s in r) i[s] = r[s];
                    }
                  }),
                i
              );
            })(e, n, r, i),
            renderState: a(),
          };
        return (
          s &&
            (u.mount = function (t) {
              return s(e, t, u);
            }),
          u
        );
      }
      var tD = function (t) {
          return function (e, n) {
            var r = (0, a.useContext)(g),
              i = (0, a.useContext)(v.t);
            return n
              ? tO(t, e, r, i)
              : (0, M.M)(function () {
                  return tO(t, e, r, i);
                });
          };
        },
        tL = {
          useVisualState: tD({
            scrapeMotionValuesFromProps: tT,
            createRenderState: tb,
            onMount: function (t, e, n) {
              var r = n.renderState,
                i = n.latestValues;
              try {
                r.dimensions =
                  "function" == typeof e.getBBox
                    ? e.getBBox()
                    : e.getBoundingClientRect();
              } catch (t) {
                r.dimensions = { x: 0, y: 0, width: 0, height: 0 };
              }
              tw(r, i, { enableHardwareAcceleration: !1 }, t.transformTemplate),
                tI(e, r);
            },
          }),
        },
        tN = {
          useVisualState: tD({
            scrapeMotionValuesFromProps: tP,
            createRenderState: tp,
          }),
        };
      function t_(t, e, n, r) {
        return (
          void 0 === r && (r = { passive: !0 }),
          t.addEventListener(e, n, r),
          function () {
            return t.removeEventListener(e, n);
          }
        );
      }
      function tU(t, e, n, r) {
        (0, a.useEffect)(
          function () {
            var i = t.current;
            if (n && i) return t_(i, e, n, r);
          },
          [t, e, n, r]
        );
      }
      function tj(t) {
        return "undefined" != typeof PointerEvent && t instanceof PointerEvent
          ? "mouse" === t.pointerType
          : t instanceof MouseEvent;
      }
      !(function (t) {
        (t.Animate = "animate"),
          (t.Hover = "whileHover"),
          (t.Tap = "whileTap"),
          (t.Drag = "whileDrag"),
          (t.Focus = "whileFocus"),
          (t.InView = "whileInView"),
          (t.Exit = "exit");
      })(r || (r = {}));
      var tF = { pageX: 0, pageY: 0 };
      function tV(t, e) {
        var n, r, i;
        return (
          void 0 === e && (e = "page"),
          {
            point: t.touches
              ? (void 0 === (n = e) && (n = "page"),
                {
                  x: (r = t.touches[0] || t.changedTouches[0] || tF)[n + "X"],
                  y: r[n + "Y"],
                })
              : (void 0 === (i = e) && (i = "page"),
                { x: t[i + "X"], y: t[i + "Y"] }),
          }
        );
      }
      var tQ = function (t, e) {
          void 0 === e && (e = !1);
          var n = function (e) {
            return t(e, tV(e));
          };
          return e
            ? function (t) {
                var e = t instanceof MouseEvent;
                (!e || (e && 0 === t.button)) && n(t);
              }
            : n;
        },
        tH = {
          pointerdown: "mousedown",
          pointermove: "mousemove",
          pointerup: "mouseup",
          pointercancel: "mousecancel",
          pointerover: "mouseover",
          pointerout: "mouseout",
          pointerenter: "mouseenter",
          pointerleave: "mouseleave",
        },
        tz = {
          pointerdown: "touchstart",
          pointermove: "touchmove",
          pointerup: "touchend",
          pointercancel: "touchcancel",
        };
      function tK(t) {
        if (A.B && null === window.onpointerdown);
        else if (A.B && null === window.ontouchstart) return tz[t];
        else if (A.B && null === window.onmousedown) return tH[t];
        return t;
      }
      function tJ(t, e, n, r) {
        return t_(t, tK(e), tQ(n, "pointerdown" === e), r);
      }
      function tW(t, e, n, r) {
        return tU(t, tK(e), n && tQ(n, "pointerdown" === e), r);
      }
      function tq(t) {
        var e = null;
        return function () {
          return (
            null === e &&
            ((e = t),
            function () {
              e = null;
            })
          );
        };
      }
      var tG = tq("dragHorizontal"),
        tY = tq("dragVertical");
      function tX(t) {
        var e = !1;
        if ("y" === t) e = tY();
        else if ("x" === t) e = tG();
        else {
          var n = tG(),
            r = tY();
          n && r
            ? (e = function () {
                n(), r();
              })
            : (n && n(), r && r());
        }
        return e;
      }
      function tZ() {
        var t = tX(!0);
        return !t || (t(), !1);
      }
      function t$(t, e, n) {
        return function (i, o) {
          var a;
          !tj(i) ||
            tZ() ||
            (null == (a = t.animationState) || a.setActive(r.Hover, e),
            null == n || n(i, o));
        };
      }
      var t0 = function (t, e) {
          return !!e && (t === e || t0(t, e.parentElement));
        },
        t1 = n(86811);
      let t2 = (t, e) => (n) => e(t(n)),
        t3 = (...t) => t.reduce(t2);
      var t5 = new Set(),
        t4 = new WeakMap(),
        t8 = new WeakMap(),
        t6 = function (t) {
          var e;
          null == (e = t4.get(t.target)) || e(t);
        },
        t9 = function (t) {
          t.forEach(t6);
        },
        t7 = { some: 0, all: 1 },
        et = function (t) {
          return function (e) {
            return t(e), null;
          };
        },
        ee = {
          inView: et(function (t) {
            var e = t.visualElement,
              n = t.whileInView,
              i = t.onViewportEnter,
              u = t.onViewportLeave,
              c = t.viewport,
              l = void 0 === c ? {} : c,
              d = (0, a.useRef)({ hasEnteredView: !1, isInView: !1 }),
              f = !!(n || i || u);
            l.once && d.current.hasEnteredView && (f = !1),
              ("undefined" == typeof IntersectionObserver
                ? function (t, e, n, i) {
                    var o = i.fallback,
                      u = void 0 === o || o;
                    (0, a.useEffect)(
                      function () {
                        if (t && u) {
                          var i;
                          "production" !== s._ &&
                            ((i =
                              "IntersectionObserver not available on this device. whileInView animations will trigger on mount."),
                            t5.has(i) || (console.warn(i), t5.add(i))),
                            requestAnimationFrame(function () {
                              e.hasEnteredView = !0;
                              var t,
                                i = n.getProps().onViewportEnter;
                              null == i || i(null),
                                null == (t = n.animationState) ||
                                  t.setActive(r.InView, !0);
                            });
                        }
                      },
                      [t]
                    );
                  }
                : function (t, e, n, i) {
                    var s = i.root,
                      u = i.margin,
                      c = i.amount,
                      l = void 0 === c ? "some" : c,
                      d = i.once;
                    (0, a.useEffect)(
                      function () {
                        if (t) {
                          var i,
                            a,
                            c,
                            f,
                            h,
                            p,
                            m,
                            g,
                            v = {
                              root: null == s ? void 0 : s.current,
                              rootMargin: u,
                              threshold: "number" == typeof l ? l : t7[l],
                            };
                          return (
                            (i = n.getInstance()),
                            (a = function (t) {
                              var i,
                                o = t.isIntersecting;
                              if (e.isInView !== o) {
                                if (
                                  ((e.isInView = o),
                                  d && !o && e.hasEnteredView)
                                )
                                  return;
                                o && (e.hasEnteredView = !0),
                                  null == (i = n.animationState) ||
                                    i.setActive(r.InView, o);
                                var a = n.getProps(),
                                  s = o ? a.onViewportEnter : a.onViewportLeave;
                                null == s || s(t);
                              }
                            }),
                            (c = v.root),
                            (f = (0, o.__rest)(v, ["root"])),
                            (h = c || document),
                            t8.has(h) || t8.set(h, {}),
                            (p = t8.get(h))[(m = JSON.stringify(f))] ||
                              (p[m] = new IntersectionObserver(
                                t9,
                                (0, o.__assign)({ root: c }, f)
                              )),
                            (g = p[m]),
                            t4.set(i, a),
                            g.observe(i),
                            function () {
                              t4.delete(i), g.unobserve(i);
                            }
                          );
                        }
                      },
                      [t, s, u, l]
                    );
                  })(f, d.current, e, l);
          }),
          tap: et(function (t) {
            var e = t.onTap,
              n = t.onTapStart,
              i = t.onTapCancel,
              o = t.whileTap,
              s = t.visualElement,
              u = e || n || i || o,
              c = (0, a.useRef)(!1),
              l = (0, a.useRef)(null),
              d = { passive: !(n || e || i || g) };
            function f() {
              var t;
              null == (t = l.current) || t.call(l), (l.current = null);
            }
            function h() {
              var t;
              return (
                f(),
                (c.current = !1),
                null == (t = s.animationState) || t.setActive(r.Tap, !1),
                !tZ()
              );
            }
            function p(t, n) {
              h() &&
                (t0(s.getInstance(), t.target)
                  ? null == e || e(t, n)
                  : null == i || i(t, n));
            }
            function m(t, e) {
              h() && (null == i || i(t, e));
            }
            function g(t, e) {
              var i;
              f(),
                c.current ||
                  ((c.current = !0),
                  (l.current = t3(
                    tJ(window, "pointerup", p, d),
                    tJ(window, "pointercancel", m, d)
                  )),
                  null == (i = s.animationState) || i.setActive(r.Tap, !0),
                  null == n || n(t, e));
            }
            tW(s, "pointerdown", u ? g : void 0, d), (0, t1.l)(f);
          }),
          focus: et(function (t) {
            var e = t.whileFocus,
              n = t.visualElement;
            tU(
              n,
              "focus",
              e
                ? function () {
                    var t;
                    null == (t = n.animationState) || t.setActive(r.Focus, !0);
                  }
                : void 0
            ),
              tU(
                n,
                "blur",
                e
                  ? function () {
                      var t;
                      null == (t = n.animationState) ||
                        t.setActive(r.Focus, !1);
                    }
                  : void 0
              );
          }),
          hover: et(function (t) {
            var e = t.onHoverStart,
              n = t.onHoverEnd,
              r = t.whileHover,
              i = t.visualElement;
            tW(i, "pointerenter", e || r ? t$(i, !0, e) : void 0, {
              passive: !e,
            }),
              tW(i, "pointerleave", n || r ? t$(i, !1, n) : void 0, {
                passive: !n,
              });
          }),
        },
        en = n(42750);
      function er() {
        var t = (0, a.useContext)(v.t);
        if (null === t) return [!0, null];
        var e = t.isPresent,
          n = t.onExitComplete,
          r = t.register,
          i = (0, en.B)();
        return (
          (0, a.useEffect)(function () {
            return r(i);
          }, []),
          !e && n
            ? [
                !1,
                function () {
                  return null == n ? void 0 : n(i);
                },
              ]
            : [!0]
        );
      }
      function ei(t, e) {
        if (!Array.isArray(e)) return !1;
        var n = e.length;
        if (n !== t.length) return !1;
        for (var r = 0; r < n; r++) if (e[r] !== t[r]) return !1;
        return !0;
      }
      let eo = (t, e, n) => Math.min(Math.max(n, t), e);
      function ea(t, e) {
        return t * Math.sqrt(1 - e * e);
      }
      let es = ["duration", "bounce"],
        eu = ["stiffness", "damping", "mass"];
      function ec(t, e) {
        return e.some((e) => void 0 !== t[e]);
      }
      function el(t) {
        var { from: e = 0, to: n = 1, restSpeed: r = 2, restDelta: i } = t,
          a = (0, o.__rest)(t, ["from", "to", "restSpeed", "restDelta"]);
        let s = { done: !1, value: e },
          {
            stiffness: u,
            damping: c,
            mass: d,
            velocity: f,
            duration: h,
            isResolvedFromDuration: p,
          } = (function (t) {
            let e = Object.assign(
              {
                velocity: 0,
                stiffness: 100,
                damping: 10,
                mass: 1,
                isResolvedFromDuration: !1,
              },
              t
            );
            if (!ec(t, eu) && ec(t, es)) {
              let n = (function ({
                duration: t = 800,
                bounce: e = 0.25,
                velocity: n = 0,
                mass: r = 1,
              }) {
                let i, o;
                l(t <= 1e4, "Spring duration must be 10 seconds or less");
                let a = 1 - e;
                (a = eo(0.05, 1, a)),
                  (t = eo(0.01, 10, t / 1e3)),
                  a < 1
                    ? ((i = (e) => {
                        let r = e * a,
                          i = r * t;
                        return 0.001 - ((r - n) / ea(e, a)) * Math.exp(-i);
                      }),
                      (o = (e) => {
                        let r = e * a * t,
                          o = Math.pow(a, 2) * Math.pow(e, 2) * t,
                          s = Math.exp(-r),
                          u = ea(Math.pow(e, 2), a);
                        return (
                          ((r * n + n - o) * s * (-i(e) + 0.001 > 0 ? -1 : 1)) /
                          u
                        );
                      }))
                    : ((i = (e) =>
                        -0.001 + Math.exp(-e * t) * ((e - n) * t + 1)),
                      (o = (e) => t * t * (n - e) * Math.exp(-e * t)));
                let s = (function (t, e, n) {
                  let r = n;
                  for (let n = 1; n < 12; n++) r -= t(r) / e(r);
                  return r;
                })(i, o, 5 / t);
                if (((t *= 1e3), isNaN(s)))
                  return { stiffness: 100, damping: 10, duration: t };
                {
                  let e = Math.pow(s, 2) * r;
                  return {
                    stiffness: e,
                    damping: 2 * a * Math.sqrt(r * e),
                    duration: t,
                  };
                }
              })(t);
              (e = Object.assign(Object.assign(Object.assign({}, e), n), {
                velocity: 0,
                mass: 1,
              })).isResolvedFromDuration = !0;
            }
            return e;
          })(a),
          m = ed,
          g = ed;
        function v() {
          let t = f ? -(f / 1e3) : 0,
            r = n - e,
            o = c / (2 * Math.sqrt(u * d)),
            a = Math.sqrt(u / d) / 1e3;
          if (
            (void 0 === i && (i = Math.min(Math.abs(n - e) / 100, 0.4)), o < 1)
          ) {
            let e = ea(a, o);
            (m = (i) =>
              n -
              Math.exp(-o * a * i) *
                (((t + o * a * r) / e) * Math.sin(e * i) +
                  r * Math.cos(e * i))),
              (g = (n) => {
                let i = Math.exp(-o * a * n);
                return (
                  o *
                    a *
                    i *
                    ((Math.sin(e * n) * (t + o * a * r)) / e +
                      r * Math.cos(e * n)) -
                  i *
                    (Math.cos(e * n) * (t + o * a * r) -
                      e * r * Math.sin(e * n))
                );
              });
          } else if (1 === o)
            m = (e) => n - Math.exp(-a * e) * (r + (t + a * r) * e);
          else {
            let e = a * Math.sqrt(o * o - 1);
            m = (i) => {
              let s = Math.exp(-o * a * i),
                u = Math.min(e * i, 300);
              return (
                n -
                (s * ((t + o * a * r) * Math.sinh(u) + e * r * Math.cosh(u))) /
                  e
              );
            };
          }
        }
        return (
          v(),
          {
            next: (t) => {
              let e = m(t);
              if (p) s.done = t >= h;
              else {
                let o = Math.abs(1e3 * g(t)) <= r,
                  a = Math.abs(n - e) <= i;
                s.done = o && a;
              }
              return (s.value = s.done ? n : e), s;
            },
            flipTarget: () => {
              (f = -f), ([e, n] = [n, e]), v();
            },
          }
        );
      }
      el.needsInterpolation = (t, e) =>
        "string" == typeof t || "string" == typeof e;
      let ed = (t) => 0,
        ef = (t, e, n) => {
          let r = e - t;
          return 0 === r ? 1 : (n - t) / r;
        },
        eh = (t, e, n) => -n * t + n * e + t,
        ep = (t, e) => (n) =>
          !!(
            (tt(n) && $.test(n) && n.startsWith(t)) ||
            (e && Object.prototype.hasOwnProperty.call(n, e))
          ),
        em = (t, e, n) => (r) => {
          if (!tt(r)) return r;
          let [i, o, a, s] = r.match(X);
          return {
            [t]: parseFloat(i),
            [e]: parseFloat(o),
            [n]: parseFloat(a),
            alpha: void 0 !== s ? parseFloat(s) : 1,
          };
        },
        eg = G(0, 255),
        ev = Object.assign(Object.assign({}, tu), {
          transform: (t) => Math.round(eg(t)),
        }),
        ey = {
          test: ep("rgb", "red"),
          parse: em("red", "green", "blue"),
          transform: ({ red: t, green: e, blue: n, alpha: r = 1 }) =>
            "rgba(" +
            ev.transform(t) +
            ", " +
            ev.transform(e) +
            ", " +
            ev.transform(n) +
            ", " +
            Y(tc.transform(r)) +
            ")",
        },
        eA = {
          test: ep("#"),
          parse: function (t) {
            let e = "",
              n = "",
              r = "",
              i = "";
            return (
              t.length > 5
                ? ((e = t.substr(1, 2)),
                  (n = t.substr(3, 2)),
                  (r = t.substr(5, 2)),
                  (i = t.substr(7, 2)))
                : ((e = t.substr(1, 1)),
                  (n = t.substr(2, 1)),
                  (r = t.substr(3, 1)),
                  (i = t.substr(4, 1)),
                  (e += e),
                  (n += n),
                  (r += r),
                  (i += i)),
              {
                red: parseInt(e, 16),
                green: parseInt(n, 16),
                blue: parseInt(r, 16),
                alpha: i ? parseInt(i, 16) / 255 : 1,
              }
            );
          },
          transform: ey.transform,
        },
        ew = {
          test: ep("hsl", "hue"),
          parse: em("hue", "saturation", "lightness"),
          transform: ({ hue: t, saturation: e, lightness: n, alpha: r = 1 }) =>
            "hsla(" +
            Math.round(t) +
            ", " +
            tr.transform(Y(e)) +
            ", " +
            tr.transform(Y(n)) +
            ", " +
            Y(tc.transform(r)) +
            ")",
        };
      function eb(t, e, n) {
        return (n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6)
          ? t + (e - t) * 6 * n
          : n < 0.5
          ? e
          : n < 2 / 3
          ? t + (e - t) * (2 / 3 - n) * 6
          : t;
      }
      function eE({ hue: t, saturation: e, lightness: n, alpha: r }) {
        (t /= 360), (n /= 100);
        let i = 0,
          o = 0,
          a = 0;
        if ((e /= 100)) {
          let r = n < 0.5 ? n * (1 + e) : n + e - n * e,
            s = 2 * n - r;
          (i = eb(s, r, t + 1 / 3)),
            (o = eb(s, r, t)),
            (a = eb(s, r, t - 1 / 3));
        } else i = o = a = n;
        return {
          red: Math.round(255 * i),
          green: Math.round(255 * o),
          blue: Math.round(255 * a),
          alpha: r,
        };
      }
      let eC = (t, e, n) => {
          let r = t * t;
          return Math.sqrt(Math.max(0, n * (e * e - r) + r));
        },
        ex = [eA, ey, ew],
        eS = (t) => ex.find((e) => e.test(t)),
        eI = (t) =>
          `'${t}' is not an animatable color. Use the equivalent color code instead.`,
        eP = (t, e) => {
          let n = eS(t),
            r = eS(e);
          d(!!n, eI(t)), d(!!r, eI(e));
          let i = n.parse(t),
            o = r.parse(e);
          n === ew && ((i = eE(i)), (n = ey)),
            r === ew && ((o = eE(o)), (r = ey));
          let a = Object.assign({}, i);
          return (t) => {
            for (let e in a) "alpha" !== e && (a[e] = eC(i[e], o[e], t));
            return (a.alpha = eh(i.alpha, o.alpha, t)), n.transform(a);
          };
        },
        eT = {
          test: (t) => ey.test(t) || eA.test(t) || ew.test(t),
          parse: (t) =>
            ey.test(t) ? ey.parse(t) : ew.test(t) ? ew.parse(t) : eA.parse(t),
          transform: (t) =>
            tt(t)
              ? t
              : t.hasOwnProperty("red")
              ? ey.transform(t)
              : ew.transform(t),
        },
        ek = "${c}",
        eM = "${n}";
      function eB(t) {
        "number" == typeof t && (t = `${t}`);
        let e = [],
          n = 0,
          r = t.match(Z);
        r &&
          ((n = r.length), (t = t.replace(Z, ek)), e.push(...r.map(eT.parse)));
        let i = t.match(X);
        return (
          i && ((t = t.replace(X, eM)), e.push(...i.map(tu.parse))),
          { values: e, numColors: n, tokenised: t }
        );
      }
      function eR(t) {
        return eB(t).values;
      }
      function eO(t) {
        let { values: e, numColors: n, tokenised: r } = eB(t),
          i = e.length;
        return (t) => {
          let e = r;
          for (let r = 0; r < i; r++)
            e = e.replace(
              r < n ? ek : eM,
              r < n ? eT.transform(t[r]) : Y(t[r])
            );
          return e;
        };
      }
      let eD = (t) => ("number" == typeof t ? 0 : t),
        eL = {
          test: function (t) {
            var e, n, r, i;
            return (
              isNaN(t) &&
              tt(t) &&
              (null != (n = null == (e = t.match(X)) ? void 0 : e.length)
                ? n
                : 0) +
                (null != (i = null == (r = t.match(Z)) ? void 0 : r.length)
                  ? i
                  : 0) >
                0
            );
          },
          parse: eR,
          createTransformer: eO,
          getAnimatableNone: function (t) {
            let e = eR(t);
            return eO(t)(e.map(eD));
          },
        },
        eN = (t) => "number" == typeof t;
      function e_(t, e) {
        return eN(t) ? (n) => eh(t, e, n) : eT.test(t) ? eP(t, e) : eV(t, e);
      }
      let eU = (t, e) => {
          let n = [...t],
            r = n.length,
            i = t.map((t, n) => e_(t, e[n]));
          return (t) => {
            for (let e = 0; e < r; e++) n[e] = i[e](t);
            return n;
          };
        },
        ej = (t, e) => {
          let n = Object.assign(Object.assign({}, t), e),
            r = {};
          for (let i in n)
            void 0 !== t[i] && void 0 !== e[i] && (r[i] = e_(t[i], e[i]));
          return (t) => {
            for (let e in r) n[e] = r[e](t);
            return n;
          };
        };
      function eF(t) {
        let e = eL.parse(t),
          n = e.length,
          r = 0,
          i = 0,
          o = 0;
        for (let t = 0; t < n; t++)
          r || "number" == typeof e[t] ? r++ : void 0 !== e[t].hue ? o++ : i++;
        return { parsed: e, numNumbers: r, numRGB: i, numHSL: o };
      }
      let eV = (t, e) => {
          let n = eL.createTransformer(e),
            r = eF(t),
            i = eF(e);
          return r.numHSL === i.numHSL &&
            r.numRGB === i.numRGB &&
            r.numNumbers >= i.numNumbers
            ? t3(eU(r.parsed, i.parsed), n)
            : (l(
                !0,
                `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`
              ),
              (n) => `${n > 0 ? e : t}`);
        },
        eQ = (t, e) => (n) => eh(t, e, n);
      function eH(t, e, { clamp: n = !0, ease: r, mixer: i } = {}) {
        let o = t.length;
        d(
          o === e.length,
          "Both input and output ranges must be the same length"
        ),
          d(
            !r || !Array.isArray(r) || r.length === o - 1,
            "Array of easing functions must be of length `input.length - 1`, as it applies to the transitions **between** the defined values."
          ),
          t[0] > t[o - 1] &&
            ((t = [].concat(t)), (e = [].concat(e)), t.reverse(), e.reverse());
        let a = (function (t, e, n) {
            let r = [],
              i =
                n ||
                (function (t) {
                  if ("number" == typeof t) return eQ;
                  if ("string" == typeof t)
                    if (eT.test(t)) return eP;
                    else return eV;
                  return Array.isArray(t)
                    ? eU
                    : "object" == typeof t
                    ? ej
                    : void 0;
                })(t[0]),
              o = t.length - 1;
            for (let n = 0; n < o; n++) {
              let o = i(t[n], t[n + 1]);
              e && (o = t3(Array.isArray(e) ? e[n] : e, o)), r.push(o);
            }
            return r;
          })(e, r, i),
          s =
            2 === o
              ? (function ([t, e], [n]) {
                  return (r) => n(ef(t, e, r));
                })(t, a)
              : (function (t, e) {
                  let n = t.length,
                    r = n - 1;
                  return (i) => {
                    let o = 0,
                      a = !1;
                    if (
                      (i <= t[0]
                        ? (a = !0)
                        : i >= t[r] && ((o = r - 1), (a = !0)),
                      !a)
                    ) {
                      let e = 1;
                      for (; e < n && !(t[e] > i) && e !== r; e++);
                      o = e - 1;
                    }
                    let s = ef(t[o], t[o + 1], i);
                    return e[o](s);
                  };
                })(t, a);
        return n ? (e) => s(eo(t[0], t[o - 1], e)) : s;
      }
      let ez = (t) => (e) => 1 - t(1 - e),
        eK = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
        eJ = (t) => (e) => e * e * ((t + 1) * e - t),
        eW = 4 / 11,
        eq = 8 / 11,
        eG = (t) => t,
        eY = (t) => Math.pow(t, 2),
        eX = ez(eY),
        eZ = eK(eY),
        e$ = (t) => 1 - Math.sin(Math.acos(t)),
        e0 = ez(e$),
        e1 = eK(e0),
        e2 = eJ(1.525),
        e3 = ez(e2),
        e5 = eK(e2),
        e4 = ((t) => {
          let e = eJ(t);
          return (t) =>
            (t *= 2) < 1 ? 0.5 * e(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1)));
        })(1.525),
        e8 = 4356 / 361,
        e6 = 35442 / 1805,
        e9 = 16061 / 1805,
        e7 = (t) => {
          if (1 === t || 0 === t) return t;
          let e = t * t;
          return t < eW
            ? 7.5625 * e
            : t < eq
            ? 9.075 * e - 9.9 * t + 3.4
            : t < 0.9
            ? e8 * e - e6 * t + e9
            : 10.8 * t * t - 20.52 * t + 10.72;
        },
        nt = ez(e7);
      function ne({
        from: t = 0,
        to: e = 1,
        ease: n,
        offset: r,
        duration: i = 300,
      }) {
        var o;
        let a = { done: !1, value: t },
          s = Array.isArray(e) ? e : [t, e],
          u =
            ((o =
              r && r.length === s.length
                ? r
                : (function (t) {
                    let e = t.length;
                    return t.map((t, n) => (0 !== n ? n / (e - 1) : 0));
                  })(s)),
            o.map((t) => t * i));
        function c() {
          return eH(u, s, {
            ease: Array.isArray(n)
              ? n
              : s.map(() => n || eZ).splice(0, s.length - 1),
          });
        }
        let l = c();
        return {
          next: (t) => ((a.value = l(t)), (a.done = t >= i), a),
          flipTarget: () => {
            s.reverse(), (l = c());
          },
        };
      }
      let nn = {
        keyframes: ne,
        spring: el,
        decay: function ({
          velocity: t = 0,
          from: e = 0,
          power: n = 0.8,
          timeConstant: r = 350,
          restDelta: i = 0.5,
          modifyTarget: o,
        }) {
          let a = { done: !1, value: e },
            s = n * t,
            u = e + s,
            c = void 0 === o ? u : o(u);
          return (
            c !== u && (s = c - e),
            {
              next: (t) => {
                let e = -s * Math.exp(-t / r);
                return (
                  (a.done = !(e > i || e < -i)),
                  (a.value = a.done ? c : c + e),
                  a
                );
              },
              flipTarget: () => {},
            }
          );
        },
      };
      var nr = n(29590);
      function ni(t, e, n = 0) {
        return t - e - n;
      }
      let no = (t) => {
        let e = ({ delta: e }) => t(e);
        return {
          start: () => nr.Ay.update(e, !0),
          stop: () => nr.eO.update(e),
        };
      };
      function na(t) {
        let e, n, r;
        var i,
          {
            from: a,
            autoplay: s = !0,
            driver: u = no,
            elapsed: c = 0,
            repeat: l = 0,
            repeatType: d = "loop",
            repeatDelay: f = 0,
            onPlay: h,
            onStop: p,
            onComplete: m,
            onRepeat: g,
            onUpdate: v,
          } = t,
          y = (0, o.__rest)(t, [
            "from",
            "autoplay",
            "driver",
            "elapsed",
            "repeat",
            "repeatType",
            "repeatDelay",
            "onPlay",
            "onStop",
            "onComplete",
            "onRepeat",
            "onUpdate",
          ]);
        let { to: A } = y,
          w = 0,
          b = y.duration,
          E = !1,
          C = !0,
          x = (function (t) {
            if (Array.isArray(t.to)) return ne;
            if (nn[t.type]) return nn[t.type];
            let e = new Set(Object.keys(t));
            if (e.has("ease") || (e.has("duration") && !e.has("dampingRatio")));
            else if (
              e.has("dampingRatio") ||
              e.has("stiffness") ||
              e.has("mass") ||
              e.has("damping") ||
              e.has("restSpeed") ||
              e.has("restDelta")
            )
              return el;
            return ne;
          })(y);
        (null == (i = x.needsInterpolation) ? void 0 : i.call(x, a, A)) &&
          ((r = eH([0, 100], [a, A], { clamp: !1 })), (a = 0), (A = 100));
        let S = x(Object.assign(Object.assign({}, y), { from: a, to: A }));
        return (
          s &&
            (null == h || h(),
            (e = u(function (t) {
              if ((C || (t = -t), (c += t), !E)) {
                let t = S.next(Math.max(0, c));
                (n = t.value), r && (n = r(n)), (E = C ? t.done : c <= 0);
              }
              if ((null == v || v(n), E))
                if ((0 === w && (null != b || (b = c)), w < l)) {
                  var i, o;
                  (i = c),
                    (o = b),
                    (C ? i >= o + f : i <= -f) &&
                      (w++,
                      "reverse" === d
                        ? (c = (function (t, e, n = 0, r = !0) {
                            return r ? ni(e + -t, e, n) : e - (t - e) + n;
                          })(c, b, f, (C = w % 2 == 0)))
                        : ((c = ni(c, b, f)), "mirror" === d && S.flipTarget()),
                      (E = !1),
                      g && g());
                } else e.stop(), m && m();
            })).start()),
          {
            stop: () => {
              null == p || p(), e.stop();
            },
          }
        );
      }
      var ns = function (t) {
        return 1e3 * t;
      };
      let nu = (t, e) => 1 - 3 * e + 3 * t,
        nc = (t, e) => 3 * e - 6 * t,
        nl = (t) => 3 * t,
        nd = (t, e, n) => ((nu(e, n) * t + nc(e, n)) * t + nl(e)) * t,
        nf = (t, e, n) => 3 * nu(e, n) * t * t + 2 * nc(e, n) * t + nl(e);
      var nh = {
          linear: eG,
          easeIn: eY,
          easeInOut: eZ,
          easeOut: eX,
          circIn: e$,
          circInOut: e1,
          circOut: e0,
          backIn: e2,
          backInOut: e5,
          backOut: e3,
          anticipate: e4,
          bounceIn: nt,
          bounceInOut: (t) =>
            t < 0.5 ? 0.5 * (1 - e7(1 - 2 * t)) : 0.5 * e7(2 * t - 1) + 0.5,
          bounceOut: e7,
        },
        np = function (t) {
          if (Array.isArray(t)) {
            d(
              4 === t.length,
              "Cubic bezier arrays must contain four numerical values."
            );
            var e = (0, o.__read)(t, 4),
              n = e[0],
              r = e[1],
              i = e[2],
              a = e[3];
            if (n === r && i === a) return eG;
            let s = new Float32Array(11);
            for (let t = 0; t < 11; ++t) s[t] = nd(0.1 * t, n, i);
            return (t) =>
              0 === t || 1 === t
                ? t
                : nd(
                    (function (t) {
                      let e = 0,
                        r = 1;
                      for (; 10 !== r && s[r] <= t; ++r) e += 0.1;
                      let o = e + ((t - s[--r]) / (s[r + 1] - s[r])) * 0.1,
                        a = nf(o, n, i);
                      if (a >= 0.001) {
                        var u = o;
                        for (let e = 0; e < 8; ++e) {
                          let e = nf(u, n, i);
                          if (0 === e) break;
                          let r = nd(u, n, i) - t;
                          u -= r / e;
                        }
                        return u;
                      }
                      return 0 === a
                        ? o
                        : (function (t, e, n, r, i) {
                            let o,
                              a,
                              s = 0;
                            do
                              (o = nd((a = e + (n - e) / 2), r, i) - t) > 0
                                ? (n = a)
                                : (e = a);
                            while (Math.abs(o) > 1e-7 && ++s < 10);
                            return a;
                          })(t, e, e + 0.1, n, i);
                    })(t),
                    r,
                    a
                  );
          }
          return "string" == typeof t
            ? (d(void 0 !== nh[t], "Invalid easing type '".concat(t, "'")),
              nh[t])
            : t;
        },
        nm = function (t, e) {
          return (
            "zIndex" !== t &&
            !!(
              "number" == typeof e ||
              Array.isArray(e) ||
              ("string" == typeof e && eL.test(e) && !e.startsWith("url("))
            )
          );
        },
        ng = function () {
          return { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 };
        },
        nv = function (t) {
          return {
            type: "spring",
            stiffness: 550,
            damping: 0 === t ? 2 * Math.sqrt(550) : 30,
            restSpeed: 10,
          };
        },
        ny = function () {
          return { type: "keyframes", ease: "linear", duration: 0.3 };
        },
        nA = function (t) {
          return { type: "keyframes", duration: 0.8, values: t };
        },
        nw = {
          x: ng,
          y: ng,
          z: ng,
          rotate: ng,
          rotateX: ng,
          rotateY: ng,
          rotateZ: ng,
          scaleX: nv,
          scaleY: nv,
          scale: nv,
          opacity: ny,
          backgroundColor: ny,
          color: ny,
          default: nv,
        },
        nb = function (t, e) {
          var n;
          return (
            (n = tM(e) ? nA : nw[t] || nw.default),
            (0, o.__assign)({ to: e }, n(e))
          );
        };
      let nE = new Set(["brightness", "contrast", "saturate", "opacity"]);
      function nC(t) {
        let [e, n] = t.slice(0, -1).split("(");
        if ("drop-shadow" === e) return t;
        let [r] = n.match(X) || [];
        if (!r) return t;
        let i = n.replace(r, ""),
          o = +!!nE.has(e);
        return r !== n && (o *= 100), e + "(" + o + i + ")";
      }
      let nx = /([a-z-]*)\(.*?\)/g,
        nS = Object.assign(Object.assign({}, eL), {
          getAnimatableNone: (t) => {
            let e = t.match(nx);
            return e ? e.map(nC).join(" ") : t;
          },
        });
      var nI = (0, o.__assign)((0, o.__assign)({}, tf), {
          color: eT,
          backgroundColor: eT,
          outlineColor: eT,
          fill: eT,
          stroke: eT,
          borderColor: eT,
          borderTopColor: eT,
          borderRightColor: eT,
          borderBottomColor: eT,
          borderLeftColor: eT,
          filter: nS,
          WebkitFilter: nS,
        }),
        nP = function (t) {
          return nI[t];
        };
      function nT(t, e) {
        var n,
          r = nP(t);
        return (
          r !== nS && (r = eL),
          null == (n = r.getAnimatableNone) ? void 0 : n.call(r, e)
        );
      }
      var nk = { current: !1 },
        nM = !1;
      function nB(t) {
        return (
          0 === t ||
          ("string" == typeof t && 0 === parseFloat(t) && -1 === t.indexOf(" "))
        );
      }
      function nR(t) {
        return "number" == typeof t ? 0 : nT("", t);
      }
      function nO(t, e) {
        return t[e] || t.default || t;
      }
      function nD(t, e, n, r) {
        return (
          void 0 === r && (r = {}),
          nk.current && (r = { type: !1 }),
          e.start(function (i) {
            var a,
              s,
              u,
              c,
              d,
              f,
              h,
              p,
              m,
              g,
              v,
              y =
                ((c = n),
                (h = null != (d = (f = nO(r, t)).from) ? d : e.get()),
                (p = nm(t, c)),
                "none" === h && p && "string" == typeof c
                  ? (h = nT(t, c))
                  : nB(h) && "string" == typeof c
                  ? (h = nR(c))
                  : !Array.isArray(c) &&
                    nB(c) &&
                    "string" == typeof h &&
                    (c = nR(h)),
                l(
                  (m = nm(t, h)) === p,
                  "You are trying to animate "
                    .concat(t, ' from "')
                    .concat(h, '" to "')
                    .concat(c, '". ')
                    .concat(
                      h,
                      " is not an animatable value - to enable this animation set "
                    )
                    .concat(h, " to a value animatable to ")
                    .concat(c, " via the `style` property.")
                ),
                m && p && !1 !== f.type
                  ? function () {
                      var n,
                        r,
                        a,
                        s,
                        u,
                        d,
                        p,
                        m,
                        g,
                        v,
                        y,
                        A = {
                          from: h,
                          to: c,
                          velocity: e.getVelocity(),
                          onComplete: i,
                          onUpdate: function (t) {
                            return e.set(t);
                          },
                        };
                      return "inertia" === f.type || "decay" === f.type
                        ? (function ({
                            from: t = 0,
                            velocity: e = 0,
                            min: n,
                            max: r,
                            power: i = 0.8,
                            timeConstant: o = 750,
                            bounceStiffness: a = 500,
                            bounceDamping: s = 10,
                            restDelta: u = 1,
                            modifyTarget: c,
                            driver: l,
                            onUpdate: d,
                            onComplete: f,
                            onStop: h,
                          }) {
                            let p;
                            function m(t) {
                              return (
                                (void 0 !== n && t < n) ||
                                (void 0 !== r && t > r)
                              );
                            }
                            function g(t) {
                              return void 0 === n
                                ? r
                                : void 0 === r ||
                                  Math.abs(n - t) < Math.abs(r - t)
                                ? n
                                : r;
                            }
                            function v(t) {
                              null == p || p.stop(),
                                (p = na(
                                  Object.assign(Object.assign({}, t), {
                                    driver: l,
                                    onUpdate: (e) => {
                                      var n;
                                      null == d || d(e),
                                        null == (n = t.onUpdate) ||
                                          n.call(t, e);
                                    },
                                    onComplete: f,
                                    onStop: h,
                                  })
                                ));
                            }
                            function y(t) {
                              v(
                                Object.assign(
                                  {
                                    type: "spring",
                                    stiffness: a,
                                    damping: s,
                                    restDelta: u,
                                  },
                                  t
                                )
                              );
                            }
                            if (m(t)) y({ from: t, velocity: e, to: g(t) });
                            else {
                              let r,
                                a,
                                s = i * e + t;
                              void 0 !== c && (s = c(s));
                              let l = g(s),
                                d = l === n ? -1 : 1;
                              v({
                                type: "decay",
                                from: t,
                                velocity: e,
                                timeConstant: o,
                                power: i,
                                restDelta: u,
                                modifyTarget: c,
                                onUpdate: m(s)
                                  ? (t) => {
                                      var n, i;
                                      (r = a),
                                        (a = t),
                                        (n = t - r),
                                        (e = (i = (0, nr.KK)().delta)
                                          ? (1e3 / i) * n
                                          : 0),
                                        ((1 === d && t > l) ||
                                          (-1 === d && t < l)) &&
                                          y({ from: t, to: l, velocity: e });
                                    }
                                  : void 0,
                              });
                            }
                            return {
                              stop: () => (null == p ? void 0 : p.stop()),
                            };
                          })((0, o.__assign)((0, o.__assign)({}, A), f))
                        : na(
                            (0, o.__assign)(
                              (0, o.__assign)(
                                {},
                                ((n = f),
                                Array.isArray(A.to) &&
                                  (null != n.duration || (n.duration = 0.8)),
                                Array.isArray(A.to) &&
                                  null === A.to[0] &&
                                  ((A.to = (0, o.__spreadArray)(
                                    [],
                                    (0, o.__read)(A.to),
                                    !1
                                  )),
                                  (A.to[0] = A.from)),
                                (a = n).when,
                                a.delay,
                                a.delayChildren,
                                a.staggerChildren,
                                a.staggerDirection,
                                a.repeat,
                                a.repeatType,
                                a.repeatDelay,
                                a.from,
                                Object.keys(
                                  (0, o.__rest)(a, [
                                    "when",
                                    "delay",
                                    "delayChildren",
                                    "staggerChildren",
                                    "staggerDirection",
                                    "repeat",
                                    "repeatType",
                                    "repeatDelay",
                                    "from",
                                  ])
                                ).length ||
                                  (n = (0, o.__assign)(
                                    (0, o.__assign)({}, n),
                                    nb(t, A.to)
                                  )),
                                (0, o.__assign)(
                                  (0, o.__assign)({}, A),
                                  ((u = (s = n).ease),
                                  (d = s.times),
                                  (p = s.yoyo),
                                  (m = s.flip),
                                  (g = s.loop),
                                  (v = (0, o.__rest)(s, [
                                    "ease",
                                    "times",
                                    "yoyo",
                                    "flip",
                                    "loop",
                                  ])),
                                  (y = (0, o.__assign)({}, v)),
                                  d && (y.offset = d),
                                  v.duration && (y.duration = ns(v.duration)),
                                  v.repeatDelay &&
                                    (y.repeatDelay = ns(v.repeatDelay)),
                                  u &&
                                    (y.ease =
                                      Array.isArray(u) &&
                                      "number" != typeof u[0]
                                        ? u.map(np)
                                        : np(u)),
                                  "tween" === v.type && (y.type = "keyframes"),
                                  (p || g || m) &&
                                    (l(
                                      !nM,
                                      "yoyo, loop and flip have been removed from the API. Replace with repeat and repeatType options."
                                    ),
                                    (nM = !0),
                                    p
                                      ? (y.repeatType = "reverse")
                                      : g
                                      ? (y.repeatType = "loop")
                                      : m && (y.repeatType = "mirror"),
                                    (y.repeat = g || p || m || v.repeat)),
                                  "spring" !== v.type && (y.type = "keyframes"),
                                  y)
                                ))
                              ),
                              {
                                onUpdate: function (t) {
                                  var e;
                                  A.onUpdate(t),
                                    null == (e = f.onUpdate) || e.call(f, t);
                                },
                                onComplete: function () {
                                  var t;
                                  A.onComplete(),
                                    null == (t = f.onComplete) || t.call(f);
                                },
                              }
                            )
                          );
                    }
                  : function () {
                      var t,
                        n,
                        r = tB(c);
                      return (
                        e.set(r),
                        i(),
                        null == (t = null == f ? void 0 : f.onUpdate) ||
                          t.call(f, r),
                        null == (n = null == f ? void 0 : f.onComplete) ||
                          n.call(f),
                        { stop: function () {} }
                      );
                    }),
              A =
                null !=
                (u = null != (s = (nO((a = r), t) || {}).delay) ? s : a.delay)
                  ? u
                  : 0,
              w = function () {
                return (v = y());
              };
            return (
              A ? (g = window.setTimeout(w, ns(A))) : w(),
              function () {
                clearTimeout(g), null == v || v.stop();
              }
            );
          })
        );
      }
      function nL(t, e) {
        -1 === t.indexOf(e) && t.push(e);
      }
      function nN(t, e) {
        var n = t.indexOf(e);
        n > -1 && t.splice(n, 1);
      }
      var n_ = (function () {
          function t() {
            this.subscriptions = [];
          }
          return (
            (t.prototype.add = function (t) {
              var e = this;
              return (
                nL(this.subscriptions, t),
                function () {
                  return nN(e.subscriptions, t);
                }
              );
            }),
            (t.prototype.notify = function (t, e, n) {
              var r = this.subscriptions.length;
              if (r)
                if (1 === r) this.subscriptions[0](t, e, n);
                else
                  for (var i = 0; i < r; i++) {
                    var o = this.subscriptions[i];
                    o && o(t, e, n);
                  }
            }),
            (t.prototype.getSize = function () {
              return this.subscriptions.length;
            }),
            (t.prototype.clear = function () {
              this.subscriptions.length = 0;
            }),
            t
          );
        })(),
        nU = (function () {
          function t(t) {
            var e = this;
            (this.version = "6.5.1"),
              (this.timeDelta = 0),
              (this.lastUpdated = 0),
              (this.updateSubscribers = new n_()),
              (this.velocityUpdateSubscribers = new n_()),
              (this.renderSubscribers = new n_()),
              (this.canTrackVelocity = !1),
              (this.updateAndNotify = function (t, n) {
                void 0 === n && (n = !0), (e.prev = e.current), (e.current = t);
                var r = (0, nr.KK)(),
                  i = r.delta,
                  o = r.timestamp;
                e.lastUpdated !== o &&
                  ((e.timeDelta = i),
                  (e.lastUpdated = o),
                  nr.Ay.postRender(e.scheduleVelocityCheck)),
                  e.prev !== e.current && e.updateSubscribers.notify(e.current),
                  e.velocityUpdateSubscribers.getSize() &&
                    e.velocityUpdateSubscribers.notify(e.getVelocity()),
                  n && e.renderSubscribers.notify(e.current);
              }),
              (this.scheduleVelocityCheck = function () {
                return nr.Ay.postRender(e.velocityCheck);
              }),
              (this.velocityCheck = function (t) {
                t.timestamp !== e.lastUpdated &&
                  ((e.prev = e.current),
                  e.velocityUpdateSubscribers.notify(e.getVelocity()));
              }),
              (this.hasAnimated = !1),
              (this.prev = this.current = t),
              (this.canTrackVelocity = !isNaN(parseFloat(this.current)));
          }
          return (
            (t.prototype.onChange = function (t) {
              return this.updateSubscribers.add(t);
            }),
            (t.prototype.clearListeners = function () {
              this.updateSubscribers.clear();
            }),
            (t.prototype.onRenderRequest = function (t) {
              return t(this.get()), this.renderSubscribers.add(t);
            }),
            (t.prototype.attach = function (t) {
              this.passiveEffect = t;
            }),
            (t.prototype.set = function (t, e) {
              void 0 === e && (e = !0),
                e && this.passiveEffect
                  ? this.passiveEffect(t, this.updateAndNotify)
                  : this.updateAndNotify(t, e);
            }),
            (t.prototype.get = function () {
              return this.current;
            }),
            (t.prototype.getPrevious = function () {
              return this.prev;
            }),
            (t.prototype.getVelocity = function () {
              var t, e;
              return this.canTrackVelocity
                ? ((t = parseFloat(this.current) - parseFloat(this.prev)),
                  (e = this.timeDelta) ? (1e3 / e) * t : 0)
                : 0;
            }),
            (t.prototype.start = function (t) {
              var e = this;
              return (
                this.stop(),
                new Promise(function (n) {
                  (e.hasAnimated = !0), (e.stopAnimation = t(n));
                }).then(function () {
                  return e.clearAnimation();
                })
              );
            }),
            (t.prototype.stop = function () {
              this.stopAnimation && this.stopAnimation(), this.clearAnimation();
            }),
            (t.prototype.isAnimating = function () {
              return !!this.stopAnimation;
            }),
            (t.prototype.clearAnimation = function () {
              this.stopAnimation = null;
            }),
            (t.prototype.destroy = function () {
              this.updateSubscribers.clear(),
                this.renderSubscribers.clear(),
                this.stop();
            }),
            t
          );
        })();
      function nj(t) {
        return new nU(t);
      }
      var nF = function (t) {
          return function (e) {
            return e.test(t);
          };
        },
        nV = [
          tu,
          ti,
          tr,
          tn,
          ta,
          to,
          {
            test: function (t) {
              return "auto" === t;
            },
            parse: function (t) {
              return t;
            },
          },
        ],
        nQ = function (t) {
          return nV.find(nF(t));
        },
        nH = (0, o.__spreadArray)(
          (0, o.__spreadArray)([], (0, o.__read)(nV), !1),
          [eT, eL],
          !1
        );
      function nz(t, e) {
        var n = I(t, e),
          r = n ? t.makeTargetAnimatable(n, !1) : {},
          i = r.transitionEnd;
        r.transition;
        var a = (0, o.__rest)(r, ["transitionEnd", "transition"]);
        for (var s in (a = (0, o.__assign)(
          (0, o.__assign)({}, a),
          void 0 === i ? {} : i
        ))) {
          var u = tB(a[s]);
          t.hasValue(s) ? t.getValue(s).set(u) : t.addValue(s, nj(u));
        }
      }
      function nK(t, e, n) {
        void 0 === n && (n = {});
        var r,
          i = I(t, e, n.custom),
          a = (i || {}).transition,
          s = void 0 === a ? t.getDefaultTransition() || {} : a;
        n.transitionOverride && (s = n.transitionOverride);
        var u = i
            ? function () {
                return nJ(t, i, n);
              }
            : function () {
                return Promise.resolve();
              },
          c = (null == (r = t.variantChildren) ? void 0 : r.size)
            ? function (r) {
                void 0 === r && (r = 0);
                var i,
                  a,
                  u,
                  c,
                  l,
                  d,
                  f,
                  h,
                  p,
                  m = s.delayChildren;
                return (
                  (i = t),
                  (a = e),
                  (u = (void 0 === m ? 0 : m) + r),
                  (c = s.staggerChildren),
                  (l = s.staggerDirection),
                  (d = n),
                  void 0 === u && (u = 0),
                  void 0 === c && (c = 0),
                  void 0 === l && (l = 1),
                  (f = []),
                  (h = (i.variantChildren.size - 1) * c),
                  (p =
                    1 === l
                      ? function (t) {
                          return void 0 === t && (t = 0), t * c;
                        }
                      : function (t) {
                          return void 0 === t && (t = 0), h - t * c;
                        }),
                  Array.from(i.variantChildren)
                    .sort(nW)
                    .forEach(function (t, e) {
                      f.push(
                        nK(
                          t,
                          a,
                          (0, o.__assign)((0, o.__assign)({}, d), {
                            delay: u + p(e),
                          })
                        ).then(function () {
                          return t.notifyAnimationComplete(a);
                        })
                      );
                    }),
                  Promise.all(f)
                );
              }
            : function () {
                return Promise.resolve();
              },
          l = s.when;
        if (!l) return Promise.all([u(), c(n.delay)]);
        var d = (0, o.__read)("beforeChildren" === l ? [u, c] : [c, u], 2),
          f = d[0],
          h = d[1];
        return f().then(h);
      }
      function nJ(t, e, n) {
        var r,
          i = void 0 === n ? {} : n,
          a = i.delay,
          s = void 0 === a ? 0 : a,
          u = i.transitionOverride,
          c = i.type,
          l = t.makeTargetAnimatable(e),
          d = l.transition,
          f = void 0 === d ? t.getDefaultTransition() : d,
          h = l.transitionEnd,
          p = (0, o.__rest)(l, ["transition", "transitionEnd"]);
        u && (f = u);
        var m = [],
          g = c && (null == (r = t.animationState) ? void 0 : r.getState()[c]);
        for (var v in p) {
          var y = t.getValue(v),
            A = p[v];
          if (
            !(
              !y ||
              void 0 === A ||
              (g &&
                (function (t, e) {
                  var n = t.protectedKeys,
                    r = t.needsAnimating,
                    i = n.hasOwnProperty(e) && !0 !== r[e];
                  return (r[e] = !1), i;
                })(g, v))
            )
          ) {
            var w = (0, o.__assign)({ delay: s }, f);
            t.shouldReduceMotion &&
              H(v) &&
              (w = (0, o.__assign)((0, o.__assign)({}, w), {
                type: !1,
                delay: 0,
              }));
            var b = nD(v, y, A, w);
            m.push(b);
          }
        }
        return Promise.all(m).then(function () {
          h && nz(t, h);
        });
      }
      function nW(t, e) {
        return t.sortNodePosition(e);
      }
      var nq = [r.Animate, r.InView, r.Focus, r.Hover, r.Tap, r.Drag, r.Exit],
        nG = (0, o.__spreadArray)([], (0, o.__read)(nq), !1).reverse(),
        nY = nq.length;
      function nX(t) {
        return (
          void 0 === t && (t = !1),
          {
            isActive: t,
            protectedKeys: {},
            needsAnimating: {},
            prevResolvedValues: {},
          }
        );
      }
      var nZ = {
        animation: et(function (t) {
          var e = t.visualElement,
            n = t.animate;
          e.animationState ||
            (e.animationState = (function (t) {
              var e,
                n = function (e) {
                  return Promise.all(
                    e.map(function (e) {
                      var n,
                        r = e.animation,
                        i = e.options;
                      if (
                        (void 0 === i && (i = {}),
                        t.notifyAnimationStart(r),
                        Array.isArray(r))
                      )
                        n = Promise.all(
                          r.map(function (e) {
                            return nK(t, e, i);
                          })
                        );
                      else if ("string" == typeof r) n = nK(t, r, i);
                      else {
                        var o = "function" == typeof r ? I(t, r, i.custom) : r;
                        n = nJ(t, o, i);
                      }
                      return n.then(function () {
                        return t.notifyAnimationComplete(r);
                      });
                    })
                  );
                },
                i =
                  (((e = {})[r.Animate] = nX(!0)),
                  (e[r.InView] = nX()),
                  (e[r.Hover] = nX()),
                  (e[r.Tap] = nX()),
                  (e[r.Drag] = nX()),
                  (e[r.Focus] = nX()),
                  (e[r.Exit] = nX()),
                  e),
                a = {},
                s = !0,
                u = function (e, n) {
                  var r = I(t, n);
                  if (r) {
                    r.transition;
                    var i = r.transitionEnd,
                      a = (0, o.__rest)(r, ["transition", "transitionEnd"]);
                    e = (0, o.__assign)(
                      (0, o.__assign)((0, o.__assign)({}, e), a),
                      i
                    );
                  }
                  return e;
                };
              function c(e, r) {
                for (
                  var c,
                    l = t.getProps(),
                    d = t.getVariantContext(!0) || {},
                    f = [],
                    h = new Set(),
                    p = {},
                    m = 1 / 0,
                    g = 0;
                  g < nY;
                  g++
                )
                  !(function (n) {
                    var a,
                      g,
                      v = nG[n],
                      y = i[v],
                      A = null != (c = l[v]) ? c : d[v],
                      w = x(A),
                      b = v === r ? y.isActive : null;
                    !1 === b && (m = n);
                    var E = A === d[v] && A !== l[v] && w;
                    if (
                      (E && s && t.manuallyAnimateOnMount && (E = !1),
                      (y.protectedKeys = (0, o.__assign)({}, p)),
                      !(
                        (!y.isActive && null === b) ||
                        (!A && !y.prevProp) ||
                        tk(A)
                      ) && "boolean" != typeof A)
                    ) {
                      var S =
                          ((a = y.prevProp),
                          "string" == typeof (g = A)
                            ? g !== a
                            : !!C(g) && !ei(g, a)),
                        I =
                          S ||
                          (v === r && y.isActive && !E && w) ||
                          (n > m && w),
                        P = Array.isArray(A) ? A : [A],
                        T = P.reduce(u, {});
                      !1 === b && (T = {});
                      var k = y.prevResolvedValues,
                        M = void 0 === k ? {} : k,
                        B = (0, o.__assign)((0, o.__assign)({}, M), T),
                        R = function (t) {
                          (I = !0), h.delete(t), (y.needsAnimating[t] = !0);
                        };
                      for (var O in B) {
                        var D = T[O],
                          L = M[O];
                        p.hasOwnProperty(O) ||
                          (D !== L
                            ? tM(D) && tM(L)
                              ? !ei(D, L) || S
                                ? R(O)
                                : (y.protectedKeys[O] = !0)
                              : void 0 !== D
                              ? R(O)
                              : h.add(O)
                            : void 0 !== D && h.has(O)
                            ? R(O)
                            : (y.protectedKeys[O] = !0));
                      }
                      (y.prevProp = A),
                        (y.prevResolvedValues = T),
                        y.isActive &&
                          (p = (0, o.__assign)((0, o.__assign)({}, p), T)),
                        s && t.blockInitialAnimation && (I = !1),
                        I &&
                          !E &&
                          f.push.apply(
                            f,
                            (0, o.__spreadArray)(
                              [],
                              (0, o.__read)(
                                P.map(function (t) {
                                  return {
                                    animation: t,
                                    options: (0, o.__assign)({ type: v }, e),
                                  };
                                })
                              ),
                              !1
                            )
                          );
                    }
                  })(g);
                if (((a = (0, o.__assign)({}, p)), h.size)) {
                  var v = {};
                  h.forEach(function (e) {
                    var n = t.getBaseTarget(e);
                    void 0 !== n && (v[e] = n);
                  }),
                    f.push({ animation: v });
                }
                var y = !!f.length;
                return (
                  s &&
                    !1 === l.initial &&
                    !t.manuallyAnimateOnMount &&
                    (y = !1),
                  (s = !1),
                  y ? n(f) : Promise.resolve()
                );
              }
              return {
                isAnimated: function (t) {
                  return void 0 !== a[t];
                },
                animateChanges: c,
                setActive: function (e, n, r) {
                  if (i[e].isActive === n) return Promise.resolve();
                  null == (o = t.variantChildren) ||
                    o.forEach(function (t) {
                      var r;
                      return null == (r = t.animationState)
                        ? void 0
                        : r.setActive(e, n);
                    }),
                    (i[e].isActive = n);
                  var o,
                    a = c(r, e);
                  for (var s in i) i[s].protectedKeys = {};
                  return a;
                },
                setAnimateFunction: function (e) {
                  n = e(t);
                },
                getState: function () {
                  return i;
                },
              };
            })(e)),
            tk(n) &&
              (0, a.useEffect)(
                function () {
                  return n.subscribe(e);
                },
                [n]
              );
        }),
        exit: et(function (t) {
          var e = t.custom,
            n = t.visualElement,
            i = (0, o.__read)(er(), 2),
            s = i[0],
            u = i[1],
            c = (0, a.useContext)(v.t);
          (0, a.useEffect)(
            function () {
              n.isPresent = s;
              var t,
                i,
                o =
                  null == (t = n.animationState)
                    ? void 0
                    : t.setActive(r.Exit, !s, {
                        custom:
                          null != (i = null == c ? void 0 : c.custom) ? i : e,
                      });
              s || null == o || o.then(u);
            },
            [s]
          );
        }),
      };
      let n$ = (t) => t.hasOwnProperty("x") && t.hasOwnProperty("y"),
        n0 = (t) => n$(t) && t.hasOwnProperty("z"),
        n1 = (t, e) => Math.abs(t - e);
      function n2(t, e) {
        if (eN(t) && eN(e)) return n1(t, e);
        if (n$(t) && n$(e)) {
          let n = n1(t.x, e.x);
          return Math.sqrt(
            Math.pow(n, 2) +
              Math.pow(n1(t.y, e.y), 2) +
              Math.pow(n0(t) && n0(e) ? n1(t.z, e.z) : 0, 2)
          );
        }
      }
      var n3 = (function () {
        function t(t, e, n) {
          var r = this,
            i = (void 0 === n ? {} : n).transformPagePoint;
          if (
            ((this.startEvent = null),
            (this.lastMoveEvent = null),
            (this.lastMoveEventInfo = null),
            (this.handlers = {}),
            (this.updatePoint = function () {
              if (r.lastMoveEvent && r.lastMoveEventInfo) {
                var t = n8(r.lastMoveEventInfo, r.history),
                  e = null !== r.startEvent,
                  n = n2(t.offset, { x: 0, y: 0 }) >= 3;
                if (e || n) {
                  var i = t.point,
                    a = (0, nr.KK)().timestamp;
                  r.history.push(
                    (0, o.__assign)((0, o.__assign)({}, i), { timestamp: a })
                  );
                  var s = r.handlers,
                    u = s.onStart,
                    c = s.onMove;
                  e ||
                    (u && u(r.lastMoveEvent, t),
                    (r.startEvent = r.lastMoveEvent)),
                    c && c(r.lastMoveEvent, t);
                }
              }
            }),
            (this.handlePointerMove = function (t, e) {
              if (
                ((r.lastMoveEvent = t),
                (r.lastMoveEventInfo = n5(e, r.transformPagePoint)),
                tj(t) && 0 === t.buttons)
              )
                return void r.handlePointerUp(t, e);
              nr.Ay.update(r.updatePoint, !0);
            }),
            (this.handlePointerUp = function (t, e) {
              r.end();
              var n = r.handlers,
                i = n.onEnd,
                o = n.onSessionEnd,
                a = n8(n5(e, r.transformPagePoint), r.history);
              r.startEvent && i && i(t, a), o && o(t, a);
            }),
            !t.touches || !(t.touches.length > 1))
          ) {
            (this.handlers = e), (this.transformPagePoint = i);
            var a = n5(tV(t), this.transformPagePoint),
              s = a.point,
              u = (0, nr.KK)().timestamp;
            this.history = [
              (0, o.__assign)((0, o.__assign)({}, s), { timestamp: u }),
            ];
            var c = e.onSessionStart;
            c && c(t, n8(a, this.history)),
              (this.removeListeners = t3(
                tJ(window, "pointermove", this.handlePointerMove),
                tJ(window, "pointerup", this.handlePointerUp),
                tJ(window, "pointercancel", this.handlePointerUp)
              ));
          }
        }
        return (
          (t.prototype.updateHandlers = function (t) {
            this.handlers = t;
          }),
          (t.prototype.end = function () {
            this.removeListeners && this.removeListeners(),
              nr.eO.update(this.updatePoint);
          }),
          t
        );
      })();
      function n5(t, e) {
        return e ? { point: e(t.point) } : t;
      }
      function n4(t, e) {
        return { x: t.x - e.x, y: t.y - e.y };
      }
      function n8(t, e) {
        var n = t.point;
        return {
          point: n,
          delta: n4(n, n6(e)),
          offset: n4(n, e[0]),
          velocity: (function (t, e) {
            if (t.length < 2) return { x: 0, y: 0 };
            for (
              var n = t.length - 1, r = null, i = n6(t);
              n >= 0 && ((r = t[n]), !(i.timestamp - r.timestamp > ns(0.1)));

            )
              n--;
            if (!r) return { x: 0, y: 0 };
            var o = (i.timestamp - r.timestamp) / 1e3;
            if (0 === o) return { x: 0, y: 0 };
            var a = { x: (i.x - r.x) / o, y: (i.y - r.y) / o };
            return a.x === 1 / 0 && (a.x = 0), a.y === 1 / 0 && (a.y = 0), a;
          })(e, 0.1),
        };
      }
      function n6(t) {
        return t[t.length - 1];
      }
      function n9(t) {
        return t.max - t.min;
      }
      function n7(t, e, n) {
        return (
          void 0 === e && (e = 0), void 0 === n && (n = 0.01), n2(t, e) < n
        );
      }
      function rt(t, e, n, r) {
        void 0 === r && (r = 0.5),
          (t.origin = r),
          (t.originPoint = eh(e.min, e.max, t.origin)),
          (t.scale = n9(n) / n9(e)),
          (n7(t.scale, 1, 1e-4) || isNaN(t.scale)) && (t.scale = 1),
          (t.translate = eh(n.min, n.max, t.origin) - t.originPoint),
          (n7(t.translate) || isNaN(t.translate)) && (t.translate = 0);
      }
      function re(t, e, n, r) {
        rt(t.x, e.x, n.x, null == r ? void 0 : r.originX),
          rt(t.y, e.y, n.y, null == r ? void 0 : r.originY);
      }
      function rn(t, e, n) {
        (t.min = n.min + e.min), (t.max = t.min + n9(e));
      }
      function rr(t, e, n) {
        (t.min = e.min - n.min), (t.max = t.min + n9(e));
      }
      function ri(t, e, n) {
        rr(t.x, e.x, n.x), rr(t.y, e.y, n.y);
      }
      function ro(t, e, n) {
        return {
          min: void 0 !== e ? t.min + e : void 0,
          max: void 0 !== n ? t.max + n - (t.max - t.min) : void 0,
        };
      }
      function ra(t, e) {
        var n,
          r = e.min - t.min,
          i = e.max - t.max;
        return (
          e.max - e.min < t.max - t.min &&
            ((r = (n = (0, o.__read)([i, r], 2))[0]), (i = n[1])),
          { min: r, max: i }
        );
      }
      function rs(t, e, n) {
        return { min: ru(t, e), max: ru(t, n) };
      }
      function ru(t, e) {
        var n;
        return "number" == typeof t ? t : null != (n = t[e]) ? n : 0;
      }
      var rc = function () {
          return { translate: 0, scale: 1, origin: 0, originPoint: 0 };
        },
        rl = function () {
          return { x: rc(), y: rc() };
        },
        rd = function () {
          return { min: 0, max: 0 };
        },
        rf = function () {
          return { x: rd(), y: rd() };
        };
      function rh(t) {
        return [t("x"), t("y")];
      }
      function rp(t) {
        var e = t.top;
        return {
          x: { min: t.left, max: t.right },
          y: { min: e, max: t.bottom },
        };
      }
      function rm(t) {
        return void 0 === t || 1 === t;
      }
      function rg(t) {
        var e = t.scale,
          n = t.scaleX,
          r = t.scaleY;
        return !rm(e) || !rm(n) || !rm(r);
      }
      function rv(t) {
        var e, n;
        return (
          rg(t) ||
          ((e = t.x) && "0%" !== e) ||
          ((n = t.y) && "0%" !== n) ||
          t.z ||
          t.rotate ||
          t.rotateX ||
          t.rotateY
        );
      }
      function ry(t, e, n, r, i) {
        return void 0 !== i && (t = r + i * (t - r)), r + n * (t - r) + e;
      }
      function rA(t, e, n, r, i) {
        void 0 === e && (e = 0),
          void 0 === n && (n = 1),
          (t.min = ry(t.min, e, n, r, i)),
          (t.max = ry(t.max, e, n, r, i));
      }
      function rw(t, e) {
        var n = e.x,
          r = e.y;
        rA(t.x, n.translate, n.scale, n.originPoint),
          rA(t.y, r.translate, r.scale, r.originPoint);
      }
      function rb(t, e) {
        (t.min = t.min + e), (t.max = t.max + e);
      }
      function rE(t, e, n) {
        var r = (0, o.__read)(n, 3),
          i = r[0],
          a = r[1],
          s = r[2],
          u = void 0 !== e[s] ? e[s] : 0.5,
          c = eh(t.min, t.max, u);
        rA(t, e[i], e[a], c, e.scale);
      }
      var rC = ["x", "scaleX", "originX"],
        rx = ["y", "scaleY", "originY"];
      function rS(t, e) {
        rE(t.x, e, rC), rE(t.y, e, rx);
      }
      function rI(t, e) {
        return rp(
          (function (t, e) {
            if (!e) return t;
            var n = e({ x: t.left, y: t.top }),
              r = e({ x: t.right, y: t.bottom });
            return { top: n.y, left: n.x, bottom: r.y, right: r.x };
          })(t.getBoundingClientRect(), e)
        );
      }
      var rP = new WeakMap(),
        rT = (function () {
          function t(t) {
            (this.openGlobalLock = null),
              (this.isDragging = !1),
              (this.currentDirection = null),
              (this.originPoint = { x: 0, y: 0 }),
              (this.constraints = !1),
              (this.hasMutatedConstraints = !1),
              (this.elastic = rf()),
              (this.visualElement = t);
          }
          return (
            (t.prototype.start = function (t, e) {
              var n = this,
                i = (void 0 === e ? {} : e).snapToCursor,
                o = void 0 !== i && i;
              !1 !== this.visualElement.isPresent &&
                (this.panSession = new n3(
                  t,
                  {
                    onSessionStart: function (t) {
                      n.stopAnimation(),
                        o && n.snapToCursor(tV(t, "page").point);
                    },
                    onStart: function (t, e) {
                      var i,
                        o = n.getProps(),
                        a = o.drag,
                        s = o.dragPropagation,
                        u = o.onDragStart;
                      (!a ||
                        s ||
                        (n.openGlobalLock && n.openGlobalLock(),
                        (n.openGlobalLock = tX(a)),
                        n.openGlobalLock)) &&
                        ((n.isDragging = !0),
                        (n.currentDirection = null),
                        n.resolveConstraints(),
                        n.visualElement.projection &&
                          ((n.visualElement.projection.isAnimationBlocked = !0),
                          (n.visualElement.projection.target = void 0)),
                        rh(function (t) {
                          var e,
                            r,
                            i = n.getAxisMotionValue(t).get() || 0;
                          if (tr.test(i)) {
                            var o =
                              null ==
                              (r =
                                null == (e = n.visualElement.projection)
                                  ? void 0
                                  : e.layout)
                                ? void 0
                                : r.actual[t];
                            o && (i = n9(o) * (parseFloat(i) / 100));
                          }
                          n.originPoint[t] = i;
                        }),
                        null == u || u(t, e),
                        null == (i = n.visualElement.animationState) ||
                          i.setActive(r.Drag, !0));
                    },
                    onMove: function (t, e) {
                      var r = n.getProps(),
                        i = r.dragPropagation,
                        o = r.dragDirectionLock,
                        a = r.onDirectionLock,
                        s = r.onDrag;
                      if (i || n.openGlobalLock) {
                        var u,
                          c,
                          l,
                          d = e.offset;
                        if (o && null === n.currentDirection) {
                          void 0 === c && (c = 10),
                            (l = null),
                            Math.abs((u = d).y) > c
                              ? (l = "y")
                              : Math.abs(u.x) > c && (l = "x"),
                            (n.currentDirection = l),
                            null !== n.currentDirection &&
                              (null == a || a(n.currentDirection));
                          return;
                        }
                        n.updateAxis("x", e.point, d),
                          n.updateAxis("y", e.point, d),
                          n.visualElement.syncRender(),
                          null == s || s(t, e);
                      }
                    },
                    onSessionEnd: function (t, e) {
                      return n.stop(t, e);
                    },
                  },
                  {
                    transformPagePoint:
                      this.visualElement.getTransformPagePoint(),
                  }
                ));
            }),
            (t.prototype.stop = function (t, e) {
              var n = this.isDragging;
              if ((this.cancel(), n)) {
                var r = e.velocity;
                this.startAnimation(r);
                var i = this.getProps().onDragEnd;
                null == i || i(t, e);
              }
            }),
            (t.prototype.cancel = function () {
              var t, e;
              (this.isDragging = !1),
                this.visualElement.projection &&
                  (this.visualElement.projection.isAnimationBlocked = !1),
                null == (t = this.panSession) || t.end(),
                (this.panSession = void 0),
                !this.getProps().dragPropagation &&
                  this.openGlobalLock &&
                  (this.openGlobalLock(), (this.openGlobalLock = null)),
                null == (e = this.visualElement.animationState) ||
                  e.setActive(r.Drag, !1);
            }),
            (t.prototype.updateAxis = function (t, e, n) {
              var r = this.getProps().drag;
              if (n && rk(t, r, this.currentDirection)) {
                var i,
                  o,
                  a,
                  s,
                  u,
                  c = this.getAxisMotionValue(t),
                  l = this.originPoint[t] + n[t];
                this.constraints &&
                  this.constraints[t] &&
                  ((i = l),
                  (o = this.constraints[t]),
                  (a = this.elastic[t]),
                  (s = o.min),
                  (u = o.max),
                  void 0 !== s && i < s
                    ? (i = a ? eh(s, i, a.min) : Math.max(i, s))
                    : void 0 !== u &&
                      i > u &&
                      (i = a ? eh(u, i, a.max) : Math.min(i, u)),
                  (l = i)),
                  c.set(l);
              }
            }),
            (t.prototype.resolveConstraints = function () {
              var t,
                e,
                n,
                r,
                i,
                o,
                a = this,
                s = this.getProps(),
                u = s.dragConstraints,
                c = s.dragElastic,
                l = (this.visualElement.projection || {}).layout,
                d = this.constraints;
              u && E(u)
                ? this.constraints ||
                  (this.constraints = this.resolveRefConstraints())
                : u && l
                ? (this.constraints =
                    ((t = l.actual),
                    (e = u.top),
                    (n = u.left),
                    (r = u.bottom),
                    (i = u.right),
                    { x: ro(t.x, n, i), y: ro(t.y, e, r) }))
                : (this.constraints = !1),
                (this.elastic =
                  (void 0 === (o = c) && (o = 0.35),
                  !1 === o ? (o = 0) : !0 === o && (o = 0.35),
                  { x: rs(o, "left", "right"), y: rs(o, "top", "bottom") })),
                d !== this.constraints &&
                  l &&
                  this.constraints &&
                  !this.hasMutatedConstraints &&
                  rh(function (t) {
                    var e, n, r;
                    a.getAxisMotionValue(t) &&
                      (a.constraints[t] =
                        ((e = l.actual[t]),
                        (n = a.constraints[t]),
                        (r = {}),
                        void 0 !== n.min && (r.min = n.min - e.min),
                        void 0 !== n.max && (r.max = n.max - e.min),
                        r));
                  });
            }),
            (t.prototype.resolveRefConstraints = function () {
              var t = this.getProps(),
                e = t.dragConstraints,
                n = t.onMeasureDragConstraints;
              if (!e || !E(e)) return !1;
              var r = e.current;
              d(
                null !== r,
                "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop."
              );
              var i = this.visualElement.projection;
              if (!i || !i.layout) return !1;
              var o =
                  ((s = i.root),
                  (u = rI(r, this.visualElement.getTransformPagePoint())),
                  (c = s.scroll) && (rb(u.x, c.x), rb(u.y, c.y)),
                  u),
                a =
                  ((l = i.layout.actual), { x: ra(l.x, o.x), y: ra(l.y, o.y) });
              if (n) {
                var s,
                  u,
                  c,
                  l,
                  f,
                  h,
                  p,
                  m = n(
                    ((h = (f = a).x),
                    {
                      top: (p = f.y).min,
                      right: h.max,
                      bottom: p.max,
                      left: h.min,
                    })
                  );
                (this.hasMutatedConstraints = !!m), m && (a = rp(m));
              }
              return a;
            }),
            (t.prototype.startAnimation = function (t) {
              var e = this,
                n = this.getProps(),
                r = n.drag,
                i = n.dragMomentum,
                a = n.dragElastic,
                s = n.dragTransition,
                u = n.dragSnapToOrigin,
                c = n.onDragTransitionEnd,
                l = this.constraints || {};
              return Promise.all(
                rh(function (n) {
                  if (rk(n, r, e.currentDirection)) {
                    var c,
                      d = null != (c = null == l ? void 0 : l[n]) ? c : {};
                    u && (d = { min: 0, max: 0 });
                    var f = (0, o.__assign)(
                      (0, o.__assign)(
                        {
                          type: "inertia",
                          velocity: i ? t[n] : 0,
                          bounceStiffness: a ? 200 : 1e6,
                          bounceDamping: a ? 40 : 1e7,
                          timeConstant: 750,
                          restDelta: 1,
                          restSpeed: 10,
                        },
                        s
                      ),
                      d
                    );
                    return e.startAxisValueAnimation(n, f);
                  }
                })
              ).then(c);
            }),
            (t.prototype.startAxisValueAnimation = function (t, e) {
              var n = this.getAxisMotionValue(t);
              return nD(t, n, 0, e);
            }),
            (t.prototype.stopAnimation = function () {
              var t = this;
              rh(function (e) {
                return t.getAxisMotionValue(e).stop();
              });
            }),
            (t.prototype.getAxisMotionValue = function (t) {
              var e,
                n,
                r = "_drag" + t.toUpperCase();
              return (
                this.visualElement.getProps()[r] ||
                this.visualElement.getValue(
                  t,
                  null !=
                    (n =
                      null == (e = this.visualElement.getProps().initial)
                        ? void 0
                        : e[t])
                    ? n
                    : 0
                )
              );
            }),
            (t.prototype.snapToCursor = function (t) {
              var e = this;
              rh(function (n) {
                if (rk(n, e.getProps().drag, e.currentDirection)) {
                  var r = e.visualElement.projection,
                    i = e.getAxisMotionValue(n);
                  if (r && r.layout) {
                    var o = r.layout.actual[n],
                      a = o.min,
                      s = o.max;
                    i.set(t[n] - eh(a, s, 0.5));
                  }
                }
              });
            }),
            (t.prototype.scalePositionWithinConstraints = function () {
              var t,
                e = this,
                n = this.getProps(),
                r = n.drag,
                i = n.dragConstraints,
                o = this.visualElement.projection;
              if (E(i) && o && this.constraints) {
                this.stopAnimation();
                var a = { x: 0, y: 0 };
                rh(function (t) {
                  var n = e.getAxisMotionValue(t);
                  if (n) {
                    var r,
                      i,
                      o,
                      s,
                      u,
                      c = n.get();
                    a[t] =
                      ((r = { min: c, max: c }),
                      (i = e.constraints[t]),
                      (o = 0.5),
                      (s = n9(r)),
                      (u = n9(i)) > s
                        ? (o = ef(i.min, i.max - s, r.min))
                        : s > u && (o = ef(r.min, r.max - u, i.min)),
                      eo(0, 1, o));
                  }
                });
                var s = this.visualElement.getProps().transformTemplate;
                (this.visualElement.getInstance().style.transform = s
                  ? s({}, "")
                  : "none"),
                  null == (t = o.root) || t.updateScroll(),
                  o.updateLayout(),
                  this.resolveConstraints(),
                  rh(function (t) {
                    if (rk(t, r, null)) {
                      var n = e.getAxisMotionValue(t),
                        i = e.constraints[t],
                        o = i.min,
                        s = i.max;
                      n.set(eh(o, s, a[t]));
                    }
                  });
              }
            }),
            (t.prototype.addListeners = function () {
              var t,
                e = this;
              rP.set(this.visualElement, this);
              var n = tJ(
                  this.visualElement.getInstance(),
                  "pointerdown",
                  function (t) {
                    var n = e.getProps(),
                      r = n.drag,
                      i = n.dragListener;
                    r && (void 0 === i || i) && e.start(t);
                  }
                ),
                r = function () {
                  E(e.getProps().dragConstraints) &&
                    (e.constraints = e.resolveRefConstraints());
                },
                i = this.visualElement.projection,
                o = i.addEventListener("measure", r);
              i &&
                !i.layout &&
                (null == (t = i.root) || t.updateScroll(), i.updateLayout()),
                r();
              var a = t_(window, "resize", function () {
                return e.scalePositionWithinConstraints();
              });
              return (
                i.addEventListener("didUpdate", function (t) {
                  var n = t.delta,
                    r = t.hasLayoutChanged;
                  e.isDragging &&
                    r &&
                    (rh(function (t) {
                      var r = e.getAxisMotionValue(t);
                      r &&
                        ((e.originPoint[t] += n[t].translate),
                        r.set(r.get() + n[t].translate));
                    }),
                    e.visualElement.syncRender());
                }),
                function () {
                  a(), n(), o();
                }
              );
            }),
            (t.prototype.getProps = function () {
              var t = this.visualElement.getProps(),
                e = t.drag,
                n = t.dragDirectionLock,
                r = t.dragPropagation,
                i = t.dragConstraints,
                a = t.dragElastic,
                s = t.dragMomentum;
              return (0, o.__assign)((0, o.__assign)({}, t), {
                drag: void 0 !== e && e,
                dragDirectionLock: void 0 !== n && n,
                dragPropagation: void 0 !== r && r,
                dragConstraints: void 0 !== i && i,
                dragElastic: void 0 === a ? 0.35 : a,
                dragMomentum: void 0 === s || s,
              });
            }),
            t
          );
        })();
      function rk(t, e, n) {
        return (!0 === e || e === t) && (null === n || n === t);
      }
      var rM = {
          pan: et(function (t) {
            var e = t.onPan,
              n = t.onPanStart,
              r = t.onPanEnd,
              i = t.onPanSessionStart,
              o = t.visualElement,
              s = (0, a.useRef)(null),
              u = (0, a.useContext)(m.Q).transformPagePoint,
              c = {
                onSessionStart: i,
                onStart: n,
                onMove: e,
                onEnd: function (t, e) {
                  (s.current = null), r && r(t, e);
                },
              };
            (0, a.useEffect)(function () {
              null !== s.current && s.current.updateHandlers(c);
            }),
              tW(
                o,
                "pointerdown",
                (e || n || r || i) &&
                  function (t) {
                    s.current = new n3(t, c, { transformPagePoint: u });
                  }
              ),
              (0, t1.l)(function () {
                return s.current && s.current.end();
              });
          }),
          drag: et(function (t) {
            var e = t.dragControls,
              n = t.visualElement,
              r = (0, M.M)(function () {
                return new rT(n);
              });
            (0, a.useEffect)(
              function () {
                return e && e.subscribe(r);
              },
              [r, e]
            ),
              (0, a.useEffect)(
                function () {
                  return r.addListeners();
                },
                [r]
              );
          }),
        },
        rB = [
          "LayoutMeasure",
          "BeforeLayoutMeasure",
          "LayoutUpdate",
          "ViewportBoxUpdate",
          "Update",
          "Render",
          "AnimationComplete",
          "LayoutAnimationComplete",
          "AnimationStart",
          "LayoutAnimationStart",
          "SetAxisTarget",
          "Unmount",
        ],
        rR = function (t) {
          var e = t.treeType,
            n = void 0 === e ? "" : e,
            r = t.build,
            i = t.getBaseTarget,
            a = t.makeTargetAnimatable,
            s = t.measureViewportBox,
            u = t.render,
            c = t.readValueFromInstance,
            l = t.removeValueFromRenderState,
            d = t.sortNodePosition,
            f = t.scrapeMotionValuesFromProps;
          return function (t, e) {
            var h,
              p,
              m,
              g,
              v,
              y = t.parent,
              A = t.props,
              w = t.presenceId,
              b = t.blockInitialAnimation,
              E = t.visualState,
              C = t.shouldReduceMotion;
            void 0 === e && (e = {});
            var S = !1,
              I = E.latestValues,
              k = E.renderState,
              M =
                ((h = rB.map(function () {
                  return new n_();
                })),
                (p = {}),
                (m = {
                  clearAllListeners: function () {
                    return h.forEach(function (t) {
                      return t.clear();
                    });
                  },
                  updatePropListeners: function (t) {
                    rB.forEach(function (e) {
                      var n,
                        r = "on" + e,
                        i = t[r];
                      null == (n = p[e]) || n.call(p), i && (p[e] = m[r](i));
                    });
                  },
                }),
                h.forEach(function (t, e) {
                  (m["on" + rB[e]] = function (e) {
                    return t.add(e);
                  }),
                    (m["notify" + rB[e]] = function () {
                      for (var e = [], n = 0; n < arguments.length; n++)
                        e[n] = arguments[n];
                      return t.notify.apply(
                        t,
                        (0, o.__spreadArray)([], (0, o.__read)(e), !1)
                      );
                    });
                }),
                m),
              B = new Map(),
              R = new Map(),
              O = {},
              D = (0, o.__assign)({}, I);
            function L() {
              g && S && (N(), u(g, k, A.style, z.projection));
            }
            function N() {
              r(z, k, I, e, A);
            }
            function _() {
              M.notifyUpdate(I);
            }
            function U(t, e) {
              var n = e.onChange(function (e) {
                  (I[t] = e), A.onUpdate && nr.Ay.update(_, !1, !0);
                }),
                r = e.onRenderRequest(z.scheduleRender);
              R.set(t, function () {
                n(), r();
              });
            }
            var j = f(A);
            for (var F in j) {
              var V = j[F];
              void 0 !== I[F] && J(V) && V.set(I[F], !1);
            }
            var Q = P(A),
              H = T(A),
              z = (0, o.__assign)(
                (0, o.__assign)(
                  {
                    treeType: n,
                    current: null,
                    depth: y ? y.depth + 1 : 0,
                    parent: y,
                    children: new Set(),
                    presenceId: w,
                    shouldReduceMotion: C,
                    variantChildren: H ? new Set() : void 0,
                    isVisible: void 0,
                    manuallyAnimateOnMount: !!(null == y
                      ? void 0
                      : y.isMounted()),
                    blockInitialAnimation: b,
                    isMounted: function () {
                      return !!g;
                    },
                    mount: function (t) {
                      (S = !0),
                        (g = z.current = t),
                        z.projection && z.projection.mount(t),
                        H &&
                          y &&
                          !Q &&
                          (v = null == y ? void 0 : y.addVariantChild(z)),
                        B.forEach(function (t, e) {
                          return U(e, t);
                        }),
                        null == y || y.children.add(z),
                        z.setProps(A);
                    },
                    unmount: function () {
                      var t;
                      null == (t = z.projection) || t.unmount(),
                        nr.eO.update(_),
                        nr.eO.render(L),
                        R.forEach(function (t) {
                          return t();
                        }),
                        null == v || v(),
                        null == y || y.children.delete(z),
                        M.clearAllListeners(),
                        (g = void 0),
                        (S = !1);
                    },
                    addVariantChild: function (t) {
                      var e,
                        n = z.getClosestVariantNode();
                      if (n)
                        return (
                          null == (e = n.variantChildren) || e.add(t),
                          function () {
                            return n.variantChildren.delete(t);
                          }
                        );
                    },
                    sortNodePosition: function (t) {
                      return d && n === t.treeType
                        ? d(z.getInstance(), t.getInstance())
                        : 0;
                    },
                    getClosestVariantNode: function () {
                      return H
                        ? z
                        : null == y
                        ? void 0
                        : y.getClosestVariantNode();
                    },
                    getLayoutId: function () {
                      return A.layoutId;
                    },
                    getInstance: function () {
                      return g;
                    },
                    getStaticValue: function (t) {
                      return I[t];
                    },
                    setStaticValue: function (t, e) {
                      return (I[t] = e);
                    },
                    getLatestValues: function () {
                      return I;
                    },
                    setVisibility: function (t) {
                      z.isVisible !== t &&
                        ((z.isVisible = t), z.scheduleRender());
                    },
                    makeTargetAnimatable: function (t, e) {
                      return void 0 === e && (e = !0), a(z, t, A, e);
                    },
                    measureViewportBox: function () {
                      return s(g, A);
                    },
                    addValue: function (t, e) {
                      z.hasValue(t) && z.removeValue(t),
                        B.set(t, e),
                        (I[t] = e.get()),
                        U(t, e);
                    },
                    removeValue: function (t) {
                      var e;
                      B.delete(t),
                        null == (e = R.get(t)) || e(),
                        R.delete(t),
                        delete I[t],
                        l(t, k);
                    },
                    hasValue: function (t) {
                      return B.has(t);
                    },
                    getValue: function (t, e) {
                      var n = B.get(t);
                      return (
                        void 0 === n &&
                          void 0 !== e &&
                          ((n = nj(e)), z.addValue(t, n)),
                        n
                      );
                    },
                    forEachValue: function (t) {
                      return B.forEach(t);
                    },
                    readValue: function (t) {
                      var n;
                      return null != (n = I[t]) ? n : c(g, t, e);
                    },
                    setBaseTarget: function (t, e) {
                      D[t] = e;
                    },
                    getBaseTarget: function (t) {
                      if (i) {
                        var e = i(A, t);
                        if (void 0 !== e && !J(e)) return e;
                      }
                      return D[t];
                    },
                  },
                  M
                ),
                {
                  build: function () {
                    return N(), k;
                  },
                  scheduleRender: function () {
                    nr.Ay.render(L, !1, !0);
                  },
                  syncRender: L,
                  setProps: function (t) {
                    (t.transformTemplate || A.transformTemplate) &&
                      z.scheduleRender(),
                      (A = t),
                      M.updatePropListeners(t),
                      (O = (function (t, e, n) {
                        var r;
                        for (var i in e) {
                          var o = e[i],
                            a = n[i];
                          if (J(o)) t.addValue(i, o);
                          else if (J(a)) t.addValue(i, nj(o));
                          else if (a !== o)
                            if (t.hasValue(i)) {
                              var s = t.getValue(i);
                              s.hasAnimated || s.set(o);
                            } else
                              t.addValue(
                                i,
                                nj(null != (r = t.getStaticValue(i)) ? r : o)
                              );
                        }
                        for (var i in n) void 0 === e[i] && t.removeValue(i);
                        return e;
                      })(z, f(A), O));
                  },
                  getProps: function () {
                    return A;
                  },
                  getVariant: function (t) {
                    var e;
                    return null == (e = A.variants) ? void 0 : e[t];
                  },
                  getDefaultTransition: function () {
                    return A.transition;
                  },
                  getTransformPagePoint: function () {
                    return A.transformPagePoint;
                  },
                  getVariantContext: function (t) {
                    if ((void 0 === t && (t = !1), t))
                      return null == y ? void 0 : y.getVariantContext();
                    if (!Q) {
                      var e =
                        (null == y ? void 0 : y.getVariantContext()) || {};
                      return void 0 !== A.initial && (e.initial = A.initial), e;
                    }
                    for (var n = {}, r = 0; r < rD; r++) {
                      var i = rO[r],
                        o = A[i];
                      (x(o) || !1 === o) && (n[i] = o);
                    }
                    return n;
                  },
                }
              );
            return z;
          };
        },
        rO = (0, o.__spreadArray)(["initial"], (0, o.__read)(nq), !1),
        rD = rO.length;
      function rL(t) {
        return "string" == typeof t && t.startsWith("var(--");
      }
      var rN = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;
      function r_(t, e, n) {
        void 0 === n && (n = 1),
          d(
            n <= 4,
            'Max CSS variable fallback depth detected in property "'.concat(
              t,
              '". This may indicate a circular fallback dependency.'
            )
          );
        var r = (0, o.__read)(
            (function (t) {
              var e = rN.exec(t);
              if (!e) return [,];
              var n = (0, o.__read)(e, 3);
              return [n[1], n[2]];
            })(t),
            2
          ),
          i = r[0],
          a = r[1];
        if (i) {
          var s = window.getComputedStyle(e).getPropertyValue(i);
          return s ? s.trim() : rL(a) ? r_(a, e, n + 1) : a;
        }
      }
      var rU = new Set([
          "width",
          "height",
          "top",
          "left",
          "right",
          "bottom",
          "x",
          "y",
        ]),
        rj = function (t) {
          return rU.has(t);
        },
        rF = function (t, e) {
          t.set(e, !1), t.set(e);
        },
        rV = function (t) {
          return t === tu || t === ti;
        };
      !(function (t) {
        (t.width = "width"),
          (t.height = "height"),
          (t.left = "left"),
          (t.right = "right"),
          (t.top = "top"),
          (t.bottom = "bottom");
      })(i || (i = {}));
      var rQ = function (t, e) {
          return parseFloat(t.split(", ")[e]);
        },
        rH = function (t, e) {
          return function (n, r) {
            var i = r.transform;
            if ("none" === i || !i) return 0;
            var o = i.match(/^matrix3d\((.+)\)$/);
            if (o) return rQ(o[1], e);
            var a = i.match(/^matrix\((.+)\)$/);
            return a ? rQ(a[1], t) : 0;
          };
        },
        rz = new Set(["x", "y", "z"]),
        rK = F.filter(function (t) {
          return !rz.has(t);
        }),
        rJ = {
          width: function (t, e) {
            var n = t.x,
              r = e.paddingLeft,
              i = e.paddingRight;
            return (
              n.max -
              n.min -
              parseFloat(void 0 === r ? "0" : r) -
              parseFloat(void 0 === i ? "0" : i)
            );
          },
          height: function (t, e) {
            var n = t.y,
              r = e.paddingTop,
              i = e.paddingBottom;
            return (
              n.max -
              n.min -
              parseFloat(void 0 === r ? "0" : r) -
              parseFloat(void 0 === i ? "0" : i)
            );
          },
          top: function (t, e) {
            return parseFloat(e.top);
          },
          left: function (t, e) {
            return parseFloat(e.left);
          },
          bottom: function (t, e) {
            var n = t.y;
            return parseFloat(e.top) + (n.max - n.min);
          },
          right: function (t, e) {
            var n = t.x;
            return parseFloat(e.left) + (n.max - n.min);
          },
          x: rH(4, 13),
          y: rH(5, 14),
        },
        rW = function (t, e, n) {
          var r = e.measureViewportBox(),
            i = getComputedStyle(e.getInstance()),
            o = i.display,
            a = {};
          "none" === o && e.setStaticValue("display", t.display || "block"),
            n.forEach(function (t) {
              a[t] = rJ[t](r, i);
            }),
            e.syncRender();
          var s = e.measureViewportBox();
          return (
            n.forEach(function (n) {
              rF(e.getValue(n), a[n]), (t[n] = rJ[n](s, i));
            }),
            t
          );
        },
        rq = function (t, e, n, r) {
          void 0 === n && (n = {}),
            void 0 === r && (r = {}),
            (e = (0, o.__assign)({}, e)),
            (r = (0, o.__assign)({}, r));
          var i = Object.keys(e).filter(rj),
            a = [],
            s = !1,
            u = [];
          if (
            (i.forEach(function (i) {
              var o,
                c = t.getValue(i);
              if (t.hasValue(i)) {
                var l,
                  f = n[i],
                  h = nQ(f),
                  p = e[i];
                if (tM(p)) {
                  var m = p.length,
                    g = +(null === p[0]);
                  h = nQ((f = p[g]));
                  for (var v = g; v < m; v++)
                    o
                      ? d(
                          nQ(p[v]) === o,
                          "All keyframes must be of the same type"
                        )
                      : d(
                          (o = nQ(p[v])) === h || (rV(h) && rV(o)),
                          "Keyframes must be of the same dimension as the current value"
                        );
                } else o = nQ(p);
                if (h !== o)
                  if (rV(h) && rV(o)) {
                    var y = c.get();
                    "string" == typeof y && c.set(parseFloat(y)),
                      "string" == typeof p
                        ? (e[i] = parseFloat(p))
                        : Array.isArray(p) &&
                          o === ti &&
                          (e[i] = p.map(parseFloat));
                  } else
                    (null == h ? void 0 : h.transform) &&
                    (null == o ? void 0 : o.transform) &&
                    (0 === f || 0 === p)
                      ? 0 === f
                        ? c.set(o.transform(f))
                        : (e[i] = h.transform(p))
                      : (s ||
                          ((l = []),
                          rK.forEach(function (e) {
                            var n = t.getValue(e);
                            void 0 !== n &&
                              (l.push([e, n.get()]),
                              n.set(+!!e.startsWith("scale")));
                          }),
                          l.length && t.syncRender(),
                          (a = l),
                          (s = !0)),
                        u.push(i),
                        (r[i] = void 0 !== r[i] ? r[i] : e[i]),
                        rF(c, p));
              }
            }),
            !u.length)
          )
            return { target: e, transitionEnd: r };
          var c = u.indexOf("height") >= 0 ? window.pageYOffset : null,
            l = rW(e, t, u);
          return (
            a.length &&
              a.forEach(function (e) {
                var n = (0, o.__read)(e, 2),
                  r = n[0],
                  i = n[1];
                t.getValue(r).set(i);
              }),
            t.syncRender(),
            null !== c && window.scrollTo({ top: c }),
            { target: l, transitionEnd: r }
          );
        },
        rG = function (t, e, n, r) {
          var i = (function (t, e, n) {
            var r,
              i = (0, o.__rest)(e, []),
              a = t.getInstance();
            if (!(a instanceof Element)) return { target: i, transitionEnd: n };
            for (var s in (n && (n = (0, o.__assign)({}, n)),
            t.forEachValue(function (t) {
              var e = t.get();
              if (rL(e)) {
                var n = r_(e, a);
                n && t.set(n);
              }
            }),
            i)) {
              var u = i[s];
              if (rL(u)) {
                var c = r_(u, a);
                c && ((i[s] = c), n && (null != n[s] || (n[s] = u)));
              }
            }
            return { target: i, transitionEnd: n };
          })(t, e, r);
          (e = i.target), (r = i.transitionEnd);
          var a = e,
            s = r;
          return Object.keys(a).some(rj)
            ? rq(t, a, n, s)
            : { target: a, transitionEnd: s };
        },
        rY = {
          treeType: "dom",
          readValueFromInstance: function (t, e) {
            if (H(e)) {
              var n = nP(e);
              return (n && n.default) || 0;
            }
            var r = window.getComputedStyle(t);
            return (q(e) ? r.getPropertyValue(e) : r[e]) || 0;
          },
          sortNodePosition: function (t, e) {
            return 2 & t.compareDocumentPosition(e) ? 1 : -1;
          },
          getBaseTarget: function (t, e) {
            var n;
            return null == (n = t.style) ? void 0 : n[e];
          },
          measureViewportBox: function (t, e) {
            return rI(t, e.transformPagePoint);
          },
          resetTransform: function (t, e, n) {
            var r = n.transformTemplate;
            (e.style.transform = r ? r({}, "") : "none"), t.scheduleRender();
          },
          restoreTransform: function (t, e) {
            t.style.transform = e.style.transform;
          },
          removeValueFromRenderState: function (t, e) {
            var n = e.vars,
              r = e.style;
            delete n[t], delete r[t];
          },
          makeTargetAnimatable: function (t, e, n, r) {
            var i = n.transformValues;
            void 0 === r && (r = !0);
            var a = e.transition,
              s = e.transitionEnd,
              u = (0, o.__rest)(e, ["transition", "transitionEnd"]),
              c = (function (t, e, n) {
                var r,
                  i,
                  o = {};
                for (var a in t)
                  o[a] =
                    null !=
                    (r = (function (t, e) {
                      if (e) return (e[t] || e.default || e).from;
                    })(a, e))
                      ? r
                      : null == (i = n.getValue(a))
                      ? void 0
                      : i.get();
                return o;
              })(u, a || {}, t);
            if ((i && (s && (s = i(s)), u && (u = i(u)), c && (c = i(c))), r)) {
              !(function (t, e, n) {
                var r,
                  i,
                  o,
                  a = Object.keys(e).filter(function (e) {
                    return !t.hasValue(e);
                  }),
                  s = a.length;
                if (s)
                  for (var u = 0; u < s; u++) {
                    var c,
                      l,
                      d,
                      f = a[u],
                      h = e[f],
                      p = null;
                    Array.isArray(h) && (p = h[0]),
                      null === p &&
                        (p =
                          null != (i = null != (r = n[f]) ? r : t.readValue(f))
                            ? i
                            : e[f]),
                      null != p &&
                        ("string" == typeof p &&
                        ((c = p),
                        /^\-?\d*\.?\d+$/.test(c) ||
                          ((l = p), /^0[^.\s]+$/.test(l)))
                          ? (p = parseFloat(p))
                          : ((d = p),
                            !nH.find(nF(d)) && eL.test(h) && (p = nT(f, h))),
                        t.addValue(f, nj(p)),
                        null != n[f] || (n[f] = p),
                        t.setBaseTarget(f, p));
                  }
              })(t, u, c);
              var l = rG(t, u, c, s);
              (s = l.transitionEnd), (u = l.target);
            }
            return (0, o.__assign)({ transition: a, transitionEnd: s }, u);
          },
          scrapeMotionValuesFromProps: tP,
          build: function (t, e, n, r, i) {
            void 0 !== t.isVisible &&
              (e.style.visibility = t.isVisible ? "visible" : "hidden"),
              th(e, n, r, i.transformTemplate);
          },
          render: tx,
        },
        rX = rR(rY),
        rZ = rR(
          (0, o.__assign)((0, o.__assign)({}, rY), {
            getBaseTarget: function (t, e) {
              return t[e];
            },
            readValueFromInstance: function (t, e) {
              var n;
              return H(e)
                ? (null == (n = nP(e)) ? void 0 : n.default) || 0
                : ((e = tS.has(e) ? e : tC(e)), t.getAttribute(e));
            },
            scrapeMotionValuesFromProps: tT,
            build: function (t, e, n, r, i) {
              tw(e, n, r, i.transformTemplate);
            },
            render: tI,
          })
        ),
        r$ = function (t, e) {
          return _(t)
            ? rZ(e, { enableHardwareAcceleration: !1 })
            : rX(e, { enableHardwareAcceleration: !0 });
        };
      function r0(t, e) {
        return e.max === e.min ? 0 : (t / (e.max - e.min)) * 100;
      }
      var r1 = {
          correct: function (t, e) {
            if (!e.target) return t;
            if ("string" == typeof t)
              if (!ti.test(t)) return t;
              else t = parseFloat(t);
            var n = r0(t, e.target.x),
              r = r0(t, e.target.y);
            return "".concat(n, "% ").concat(r, "%");
          },
        },
        r2 = "_$css",
        r3 = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return (
            (0, o.__extends)(e, t),
            (e.prototype.componentDidMount = function () {
              var t = this,
                e = this.props,
                n = e.visualElement,
                r = e.layoutGroup,
                i = e.switchLayoutGroup,
                a = e.layoutId,
                s = n.projection;
              Object.assign(U, r5),
                s &&
                  ((null == r ? void 0 : r.group) && r.group.add(s),
                  (null == i ? void 0 : i.register) && a && i.register(s),
                  s.root.didUpdate(),
                  s.addEventListener("animationComplete", function () {
                    t.safeToRemove();
                  }),
                  s.setOptions(
                    (0, o.__assign)((0, o.__assign)({}, s.options), {
                      onExitComplete: function () {
                        return t.safeToRemove();
                      },
                    })
                  )),
                (B.hasEverUpdated = !0);
            }),
            (e.prototype.getSnapshotBeforeUpdate = function (t) {
              var e = this,
                n = this.props,
                r = n.layoutDependency,
                i = n.visualElement,
                o = n.drag,
                a = n.isPresent,
                s = i.projection;
              return (
                s &&
                  ((s.isPresent = a),
                  o || t.layoutDependency !== r || void 0 === r
                    ? s.willUpdate()
                    : this.safeToRemove(),
                  t.isPresent !== a &&
                    (a
                      ? s.promote()
                      : s.relegate() ||
                        nr.Ay.postRender(function () {
                          var t;
                          (null == (t = s.getStack())
                            ? void 0
                            : t.members.length) || e.safeToRemove();
                        }))),
                null
              );
            }),
            (e.prototype.componentDidUpdate = function () {
              var t = this.props.visualElement.projection;
              t &&
                (t.root.didUpdate(),
                !t.currentAnimation && t.isLead() && this.safeToRemove());
            }),
            (e.prototype.componentWillUnmount = function () {
              var t = this.props,
                e = t.visualElement,
                n = t.layoutGroup,
                r = t.switchLayoutGroup,
                i = e.projection;
              i &&
                (i.scheduleCheckAfterUnmount(),
                (null == n ? void 0 : n.group) && n.group.remove(i),
                (null == r ? void 0 : r.deregister) && r.deregister(i));
            }),
            (e.prototype.safeToRemove = function () {
              var t = this.props.safeToRemove;
              null == t || t();
            }),
            (e.prototype.render = function () {
              return null;
            }),
            e
          );
        })(a.Component),
        r5 = {
          borderRadius: (0, o.__assign)((0, o.__assign)({}, r1), {
            applyTo: [
              "borderTopLeftRadius",
              "borderTopRightRadius",
              "borderBottomLeftRadius",
              "borderBottomRightRadius",
            ],
          }),
          borderTopLeftRadius: r1,
          borderTopRightRadius: r1,
          borderBottomLeftRadius: r1,
          borderBottomRightRadius: r1,
          boxShadow: {
            correct: function (t, e) {
              var n = e.treeScale,
                r = e.projectionDelta,
                i = t,
                o = t.includes("var("),
                a = [];
              o &&
                (t = t.replace(rN, function (t) {
                  return a.push(t), r2;
                }));
              var s = eL.parse(t);
              if (s.length > 5) return i;
              var u = eL.createTransformer(t),
                c = +("number" != typeof s[0]),
                l = r.x.scale * n.x,
                d = r.y.scale * n.y;
              (s[0 + c] /= l), (s[1 + c] /= d);
              var f = eh(l, d, 0.5);
              "number" == typeof s[2 + c] && (s[2 + c] /= f),
                "number" == typeof s[3 + c] && (s[3 + c] /= f);
              var h = u(s);
              if (o) {
                var p = 0;
                h = h.replace(r2, function () {
                  var t = a[p];
                  return p++, t;
                });
              }
              return h;
            },
          },
        },
        r4 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
        r8 = r4.length,
        r6 = function (t) {
          return "string" == typeof t ? parseFloat(t) : t;
        },
        r9 = function (t) {
          return "number" == typeof t || ti.test(t);
        };
      function r7(t, e) {
        var n;
        return null != (n = t[e]) ? n : t.borderRadius;
      }
      var it = ir(0, 0.5, e0),
        ie = ir(0.5, 0.95, eG);
      function ir(t, e, n) {
        return function (r) {
          return r < t ? 0 : r > e ? 1 : n(ef(t, e, r));
        };
      }
      function ii(t, e) {
        (t.min = e.min), (t.max = e.max);
      }
      function io(t, e) {
        ii(t.x, e.x), ii(t.y, e.y);
      }
      function ia(t, e, n, r, i) {
        return (
          (t -= e),
          (t = r + (1 / n) * (t - r)),
          void 0 !== i && (t = r + (1 / i) * (t - r)),
          t
        );
      }
      function is(t, e, n, r, i) {
        var a = (0, o.__read)(n, 3),
          s = a[0],
          u = a[1],
          c = a[2];
        !(function (t, e, n, r, i, o, a) {
          if (
            (void 0 === e && (e = 0),
            void 0 === n && (n = 1),
            void 0 === r && (r = 0.5),
            void 0 === o && (o = t),
            void 0 === a && (a = t),
            tr.test(e) &&
              ((e = parseFloat(e)), (e = eh(a.min, a.max, e / 100) - a.min)),
            "number" == typeof e)
          ) {
            var s = eh(o.min, o.max, r);
            t === o && (s -= e),
              (t.min = ia(t.min, e, n, s, i)),
              (t.max = ia(t.max, e, n, s, i));
          }
        })(t, e[s], e[u], e[c], e.scale, r, i);
      }
      var iu = ["x", "scaleX", "originX"],
        ic = ["y", "scaleY", "originY"];
      function il(t, e, n, r) {
        is(t.x, e, iu, null == n ? void 0 : n.x, null == r ? void 0 : r.x),
          is(t.y, e, ic, null == n ? void 0 : n.y, null == r ? void 0 : r.y);
      }
      function id(t) {
        return 0 === t.translate && 1 === t.scale;
      }
      function ih(t) {
        return id(t.x) && id(t.y);
      }
      function ip(t, e) {
        return (
          t.x.min === e.x.min &&
          t.x.max === e.x.max &&
          t.y.min === e.y.min &&
          t.y.max === e.y.max
        );
      }
      var im = (function () {
        function t() {
          this.members = [];
        }
        return (
          (t.prototype.add = function (t) {
            nL(this.members, t), t.scheduleRender();
          }),
          (t.prototype.remove = function (t) {
            if (
              (nN(this.members, t),
              t === this.prevLead && (this.prevLead = void 0),
              t === this.lead)
            ) {
              var e = this.members[this.members.length - 1];
              e && this.promote(e);
            }
          }),
          (t.prototype.relegate = function (t) {
            var e,
              n = this.members.findIndex(function (e) {
                return t === e;
              });
            if (0 === n) return !1;
            for (var r = n; r >= 0; r--) {
              var i = this.members[r];
              if (!1 !== i.isPresent) {
                e = i;
                break;
              }
            }
            return !!e && (this.promote(e), !0);
          }),
          (t.prototype.promote = function (t, e) {
            var n,
              r = this.lead;
            t !== r &&
              ((this.prevLead = r),
              (this.lead = t),
              t.show(),
              r &&
                (r.instance && r.scheduleRender(),
                t.scheduleRender(),
                (t.resumeFrom = r),
                e && (t.resumeFrom.preserveOpacity = !0),
                r.snapshot &&
                  ((t.snapshot = r.snapshot),
                  (t.snapshot.latestValues =
                    r.animationValues || r.latestValues),
                  (t.snapshot.isShared = !0)),
                (null == (n = t.root) ? void 0 : n.isUpdating) &&
                  (t.isLayoutDirty = !0),
                !1 === t.options.crossfade && r.hide()));
          }),
          (t.prototype.exitAnimationComplete = function () {
            this.members.forEach(function (t) {
              var e, n, r, i, o;
              null == (n = (e = t.options).onExitComplete) || n.call(e),
                null ==
                  (o =
                    null == (r = t.resumingFrom)
                      ? void 0
                      : (i = r.options).onExitComplete) || o.call(i);
            });
          }),
          (t.prototype.scheduleRender = function () {
            this.members.forEach(function (t) {
              t.instance && t.scheduleRender(!1);
            });
          }),
          (t.prototype.removeLeadSnapshot = function () {
            this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
          }),
          t
        );
      })();
      function ig(t, e, n) {
        var r = t.x.translate / e.x,
          i = t.y.translate / e.y,
          o = "translate3d(".concat(r, "px, ").concat(i, "px, 0) ");
        if (((o += "scale(".concat(1 / e.x, ", ").concat(1 / e.y, ") ")), n)) {
          var a = n.rotate,
            s = n.rotateX,
            u = n.rotateY;
          a && (o += "rotate(".concat(a, "deg) ")),
            s && (o += "rotateX(".concat(s, "deg) ")),
            u && (o += "rotateY(".concat(u, "deg) "));
        }
        var c = t.x.scale * e.x,
          l = t.y.scale * e.y;
        return "translate3d(0px, 0px, 0) scale(1, 1) scale(1, 1)" ===
          (o += "scale(".concat(c, ", ").concat(l, ")"))
          ? "none"
          : o;
      }
      var iv = function (t, e) {
          return t.depth - e.depth;
        },
        iy = (function () {
          function t() {
            (this.children = []), (this.isDirty = !1);
          }
          return (
            (t.prototype.add = function (t) {
              nL(this.children, t), (this.isDirty = !0);
            }),
            (t.prototype.remove = function (t) {
              nN(this.children, t), (this.isDirty = !0);
            }),
            (t.prototype.forEach = function (t) {
              this.isDirty && this.children.sort(iv),
                (this.isDirty = !1),
                this.children.forEach(t);
            }),
            t
          );
        })();
      function iA(t) {
        var e = t.attachResizeListener,
          n = t.defaultParent,
          r = t.measureScroll,
          i = t.checkIsScrollRoot,
          a = t.resetTransform;
        function s(t, e, r) {
          var i = this;
          void 0 === e && (e = {}),
            void 0 === r && (r = null == n ? void 0 : n()),
            (this.children = new Set()),
            (this.options = {}),
            (this.isTreeAnimating = !1),
            (this.isAnimationBlocked = !1),
            (this.isLayoutDirty = !1),
            (this.updateManuallyBlocked = !1),
            (this.updateBlockedByResize = !1),
            (this.isUpdating = !1),
            (this.isSVG = !1),
            (this.needsReset = !1),
            (this.shouldResetTransform = !1),
            (this.treeScale = { x: 1, y: 1 }),
            (this.eventHandlers = new Map()),
            (this.potentialNodes = new Map()),
            (this.checkUpdateFailed = function () {
              i.isUpdating && ((i.isUpdating = !1), i.clearAllSnapshots());
            }),
            (this.updateProjection = function () {
              i.nodes.forEach(iI), i.nodes.forEach(iP);
            }),
            (this.hasProjected = !1),
            (this.isVisible = !0),
            (this.animationProgress = 0),
            (this.sharedNodes = new Map()),
            (this.id = t),
            (this.latestValues = e),
            (this.root = r ? r.root || r : this),
            (this.path = r
              ? (0, o.__spreadArray)(
                  (0, o.__spreadArray)([], (0, o.__read)(r.path), !1),
                  [r],
                  !1
                )
              : []),
            (this.parent = r),
            (this.depth = r ? r.depth + 1 : 0),
            t && this.root.registerPotentialNode(t, this);
          for (var a = 0; a < this.path.length; a++)
            this.path[a].shouldResetTransform = !0;
          this.root === this && (this.nodes = new iy());
        }
        return (
          (s.prototype.addEventListener = function (t, e) {
            return (
              this.eventHandlers.has(t) || this.eventHandlers.set(t, new n_()),
              this.eventHandlers.get(t).add(e)
            );
          }),
          (s.prototype.notifyListeners = function (t) {
            for (var e = [], n = 1; n < arguments.length; n++)
              e[n - 1] = arguments[n];
            var r = this.eventHandlers.get(t);
            null == r ||
              r.notify.apply(r, (0, o.__spreadArray)([], (0, o.__read)(e), !1));
          }),
          (s.prototype.hasListeners = function (t) {
            return this.eventHandlers.has(t);
          }),
          (s.prototype.registerPotentialNode = function (t, e) {
            this.potentialNodes.set(t, e);
          }),
          (s.prototype.mount = function (t, n) {
            var r = this;
            if ((void 0 === n && (n = !1), !this.instance)) {
              (this.isSVG = t instanceof SVGElement && "svg" !== t.tagName),
                (this.instance = t);
              var i = this.options,
                a = i.layoutId,
                s = i.layout,
                u = i.visualElement;
              if (
                (u && !u.getInstance() && u.mount(t),
                this.root.nodes.add(this),
                null == (c = this.parent) || c.children.add(this),
                this.id && this.root.potentialNodes.delete(this.id),
                n && (s || a) && (this.isLayoutDirty = !0),
                e)
              ) {
                var c,
                  l,
                  d = function () {
                    return (r.root.updateBlockedByResize = !1);
                  };
                e(t, function () {
                  (r.root.updateBlockedByResize = !0),
                    clearTimeout(l),
                    (l = window.setTimeout(d, 250)),
                    B.hasAnimatedSinceResize &&
                      ((B.hasAnimatedSinceResize = !1), r.nodes.forEach(iS));
                });
              }
              a && this.root.registerSharedNode(a, this),
                !1 !== this.options.animate &&
                  u &&
                  (a || s) &&
                  this.addEventListener("didUpdate", function (t) {
                    var e,
                      n,
                      i,
                      a,
                      s,
                      c = t.delta,
                      l = t.hasLayoutChanged,
                      d = t.hasRelativeTargetChanged,
                      f = t.layout;
                    if (r.isTreeAnimationBlocked()) {
                      (r.target = void 0), (r.relativeTarget = void 0);
                      return;
                    }
                    var h =
                        null !=
                        (n =
                          null != (e = r.options.transition)
                            ? e
                            : u.getDefaultTransition())
                          ? n
                          : iO,
                      p = u.getProps(),
                      m = p.onLayoutAnimationStart,
                      g = p.onLayoutAnimationComplete,
                      v = !r.targetLayout || !ip(r.targetLayout, f) || d,
                      y = !l && d;
                    if (
                      (null == (i = r.resumeFrom) ? void 0 : i.instance) ||
                      y ||
                      (l && (v || !r.currentAnimation))
                    ) {
                      r.resumeFrom &&
                        ((r.resumingFrom = r.resumeFrom),
                        (r.resumingFrom.resumingFrom = void 0)),
                        r.setAnimationOrigin(c, y);
                      var A = (0, o.__assign)(
                        (0, o.__assign)({}, nO(h, "layout")),
                        { onPlay: m, onComplete: g }
                      );
                      u.shouldReduceMotion && ((A.delay = 0), (A.type = !1)),
                        r.startAnimation(A);
                    } else l || 0 !== r.animationProgress || r.finishAnimation(), r.isLead() && (null == (s = (a = r.options).onExitComplete) || s.call(a));
                    r.targetLayout = f;
                  });
            }
          }),
          (s.prototype.unmount = function () {
            var t, e;
            this.options.layoutId && this.willUpdate(),
              this.root.nodes.remove(this),
              null == (t = this.getStack()) || t.remove(this),
              null == (e = this.parent) || e.children.delete(this),
              (this.instance = void 0),
              nr.eO.preRender(this.updateProjection);
          }),
          (s.prototype.blockUpdate = function () {
            this.updateManuallyBlocked = !0;
          }),
          (s.prototype.unblockUpdate = function () {
            this.updateManuallyBlocked = !1;
          }),
          (s.prototype.isUpdateBlocked = function () {
            return this.updateManuallyBlocked || this.updateBlockedByResize;
          }),
          (s.prototype.isTreeAnimationBlocked = function () {
            var t;
            return (
              this.isAnimationBlocked ||
              (null == (t = this.parent)
                ? void 0
                : t.isTreeAnimationBlocked()) ||
              !1
            );
          }),
          (s.prototype.startUpdate = function () {
            var t;
            this.isUpdateBlocked() ||
              ((this.isUpdating = !0),
              null == (t = this.nodes) || t.forEach(iT));
          }),
          (s.prototype.willUpdate = function (t) {
            if ((void 0 === t && (t = !0), this.root.isUpdateBlocked())) {
              null == (n = (e = this.options).onExitComplete) || n.call(e);
              return;
            }
            if (
              (this.root.isUpdating || this.root.startUpdate(),
              !this.isLayoutDirty)
            ) {
              this.isLayoutDirty = !0;
              for (var e, n, r, i = 0; i < this.path.length; i++) {
                var o = this.path[i];
                (o.shouldResetTransform = !0), o.updateScroll();
              }
              var a = this.options,
                s = a.layoutId,
                u = a.layout;
              if (void 0 !== s || u) {
                var c =
                  null == (r = this.options.visualElement)
                    ? void 0
                    : r.getProps().transformTemplate;
                (this.prevTransformTemplateValue =
                  null == c ? void 0 : c(this.latestValues, "")),
                  this.updateSnapshot(),
                  t && this.notifyListeners("willUpdate");
              }
            }
          }),
          (s.prototype.didUpdate = function () {
            if (this.isUpdateBlocked()) {
              this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(iC);
              return;
            }
            this.isUpdating &&
              ((this.isUpdating = !1),
              this.potentialNodes.size &&
                (this.potentialNodes.forEach(iD), this.potentialNodes.clear()),
              this.nodes.forEach(ix),
              this.nodes.forEach(iw),
              this.nodes.forEach(ib),
              this.clearAllSnapshots(),
              nr.qX.update(),
              nr.qX.preRender(),
              nr.qX.render());
          }),
          (s.prototype.clearAllSnapshots = function () {
            this.nodes.forEach(iE), this.sharedNodes.forEach(ik);
          }),
          (s.prototype.scheduleUpdateProjection = function () {
            nr.Ay.preRender(this.updateProjection, !1, !0);
          }),
          (s.prototype.scheduleCheckAfterUnmount = function () {
            var t = this;
            nr.Ay.postRender(function () {
              t.isLayoutDirty ? t.root.didUpdate() : t.root.checkUpdateFailed();
            });
          }),
          (s.prototype.updateSnapshot = function () {
            if (!this.snapshot && this.instance) {
              var t = this.measure(),
                e = this.removeTransform(this.removeElementScroll(t));
              iN(e),
                (this.snapshot = { measured: t, layout: e, latestValues: {} });
            }
          }),
          (s.prototype.updateLayout = function () {
            if (
              this.instance &&
              (this.updateScroll(),
              (this.options.alwaysMeasureLayout && this.isLead()) ||
                this.isLayoutDirty)
            ) {
              if (this.resumeFrom && !this.resumeFrom.instance)
                for (var t, e = 0; e < this.path.length; e++)
                  this.path[e].updateScroll();
              var n = this.measure();
              iN(n);
              var r = this.layout;
              (this.layout = {
                measured: n,
                actual: this.removeElementScroll(n),
              }),
                (this.layoutCorrected = rf()),
                (this.isLayoutDirty = !1),
                (this.projectionDelta = void 0),
                this.notifyListeners("measure", this.layout.actual),
                null == (t = this.options.visualElement) ||
                  t.notifyLayoutMeasure(
                    this.layout.actual,
                    null == r ? void 0 : r.actual
                  );
            }
          }),
          (s.prototype.updateScroll = function () {
            this.options.layoutScroll &&
              this.instance &&
              ((this.isScrollRoot = i(this.instance)),
              (this.scroll = r(this.instance)));
          }),
          (s.prototype.resetTransform = function () {
            if (a) {
              var t,
                e = this.isLayoutDirty || this.shouldResetTransform,
                n = this.projectionDelta && !ih(this.projectionDelta),
                r =
                  null == (t = this.options.visualElement)
                    ? void 0
                    : t.getProps().transformTemplate,
                i = null == r ? void 0 : r(this.latestValues, ""),
                o = i !== this.prevTransformTemplateValue;
              e &&
                (n || rv(this.latestValues) || o) &&
                (a(this.instance, i),
                (this.shouldResetTransform = !1),
                this.scheduleRender());
            }
          }),
          (s.prototype.measure = function () {
            var t = this.options.visualElement;
            if (!t) return rf();
            var e = t.measureViewportBox(),
              n = this.root.scroll;
            return n && (rb(e.x, n.x), rb(e.y, n.y)), e;
          }),
          (s.prototype.removeElementScroll = function (t) {
            var e = rf();
            io(e, t);
            for (var n = 0; n < this.path.length; n++) {
              var r = this.path[n],
                i = r.scroll,
                o = r.options,
                a = r.isScrollRoot;
              if (r !== this.root && i && o.layoutScroll) {
                if (a) {
                  io(e, t);
                  var s = this.root.scroll;
                  s && (rb(e.x, -s.x), rb(e.y, -s.y));
                }
                rb(e.x, i.x), rb(e.y, i.y);
              }
            }
            return e;
          }),
          (s.prototype.applyTransform = function (t, e) {
            void 0 === e && (e = !1);
            var n = rf();
            io(n, t);
            for (var r = 0; r < this.path.length; r++) {
              var i = this.path[r];
              !e &&
                i.options.layoutScroll &&
                i.scroll &&
                i !== i.root &&
                rS(n, { x: -i.scroll.x, y: -i.scroll.y }),
                rv(i.latestValues) && rS(n, i.latestValues);
            }
            return rv(this.latestValues) && rS(n, this.latestValues), n;
          }),
          (s.prototype.removeTransform = function (t) {
            var e,
              n = rf();
            io(n, t);
            for (var r = 0; r < this.path.length; r++) {
              var i = this.path[r];
              if (i.instance && rv(i.latestValues)) {
                rg(i.latestValues) && i.updateSnapshot();
                var o = rf();
                io(o, i.measure()),
                  il(
                    n,
                    i.latestValues,
                    null == (e = i.snapshot) ? void 0 : e.layout,
                    o
                  );
              }
            }
            return rv(this.latestValues) && il(n, this.latestValues), n;
          }),
          (s.prototype.setTargetDelta = function (t) {
            (this.targetDelta = t), this.root.scheduleUpdateProjection();
          }),
          (s.prototype.setOptions = function (t) {
            var e;
            this.options = (0, o.__assign)(
              (0, o.__assign)((0, o.__assign)({}, this.options), t),
              { crossfade: null == (e = t.crossfade) || e }
            );
          }),
          (s.prototype.clearMeasurements = function () {
            (this.scroll = void 0),
              (this.layout = void 0),
              (this.snapshot = void 0),
              (this.prevTransformTemplateValue = void 0),
              (this.targetDelta = void 0),
              (this.target = void 0),
              (this.isLayoutDirty = !1);
          }),
          (s.prototype.resolveTargetDelta = function () {
            var t,
              e,
              n,
              r,
              i = this.options,
              o = i.layout,
              a = i.layoutId;
            this.layout &&
              (o || a) &&
              (!this.targetDelta &&
                !this.relativeTarget &&
                ((this.relativeParent = this.getClosestProjectingParent()),
                this.relativeParent &&
                  this.relativeParent.layout &&
                  ((this.relativeTarget = rf()),
                  (this.relativeTargetOrigin = rf()),
                  ri(
                    this.relativeTargetOrigin,
                    this.layout.actual,
                    this.relativeParent.layout.actual
                  ),
                  io(this.relativeTarget, this.relativeTargetOrigin))),
              (this.relativeTarget || this.targetDelta) &&
                ((this.target ||
                  ((this.target = rf()), (this.targetWithTransforms = rf())),
                this.relativeTarget &&
                  this.relativeTargetOrigin &&
                  (null == (r = this.relativeParent) ? void 0 : r.target))
                  ? ((t = this.target),
                    (e = this.relativeTarget),
                    (n = this.relativeParent.target),
                    rn(t.x, e.x, n.x),
                    rn(t.y, e.y, n.y))
                  : this.targetDelta
                  ? (this.resumingFrom
                      ? (this.target = this.applyTransform(this.layout.actual))
                      : io(this.target, this.layout.actual),
                    rw(this.target, this.targetDelta))
                  : io(this.target, this.layout.actual),
                this.attemptToResolveRelativeTarget &&
                  ((this.attemptToResolveRelativeTarget = !1),
                  (this.relativeParent = this.getClosestProjectingParent()),
                  this.relativeParent &&
                    !!this.relativeParent.resumingFrom == !!this.resumingFrom &&
                    !this.relativeParent.options.layoutScroll &&
                    this.relativeParent.target &&
                    ((this.relativeTarget = rf()),
                    (this.relativeTargetOrigin = rf()),
                    ri(
                      this.relativeTargetOrigin,
                      this.target,
                      this.relativeParent.target
                    ),
                    io(this.relativeTarget, this.relativeTargetOrigin)))));
          }),
          (s.prototype.getClosestProjectingParent = function () {
            if (!(!this.parent || rv(this.parent.latestValues)))
              if (
                (this.parent.relativeTarget || this.parent.targetDelta) &&
                this.parent.layout
              )
                return this.parent;
              else return this.parent.getClosestProjectingParent();
          }),
          (s.prototype.calcProjection = function () {
            var t,
              e = this.options,
              n = e.layout,
              r = e.layoutId;
            if (
              ((this.isTreeAnimating = !!(
                (null == (t = this.parent) ? void 0 : t.isTreeAnimating) ||
                this.currentAnimation ||
                this.pendingAnimation
              )),
              this.isTreeAnimating ||
                (this.targetDelta = this.relativeTarget = void 0),
              this.layout && (n || r))
            ) {
              var i = this.getLead();
              io(this.layoutCorrected, this.layout.actual),
                (function (t, e, n, r) {
                  void 0 === r && (r = !1);
                  var i,
                    o,
                    a,
                    s,
                    u = n.length;
                  if (u) {
                    e.x = e.y = 1;
                    for (var c = 0; c < u; c++)
                      (s = (a = n[c]).projectionDelta),
                        (null ==
                        (o = null == (i = a.instance) ? void 0 : i.style)
                          ? void 0
                          : o.display) !== "contents" &&
                          (r &&
                            a.options.layoutScroll &&
                            a.scroll &&
                            a !== a.root &&
                            rS(t, { x: -a.scroll.x, y: -a.scroll.y }),
                          s &&
                            ((e.x *= s.x.scale), (e.y *= s.y.scale), rw(t, s)),
                          r && rv(a.latestValues) && rS(t, a.latestValues));
                  }
                })(
                  this.layoutCorrected,
                  this.treeScale,
                  this.path,
                  !!this.resumingFrom || this !== i
                );
              var o = i.target;
              if (o) {
                this.projectionDelta ||
                  ((this.projectionDelta = rl()),
                  (this.projectionDeltaWithTransform = rl()));
                var a = this.treeScale.x,
                  s = this.treeScale.y,
                  u = this.projectionTransform;
                re(
                  this.projectionDelta,
                  this.layoutCorrected,
                  o,
                  this.latestValues
                ),
                  (this.projectionTransform = ig(
                    this.projectionDelta,
                    this.treeScale
                  )),
                  (this.projectionTransform !== u ||
                    this.treeScale.x !== a ||
                    this.treeScale.y !== s) &&
                    ((this.hasProjected = !0),
                    this.scheduleRender(),
                    this.notifyListeners("projectionUpdate", o));
              }
            }
          }),
          (s.prototype.hide = function () {
            this.isVisible = !1;
          }),
          (s.prototype.show = function () {
            this.isVisible = !0;
          }),
          (s.prototype.scheduleRender = function (t) {
            var e, n, r;
            void 0 === t && (t = !0),
              null == (n = (e = this.options).scheduleRender) || n.call(e),
              t && (null == (r = this.getStack()) || r.scheduleRender()),
              this.resumingFrom &&
                !this.resumingFrom.instance &&
                (this.resumingFrom = void 0);
          }),
          (s.prototype.setAnimationOrigin = function (t, e) {
            var n,
              r = this;
            void 0 === e && (e = !1);
            var i = this.snapshot,
              a = (null == i ? void 0 : i.latestValues) || {},
              s = (0, o.__assign)({}, this.latestValues),
              u = rl();
            (this.relativeTarget = this.relativeTargetOrigin = void 0),
              (this.attemptToResolveRelativeTarget = !e);
            var c = rf(),
              l = null == i ? void 0 : i.isShared,
              d =
                1 >=
                ((null == (n = this.getStack()) ? void 0 : n.members.length) ||
                  0),
              f = !!(
                l &&
                !d &&
                !0 === this.options.crossfade &&
                !this.path.some(iR)
              );
            (this.animationProgress = 0),
              (this.mixTargetDelta = function (e) {
                var n,
                  i,
                  o,
                  h,
                  p,
                  m = e / 1e3;
                iM(u.x, t.x, m),
                  iM(u.y, t.y, m),
                  r.setTargetDelta(u),
                  r.relativeTarget &&
                    r.relativeTargetOrigin &&
                    r.layout &&
                    (null == (p = r.relativeParent) ? void 0 : p.layout) &&
                    (ri(c, r.layout.actual, r.relativeParent.layout.actual),
                    (n = r.relativeTarget),
                    (i = r.relativeTargetOrigin),
                    (o = c),
                    (h = m),
                    iB(n.x, i.x, o.x, h),
                    iB(n.y, i.y, o.y, h)),
                  l &&
                    ((r.animationValues = s),
                    (function (t, e, n, r, i, o) {
                      var a, s, u, c;
                      i
                        ? ((t.opacity = eh(
                            0,
                            null != (a = n.opacity) ? a : 1,
                            it(r)
                          )),
                          (t.opacityExit = eh(
                            null != (s = e.opacity) ? s : 1,
                            0,
                            ie(r)
                          )))
                        : o &&
                          (t.opacity = eh(
                            null != (u = e.opacity) ? u : 1,
                            null != (c = n.opacity) ? c : 1,
                            r
                          ));
                      for (var l = 0; l < r8; l++) {
                        var d = "border".concat(r4[l], "Radius"),
                          f = r7(e, d),
                          h = r7(n, d);
                        (void 0 !== f || void 0 !== h) &&
                          (f || (f = 0),
                          h || (h = 0),
                          0 === f || 0 === h || r9(f) === r9(h)
                            ? ((t[d] = Math.max(eh(r6(f), r6(h), r), 0)),
                              (tr.test(h) || tr.test(f)) && (t[d] += "%"))
                            : (t[d] = h));
                      }
                      (e.rotate || n.rotate) &&
                        (t.rotate = eh(e.rotate || 0, n.rotate || 0, r));
                    })(s, a, r.latestValues, m, f, d)),
                  r.root.scheduleUpdateProjection(),
                  r.scheduleRender(),
                  (r.animationProgress = m);
              }),
              this.mixTargetDelta(0);
          }),
          (s.prototype.startAnimation = function (t) {
            var e,
              n,
              r = this;
            this.notifyListeners("animationStart"),
              null == (e = this.currentAnimation) || e.stop(),
              this.resumingFrom &&
                (null == (n = this.resumingFrom.currentAnimation) || n.stop()),
              this.pendingAnimation &&
                (nr.eO.update(this.pendingAnimation),
                (this.pendingAnimation = void 0)),
              (this.pendingAnimation = nr.Ay.update(function () {
                var e, n;
                (B.hasAnimatedSinceResize = !0),
                  void 0 ===
                    (e = (0, o.__assign)((0, o.__assign)({}, t), {
                      onUpdate: function (e) {
                        var n;
                        r.mixTargetDelta(e),
                          null == (n = t.onUpdate) || n.call(t, e);
                      },
                      onComplete: function () {
                        var e;
                        null == (e = t.onComplete) || e.call(t),
                          r.completeAnimation();
                      },
                    })) && (e = {}),
                  nD("", (n = J(0) ? 0 : nj(0)), 1e3, e),
                  (r.currentAnimation = {
                    stop: function () {
                      return n.stop();
                    },
                    isAnimating: function () {
                      return n.isAnimating();
                    },
                  }),
                  r.resumingFrom &&
                    (r.resumingFrom.currentAnimation = r.currentAnimation),
                  (r.pendingAnimation = void 0);
              }));
          }),
          (s.prototype.completeAnimation = function () {
            var t;
            this.resumingFrom &&
              ((this.resumingFrom.currentAnimation = void 0),
              (this.resumingFrom.preserveOpacity = void 0)),
              null == (t = this.getStack()) || t.exitAnimationComplete(),
              (this.resumingFrom =
                this.currentAnimation =
                this.animationValues =
                  void 0),
              this.notifyListeners("animationComplete");
          }),
          (s.prototype.finishAnimation = function () {
            var t;
            this.currentAnimation &&
              (null == (t = this.mixTargetDelta) || t.call(this, 1e3),
              this.currentAnimation.stop()),
              this.completeAnimation();
          }),
          (s.prototype.applyTransformsToTarget = function () {
            var t = this.getLead(),
              e = t.targetWithTransforms,
              n = t.target,
              r = t.layout,
              i = t.latestValues;
            e &&
              n &&
              r &&
              (io(e, n),
              rS(e, i),
              re(
                this.projectionDeltaWithTransform,
                this.layoutCorrected,
                e,
                i
              ));
          }),
          (s.prototype.registerSharedNode = function (t, e) {
            var n, r, i;
            this.sharedNodes.has(t) || this.sharedNodes.set(t, new im()),
              this.sharedNodes.get(t).add(e),
              e.promote({
                transition:
                  null == (n = e.options.initialPromotionConfig)
                    ? void 0
                    : n.transition,
                preserveFollowOpacity:
                  null ==
                  (i =
                    null == (r = e.options.initialPromotionConfig)
                      ? void 0
                      : r.shouldPreserveFollowOpacity)
                    ? void 0
                    : i.call(r, e),
              });
          }),
          (s.prototype.isLead = function () {
            var t = this.getStack();
            return !t || t.lead === this;
          }),
          (s.prototype.getLead = function () {
            var t;
            return (
              (this.options.layoutId &&
                (null == (t = this.getStack()) ? void 0 : t.lead)) ||
              this
            );
          }),
          (s.prototype.getPrevLead = function () {
            var t;
            return this.options.layoutId
              ? null == (t = this.getStack())
                ? void 0
                : t.prevLead
              : void 0;
          }),
          (s.prototype.getStack = function () {
            var t = this.options.layoutId;
            if (t) return this.root.sharedNodes.get(t);
          }),
          (s.prototype.promote = function (t) {
            var e = void 0 === t ? {} : t,
              n = e.needsReset,
              r = e.transition,
              i = e.preserveFollowOpacity,
              o = this.getStack();
            o && o.promote(this, i),
              n && ((this.projectionDelta = void 0), (this.needsReset = !0)),
              r && this.setOptions({ transition: r });
          }),
          (s.prototype.relegate = function () {
            var t = this.getStack();
            return !!t && t.relegate(this);
          }),
          (s.prototype.resetRotation = function () {
            var t = this.options.visualElement;
            if (t) {
              for (var e = !1, n = {}, r = 0; r < j.length; r++) {
                var i = "rotate" + j[r];
                t.getStaticValue(i) &&
                  ((e = !0),
                  (n[i] = t.getStaticValue(i)),
                  t.setStaticValue(i, 0));
              }
              if (e) {
                for (var i in (null == t || t.syncRender(), n))
                  t.setStaticValue(i, n[i]);
                t.scheduleRender();
              }
            }
          }),
          (s.prototype.getProjectionStyles = function (t) {
            void 0 === t && (t = {});
            var e,
              n,
              r,
              i,
              o,
              a,
              s = {};
            if (!this.instance || this.isSVG) return s;
            if (!this.isVisible) return { visibility: "hidden" };
            s.visibility = "";
            var u =
              null == (e = this.options.visualElement)
                ? void 0
                : e.getProps().transformTemplate;
            if (this.needsReset)
              return (
                (this.needsReset = !1),
                (s.opacity = ""),
                (s.pointerEvents = tR(t.pointerEvents) || ""),
                (s.transform = u ? u(this.latestValues, "") : "none"),
                s
              );
            var c = this.getLead();
            if (!this.projectionDelta || !this.layout || !c.target) {
              var l = {};
              return (
                this.options.layoutId &&
                  ((l.opacity =
                    null != (n = this.latestValues.opacity) ? n : 1),
                  (l.pointerEvents = tR(t.pointerEvents) || "")),
                this.hasProjected &&
                  !rv(this.latestValues) &&
                  ((l.transform = u ? u({}, "") : "none"),
                  (this.hasProjected = !1)),
                l
              );
            }
            var d = c.animationValues || c.latestValues;
            this.applyTransformsToTarget(),
              (s.transform = ig(
                this.projectionDeltaWithTransform,
                this.treeScale,
                d
              )),
              u && (s.transform = u(d, s.transform));
            var f = this.projectionDelta,
              h = f.x,
              p = f.y;
            for (var m in ((s.transformOrigin = ""
              .concat(100 * h.origin, "% ")
              .concat(100 * p.origin, "% 0")),
            c.animationValues
              ? (s.opacity =
                  c === this
                    ? null !=
                      (i =
                        null != (r = d.opacity) ? r : this.latestValues.opacity)
                      ? i
                      : 1
                    : this.preserveOpacity
                    ? this.latestValues.opacity
                    : d.opacityExit)
              : (s.opacity =
                  c === this
                    ? null != (o = d.opacity)
                      ? o
                      : ""
                    : null != (a = d.opacityExit)
                    ? a
                    : 0),
            U))
              if (void 0 !== d[m]) {
                var g = U[m],
                  v = g.correct,
                  y = g.applyTo,
                  A = v(d[m], c);
                if (y) for (var w = y.length, b = 0; b < w; b++) s[y[b]] = A;
                else s[m] = A;
              }
            return (
              this.options.layoutId &&
                (s.pointerEvents =
                  c === this ? tR(t.pointerEvents) || "" : "none"),
              s
            );
          }),
          (s.prototype.clearSnapshot = function () {
            this.resumeFrom = this.snapshot = void 0;
          }),
          (s.prototype.resetTree = function () {
            this.root.nodes.forEach(function (t) {
              var e;
              return null == (e = t.currentAnimation) ? void 0 : e.stop();
            }),
              this.root.nodes.forEach(iC),
              this.root.sharedNodes.clear();
          }),
          s
        );
      }
      function iw(t) {
        t.updateLayout();
      }
      function ib(t) {
        var e,
          n,
          r,
          i,
          o =
            null != (n = null == (e = t.resumeFrom) ? void 0 : e.snapshot)
              ? n
              : t.snapshot;
        if (t.isLead() && t.layout && o && t.hasListeners("didUpdate")) {
          var a = t.layout,
            s = a.actual,
            u = a.measured;
          "size" === t.options.animationType
            ? rh(function (t) {
                var e = o.isShared ? o.measured[t] : o.layout[t],
                  n = n9(e);
                (e.min = s[t].min), (e.max = e.min + n);
              })
            : "position" === t.options.animationType &&
              rh(function (t) {
                var e = o.isShared ? o.measured[t] : o.layout[t],
                  n = n9(s[t]);
                e.max = e.min + n;
              });
          var c = rl();
          re(c, s, o.layout);
          var l = rl();
          o.isShared
            ? re(l, t.applyTransform(u, !0), o.measured)
            : re(l, s, o.layout);
          var d = !ih(c),
            f = !1;
          if (
            !t.resumeFrom &&
            ((t.relativeParent = t.getClosestProjectingParent()),
            t.relativeParent && !t.relativeParent.resumeFrom)
          ) {
            var h = t.relativeParent,
              p = h.snapshot,
              m = h.layout;
            if (p && m) {
              var g = rf();
              ri(g, o.layout, p.layout);
              var v = rf();
              ri(v, s, m.actual), ip(g, v) || (f = !0);
            }
          }
          t.notifyListeners("didUpdate", {
            layout: s,
            snapshot: o,
            delta: l,
            layoutDelta: c,
            hasLayoutChanged: d,
            hasRelativeTargetChanged: f,
          });
        } else
          t.isLead() &&
            (null == (i = (r = t.options).onExitComplete) || i.call(r));
        t.options.transition = void 0;
      }
      function iE(t) {
        t.clearSnapshot();
      }
      function iC(t) {
        t.clearMeasurements();
      }
      function ix(t) {
        var e = t.options.visualElement;
        (null == e ? void 0 : e.getProps().onBeforeLayoutMeasure) &&
          e.notifyBeforeLayoutMeasure(),
          t.resetTransform();
      }
      function iS(t) {
        t.finishAnimation(),
          (t.targetDelta = t.relativeTarget = t.target = void 0);
      }
      function iI(t) {
        t.resolveTargetDelta();
      }
      function iP(t) {
        t.calcProjection();
      }
      function iT(t) {
        t.resetRotation();
      }
      function ik(t) {
        t.removeLeadSnapshot();
      }
      function iM(t, e, n) {
        (t.translate = eh(e.translate, 0, n)),
          (t.scale = eh(e.scale, 1, n)),
          (t.origin = e.origin),
          (t.originPoint = e.originPoint);
      }
      function iB(t, e, n, r) {
        (t.min = eh(e.min, n.min, r)), (t.max = eh(e.max, n.max, r));
      }
      function iR(t) {
        return t.animationValues && void 0 !== t.animationValues.opacityExit;
      }
      var iO = { duration: 0.45, ease: [0.4, 0, 0.1, 1] };
      function iD(t, e) {
        for (var n = t.root, r = t.path.length - 1; r >= 0; r--)
          if (t.path[r].instance) {
            n = t.path[r];
            break;
          }
        var i = (n && n !== t.root ? n.instance : document).querySelector(
          '[data-projection-id="'.concat(e, '"]')
        );
        i && t.mount(i, !0);
      }
      function iL(t) {
        (t.min = Math.round(t.min)), (t.max = Math.round(t.max));
      }
      function iN(t) {
        iL(t.x), iL(t.y);
      }
      var i_ = iA({
          attachResizeListener: function (t, e) {
            return t_(t, "resize", e);
          },
          measureScroll: function () {
            return {
              x:
                document.documentElement.scrollLeft || document.body.scrollLeft,
              y: document.documentElement.scrollTop || document.body.scrollTop,
            };
          },
          checkIsScrollRoot: function () {
            return !0;
          },
        }),
        iU = { current: void 0 },
        ij = iA({
          measureScroll: function (t) {
            return { x: t.scrollLeft, y: t.scrollTop };
          },
          defaultParent: function () {
            if (!iU.current) {
              var t = new i_(0, {});
              t.mount(window),
                t.setOptions({ layoutScroll: !0 }),
                (iU.current = t);
            }
            return iU.current;
          },
          resetTransform: function (t, e) {
            t.style.transform = null != e ? e : "none";
          },
          checkIsScrollRoot: function (t) {
            return "fixed" === window.getComputedStyle(t).position;
          },
        }),
        iF = (0, o.__assign)(
          (0, o.__assign)((0, o.__assign)((0, o.__assign)({}, nZ), ee), rM),
          {
            measureLayout: function (t) {
              var e = (0, o.__read)(er(), 2),
                n = e[0],
                r = e[1],
                i = (0, a.useContext)(O.L);
              return a.createElement(
                r3,
                (0, o.__assign)({}, t, {
                  layoutGroup: i,
                  switchLayoutGroup: (0, a.useContext)(D),
                  isPresent: n,
                  safeToRemove: r,
                })
              );
            },
          }
        ),
        iV = (function (t) {
          function e(e, n) {
            var r, i, u, l, C, S, I;
            return (
              void 0 === n && (n = {}),
              (i = (r = t(e, n)).preloadedFeatures),
              (u = r.createVisualElement),
              (l = r.projectionNodeConstructor),
              (C = r.useRender),
              (S = r.useVisualState),
              (I = r.Component),
              i &&
                (function (t) {
                  for (var e in t)
                    null !== t[e] &&
                      ("projectionNodeConstructor" === e
                        ? (c.projectionNodeConstructor = t[e])
                        : (c[e].Component = t[e]));
                })(i),
              (0, a.forwardRef)(function (t, e) {
                var n,
                  r,
                  T,
                  N,
                  _,
                  U,
                  j,
                  F,
                  V,
                  Q,
                  H,
                  z,
                  K,
                  J,
                  W,
                  q,
                  G,
                  Y,
                  X,
                  Z,
                  $,
                  tt,
                  te,
                  tn,
                  tr,
                  ti,
                  to,
                  ta =
                    ((r = t.layoutId),
                    (T =
                      null == (n = (0, a.useContext)(O.L)) ? void 0 : n.id) &&
                    void 0 !== r
                      ? T + "-" + r
                      : r);
                t = (0, o.__assign)((0, o.__assign)({}, t), { layoutId: ta });
                var ts = (0, a.useContext)(m.Q),
                  tu = null,
                  tc =
                    ((_ = (N = (function (t, e) {
                      if (P(t)) {
                        var n = t.initial,
                          r = t.animate;
                        return {
                          initial: !1 === n || x(n) ? n : void 0,
                          animate: x(r) ? r : void 0,
                        };
                      }
                      return !1 !== t.inherit ? e : {};
                    })(t, (0, a.useContext)(g))).initial),
                    (U = N.animate),
                    (0, a.useMemo)(
                      function () {
                        return { initial: _, animate: U };
                      },
                      [k(_), k(U)]
                    )),
                  tl = ts.isStatic
                    ? void 0
                    : (0, M.M)(function () {
                        if (B.hasEverUpdated) return R++;
                      }),
                  td = S(t, ts.isStatic);
                return (
                  !ts.isStatic &&
                    A.B &&
                    ((j = (0, o.__assign)((0, o.__assign)({}, ts), t)),
                    (F = u),
                    (V = (0, a.useContext)(f)),
                    (Q = (0, a.useContext)(g).visualElement),
                    (H = (0, a.useContext)(v.t)),
                    b ||
                      (function () {
                        if (((b = !0), A.B))
                          if (window.matchMedia) {
                            var t = window.matchMedia(
                                "(prefers-reduced-motion)"
                              ),
                              e = function () {
                                return (w.current = t.matches);
                              };
                            t.addListener(e), e();
                          } else w.current = !1;
                      })(),
                    (z = (0, o.__read)((0, a.useState)(w.current), 1)[0]),
                    (J =
                      "never" !== (K = (0, a.useContext)(m.Q).reducedMotion) &&
                      ("always" === K || z)),
                    (W = (0, a.useRef)(void 0)),
                    F || (F = V.renderer),
                    !W.current &&
                      F &&
                      (W.current = F(I, {
                        visualState: td,
                        parent: Q,
                        props: j,
                        presenceId: null == H ? void 0 : H.id,
                        blockInitialAnimation:
                          (null == H ? void 0 : H.initial) === !1,
                        shouldReduceMotion: J,
                      })),
                    (q = W.current),
                    (0, y.E)(function () {
                      null == q || q.syncRender();
                    }),
                    (0, a.useEffect)(function () {
                      var t;
                      null == (t = null == q ? void 0 : q.animationState) ||
                        t.animateChanges();
                    }),
                    (0, y.E)(function () {
                      return function () {
                        return null == q ? void 0 : q.notifyUnmount();
                      };
                    }, []),
                    (tc.visualElement = q),
                    (G = t),
                    (Y = tc.visualElement),
                    (X = l || c.projectionNodeConstructor),
                    ($ = G.layoutId),
                    (tt = G.layout),
                    (te = G.drag),
                    (tn = G.dragConstraints),
                    (tr = G.layoutScroll),
                    (ti = (0, a.useContext)(D)),
                    X &&
                      Y &&
                      (null == Y || !Y.projection) &&
                      ((Y.projection = new X(
                        tl,
                        Y.getLatestValues(),
                        null == (Z = Y.parent) ? void 0 : Z.projection
                      )),
                      Y.projection.setOptions({
                        layoutId: $,
                        layout: tt,
                        alwaysMeasureLayout: !!te || (tn && E(tn)),
                        visualElement: Y,
                        scheduleRender: function () {
                          return Y.scheduleRender();
                        },
                        animationType: "string" == typeof tt ? tt : "both",
                        initialPromotionConfig: ti,
                        layoutScroll: tr,
                      })),
                    (tu = (function (t, e, n) {
                      var r = [],
                        i = (0, a.useContext)(f);
                      if (!e) return null;
                      "production" !== s._ &&
                        n &&
                        i.strict &&
                        d(
                          !1,
                          "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead."
                        );
                      for (var u = 0; u < p; u++) {
                        var l = h[u],
                          m = c[l],
                          g = m.isEnabled,
                          v = m.Component;
                        g(t) &&
                          v &&
                          r.push(
                            a.createElement(
                              v,
                              (0, o.__assign)({ key: l }, t, {
                                visualElement: e,
                              })
                            )
                          );
                      }
                      return r;
                    })(t, tc.visualElement, i))),
                  a.createElement(
                    L,
                    {
                      visualElement: tc.visualElement,
                      props: (0, o.__assign)((0, o.__assign)({}, ts), t),
                    },
                    tu,
                    a.createElement(
                      g.Provider,
                      { value: tc },
                      C(
                        I,
                        t,
                        tl,
                        ((to = tc.visualElement),
                        (0, a.useCallback)(
                          function (t) {
                            var n;
                            t && (null == (n = td.mount) || n.call(td, t)),
                              to && (t ? to.mount(t) : to.unmount()),
                              e &&
                                ("function" == typeof e
                                  ? e(t)
                                  : E(e) && (e.current = t));
                          },
                          [to]
                        )),
                        td,
                        ts.isStatic,
                        tc.visualElement
                      )
                    )
                  )
                );
              })
            );
          }
          if ("undefined" == typeof Proxy) return e;
          var n = new Map();
          return new Proxy(e, {
            get: function (t, r) {
              return n.has(r) || n.set(r, e(r)), n.get(r);
            },
          });
        })(function (t, e) {
          var n, r, i;
          return (
            (n = e.forwardMotionProps),
            (r = _(t) ? tL : tN),
            (0, o.__assign)((0, o.__assign)({}, r), {
              preloadedFeatures: iF,
              useRender:
                (void 0 === (i = void 0 !== n && n) && (i = !1),
                function (t, e, n, r, s, u) {
                  var c = s.latestValues,
                    l = (
                      _(t)
                        ? function (t, e) {
                            var n = (0, a.useMemo)(
                              function () {
                                var n = tb();
                                return (
                                  tw(
                                    n,
                                    e,
                                    { enableHardwareAcceleration: !1 },
                                    t.transformTemplate
                                  ),
                                  (0, o.__assign)(
                                    (0, o.__assign)({}, n.attrs),
                                    { style: (0, o.__assign)({}, n.style) }
                                  )
                                );
                              },
                              [e]
                            );
                            if (t.style) {
                              var r = {};
                              tm(r, t.style, t),
                                (n.style = (0, o.__assign)(
                                  (0, o.__assign)({}, r),
                                  n.style
                                ));
                            }
                            return n;
                          }
                        : function (t, e, n) {
                            var r,
                              i,
                              s = {},
                              u =
                                (tm((r = {}), t.style || {}, t),
                                Object.assign(
                                  r,
                                  ((i = t.transformTemplate),
                                  (0, a.useMemo)(
                                    function () {
                                      var t = tp();
                                      th(
                                        t,
                                        e,
                                        { enableHardwareAcceleration: !n },
                                        i
                                      );
                                      var r = t.vars,
                                        a = t.style;
                                      return (0, o.__assign)(
                                        (0, o.__assign)({}, r),
                                        a
                                      );
                                    },
                                    [e]
                                  ))
                                ),
                                t.transformValues && (r = t.transformValues(r)),
                                r);
                            return (
                              t.drag &&
                                !1 !== t.dragListener &&
                                ((s.draggable = !1),
                                (u.userSelect =
                                  u.WebkitUserSelect =
                                  u.WebkitTouchCallout =
                                    "none"),
                                (u.touchAction =
                                  !0 === t.drag
                                    ? "none"
                                    : "pan-".concat(
                                        "x" === t.drag ? "y" : "x"
                                      ))),
                              (s.style = u),
                              s
                            );
                          }
                    )(e, c, u),
                    d = (0, tg.J)(e, "string" == typeof t, i),
                    f = (0, o.__assign)(
                      (0, o.__assign)((0, o.__assign)({}, d), l),
                      { ref: r }
                    );
                  return (
                    n && (f["data-projection-id"] = n),
                    (0, a.createElement)(t, f)
                  );
                }),
              createVisualElement: r$,
              projectionNodeConstructor: ij,
              Component: t,
            })
          );
        });
    },
    8187: (t, e, n) => {
      "use strict";
      n.d(e, { A: () => o });
      var r = n(12115);
      function i(t, e) {
        let n;
        return (...r) => {
          window.clearTimeout(n), (n = window.setTimeout(() => t(...r), e));
        };
      }
      function o(
        { debounce: t, scroll: e, polyfill: n, offsetSize: a } = {
          debounce: 0,
          scroll: !1,
          offsetSize: !1,
        }
      ) {
        var u, c, l;
        let d =
          n ||
          ("undefined" == typeof window ? class {} : window.ResizeObserver);
        if (!d)
          throw Error(
            "This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills"
          );
        let [f, h] = (0, r.useState)({
            left: 0,
            top: 0,
            width: 0,
            height: 0,
            bottom: 0,
            right: 0,
            x: 0,
            y: 0,
          }),
          p = (0, r.useRef)({
            element: null,
            scrollContainers: null,
            resizeObserver: null,
            lastBounds: f,
            orientationHandler: null,
          }),
          m = t ? ("number" == typeof t ? t : t.scroll) : null,
          g = t ? ("number" == typeof t ? t : t.resize) : null,
          v = (0, r.useRef)(!1);
        (0, r.useEffect)(() => ((v.current = !0), () => void (v.current = !1)));
        let [y, A, w] = (0, r.useMemo)(() => {
          let t = () => {
            if (!p.current.element) return;
            let {
                left: t,
                top: e,
                width: n,
                height: r,
                bottom: i,
                right: o,
                x: u,
                y: c,
              } = p.current.element.getBoundingClientRect(),
              l = {
                left: t,
                top: e,
                width: n,
                height: r,
                bottom: i,
                right: o,
                x: u,
                y: c,
              };
            p.current.element instanceof HTMLElement &&
              a &&
              ((l.height = p.current.element.offsetHeight),
              (l.width = p.current.element.offsetWidth)),
              Object.freeze(l),
              v.current &&
                !s(p.current.lastBounds, l) &&
                h((p.current.lastBounds = l));
          };
          return [t, g ? i(t, g) : t, m ? i(t, m) : t];
        }, [h, a, m, g]);
        function b() {
          p.current.scrollContainers &&
            (p.current.scrollContainers.forEach((t) =>
              t.removeEventListener("scroll", w, !0)
            ),
            (p.current.scrollContainers = null)),
            p.current.resizeObserver &&
              (p.current.resizeObserver.disconnect(),
              (p.current.resizeObserver = null)),
            p.current.orientationHandler &&
              ("orientation" in screen &&
              "removeEventListener" in screen.orientation
                ? screen.orientation.removeEventListener(
                    "change",
                    p.current.orientationHandler
                  )
                : "onorientationchange" in window &&
                  window.removeEventListener(
                    "orientationchange",
                    p.current.orientationHandler
                  ));
        }
        function E() {
          p.current.element &&
            ((p.current.resizeObserver = new d(w)),
            p.current.resizeObserver.observe(p.current.element),
            e &&
              p.current.scrollContainers &&
              p.current.scrollContainers.forEach((t) =>
                t.addEventListener("scroll", w, { capture: !0, passive: !0 })
              ),
            (p.current.orientationHandler = () => {
              w();
            }),
            "orientation" in screen && "addEventListener" in screen.orientation
              ? screen.orientation.addEventListener(
                  "change",
                  p.current.orientationHandler
                )
              : "onorientationchange" in window &&
                window.addEventListener(
                  "orientationchange",
                  p.current.orientationHandler
                ));
        }
        return (
          (u = w),
          (c = !!e),
          (0, r.useEffect)(() => {
            if (c)
              return (
                window.addEventListener("scroll", u, {
                  capture: !0,
                  passive: !0,
                }),
                () => void window.removeEventListener("scroll", u, !0)
              );
          }, [u, c]),
          (l = A),
          (0, r.useEffect)(
            () => (
              window.addEventListener("resize", l),
              () => void window.removeEventListener("resize", l)
            ),
            [l]
          ),
          (0, r.useEffect)(() => {
            b(), E();
          }, [e, w, A]),
          (0, r.useEffect)(() => b, []),
          [
            (t) => {
              t &&
                t !== p.current.element &&
                (b(),
                (p.current.element = t),
                (p.current.scrollContainers = (function t(e) {
                  let n = [];
                  if (!e || e === document.body) return n;
                  let {
                    overflow: r,
                    overflowX: i,
                    overflowY: o,
                  } = window.getComputedStyle(e);
                  return (
                    [r, i, o].some((t) => "auto" === t || "scroll" === t) &&
                      n.push(e),
                    [...n, ...t(e.parentElement)]
                  );
                })(t)),
                E());
            },
            f,
            y,
          ]
        );
      }
      let a = ["x", "y", "top", "bottom", "left", "right", "width", "height"],
        s = (t, e) => a.every((n) => t[n] === e[n]);
    },
    8527: (t, e) => {
      function n(t) {
        if (("number" == typeof t && (t = t.toString()), "string" != typeof t))
          throw Error("Color should be defined as hex string");
        let e = t.slice().replace("#", "").split("");
        if (e.length < 3 || 5 === e.length || e.length > 8)
          throw Error("Invalid hex color: " + t);
        (3 === e.length || 4 === e.length) &&
          (e = Array.prototype.concat.apply(
            [],
            e.map(function (t) {
              return [t, t];
            })
          )),
          6 === e.length && e.push("F", "F");
        let n = parseInt(e.join(""), 16);
        return {
          r: (n >> 24) & 255,
          g: (n >> 16) & 255,
          b: (n >> 8) & 255,
          a: 255 & n,
          hex: "#" + e.slice(0, 6).join(""),
        };
      }
      (e.getOptions = function (t) {
        t || (t = {}), t.color || (t.color = {});
        let e =
            void 0 === t.margin || null === t.margin || t.margin < 0
              ? 4
              : t.margin,
          r = t.width && t.width >= 21 ? t.width : void 0,
          i = t.scale || 4;
        return {
          width: r,
          scale: r ? 4 : i,
          margin: e,
          color: {
            dark: n(t.color.dark || "#000000ff"),
            light: n(t.color.light || "#ffffffff"),
          },
          type: t.type,
          rendererOpts: t.rendererOpts || {},
        };
      }),
        (e.getScale = function (t, e) {
          return e.width && e.width >= t + 2 * e.margin
            ? e.width / (t + 2 * e.margin)
            : e.scale;
        }),
        (e.getImageWidth = function (t, n) {
          let r = e.getScale(t, n);
          return Math.floor((t + 2 * n.margin) * r);
        }),
        (e.qrToImageData = function (t, n, r) {
          let i = n.modules.size,
            o = n.modules.data,
            a = e.getScale(i, r),
            s = Math.floor((i + 2 * r.margin) * a),
            u = r.margin * a,
            c = [r.color.light, r.color.dark];
          for (let e = 0; e < s; e++)
            for (let n = 0; n < s; n++) {
              let l = (e * s + n) * 4,
                d = r.color.light;
              e >= u &&
                n >= u &&
                e < s - u &&
                n < s - u &&
                (d =
                  c[
                    +!!o[Math.floor((e - u) / a) * i + Math.floor((n - u) / a)]
                  ]),
                (t[l++] = d.r),
                (t[l++] = d.g),
                (t[l++] = d.b),
                (t[l] = d.a);
            }
        });
    },
    9894: (t, e, n) => {
      "use strict";
      function r(t) {
        return t;
      }
      n.d(e, { U: () => r });
    },
    10292: (t, e, n) => {
      "use strict";
      n.d(e, { _: () => i });
      var r = n(49509),
        i = (void 0 === r || r.env, "production");
    },
    15484: (t, e, n) => {
      "use strict";
      n.d(e, { b: () => r });
      var r = n(82661);
    },
    15580: (t, e, n) => {
      let r = n(43585),
        i = n(46087);
      function o(t) {
        (this.mode = r.KANJI), (this.data = t);
      }
      (o.getBitsLength = function (t) {
        return 13 * t;
      }),
        (o.prototype.getLength = function () {
          return this.data.length;
        }),
        (o.prototype.getBitsLength = function () {
          return o.getBitsLength(this.data.length);
        }),
        (o.prototype.write = function (t) {
          let e;
          for (e = 0; e < this.data.length; e++) {
            let n = i.toSJIS(this.data[e]);
            if (n >= 33088 && n <= 40956) n -= 33088;
            else if (n >= 57408 && n <= 60351) n -= 49472;
            else
              throw Error(
                "Invalid SJIS character: " +
                  this.data[e] +
                  "\nMake sure your charset is UTF-8"
              );
            (n = ((n >>> 8) & 255) * 192 + (255 & n)), t.put(n, 13);
          }
        }),
        (t.exports = o);
    },
    16862: (t, e, n) => {
      let r = n(94676),
        i = n(55908),
        o = n(46514),
        a = n(62013);
      function s(t, e, n, o, a) {
        let s = [].slice.call(arguments, 1),
          u = s.length,
          c = "function" == typeof s[u - 1];
        if (!c && !r()) throw Error("Callback required as last argument");
        if (c) {
          if (u < 2) throw Error("Too few arguments provided");
          2 === u
            ? ((a = n), (n = e), (e = o = void 0))
            : 3 === u &&
              (e.getContext && void 0 === a
                ? ((a = o), (o = void 0))
                : ((a = o), (o = n), (n = e), (e = void 0)));
        } else {
          if (u < 1) throw Error("Too few arguments provided");
          return (
            1 === u
              ? ((n = e), (e = o = void 0))
              : 2 !== u || e.getContext || ((o = n), (n = e), (e = void 0)),
            new Promise(function (r, a) {
              try {
                let a = i.create(n, o);
                r(t(a, e, o));
              } catch (t) {
                a(t);
              }
            })
          );
        }
        try {
          let r = i.create(n, o);
          a(null, t(r, e, o));
        } catch (t) {
          a(t);
        }
      }
      (e.create = i.create),
        (e.toCanvas = s.bind(null, o.render)),
        (e.toDataURL = s.bind(null, o.renderToDataURL)),
        (e.toString = s.bind(null, function (t, e, n) {
          return a.render(t, n);
        }));
    },
    22732: (t, e, n) => {
      "use strict";
      function r(t) {
        return { formatters: void 0, fees: void 0, serializers: void 0, ...t };
      }
      n.d(e, { x: () => r });
    },
    27302: (t, e, n) => {
      "use strict";
      var r,
        i,
        o,
        a,
        s,
        u,
        c,
        l,
        d,
        f = n(35883),
        h = n(81379),
        p = n(78519),
        m = n(42142),
        g = n(67622),
        v = n(40662);
      let y = (t) => "string" == typeof t;
      class A extends Error {
        cause;
        constructor(t, e) {
          super(t, e),
            e?.cause &&
              ((this.cause = e.cause),
              (this.message = `${this.message}
CAUSE: ${this.cause.message}`),
              "string" == typeof this.cause.stack &&
                (this.stack =
                  (this.stack ?? "") + "\nCAUSE: " + this.cause.stack));
        }
      }
      class w {
        promise;
        resolve;
        reject;
        constructor() {
          this.promise = new Promise((t, e) => {
            (this.resolve = t), (this.reject = e);
          });
        }
      }
      let b = (t) => new Promise((e) => setTimeout(e, t)),
        E = (t) => 6e4 * t,
        C = (t) => 1e3 * t,
        x = (t) => t / 1e3;
      class S extends A {
        constructor(t, e) {
          super(`InvariantError: ${t}`, e);
        }
      }
      function I(t, e, n) {
        if (!t) throw new S(e, { cause: n });
      }
      !(function (t) {
        (t.AUTHENTICATED = "AUTHENTICATED"),
          (t.NOT_AUTHENTICATED = "NOT_AUTHENTICATED");
      })(r || (r = {})),
        (function (t) {
          (t.sessionInit = "sessionInit"),
            (t.sessionGetCurrent = "sessionGetCurrent"),
            (t.sessionClear = "sessionClear"),
            (t.ethereumJsonRpcRequest = "ethereumJsonRpcRequest"),
            (t.ethereumJsonRpcRequiresApproval =
              "ethereumJsonRpcRequiresApproval");
        })(i || (i = {})),
        (function (t) {
          (t.sessionChanged = "sessionChanged"),
            (t.ethereumNetworkChanged = "ethereumNetworkChanged"),
            (t.modalOpen = "modalOpen"),
            (t.modalClose = "modalClose"),
            (t.modalUpdate = "modalUpdate");
        })(o || (o = {})),
        (function (t) {
          (t.authStart = "authStart"), (t.rpcRequest = "rpcRequest");
        })(a || (a = {}));
      class P {
        static setExecutorWindow = (t) => {
          window.____fa_wrapper = {
            window: t,
            origin: window.____fa_wrapper?.origin,
          };
        };
        static getExecutorWindow = () => {
          if (!window.____fa_wrapper?.window)
            throw Error(
              "You must call `connect` to start up the sdk-web-elements"
            );
          return window.____fa_wrapper.window;
        };
        static setExecutorOrigin = (t) => {
          let e = window.____fa_wrapper;
          if (e) {
            e.origin = t;
            return;
          }
          window.____fa_wrapper = {
            origin: t,
            window: window.____fa_wrapper?.window,
          };
        };
        static getExecutorOrigin = () => {
          if (!window.____fa_wrapper?.origin)
            throw Error(
              "You must call `connect` to start up the sdk-web-elements"
            );
          return window.____fa_wrapper.origin;
        };
      }
      let T = null,
        k = async () => {
          T = await n
            .e(1072)
            .then(n.bind(n, 31072))
            .then(function (t) {
              return t.i;
            });
        },
        M = () => (I(T, "You need to init post robot first"), T),
        B = E(1),
        R = async (t, e) => {
          if ("undefined" == typeof window)
            throw Error("Can't proxy in a non browser environment");
          let n = "data" in t ? t.data : void 0;
          return (
            await M().send(P.getExecutorWindow(), t.type, n, {
              timeout: e?.timeout ?? B,
            })
          ).data;
        },
        O = new Map(),
        D = (t, e) => {
          if ("undefined" == typeof window)
            throw Error("Can't subscribe in a non browser environment");
          if (O.has(t)) O.get(t)?.callbacks.push(e);
          else {
            let n = M().on(
              t,
              { window: P.getExecutorWindow() },
              (e) => (
                O.get(t)?.callbacks.forEach((t) => t(e.data)), Promise.resolve()
              )
            );
            O.set(t, { listener: n, callbacks: [e] });
          }
          return () => {
            let n = O.get(t);
            if (!n) return;
            let r = n.callbacks.filter((t) => t !== e);
            0 === r.length
              ? (n.listener.cancel(), O.delete(t))
              : (n.callbacks = r);
          };
        },
        L = () => P.getExecutorOrigin() + "/injected/master";
      class N {
        unsubscribe;
        autoHeight = !1;
        constructor(t, e) {
          let n = D(o.modalOpen, ({ height: n }) => {
              document.body.style.setProperty(
                "overflow",
                "hidden",
                "important"
              ),
                document.body.style.setProperty(
                  "padding-right",
                  "15px",
                  "important"
                ),
                t.style.setProperty("display", "flex"),
                this.autoHeight &&
                  e.style.setProperty("height", n.toString() + "px");
            }),
            r = D(o.modalClose, () => {
              document.body.style.removeProperty("overflow"),
                document.body.style.removeProperty("padding-right"),
                t.style.setProperty("display", "none");
            }),
            i = D(o.modalUpdate, ({ height: t }) => {
              this.autoHeight &&
                e.style.setProperty("height", t.toString() + "px");
            });
          this.unsubscribe = () => {
            n(), r(), i();
          };
        }
        disconnect() {
          this.unsubscribe();
        }
      }
      let _ = "family-accounts-master-iframe",
        U = null,
        j = ({ fullscreen: t } = {}) => {
          if (t) {
            let t = document.createElement("div");
            (t.style.display = "none"),
              (t.style.position = "fixed"),
              (t.style.inset = "0"),
              (t.style.zIndex = "2147483647");
            let e = document.createElement("iframe");
            return (
              (e.style.all = "initial"),
              (e.style.border = "0"),
              (e.style.margin = "0"),
              (e.style.padding = "0"),
              (e.style.position = "absolute"),
              (e.style.top = "0"),
              (e.style.left = "0"),
              (e.style.width = "100vw"),
              (e.style.height = "100vh"),
              (e.style.borderRadius = "0"),
              (e.id = _),
              (e.src = L()),
              t.appendChild(e),
              { container: t, iframe: e }
            );
          }
          {
            let t = document.createElement("div");
            (t.style.display = "none"),
              (t.style.alignItems = "center"),
              (t.style.justifyContent = "center"),
              (t.style.position = "fixed"),
              (t.style.top = "0"),
              (t.style.left = "0"),
              (t.style.width = "100vw"),
              (t.style.height = "100vh"),
              (t.style.zIndex = "2147483647");
            let e = document.createElement("div");
            (e.style.position = "absolute"),
              (e.style.inset = "0"),
              (e.style.backgroundColor = "rgba(0,0,0,0.5)"),
              (e.style.zIndex = "-1");
            let n = document.createElement("iframe");
            return (
              (n.style.borderRadius = "10px"),
              (n.style.boxShadow = "0 0 10px 0 rgba(0,0,0,0.5)"),
              (n.id = _),
              (n.src = L()),
              t.appendChild(e),
              t.appendChild(n),
              { container: t, iframe: n }
            );
          }
        },
        F = ({ environment: t }) =>
          V()
            ? null
            : new Promise((e, n) => {
                let r = !1,
                  i = setTimeout(() => {
                    (r = !0),
                      n(
                        `The sdk-web-elements failed to connect within ${x(
                          2e4
                        )} seconds, please contact support.`
                      );
                  }, 2e4),
                  o = t.webElementsAppUrl;
                P.setExecutorOrigin(o);
                let { container: a, iframe: s } = j({ fullscreen: !0 });
                (s.onload = () => {
                  r ||
                    ((r = !0),
                    clearTimeout(i),
                    P.setExecutorWindow(s.contentWindow),
                    (U = new N(a, s)),
                    e());
                }),
                  k().then(() => {
                    document.body.appendChild(a);
                  });
              }),
        V = () => !!document.getElementById(_) && !!U,
        Q = () => {
          if (!V()) return;
          let t = document.getElementById(_);
          I(t, "The connector is not defined"),
            I(U, "The modal controller is not defined"),
            U.disconnect(),
            t.remove();
        },
        H = "family_accounts__device_id",
        z = () => localStorage.getItem(H),
        K = (t) => localStorage.setItem(H, t),
        J = "family_accounts__session_key",
        W = () => localStorage.getItem(J),
        q = (t) => localStorage.setItem(J, t),
        G = () => localStorage.removeItem(J),
        Y = { name: "production", webElementsAppUrl: "https://app.family.co" },
        X = E(1),
        Z = (t, e) => ({
          left: window.screenX + (window.outerWidth - t) / 2,
          top: window.screenY + (window.outerHeight - e) / 2,
        }),
        $ = (t) => {
          switch (t) {
            case s.MEDIUM:
              return { width: 444, height: 586 };
            case s.INHERITED:
              return { width: window.outerWidth, height: window.outerHeight };
          }
        };
      !(function (t) {
        (t.MEDIUM = "MEDIUM"), (t.INHERITED = "INHERITED");
      })(s || (s = {}));
      let tt = (t, e, n = s.MEDIUM) => {
          let { width: r, height: i } = $(n),
            { top: o, left: a } = Z(r, i),
            u = `width=${r},height=${i},left=${a},top=${o},menubar=no,toolbar=no,location=no,status=no`;
          return window.open(t, e, u);
        },
        te = async (t, e, n) => {
          let r = "data" in e ? e.data : void 0;
          return (await M().send(t, e.type, r, { timeout: n?.timeout ?? X }))
            .data;
        },
        tn = [];
      !(function (t) {
        (t[(t.DISCONNECTED = 0)] = "DISCONNECTED"),
          (t[(t.CONNECTING = 1)] = "CONNECTING"),
          (t[(t.CONNECTED = 2)] = "CONNECTED");
      })(u || (u = {}));
      let tr = u.DISCONNECTED,
        ti = () => {
          if (tr !== u.CONNECTED)
            throw Error(
              "Family Accounts is not connected. Make sure to call FamilyAccountsSdk.connect() first."
            );
        };
      !(function (t) {
        (t.SUCCESS = "SUCCESS"),
          (t.USER_CANCELLED = "USER_CANCELLED"),
          (t.BROWSER_BLOCKED = "BROWSER_BLOCKED");
      })(c || (c = {}));
      let to = {
          async connect(t = { environment: Y }) {
            if (tr === u.CONNECTED)
              throw Error(
                "Family Accounts is already connected. Do not call FamilyAccountsSdk.connect() more than once."
              );
            if (tr === u.CONNECTING)
              throw Error(
                "Family Accounts is already connecting. Do not call FamilyAccountsSdk.connect() more than once."
              );
            (tr = u.CONNECTING),
              await F(t),
              await this.session.init(),
              (tr = u.CONNECTED),
              tn.forEach((t) => t(!0));
          },
          isConnected: () => tr === u.CONNECTED,
          isConnecting: () => tr === u.CONNECTING,
          async disconnect() {
            if (tr !== u.CONNECTED)
              throw Error("Family accounts is not connected");
            return (
              (await this.session.getCurrent()).status === r.AUTHENTICATED &&
                (await this.session.clear()),
              Q(),
              (tr = u.DISCONNECTED),
              tn.forEach((t) => t(!1)),
              Promise.resolve()
            );
          },
          onConnectionChange: (t) => (
            tn.push(t),
            () => {
              tn = tn.filter((e) => e !== t);
            }
          ),
          session: {
            create: async () => {
              ti();
              let t = tt(
                `${P.getExecutorOrigin()}/popup/auth`,
                "FamilyAccountsAuthentication"
              );
              if (!t) return { status: c.BROWSER_BLOCKED };
              try {
                let e = await te(t, { type: a.authStart }, { timeout: E(10) });
                return (
                  q(e.clientSessionKey),
                  K(e.deviceId),
                  {
                    status: c.SUCCESS,
                    deviceId: e.deviceId,
                    clientSessionKey: e.clientSessionKey,
                    idToken: e.idToken,
                    wallet: { address: e.wallet.address },
                  }
                );
              } catch {
                return { status: c.USER_CANCELLED };
              }
            },
            init: () => {
              let t = z(),
                e = W();
              return R({
                type: i.sessionInit,
                data: { deviceId: t, clientSessionKey: e },
              });
            },
            getCurrent: () => (ti(), R({ type: i.sessionGetCurrent })),
            onChange: (t) => (ti(), D(o.sessionChanged, t)),
            clear: () => (ti(), G(), R({ type: i.sessionClear })),
          },
          ethereum: {
            onNetworkChange: (t) => (ti(), D(o.ethereumNetworkChanged, t)),
          },
        },
        ta = () =>
          "IntersectionObserverEntry" in window &&
          "isVisible" in IntersectionObserverEntry.prototype,
        ts = [
          "personal_sign",
          "eth_sendTransaction",
          "eth_signTypedData_v4",
          "wallet_addEthereumChain",
          "family_switchAccounts",
        ];
      class tu extends Error {
        code;
        message;
        constructor(t, e) {
          super(e), (this.code = t), (this.message = e);
        }
        static userRejectedRequest(t) {
          return new tu(4001, t);
        }
        static unauthorized(t) {
          return new tu(4100, t);
        }
      }
      class tc {
        args;
        constructor(t) {
          this.args = t;
        }
        async handle() {
          if ("eth_requestAccounts" === this.args.method)
            return this.handleRequestAccounts();
          throw new S("Unsupported method", void 0);
        }
        async handleRequestAccounts() {
          try {
            let t = await to.session.getCurrent();
            if (t.status === r.AUTHENTICATED) return [t.wallet.address];
            let e = await to.session.create();
            switch (e.status) {
              case c.SUCCESS:
                return [e.wallet.address];
              case c.BROWSER_BLOCKED:
                throw tu.userRejectedRequest(
                  "Browser blocked Family Accounts authentication popup"
                );
              case c.USER_CANCELLED:
                throw tu.userRejectedRequest(
                  "User cancelled authentication request"
                );
            }
          } catch (t) {
            if (t instanceof Error && "code" in t) throw t;
            throw tu.userRejectedRequest("Unknown reason");
          }
        }
      }
      class tl {
        args;
        DEFAULT_RPC_CALL_TIMEOUT = C(10);
        DEFAULT_RPC_SIGN_TIMEOUT = E(10);
        constructor(t) {
          this.args = t;
        }
        async handle() {
          let t = ts.includes(this.args.method)
            ? this.DEFAULT_RPC_SIGN_TIMEOUT
            : this.DEFAULT_RPC_CALL_TIMEOUT;
          try {
            let e = await R(
              { type: i.ethereumJsonRpcRequest, data: this.args },
              { timeout: t }
            );
            return (
              I(void 0 !== e, "The JSON RPC result should not be undefined"), e
            );
          } catch (t) {
            if (t instanceof Error && "code" in t) throw t;
            throw tu.userRejectedRequest("Unknown reason");
          }
        }
      }
      class td {
        args;
        APPROVAL_REQUIRED_TIMEOUT = 300;
        constructor(t) {
          this.args = t;
        }
        handle() {
          let t = null;
          tf(this.args).then((e) => {
            t = e;
          });
          let e = new w();
          return (
            setTimeout(async () => {
              if (!1 === t)
                return void new tl(this.args)
                  .handle()
                  .then(e.resolve, e.reject);
              let n = tt(
                `${P.getExecutorOrigin()}/popup/rpc`,
                "FamilyAccountsRpc",
                s.INHERITED
              );
              if (!n)
                return void e.reject(tu.userRejectedRequest("Popup blocked"));
              let r = W(),
                i = z();
              if (!r || !i)
                return void e.reject(tu.unauthorized("User not authorized"));
              try {
                let t = await te(
                  n,
                  {
                    type: a.rpcRequest,
                    data: {
                      request: this.args,
                      clientSessionKey: r,
                      deviceId: i,
                    },
                  },
                  { timeout: E(10) }
                );
                e.resolve(t);
              } catch (t) {
                if (!(t instanceof Error))
                  throw new S(
                    `Invalid error type. Received ${typeof t}, expected instance of Error`
                  );
                if (t instanceof Error && "code" in t) return void e.reject(t);
                e.reject(
                  tu.userRejectedRequest("Popup was closed by the user")
                );
              }
            }, this.APPROVAL_REQUIRED_TIMEOUT),
            e.promise
          );
        }
      }
      let tf = async (t) => {
          try {
            return await R({
              type: i.ethereumJsonRpcRequiresApproval,
              data: t,
            });
          } catch (t) {
            if (t instanceof Error && "code" in t) throw t;
            throw tu.userRejectedRequest("Unknown reason");
          }
        },
        th = C(5);
      class tp extends Error {
        constructor() {
          super(
            "EIP1193 provider connection timeout. Make sure to call `FamilyAccountsSdk.connect()` before using the provider."
          );
        }
      }
      let tm = () => "@wagmi/core@2.16.5";
      var tg = function (t, e, n, r) {
        if ("a" === n && !r)
          throw TypeError("Private accessor was defined without a getter");
        if ("function" == typeof e ? t !== e || !r : !e.has(t))
          throw TypeError(
            "Cannot read private member from an object whose class did not declare it"
          );
        return "m" === n ? r : "a" === n ? r.call(t) : r ? r.value : e.get(t);
      };
      class tv extends Error {
        get docsBaseUrl() {
          return "https://wagmi.sh/core";
        }
        get version() {
          return tm();
        }
        constructor(t, e = {}) {
          super(),
            l.add(this),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docsPath", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "metaMessages", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "WagmiCoreError",
            });
          let n =
              e.cause instanceof tv
                ? e.cause.details
                : e.cause?.message
                ? e.cause.message
                : e.details,
            r = (e.cause instanceof tv && e.cause.docsPath) || e.docsPath;
          (this.message = [
            t || "An error occurred.",
            "",
            ...(e.metaMessages ? [...e.metaMessages, ""] : []),
            ...(r
              ? [
                  `Docs: ${this.docsBaseUrl}${r}.html${
                    e.docsSlug ? `#${e.docsSlug}` : ""
                  }`,
                ]
              : []),
            ...(n ? [`Details: ${n}`] : []),
            `Version: ${this.version}`,
          ].join("\n")),
            e.cause && (this.cause = e.cause),
            (this.details = n),
            (this.docsPath = r),
            (this.metaMessages = e.metaMessages),
            (this.shortMessage = t);
        }
        walk(t) {
          return tg(this, l, "m", d).call(this, this, t);
        }
      }
      (l = new WeakSet()),
        (d = function t(e, n) {
          return n?.(e)
            ? e
            : e.cause
            ? tg(this, l, "m", t).call(this, e.cause, n)
            : e;
        });
      class ty extends tv {
        constructor() {
          super("Chain not configured."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ChainNotConfiguredError",
            });
        }
      }
      class tA extends tv {
        constructor() {
          super("Provider not found."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ProviderNotFoundError",
            });
        }
      }
      function tw(t = {}) {
        let e,
          n,
          r,
          i,
          { shimDisconnect: o = !0, unstable_shimAsyncInject: a } = t;
        function s() {
          let e = t.target;
          if ("function" == typeof e) {
            let t = e();
            if (t) return t;
          }
          return "object" == typeof e
            ? e
            : "string" == typeof e
            ? {
                ...(tb[e] ?? {
                  id: e,
                  name: `${e[0].toUpperCase()}${e.slice(1)}`,
                  provider: `is${e[0].toUpperCase()}${e.slice(1)}`,
                }),
              }
            : {
                id: "injected",
                name: "Injected",
                provider: (t) => t?.ethereum,
              };
        }
        return (u) => ({
          get icon() {
            return s().icon;
          },
          get id() {
            return s().id;
          },
          get name() {
            return s().name;
          },
          get supportsSimulation() {
            return !0;
          },
          type: tw.type,
          async setup() {
            let n = await this.getProvider();
            n?.on &&
              t.target &&
              (r || ((r = this.onConnect.bind(this)), n.on("connect", r)),
              e ||
                ((e = this.onAccountsChanged.bind(this)),
                n.on("accountsChanged", e)));
          },
          async connect({ chainId: a, isReconnecting: s } = {}) {
            let c = await this.getProvider();
            if (!c) throw new tA();
            let l = [];
            if (s) l = await this.getAccounts().catch(() => []);
            else if (o)
              try {
                let t = await c.request({
                  method: "wallet_requestPermissions",
                  params: [{ eth_accounts: {} }],
                });
                (l = t[0]?.caveats?.[0]?.value?.map((t) => (0, f.b)(t)))
                  .length > 0 && (l = await this.getAccounts());
              } catch (t) {
                if (t.code === h.vx.code) throw new h.vx(t);
                if (t.code === h.qZ.code) throw t;
              }
            try {
              l?.length ||
                s ||
                (l = (await c.request({ method: "eth_requestAccounts" })).map(
                  (t) => (0, f.b)(t)
                )),
                r && (c.removeListener("connect", r), (r = void 0)),
                e ||
                  ((e = this.onAccountsChanged.bind(this)),
                  c.on("accountsChanged", e)),
                n ||
                  ((n = this.onChainChanged.bind(this)),
                  c.on("chainChanged", n)),
                i ||
                  ((i = this.onDisconnect.bind(this)), c.on("disconnect", i));
              let d = await this.getChainId();
              if (a && d !== a) {
                let t = await this.switchChain({ chainId: a }).catch((t) => {
                  if (t.code === h.vx.code) throw t;
                  return { id: d };
                });
                d = t?.id ?? d;
              }
              return (
                o && (await u.storage?.removeItem(`${this.id}.disconnected`)),
                t.target ||
                  (await u.storage?.setItem("injected.connected", !0)),
                { accounts: l, chainId: d }
              );
            } catch (t) {
              if (t.code === h.vx.code) throw new h.vx(t);
              if (t.code === h.qZ.code) throw new h.qZ(t);
              throw t;
            }
          },
          async disconnect() {
            let e = await this.getProvider();
            if (!e) throw new tA();
            n && (e.removeListener("chainChanged", n), (n = void 0)),
              i && (e.removeListener("disconnect", i), (i = void 0)),
              r || ((r = this.onConnect.bind(this)), e.on("connect", r));
            try {
              await (0, p.w)(
                () =>
                  e.request({
                    method: "wallet_revokePermissions",
                    params: [{ eth_accounts: {} }],
                  }),
                { timeout: 100 }
              );
            } catch {}
            o && (await u.storage?.setItem(`${this.id}.disconnected`, !0)),
              t.target || (await u.storage?.removeItem("injected.connected"));
          },
          async getAccounts() {
            let t = await this.getProvider();
            if (!t) throw new tA();
            return (await t.request({ method: "eth_accounts" })).map((t) =>
              (0, f.b)(t)
            );
          },
          async getChainId() {
            let t = await this.getProvider();
            if (!t) throw new tA();
            return Number(await t.request({ method: "eth_chainId" }));
          },
          async getProvider() {
            let t;
            if ("undefined" == typeof window) return;
            let e = s();
            return (
              (t =
                "function" == typeof e.provider
                  ? e.provider(window)
                  : "string" == typeof e.provider
                  ? tE(window, e.provider)
                  : e.provider) &&
                !t.removeListener &&
                ("off" in t && "function" == typeof t.off
                  ? (t.removeListener = t.off)
                  : (t.removeListener = () => {})),
              t
            );
          },
          async isAuthorized() {
            try {
              if (
                (o && (await u.storage?.getItem(`${this.id}.disconnected`))) ||
                (!t.target && !(await u.storage?.getItem("injected.connected")))
              )
                return !1;
              if (!(await this.getProvider())) {
                if (void 0 !== a && !1 !== a) {
                  let t = async () => (
                      "undefined" != typeof window &&
                        window.removeEventListener("ethereum#initialized", t),
                      !!(await this.getProvider())
                    ),
                    e = "number" == typeof a ? a : 1e3;
                  if (
                    await Promise.race([
                      ...("undefined" != typeof window
                        ? [
                            new Promise((e) =>
                              window.addEventListener(
                                "ethereum#initialized",
                                () => e(t()),
                                { once: !0 }
                              )
                            ),
                          ]
                        : []),
                      new Promise((n) => setTimeout(() => n(t()), e)),
                    ])
                  )
                    return !0;
                }
                throw new tA();
              }
              return !!(await (0, m.b)(() => this.getAccounts())).length;
            } catch {
              return !1;
            }
          },
          async switchChain({ addEthereumChainParameter: t, chainId: e }) {
            let n = await this.getProvider();
            if (!n) throw new tA();
            let r = u.chains.find((t) => t.id === e);
            if (!r) throw new h.ch(new ty());
            let i = new Promise((t) => {
              let n = (r) => {
                "chainId" in r &&
                  r.chainId === e &&
                  (u.emitter.off("change", n), t());
              };
              u.emitter.on("change", n);
            });
            try {
              return (
                await Promise.all([
                  n
                    .request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, g.cK)(e) }],
                    })
                    .then(async () => {
                      (await this.getChainId()) === e &&
                        u.emitter.emit("change", { chainId: e });
                    }),
                  i,
                ]),
                r
              );
            } catch (o) {
              if (4902 === o.code || o?.data?.originalError?.code === 4902)
                try {
                  let o,
                    a,
                    { default: s, ...c } = r.blockExplorers ?? {};
                  t?.blockExplorerUrls
                    ? (o = t.blockExplorerUrls)
                    : s && (o = [s.url, ...Object.values(c).map((t) => t.url)]),
                    (a = t?.rpcUrls?.length
                      ? t.rpcUrls
                      : [r.rpcUrls.default?.http[0] ?? ""]);
                  let l = {
                    blockExplorerUrls: o,
                    chainId: (0, g.cK)(e),
                    chainName: t?.chainName ?? r.name,
                    iconUrls: t?.iconUrls,
                    nativeCurrency: t?.nativeCurrency ?? r.nativeCurrency,
                    rpcUrls: a,
                  };
                  return (
                    await Promise.all([
                      n
                        .request({
                          method: "wallet_addEthereumChain",
                          params: [l],
                        })
                        .then(async () => {
                          if ((await this.getChainId()) === e)
                            u.emitter.emit("change", { chainId: e });
                          else
                            throw new h.vx(
                              Error(
                                "User rejected switch after adding network."
                              )
                            );
                        }),
                      i,
                    ]),
                    r
                  );
                } catch (t) {
                  throw new h.vx(t);
                }
              if (o.code === h.vx.code) throw new h.vx(o);
              throw new h.ch(o);
            }
          },
          async onAccountsChanged(t) {
            if (0 === t.length) this.onDisconnect();
            else if (u.emitter.listenerCount("connect")) {
              let t = (await this.getChainId()).toString();
              this.onConnect({ chainId: t }),
                o && (await u.storage?.removeItem(`${this.id}.disconnected`));
            } else
              u.emitter.emit("change", { accounts: t.map((t) => (0, f.b)(t)) });
          },
          onChainChanged(t) {
            let e = Number(t);
            u.emitter.emit("change", { chainId: e });
          },
          async onConnect(t) {
            let o = await this.getAccounts();
            if (0 === o.length) return;
            let a = Number(t.chainId);
            u.emitter.emit("connect", { accounts: o, chainId: a });
            let s = await this.getProvider();
            s &&
              (r && (s.removeListener("connect", r), (r = void 0)),
              e ||
                ((e = this.onAccountsChanged.bind(this)),
                s.on("accountsChanged", e)),
              n ||
                ((n = this.onChainChanged.bind(this)), s.on("chainChanged", n)),
              i || ((i = this.onDisconnect.bind(this)), s.on("disconnect", i)));
          },
          async onDisconnect(t) {
            let e = await this.getProvider();
            (t && 1013 === t.code && e && (await this.getAccounts()).length) ||
              (u.emitter.emit("disconnect"),
              e &&
                (n && (e.removeListener("chainChanged", n), (n = void 0)),
                i && (e.removeListener("disconnect", i), (i = void 0)),
                r || ((r = this.onConnect.bind(this)), e.on("connect", r))));
          },
        });
      }
      tw.type = "injected";
      let tb = {
        coinbaseWallet: {
          id: "coinbaseWallet",
          name: "Coinbase Wallet",
          provider: (t) =>
            t?.coinbaseWalletExtension
              ? t.coinbaseWalletExtension
              : tE(t, "isCoinbaseWallet"),
        },
        metaMask: {
          id: "metaMask",
          name: "MetaMask",
          provider: (t) =>
            tE(t, (t) => {
              if (!t.isMetaMask || (t.isBraveWallet && !t._events && !t._state))
                return !1;
              for (let e of [
                "isApexWallet",
                "isAvalanche",
                "isBitKeep",
                "isBlockWallet",
                "isKuCoinWallet",
                "isMathWallet",
                "isOkxWallet",
                "isOKExWallet",
                "isOneInchIOSWallet",
                "isOneInchAndroidWallet",
                "isOpera",
                "isPhantom",
                "isPortal",
                "isRabby",
                "isTokenPocket",
                "isTokenary",
                "isUniswapWallet",
                "isZerion",
              ])
                if (t[e]) return !1;
              return !0;
            }),
        },
        phantom: {
          id: "phantom",
          name: "Phantom",
          provider: (t) =>
            t?.phantom?.ethereum ? t.phantom?.ethereum : tE(t, "isPhantom"),
        },
      };
      function tE(t, e) {
        function n(t) {
          return "function" == typeof e ? e(t) : "string" != typeof e || t[e];
        }
        let r = t.ethereum;
        return r?.providers
          ? r.providers.find((t) => n(t))
          : r && n(r)
          ? r
          : void 0;
      }
      var tC = ((t) => ((t.EMAIL = "EMAIL"), (t.PHONE = "PHONE"), t))(tC || {});
    },
    29343: (t, e) => {
      e.isValid = function (t) {
        return !isNaN(t) && t >= 1 && t <= 40;
      };
    },
    29590: (t, e, n) => {
      "use strict";
      n.d(e, { eO: () => h, Ay: () => A, qX: () => p, KK: () => y });
      let r = (1 / 60) * 1e3,
        i =
          "undefined" != typeof performance
            ? () => performance.now()
            : () => Date.now(),
        o =
          "undefined" != typeof window
            ? (t) => window.requestAnimationFrame(t)
            : (t) => setTimeout(() => t(i()), r),
        a = !0,
        s = !1,
        u = !1,
        c = { delta: 0, timestamp: 0 },
        l = ["read", "update", "preRender", "render", "postRender"],
        d = l.reduce(
          (t, e) => (
            (t[e] = (function (t) {
              let e = [],
                n = [],
                r = 0,
                i = !1,
                o = !1,
                a = new WeakSet(),
                s = {
                  schedule: (t, o = !1, s = !1) => {
                    let u = s && i,
                      c = u ? e : n;
                    return (
                      o && a.add(t),
                      -1 === c.indexOf(t) &&
                        (c.push(t), u && i && (r = e.length)),
                      t
                    );
                  },
                  cancel: (t) => {
                    let e = n.indexOf(t);
                    -1 !== e && n.splice(e, 1), a.delete(t);
                  },
                  process: (u) => {
                    if (i) {
                      o = !0;
                      return;
                    }
                    if (
                      ((i = !0),
                      ([e, n] = [n, e]),
                      (n.length = 0),
                      (r = e.length))
                    )
                      for (let n = 0; n < r; n++) {
                        let r = e[n];
                        r(u), a.has(r) && (s.schedule(r), t());
                      }
                    (i = !1), o && ((o = !1), s.process(u));
                  },
                };
              return s;
            })(() => (s = !0))),
            t
          ),
          {}
        ),
        f = l.reduce((t, e) => {
          let n = d[e];
          return (
            (t[e] = (t, e = !1, r = !1) => (s || v(), n.schedule(t, e, r))), t
          );
        }, {}),
        h = l.reduce((t, e) => ((t[e] = d[e].cancel), t), {}),
        p = l.reduce((t, e) => ((t[e] = () => d[e].process(c)), t), {}),
        m = (t) => d[t].process(c),
        g = (t) => {
          (s = !1),
            (c.delta = a ? r : Math.max(Math.min(t - c.timestamp, 40), 1)),
            (c.timestamp = t),
            (u = !0),
            l.forEach(m),
            (u = !1),
            s && ((a = !1), o(g));
        },
        v = () => {
          (s = !0), (a = !0), u || o(g);
        },
        y = () => c,
        A = f;
    },
    30294: (t, e) => {
      "use strict";
      var n = "function" == typeof Symbol && Symbol.for,
        r = n ? Symbol.for("react.element") : 60103,
        i = n ? Symbol.for("react.portal") : 60106,
        o = n ? Symbol.for("react.fragment") : 60107,
        a = n ? Symbol.for("react.strict_mode") : 60108,
        s = n ? Symbol.for("react.profiler") : 60114,
        u = n ? Symbol.for("react.provider") : 60109,
        c = n ? Symbol.for("react.context") : 60110,
        l = n ? Symbol.for("react.async_mode") : 60111,
        d = n ? Symbol.for("react.concurrent_mode") : 60111,
        f = n ? Symbol.for("react.forward_ref") : 60112,
        h = n ? Symbol.for("react.suspense") : 60113,
        p = n ? Symbol.for("react.suspense_list") : 60120,
        m = n ? Symbol.for("react.memo") : 60115,
        g = n ? Symbol.for("react.lazy") : 60116,
        v = n ? Symbol.for("react.block") : 60121,
        y = n ? Symbol.for("react.fundamental") : 60117,
        A = n ? Symbol.for("react.responder") : 60118,
        w = n ? Symbol.for("react.scope") : 60119;
      function b(t) {
        if ("object" == typeof t && null !== t) {
          var e = t.$$typeof;
          switch (e) {
            case r:
              switch ((t = t.type)) {
                case l:
                case d:
                case o:
                case s:
                case a:
                case h:
                  return t;
                default:
                  switch ((t = t && t.$$typeof)) {
                    case c:
                    case f:
                    case g:
                    case m:
                    case u:
                      return t;
                    default:
                      return e;
                  }
              }
            case i:
              return e;
          }
        }
      }
      function E(t) {
        return b(t) === d;
      }
      (e.AsyncMode = l),
        (e.ConcurrentMode = d),
        (e.ContextConsumer = c),
        (e.ContextProvider = u),
        (e.Element = r),
        (e.ForwardRef = f),
        (e.Fragment = o),
        (e.Lazy = g),
        (e.Memo = m),
        (e.Portal = i),
        (e.Profiler = s),
        (e.StrictMode = a),
        (e.Suspense = h),
        (e.isAsyncMode = function (t) {
          return E(t) || b(t) === l;
        }),
        (e.isConcurrentMode = E),
        (e.isContextConsumer = function (t) {
          return b(t) === c;
        }),
        (e.isContextProvider = function (t) {
          return b(t) === u;
        }),
        (e.isElement = function (t) {
          return "object" == typeof t && null !== t && t.$$typeof === r;
        }),
        (e.isForwardRef = function (t) {
          return b(t) === f;
        }),
        (e.isFragment = function (t) {
          return b(t) === o;
        }),
        (e.isLazy = function (t) {
          return b(t) === g;
        }),
        (e.isMemo = function (t) {
          return b(t) === m;
        }),
        (e.isPortal = function (t) {
          return b(t) === i;
        }),
        (e.isProfiler = function (t) {
          return b(t) === s;
        }),
        (e.isStrictMode = function (t) {
          return b(t) === a;
        }),
        (e.isSuspense = function (t) {
          return b(t) === h;
        }),
        (e.isValidElementType = function (t) {
          return (
            "string" == typeof t ||
            "function" == typeof t ||
            t === o ||
            t === d ||
            t === s ||
            t === a ||
            t === h ||
            t === p ||
            ("object" == typeof t &&
              null !== t &&
              (t.$$typeof === g ||
                t.$$typeof === m ||
                t.$$typeof === u ||
                t.$$typeof === c ||
                t.$$typeof === f ||
                t.$$typeof === y ||
                t.$$typeof === A ||
                t.$$typeof === w ||
                t.$$typeof === v))
          );
        }),
        (e.typeOf = b);
    },
    32160: (t, e, n) => {
      "use strict";
      n.d(e, { k: () => u });
      var r = n(79731),
        i = n(80844),
        o = n(67622),
        a = n(81777),
        s = n(70872);
      function u(t) {
        let e = new Uint8Array(32).fill(0);
        if (!t) return (0, o.My)(e);
        let n = t.split(".");
        for (let t = n.length - 1; t >= 0; t -= 1) {
          let o = (0, s.q)(n[t]),
            u = o ? (0, i.ZJ)(o) : (0, a.S)((0, i.Af)(n[t]), "bytes");
          e = (0, a.S)((0, r.xW)([e, u]), "bytes");
        }
        return (0, o.My)(e);
      }
    },
    34122: (t) => {
      function e() {
        (this.buffer = []), (this.length = 0);
      }
      (e.prototype = {
        get: function (t) {
          let e = Math.floor(t / 8);
          return ((this.buffer[e] >>> (7 - (t % 8))) & 1) == 1;
        },
        put: function (t, e) {
          for (let n = 0; n < e; n++)
            this.putBit(((t >>> (e - n - 1)) & 1) == 1);
        },
        getLengthInBits: function () {
          return this.length;
        },
        putBit: function (t) {
          let e = Math.floor(this.length / 8);
          this.buffer.length <= e && this.buffer.push(0),
            t && (this.buffer[e] |= 128 >>> this.length % 8),
            this.length++;
        },
      }),
        (t.exports = e);
    },
    36241: (t, e, n) => {
      "use strict";
      n.d(e, { L: () => d });
      var r = n(90557),
        i = n(7441);
      class o extends i.C {
        constructor() {
          super(
            "No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.",
            { docsPath: "/docs/clients/intro", name: "UrlRequiredError" }
          );
        }
      }
      var a = n(85569),
        s = n(78519),
        u = n(79183);
      let c = {
        current: 0,
        take() {
          return this.current++;
        },
        reset() {
          this.current = 0;
        },
      };
      var l = n(54315);
      function d(t, e = {}) {
        let {
          batch: n,
          fetchOptions: i,
          key: f = "http",
          methods: h,
          name: p = "HTTP JSON-RPC",
          onFetchRequest: m,
          onFetchResponse: g,
          retryDelay: v,
          raw: y,
        } = e;
        return ({ chain: d, retryCount: A, timeout: w }) => {
          let { batchSize: b = 1e3, wait: E = 0 } =
              "object" == typeof n ? n : {},
            C = e.retryCount ?? A,
            x = w ?? e.timeout ?? 1e4,
            S = t || d?.rpcUrls.default.http[0];
          if (!S) throw new o();
          let I = (function (t, e = {}) {
            return {
              async request(n) {
                let {
                    body: i,
                    onRequest: o = e.onRequest,
                    onResponse: a = e.onResponse,
                    timeout: l = e.timeout ?? 1e4,
                  } = n,
                  d = { ...(e.fetchOptions ?? {}), ...(n.fetchOptions ?? {}) },
                  { headers: f, method: h, signal: p } = d;
                try {
                  let e,
                    n = await (0, s.w)(
                      async ({ signal: e }) => {
                        let n = {
                            ...d,
                            body: Array.isArray(i)
                              ? (0, u.A)(
                                  i.map((t) => ({
                                    jsonrpc: "2.0",
                                    id: t.id ?? c.take(),
                                    ...t,
                                  }))
                                )
                              : (0, u.A)({
                                  jsonrpc: "2.0",
                                  id: i.id ?? c.take(),
                                  ...i,
                                }),
                            headers: {
                              "Content-Type": "application/json",
                              ...f,
                            },
                            method: h || "POST",
                            signal: p || (l > 0 ? e : null),
                          },
                          r = new Request(t, n),
                          a = (await o?.(r, n)) ?? { ...n, url: t };
                        return await fetch(a.url ?? t, a);
                      },
                      {
                        errorInstance: new r.MU({ body: i, url: t }),
                        timeout: l,
                        signal: !0,
                      }
                    );
                  if (
                    (a && (await a(n)),
                    n.headers
                      .get("Content-Type")
                      ?.startsWith("application/json"))
                  )
                    e = await n.json();
                  else {
                    e = await n.text();
                    try {
                      e = JSON.parse(e || "{}");
                    } catch (t) {
                      if (n.ok) throw t;
                      e = { error: e };
                    }
                  }
                  if (!n.ok)
                    throw new r.Ci({
                      body: i,
                      details: (0, u.A)(e.error) || n.statusText,
                      headers: n.headers,
                      status: n.status,
                      url: t,
                    });
                  return e;
                } catch (e) {
                  if (e instanceof r.Ci || e instanceof r.MU) throw e;
                  throw new r.Ci({ body: i, cause: e, url: t });
                }
              },
            };
          })(S, { fetchOptions: i, onRequest: m, onResponse: g, timeout: x });
          return (0, l.o)(
            {
              key: f,
              methods: h,
              name: p,
              async request({ method: t, params: e }) {
                let i = { method: t, params: e },
                  { schedule: o } = (0, a.u)({
                    id: S,
                    wait: E,
                    shouldSplitBatch: (t) => t.length > b,
                    fn: (t) => I.request({ body: t }),
                    sort: (t, e) => t.id - e.id,
                  }),
                  s = async (t) => (n ? o(t) : [await I.request({ body: t })]),
                  [{ error: u, result: c }] = await s(i);
                if (y) return { error: u, result: c };
                if (u) throw new r.J8({ body: i, error: u, url: S });
                return c;
              },
              retryCount: C,
              retryDelay: v,
              timeout: x,
              type: "http",
            },
            { fetchOptions: i, url: S }
          );
        };
      }
    },
    36517: (t, e) => {
      e.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7,
      };
      let n = { N1: 3, N2: 3, N3: 40, N4: 10 };
      (e.isValid = function (t) {
        return null != t && "" !== t && !isNaN(t) && t >= 0 && t <= 7;
      }),
        (e.from = function (t) {
          return e.isValid(t) ? parseInt(t, 10) : void 0;
        }),
        (e.getPenaltyN1 = function (t) {
          let e = t.size,
            r = 0,
            i = 0,
            o = 0,
            a = null,
            s = null;
          for (let u = 0; u < e; u++) {
            (i = o = 0), (a = s = null);
            for (let c = 0; c < e; c++) {
              let e = t.get(u, c);
              e === a
                ? i++
                : (i >= 5 && (r += n.N1 + (i - 5)), (a = e), (i = 1)),
                (e = t.get(c, u)) === s
                  ? o++
                  : (o >= 5 && (r += n.N1 + (o - 5)), (s = e), (o = 1));
            }
            i >= 5 && (r += n.N1 + (i - 5)), o >= 5 && (r += n.N1 + (o - 5));
          }
          return r;
        }),
        (e.getPenaltyN2 = function (t) {
          let e = t.size,
            r = 0;
          for (let n = 0; n < e - 1; n++)
            for (let i = 0; i < e - 1; i++) {
              let e =
                t.get(n, i) +
                t.get(n, i + 1) +
                t.get(n + 1, i) +
                t.get(n + 1, i + 1);
              (4 === e || 0 === e) && r++;
            }
          return r * n.N2;
        }),
        (e.getPenaltyN3 = function (t) {
          let e = t.size,
            r = 0,
            i = 0,
            o = 0;
          for (let n = 0; n < e; n++) {
            i = o = 0;
            for (let a = 0; a < e; a++)
              (i = ((i << 1) & 2047) | t.get(n, a)),
                a >= 10 && (1488 === i || 93 === i) && r++,
                (o = ((o << 1) & 2047) | t.get(a, n)),
                a >= 10 && (1488 === o || 93 === o) && r++;
          }
          return r * n.N3;
        }),
        (e.getPenaltyN4 = function (t) {
          let e = 0,
            r = t.data.length;
          for (let n = 0; n < r; n++) e += t.data[n];
          return Math.abs(Math.ceil((100 * e) / r / 5) - 10) * n.N4;
        }),
        (e.applyMask = function (t, n) {
          let r = n.size;
          for (let i = 0; i < r; i++)
            for (let o = 0; o < r; o++)
              n.isReserved(o, i) ||
                n.xor(
                  o,
                  i,
                  (function (t, n, r) {
                    switch (t) {
                      case e.Patterns.PATTERN000:
                        return (n + r) % 2 == 0;
                      case e.Patterns.PATTERN001:
                        return n % 2 == 0;
                      case e.Patterns.PATTERN010:
                        return r % 3 == 0;
                      case e.Patterns.PATTERN011:
                        return (n + r) % 3 == 0;
                      case e.Patterns.PATTERN100:
                        return (Math.floor(n / 2) + Math.floor(r / 3)) % 2 == 0;
                      case e.Patterns.PATTERN101:
                        return ((n * r) % 2) + ((n * r) % 3) == 0;
                      case e.Patterns.PATTERN110:
                        return (((n * r) % 2) + ((n * r) % 3)) % 2 == 0;
                      case e.Patterns.PATTERN111:
                        return (((n * r) % 3) + ((n + r) % 2)) % 2 == 0;
                      default:
                        throw Error("bad maskPattern:" + t);
                    }
                  })(t, o, i)
                );
        }),
        (e.getBestMask = function (t, n) {
          let r = Object.keys(e.Patterns).length,
            i = 0,
            o = 1 / 0;
          for (let a = 0; a < r; a++) {
            n(a), e.applyMask(a, t);
            let r =
              e.getPenaltyN1(t) +
              e.getPenaltyN2(t) +
              e.getPenaltyN3(t) +
              e.getPenaltyN4(t);
            e.applyMask(a, t), r < o && ((o = r), (i = a));
          }
          return i;
        });
    },
    37200: (t, e, n) => {
      "use strict";
      n.d(e, { r: () => r });
      let r = (0, n(22732).x)({
        id: 1,
        name: "Ethereum",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: ["https://eth.merkle.io"] } },
        blockExplorers: {
          default: {
            name: "Etherscan",
            url: "https://etherscan.io",
            apiUrl: "https://api.etherscan.io/api",
          },
        },
        contracts: {
          ensRegistry: {
            address: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
          },
          ensUniversalResolver: {
            address: "0xce01f8eee7E479C928F8919abD53E553a36CeF67",
            blockCreated: 0x125db65,
          },
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 0xdb04c1,
          },
        },
      });
    },
    37381: (t, e, n) => {
      "use strict";
      n.d(e, { v: () => g });
      var r = n(14493),
        i = n(13861),
        o = n(67622),
        a = n(41052),
        s = n(7612),
        u = n(34524),
        c = n(3488);
      async function l(
        t,
        {
          address: e,
          blockNumber: n,
          blockTag: l,
          gatewayUrls: d,
          strict: f,
          universalResolverAddress: h,
        }
      ) {
        let p = h;
        if (!p) {
          if (!t.chain)
            throw Error(
              "client chain not configured. universalResolverAddress is required."
            );
          p = (0, i.M)({
            blockNumber: n,
            chain: t.chain,
            contract: "ensUniversalResolver",
          });
        }
        let m = `${e.toLowerCase().substring(2)}.addr.reverse`;
        try {
          let i = {
              address: p,
              abi: r.oX,
              functionName: "reverse",
              args: [(0, o.nj)((0, s.F)(m))],
              blockNumber: n,
              blockTag: l,
            },
            a = (0, u.T)(t, c.J, "readContract"),
            [f, h] = d ? await a({ ...i, args: [...i.args, d] }) : await a(i);
          if (e.toLowerCase() !== h.toLowerCase()) return null;
          return f;
        } catch (t) {
          if (f) throw t;
          if ((0, a.J)(t, "reverse")) return null;
          throw t;
        }
      }
      var d = n(70030),
        f = n(62108),
        h = n(19766),
        p = n(18224),
        m = n(53031);
      function g() {
        var t, e;
        let n =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { address: r, query: i = {} } = n,
          o = (0, m.U)(n),
          a = (0, p.i)({ config: o }),
          s = (function (t, e = {}) {
            return {
              async queryFn({ queryKey: e }) {
                let { address: n, scopeKey: r, ...i } = e[1];
                if (!n) throw Error("address is required");
                let { chainId: o, ...a } = { ...i, address: n },
                  s = t.getClient({ chainId: o });
                return (0, d.T)(s, l, "getEnsName")(a);
              },
              queryKey: (function (t = {}) {
                return ["ensName", (0, f.xO)(t)];
              })(e),
            };
          })(o, { ...n, chainId: null != (t = n.chainId) ? t : a }),
          u = !!(r && (null == (e = i.enabled) || e));
        return (0, h.IT)({ ...i, ...s, enabled: u });
      }
    },
    37788: (t, e, n) => {
      let r = n(46087).getSymbolSize;
      (e.getRowColCoords = function (t) {
        if (1 === t) return [];
        let e = Math.floor(t / 7) + 2,
          n = r(t),
          i = 145 === n ? 26 : 2 * Math.ceil((n - 13) / (2 * e - 2)),
          o = [n - 7];
        for (let t = 1; t < e - 1; t++) o[t] = o[t - 1] - i;
        return o.push(6), o.reverse();
      }),
        (e.getPositions = function (t) {
          let n = [],
            r = e.getRowColCoords(t),
            i = r.length;
          for (let t = 0; t < i; t++)
            for (let e = 0; e < i; e++)
              (0 !== t || 0 !== e) &&
                (0 !== t || e !== i - 1) &&
                (t !== i - 1 || 0 !== e) &&
                n.push([r[t], r[e]]);
          return n;
        });
    },
    39249: (t, e, n) => {
      "use strict";
      n.r(e),
        n.d(e, {
          __addDisposableResource: () => L,
          __assign: () => o,
          __asyncDelegator: () => S,
          __asyncGenerator: () => x,
          __asyncValues: () => I,
          __await: () => C,
          __awaiter: () => p,
          __classPrivateFieldGet: () => R,
          __classPrivateFieldIn: () => D,
          __classPrivateFieldSet: () => O,
          __createBinding: () => g,
          __decorate: () => s,
          __disposeResources: () => _,
          __esDecorate: () => c,
          __exportStar: () => v,
          __extends: () => i,
          __generator: () => m,
          __importDefault: () => B,
          __importStar: () => M,
          __makeTemplateObject: () => P,
          __metadata: () => h,
          __param: () => u,
          __propKey: () => d,
          __read: () => A,
          __rest: () => a,
          __rewriteRelativeImportExtension: () => U,
          __runInitializers: () => l,
          __setFunctionName: () => f,
          __spread: () => w,
          __spreadArray: () => E,
          __spreadArrays: () => b,
          __values: () => y,
          default: () => j,
        });
      var r = function (t, e) {
        return (r =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (t, e) {
              t.__proto__ = e;
            }) ||
          function (t, e) {
            for (var n in e)
              Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
          })(t, e);
      };
      function i(t, e) {
        if ("function" != typeof e && null !== e)
          throw TypeError(
            "Class extends value " + String(e) + " is not a constructor or null"
          );
        function n() {
          this.constructor = t;
        }
        r(t, e),
          (t.prototype =
            null === e
              ? Object.create(e)
              : ((n.prototype = e.prototype), new n()));
      }
      var o = function () {
        return (o =
          Object.assign ||
          function (t) {
            for (var e, n = 1, r = arguments.length; n < r; n++)
              for (var i in (e = arguments[n]))
                Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
            return t;
          }).apply(this, arguments);
      };
      function a(t, e) {
        var n = {};
        for (var r in t)
          Object.prototype.hasOwnProperty.call(t, r) &&
            0 > e.indexOf(r) &&
            (n[r] = t[r]);
        if (null != t && "function" == typeof Object.getOwnPropertySymbols)
          for (
            var i = 0, r = Object.getOwnPropertySymbols(t);
            i < r.length;
            i++
          )
            0 > e.indexOf(r[i]) &&
              Object.prototype.propertyIsEnumerable.call(t, r[i]) &&
              (n[r[i]] = t[r[i]]);
        return n;
      }
      function s(t, e, n, r) {
        var i,
          o = arguments.length,
          a =
            o < 3
              ? e
              : null === r
              ? (r = Object.getOwnPropertyDescriptor(e, n))
              : r;
        if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
          a = Reflect.decorate(t, e, n, r);
        else
          for (var s = t.length - 1; s >= 0; s--)
            (i = t[s]) &&
              (a = (o < 3 ? i(a) : o > 3 ? i(e, n, a) : i(e, n)) || a);
        return o > 3 && a && Object.defineProperty(e, n, a), a;
      }
      function u(t, e) {
        return function (n, r) {
          e(n, r, t);
        };
      }
      function c(t, e, n, r, i, o) {
        function a(t) {
          if (void 0 !== t && "function" != typeof t)
            throw TypeError("Function expected");
          return t;
        }
        for (
          var s,
            u = r.kind,
            c = "getter" === u ? "get" : "setter" === u ? "set" : "value",
            l = !e && t ? (r.static ? t : t.prototype) : null,
            d = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}),
            f = !1,
            h = n.length - 1;
          h >= 0;
          h--
        ) {
          var p = {};
          for (var m in r) p[m] = "access" === m ? {} : r[m];
          for (var m in r.access) p.access[m] = r.access[m];
          p.addInitializer = function (t) {
            if (f)
              throw TypeError(
                "Cannot add initializers after decoration has completed"
              );
            o.push(a(t || null));
          };
          var g = (0, n[h])(
            "accessor" === u ? { get: d.get, set: d.set } : d[c],
            p
          );
          if ("accessor" === u) {
            if (void 0 === g) continue;
            if (null === g || "object" != typeof g)
              throw TypeError("Object expected");
            (s = a(g.get)) && (d.get = s),
              (s = a(g.set)) && (d.set = s),
              (s = a(g.init)) && i.unshift(s);
          } else (s = a(g)) && ("field" === u ? i.unshift(s) : (d[c] = s));
        }
        l && Object.defineProperty(l, r.name, d), (f = !0);
      }
      function l(t, e, n) {
        for (var r = arguments.length > 2, i = 0; i < e.length; i++)
          n = r ? e[i].call(t, n) : e[i].call(t);
        return r ? n : void 0;
      }
      function d(t) {
        return "symbol" == typeof t ? t : "".concat(t);
      }
      function f(t, e, n) {
        return (
          "symbol" == typeof e &&
            (e = e.description ? "[".concat(e.description, "]") : ""),
          Object.defineProperty(t, "name", {
            configurable: !0,
            value: n ? "".concat(n, " ", e) : e,
          })
        );
      }
      function h(t, e) {
        if ("object" == typeof Reflect && "function" == typeof Reflect.metadata)
          return Reflect.metadata(t, e);
      }
      function p(t, e, n, r) {
        return new (n || (n = Promise))(function (i, o) {
          function a(t) {
            try {
              u(r.next(t));
            } catch (t) {
              o(t);
            }
          }
          function s(t) {
            try {
              u(r.throw(t));
            } catch (t) {
              o(t);
            }
          }
          function u(t) {
            var e;
            t.done
              ? i(t.value)
              : ((e = t.value) instanceof n
                  ? e
                  : new n(function (t) {
                      t(e);
                    })
                ).then(a, s);
          }
          u((r = r.apply(t, e || [])).next());
        });
      }
      function m(t, e) {
        var n,
          r,
          i,
          o = {
            label: 0,
            sent: function () {
              if (1 & i[0]) throw i[1];
              return i[1];
            },
            trys: [],
            ops: [],
          },
          a = Object.create(
            ("function" == typeof Iterator ? Iterator : Object).prototype
          );
        return (
          (a.next = s(0)),
          (a.throw = s(1)),
          (a.return = s(2)),
          "function" == typeof Symbol &&
            (a[Symbol.iterator] = function () {
              return this;
            }),
          a
        );
        function s(s) {
          return function (u) {
            var c = [s, u];
            if (n) throw TypeError("Generator is already executing.");
            for (; a && ((a = 0), c[0] && (o = 0)), o; )
              try {
                if (
                  ((n = 1),
                  r &&
                    (i =
                      2 & c[0]
                        ? r.return
                        : c[0]
                        ? r.throw || ((i = r.return) && i.call(r), 0)
                        : r.next) &&
                    !(i = i.call(r, c[1])).done)
                )
                  return i;
                switch (((r = 0), i && (c = [2 & c[0], i.value]), c[0])) {
                  case 0:
                  case 1:
                    i = c;
                    break;
                  case 4:
                    return o.label++, { value: c[1], done: !1 };
                  case 5:
                    o.label++, (r = c[1]), (c = [0]);
                    continue;
                  case 7:
                    (c = o.ops.pop()), o.trys.pop();
                    continue;
                  default:
                    if (
                      !(i = (i = o.trys).length > 0 && i[i.length - 1]) &&
                      (6 === c[0] || 2 === c[0])
                    ) {
                      o = 0;
                      continue;
                    }
                    if (3 === c[0] && (!i || (c[1] > i[0] && c[1] < i[3]))) {
                      o.label = c[1];
                      break;
                    }
                    if (6 === c[0] && o.label < i[1]) {
                      (o.label = i[1]), (i = c);
                      break;
                    }
                    if (i && o.label < i[2]) {
                      (o.label = i[2]), o.ops.push(c);
                      break;
                    }
                    i[2] && o.ops.pop(), o.trys.pop();
                    continue;
                }
                c = e.call(t, o);
              } catch (t) {
                (c = [6, t]), (r = 0);
              } finally {
                n = i = 0;
              }
            if (5 & c[0]) throw c[1];
            return { value: c[0] ? c[1] : void 0, done: !0 };
          };
        }
      }
      var g = Object.create
        ? function (t, e, n, r) {
            void 0 === r && (r = n);
            var i = Object.getOwnPropertyDescriptor(e, n);
            (!i ||
              ("get" in i ? !e.__esModule : i.writable || i.configurable)) &&
              (i = {
                enumerable: !0,
                get: function () {
                  return e[n];
                },
              }),
              Object.defineProperty(t, r, i);
          }
        : function (t, e, n, r) {
            void 0 === r && (r = n), (t[r] = e[n]);
          };
      function v(t, e) {
        for (var n in t)
          "default" === n ||
            Object.prototype.hasOwnProperty.call(e, n) ||
            g(e, t, n);
      }
      function y(t) {
        var e = "function" == typeof Symbol && Symbol.iterator,
          n = e && t[e],
          r = 0;
        if (n) return n.call(t);
        if (t && "number" == typeof t.length)
          return {
            next: function () {
              return (
                t && r >= t.length && (t = void 0),
                { value: t && t[r++], done: !t }
              );
            },
          };
        throw TypeError(
          e ? "Object is not iterable." : "Symbol.iterator is not defined."
        );
      }
      function A(t, e) {
        var n = "function" == typeof Symbol && t[Symbol.iterator];
        if (!n) return t;
        var r,
          i,
          o = n.call(t),
          a = [];
        try {
          for (; (void 0 === e || e-- > 0) && !(r = o.next()).done; )
            a.push(r.value);
        } catch (t) {
          i = { error: t };
        } finally {
          try {
            r && !r.done && (n = o.return) && n.call(o);
          } finally {
            if (i) throw i.error;
          }
        }
        return a;
      }
      function w() {
        for (var t = [], e = 0; e < arguments.length; e++)
          t = t.concat(A(arguments[e]));
        return t;
      }
      function b() {
        for (var t = 0, e = 0, n = arguments.length; e < n; e++)
          t += arguments[e].length;
        for (var r = Array(t), i = 0, e = 0; e < n; e++)
          for (var o = arguments[e], a = 0, s = o.length; a < s; a++, i++)
            r[i] = o[a];
        return r;
      }
      function E(t, e, n) {
        if (n || 2 == arguments.length)
          for (var r, i = 0, o = e.length; i < o; i++)
            (!r && i in e) ||
              (r || (r = Array.prototype.slice.call(e, 0, i)), (r[i] = e[i]));
        return t.concat(r || Array.prototype.slice.call(e));
      }
      function C(t) {
        return this instanceof C ? ((this.v = t), this) : new C(t);
      }
      function x(t, e, n) {
        if (!Symbol.asyncIterator)
          throw TypeError("Symbol.asyncIterator is not defined.");
        var r,
          i = n.apply(t, e || []),
          o = [];
        return (
          (r = Object.create(
            ("function" == typeof AsyncIterator ? AsyncIterator : Object)
              .prototype
          )),
          a("next"),
          a("throw"),
          a("return", function (t) {
            return function (e) {
              return Promise.resolve(e).then(t, c);
            };
          }),
          (r[Symbol.asyncIterator] = function () {
            return this;
          }),
          r
        );
        function a(t, e) {
          i[t] &&
            ((r[t] = function (e) {
              return new Promise(function (n, r) {
                o.push([t, e, n, r]) > 1 || s(t, e);
              });
            }),
            e && (r[t] = e(r[t])));
        }
        function s(t, e) {
          try {
            var n;
            (n = i[t](e)).value instanceof C
              ? Promise.resolve(n.value.v).then(u, c)
              : l(o[0][2], n);
          } catch (t) {
            l(o[0][3], t);
          }
        }
        function u(t) {
          s("next", t);
        }
        function c(t) {
          s("throw", t);
        }
        function l(t, e) {
          t(e), o.shift(), o.length && s(o[0][0], o[0][1]);
        }
      }
      function S(t) {
        var e, n;
        return (
          (e = {}),
          r("next"),
          r("throw", function (t) {
            throw t;
          }),
          r("return"),
          (e[Symbol.iterator] = function () {
            return this;
          }),
          e
        );
        function r(r, i) {
          e[r] = t[r]
            ? function (e) {
                return (n = !n)
                  ? { value: C(t[r](e)), done: !1 }
                  : i
                  ? i(e)
                  : e;
              }
            : i;
        }
      }
      function I(t) {
        if (!Symbol.asyncIterator)
          throw TypeError("Symbol.asyncIterator is not defined.");
        var e,
          n = t[Symbol.asyncIterator];
        return n
          ? n.call(t)
          : ((t = y(t)),
            (e = {}),
            r("next"),
            r("throw"),
            r("return"),
            (e[Symbol.asyncIterator] = function () {
              return this;
            }),
            e);
        function r(n) {
          e[n] =
            t[n] &&
            function (e) {
              return new Promise(function (r, i) {
                var o, a, s;
                (o = r),
                  (a = i),
                  (s = (e = t[n](e)).done),
                  Promise.resolve(e.value).then(function (t) {
                    o({ value: t, done: s });
                  }, a);
              });
            };
        }
      }
      function P(t, e) {
        return (
          Object.defineProperty
            ? Object.defineProperty(t, "raw", { value: e })
            : (t.raw = e),
          t
        );
      }
      var T = Object.create
          ? function (t, e) {
              Object.defineProperty(t, "default", { enumerable: !0, value: e });
            }
          : function (t, e) {
              t.default = e;
            },
        k = function (t) {
          return (k =
            Object.getOwnPropertyNames ||
            function (t) {
              var e = [];
              for (var n in t)
                Object.prototype.hasOwnProperty.call(t, n) && (e[e.length] = n);
              return e;
            })(t);
        };
      function M(t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (null != t)
          for (var n = k(t), r = 0; r < n.length; r++)
            "default" !== n[r] && g(e, t, n[r]);
        return T(e, t), e;
      }
      function B(t) {
        return t && t.__esModule ? t : { default: t };
      }
      function R(t, e, n, r) {
        if ("a" === n && !r)
          throw TypeError("Private accessor was defined without a getter");
        if ("function" == typeof e ? t !== e || !r : !e.has(t))
          throw TypeError(
            "Cannot read private member from an object whose class did not declare it"
          );
        return "m" === n ? r : "a" === n ? r.call(t) : r ? r.value : e.get(t);
      }
      function O(t, e, n, r, i) {
        if ("m" === r) throw TypeError("Private method is not writable");
        if ("a" === r && !i)
          throw TypeError("Private accessor was defined without a setter");
        if ("function" == typeof e ? t !== e || !i : !e.has(t))
          throw TypeError(
            "Cannot write private member to an object whose class did not declare it"
          );
        return "a" === r ? i.call(t, n) : i ? (i.value = n) : e.set(t, n), n;
      }
      function D(t, e) {
        if (null === e || ("object" != typeof e && "function" != typeof e))
          throw TypeError("Cannot use 'in' operator on non-object");
        return "function" == typeof t ? e === t : t.has(e);
      }
      function L(t, e, n) {
        if (null != e) {
          var r, i;
          if ("object" != typeof e && "function" != typeof e)
            throw TypeError("Object expected.");
          if (n) {
            if (!Symbol.asyncDispose)
              throw TypeError("Symbol.asyncDispose is not defined.");
            r = e[Symbol.asyncDispose];
          }
          if (void 0 === r) {
            if (!Symbol.dispose)
              throw TypeError("Symbol.dispose is not defined.");
            (r = e[Symbol.dispose]), n && (i = r);
          }
          if ("function" != typeof r) throw TypeError("Object not disposable.");
          i &&
            (r = function () {
              try {
                i.call(this);
              } catch (t) {
                return Promise.reject(t);
              }
            }),
            t.stack.push({ value: e, dispose: r, async: n });
        } else n && t.stack.push({ async: !0 });
        return e;
      }
      var N =
        "function" == typeof SuppressedError
          ? SuppressedError
          : function (t, e, n) {
              var r = Error(n);
              return (
                (r.name = "SuppressedError"),
                (r.error = t),
                (r.suppressed = e),
                r
              );
            };
      function _(t) {
        function e(e) {
          (t.error = t.hasError
            ? new N(e, t.error, "An error was suppressed during disposal.")
            : e),
            (t.hasError = !0);
        }
        var n,
          r = 0;
        return (function i() {
          for (; (n = t.stack.pop()); )
            try {
              if (!n.async && 1 === r)
                return (r = 0), t.stack.push(n), Promise.resolve().then(i);
              if (n.dispose) {
                var o = n.dispose.call(n.value);
                if (n.async)
                  return (
                    (r |= 2),
                    Promise.resolve(o).then(i, function (t) {
                      return e(t), i();
                    })
                  );
              } else r |= 1;
            } catch (t) {
              e(t);
            }
          if (1 === r)
            return t.hasError ? Promise.reject(t.error) : Promise.resolve();
          if (t.hasError) throw t.error;
        })();
      }
      function U(t, e) {
        return "string" == typeof t && /^\.\.?\//.test(t)
          ? t.replace(
              /\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,
              function (t, n, r, i, o) {
                return n
                  ? e
                    ? ".jsx"
                    : ".js"
                  : !r || (i && o)
                  ? r + i + "." + o.toLowerCase() + "js"
                  : t;
              }
            )
          : t;
      }
      let j = {
        __extends: i,
        __assign: o,
        __rest: a,
        __decorate: s,
        __param: u,
        __esDecorate: c,
        __runInitializers: l,
        __propKey: d,
        __setFunctionName: f,
        __metadata: h,
        __awaiter: p,
        __generator: m,
        __createBinding: g,
        __exportStar: v,
        __values: y,
        __read: A,
        __spread: w,
        __spreadArrays: b,
        __spreadArray: E,
        __await: C,
        __asyncGenerator: x,
        __asyncDelegator: S,
        __asyncValues: I,
        __makeTemplateObject: P,
        __importStar: M,
        __importDefault: B,
        __classPrivateFieldGet: R,
        __classPrivateFieldSet: O,
        __classPrivateFieldIn: D,
        __addDisposableResource: L,
        __disposeResources: _,
        __rewriteRelativeImportExtension: U,
      };
    },
    39975: (t, e, n) => {
      "use strict";
      let r;
      n.d(e, { Z: () => b });
      var i = n(98078);
      let o = (t) => (e, n, r) => {
          let i = r.subscribe;
          return (
            (r.subscribe = (t, e, n) => {
              let o = t;
              if (e) {
                let i = (null == n ? void 0 : n.equalityFn) || Object.is,
                  a = t(r.getState());
                (o = (n) => {
                  let r = t(n);
                  if (!i(a, r)) {
                    let t = a;
                    e((a = r), t);
                  }
                }),
                  (null == n ? void 0 : n.fireImmediately) && e(a, a);
              }
              return i(o);
            }),
            t(e, n, r)
          );
        },
        a = (t) => (e) => {
          try {
            let n = t(e);
            if (n instanceof Promise) return n;
            return {
              then: (t) => a(t)(n),
              catch(t) {
                return this;
              },
            };
          } catch (t) {
            return {
              then(t) {
                return this;
              },
              catch: (e) => a(e)(t),
            };
          }
        },
        s = (t, e) => (n, r, i) => {
          let o,
            s = {
              storage: (function (t, e) {
                let n;
                try {
                  n = t();
                } catch (t) {
                  return;
                }
                return {
                  getItem: (t) => {
                    var e;
                    let r = (t) => (null === t ? null : JSON.parse(t, void 0)),
                      i = null != (e = n.getItem(t)) ? e : null;
                    return i instanceof Promise ? i.then(r) : r(i);
                  },
                  setItem: (t, e) => n.setItem(t, JSON.stringify(e, void 0)),
                  removeItem: (t) => n.removeItem(t),
                };
              })(() => localStorage),
              partialize: (t) => t,
              version: 0,
              merge: (t, e) => ({ ...e, ...t }),
              ...e,
            },
            u = !1,
            c = new Set(),
            l = new Set(),
            d = s.storage;
          if (!d)
            return t(
              (...t) => {
                console.warn(
                  `[zustand persist middleware] Unable to update item '${s.name}', the given storage is currently unavailable.`
                ),
                  n(...t);
              },
              r,
              i
            );
          let f = () => {
              let t = s.partialize({ ...r() });
              return d.setItem(s.name, { state: t, version: s.version });
            },
            h = i.setState;
          i.setState = (t, e) => {
            h(t, e), f();
          };
          let p = t(
            (...t) => {
              n(...t), f();
            },
            r,
            i
          );
          i.getInitialState = () => p;
          let m = () => {
            var t, e;
            if (!d) return;
            (u = !1),
              c.forEach((t) => {
                var e;
                return t(null != (e = r()) ? e : p);
              });
            let i =
              (null == (e = s.onRehydrateStorage)
                ? void 0
                : e.call(s, null != (t = r()) ? t : p)) || void 0;
            return a(d.getItem.bind(d))(s.name)
              .then((t) => {
                if (t)
                  if ("number" != typeof t.version || t.version === s.version)
                    return [!1, t.state];
                  else {
                    if (s.migrate) return [!0, s.migrate(t.state, t.version)];
                    console.error(
                      "State loaded from storage couldn't be migrated since no migrate function was provided"
                    );
                  }
                return [!1, void 0];
              })
              .then((t) => {
                var e;
                let [i, a] = t;
                if ((n((o = s.merge(a, null != (e = r()) ? e : p)), !0), i))
                  return f();
              })
              .then(() => {
                null == i || i(o, void 0),
                  (o = r()),
                  (u = !0),
                  l.forEach((t) => t(o));
              })
              .catch((t) => {
                null == i || i(void 0, t);
              });
          };
          return (
            (i.persist = {
              setOptions: (t) => {
                (s = { ...s, ...t }), t.storage && (d = t.storage);
              },
              clearStorage: () => {
                null == d || d.removeItem(s.name);
              },
              getOptions: () => s,
              rehydrate: () => m(),
              hasHydrated: () => u,
              onHydrate: (t) => (
                c.add(t),
                () => {
                  c.delete(t);
                }
              ),
              onFinishHydration: (t) => (
                l.add(t),
                () => {
                  l.delete(t);
                }
              ),
            }),
            s.skipHydration || m(),
            o || p
          );
        },
        u = (t) => {
          let e,
            n = new Set(),
            r = (t, r) => {
              let i = "function" == typeof t ? t(e) : t;
              if (!Object.is(i, e)) {
                let t = e;
                (e = (null != r ? r : "object" != typeof i || null === i)
                  ? i
                  : Object.assign({}, e, i)),
                  n.forEach((n) => n(e, t));
              }
            },
            i = () => e,
            o = {
              setState: r,
              getState: i,
              getInitialState: () => a,
              subscribe: (t) => (n.add(t), () => n.delete(t)),
            },
            a = (e = t(r, i, o));
          return o;
        },
        c = (t) => (t ? u(t) : u);
      var l = n(1607),
        d = n(15484);
      class f {
        constructor(t) {
          Object.defineProperty(this, "uid", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: t,
          }),
            Object.defineProperty(this, "_emitter", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: new d.b(),
            });
        }
        on(t, e) {
          this._emitter.on(t, e);
        }
        once(t, e) {
          this._emitter.once(t, e);
        }
        off(t, e) {
          this._emitter.off(t, e);
        }
        emit(t, ...e) {
          let n = e[0];
          this._emitter.emit(t, { uid: this.uid, ...n });
        }
        listenerCount(t) {
          return this._emitter.listenerCount(t);
        }
      }
      function h(t, e) {
        return JSON.parse(t, (t, n) => {
          let r = n;
          return (
            r?.__type === "bigint" && (r = BigInt(r.value)),
            r?.__type === "Map" && (r = new Map(r.value)),
            e?.(t, r) ?? r
          );
        });
      }
      function p(t, e) {
        return t.slice(0, e).join(".") || ".";
      }
      function m(t, e) {
        let { length: n } = t;
        for (let r = 0; r < n; ++r) if (t[r] === e) return r + 1;
        return 0;
      }
      function g(t, e, n, r) {
        return JSON.stringify(
          t,
          (function (t, e) {
            let n = "function" == typeof t,
              r = "function" == typeof e,
              i = [],
              o = [];
            return function (a, s) {
              if ("object" == typeof s)
                if (i.length) {
                  let t = m(i, this);
                  0 === t ? (i[i.length] = this) : (i.splice(t), o.splice(t)),
                    (o[o.length] = a);
                  let n = m(i, s);
                  if (0 !== n)
                    return r ? e.call(this, a, s, p(o, n)) : `[ref=${p(o, n)}]`;
                } else (i[0] = s), (o[0] = a);
              return n ? t.call(this, a, s) : s;
            };
          })((t, n) => {
            let r = n;
            return (
              "bigint" == typeof r &&
                (r = { __type: "bigint", value: n.toString() }),
              r instanceof Map &&
                (r = { __type: "Map", value: Array.from(n.entries()) }),
              e?.(t, r) ?? r
            );
          }, r),
          n ?? void 0
        );
      }
      let v = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
      var y = n(77752);
      let A = 256;
      var w = n(40194);
      function b(t) {
        let e,
          {
            multiInjectedProviderDiscovery: n = !0,
            storage: a = (function (t) {
              let {
                deserialize: e = h,
                key: n = "wagmi",
                serialize: r = g,
                storage: i = v,
              } = t;
              function o(t) {
                return t instanceof Promise
                  ? t.then((t) => t).catch(() => null)
                  : t;
              }
              return {
                ...i,
                key: n,
                async getItem(t, r) {
                  let a = i.getItem(`${n}.${t}`),
                    s = await o(a);
                  return s ? e(s) ?? null : r ?? null;
                },
                async setItem(t, e) {
                  let a = `${n}.${t}`;
                  null === e
                    ? await o(i.removeItem(a))
                    : await o(i.setItem(a, r(e)));
                },
                async removeItem(t) {
                  await o(i.removeItem(`${n}.${t}`));
                },
              };
            })({
              storage: (function () {
                let t =
                  "undefined" != typeof window && window.localStorage
                    ? window.localStorage
                    : v;
                return {
                  getItem: (e) => t.getItem(e),
                  removeItem(e) {
                    t.removeItem(e);
                  },
                  setItem(e, n) {
                    try {
                      t.setItem(e, n);
                    } catch {}
                  },
                };
              })(),
            }),
            syncConnectedChain: u = !0,
            ssr: d = !1,
            ...p
          } = t,
          m =
            "undefined" != typeof window && n
              ? (function () {
                  let t = new Set(),
                    e = [],
                    n = () =>
                      (function (t) {
                        if ("undefined" == typeof window) return;
                        let e = (e) => t(e.detail);
                        return (
                          window.addEventListener(
                            "eip6963:announceProvider",
                            e
                          ),
                          window.dispatchEvent(
                            new CustomEvent("eip6963:requestProvider")
                          ),
                          () =>
                            window.removeEventListener(
                              "eip6963:announceProvider",
                              e
                            )
                        );
                      })((n) => {
                        e.some(({ info: t }) => t.uuid === n.info.uuid) ||
                          ((e = [...e, n]),
                          t.forEach((t) => t(e, { added: [n] })));
                      }),
                    r = n();
                  return {
                    _listeners: () => t,
                    clear() {
                      t.forEach((t) => t([], { removed: [...e] })), (e = []);
                    },
                    destroy() {
                      this.clear(), t.clear(), r?.();
                    },
                    findProvider: ({ rdns: t }) =>
                      e.find((e) => e.info.rdns === t),
                    getProviders: () => e,
                    reset() {
                      this.clear(), r?.(), (r = n());
                    },
                    subscribe: (n, { emitImmediately: r } = {}) => (
                      t.add(n), r && n(e, { added: e }), () => t.delete(n)
                    ),
                  };
                })()
              : void 0,
          b = c(() => p.chains),
          E = c(() => {
            let t = [],
              e = new Set();
            for (let n of p.connectors ?? []) {
              let r = C(n);
              if ((t.push(r), !d && r.rdns))
                for (let t of "string" == typeof r.rdns ? [r.rdns] : r.rdns)
                  e.add(t);
            }
            if (!d && m)
              for (let n of m.getProviders())
                e.has(n.info.rdns) || t.push(C(x(n)));
            return t;
          });
        function C(t) {
          let e = new f(
              (function (t = 11) {
                if (!r || A + t > 512) {
                  (r = ""), (A = 0);
                  for (let t = 0; t < 256; t++)
                    r += ((256 + 256 * Math.random()) | 0)
                      .toString(16)
                      .substring(1);
                }
                return r.substring(A, A++ + t);
              })()
            ),
            n = {
              ...t({
                emitter: e,
                chains: b.getState(),
                storage: a,
                transports: p.transports,
              }),
              emitter: e,
              uid: e.uid,
            };
          return e.on("connect", B), n.setup?.(), n;
        }
        function x(t) {
          let { info: e } = t,
            n = t.provider;
          return (0, l.b)({ target: { ...e, id: e.rdns, provider: n } });
        }
        let S = new Map();
        function I() {
          return {
            chainId: b.getState()[0].id,
            connections: new Map(),
            current: null,
            status: "disconnected",
          };
        }
        let P = "0.0.0-canary-";
        e = w.r.startsWith(P)
          ? Number.parseInt(w.r.replace(P, ""))
          : Number.parseInt(w.r.split(".")[0] ?? "0");
        let T = c(
          o(
            a
              ? s(I, {
                  migrate(t, n) {
                    if (n === e) return t;
                    let r = I(),
                      i = k(t, r.chainId);
                    return { ...r, chainId: i };
                  },
                  name: "store",
                  partialize: (t) => ({
                    connections: {
                      __type: "Map",
                      value: Array.from(t.connections.entries()).map(
                        ([t, e]) => {
                          let { id: n, name: r, type: i, uid: o } = e.connector;
                          return [
                            t,
                            {
                              ...e,
                              connector: { id: n, name: r, type: i, uid: o },
                            },
                          ];
                        }
                      ),
                    },
                    chainId: t.chainId,
                    current: t.current,
                  }),
                  merge(t, e) {
                    "object" == typeof t &&
                      t &&
                      "status" in t &&
                      delete t.status;
                    let n = k(t, e.chainId);
                    return { ...e, ...t, chainId: n };
                  },
                  skipHydration: d,
                  storage: a,
                  version: e,
                })
              : I
          )
        );
        function k(t, e) {
          return t &&
            "object" == typeof t &&
            "chainId" in t &&
            "number" == typeof t.chainId &&
            b.getState().some((e) => e.id === t.chainId)
            ? t.chainId
            : e;
        }
        function M(t) {
          T.setState((e) => {
            let n = e.connections.get(t.uid);
            return n
              ? {
                  ...e,
                  connections: new Map(e.connections).set(t.uid, {
                    accounts: t.accounts ?? n.accounts,
                    chainId: t.chainId ?? n.chainId,
                    connector: n.connector,
                  }),
                }
              : e;
          });
        }
        function B(t) {
          "connecting" !== T.getState().status &&
            "reconnecting" !== T.getState().status &&
            T.setState((e) => {
              let n = E.getState().find((e) => e.uid === t.uid);
              return n
                ? (n.emitter.listenerCount("connect") &&
                    n.emitter.off("connect", M),
                  n.emitter.listenerCount("change") ||
                    n.emitter.on("change", M),
                  n.emitter.listenerCount("disconnect") ||
                    n.emitter.on("disconnect", R),
                  {
                    ...e,
                    connections: new Map(e.connections).set(t.uid, {
                      accounts: t.accounts,
                      chainId: t.chainId,
                      connector: n,
                    }),
                    current: t.uid,
                    status: "connected",
                  })
                : e;
            });
        }
        function R(t) {
          T.setState((e) => {
            let n = e.connections.get(t.uid);
            if (n) {
              let t = n.connector;
              t.emitter.listenerCount("change") &&
                n.connector.emitter.off("change", M),
                t.emitter.listenerCount("disconnect") &&
                  n.connector.emitter.off("disconnect", R),
                t.emitter.listenerCount("connect") ||
                  n.connector.emitter.on("connect", B);
            }
            if ((e.connections.delete(t.uid), 0 === e.connections.size))
              return {
                ...e,
                connections: new Map(),
                current: null,
                status: "disconnected",
              };
            let r = e.connections.values().next().value;
            return {
              ...e,
              connections: new Map(e.connections),
              current: r.connector.uid,
            };
          });
        }
        return (
          T.setState(I()),
          u &&
            T.subscribe(
              ({ connections: t, current: e }) =>
                e ? t.get(e)?.chainId : void 0,
              (t) => {
                if (b.getState().some((e) => e.id === t))
                  return T.setState((e) => ({ ...e, chainId: t ?? e.chainId }));
              }
            ),
          m?.subscribe((t) => {
            let e = new Set(),
              n = new Set();
            for (let t of E.getState())
              if ((e.add(t.id), t.rdns))
                for (let e of "string" == typeof t.rdns ? [t.rdns] : t.rdns)
                  n.add(e);
            let r = [];
            for (let i of t) {
              if (n.has(i.info.rdns)) continue;
              let t = C(x(i));
              e.has(t.id) || r.push(t);
            }
            (!a || T.persist.hasHydrated()) &&
              E.setState((t) => [...t, ...r], !0);
          }),
          {
            get chains() {
              return b.getState();
            },
            get connectors() {
              return E.getState();
            },
            storage: a,
            getClient: function (t = {}) {
              let e,
                n = t.chainId ?? T.getState().chainId,
                r = b.getState().find((t) => t.id === n);
              if (t.chainId && !r) throw new y.nk();
              {
                let t = S.get(T.getState().chainId);
                if (t && !r) return t;
                if (!r) throw new y.nk();
              }
              {
                let t = S.get(n);
                if (t) return t;
              }
              if (p.client) e = p.client({ chain: r });
              else {
                let t = r.id,
                  n = b.getState().map((t) => t.id),
                  o = {};
                for (let [e, r] of Object.entries(p))
                  if (
                    "chains" !== e &&
                    "client" !== e &&
                    "connectors" !== e &&
                    "transports" !== e
                  )
                    if ("object" == typeof r)
                      if (t in r) o[e] = r[t];
                      else {
                        if (n.some((t) => t in r)) continue;
                        o[e] = r;
                      }
                    else o[e] = r;
                e = (0, i.U)({
                  ...o,
                  chain: r,
                  batch: o.batch ?? { multicall: !0 },
                  transport: (e) => p.transports[t]({ ...e, connectors: E }),
                });
              }
              return S.set(n, e), e;
            },
            get state() {
              return T.getState();
            },
            setState(t) {
              let e;
              e = "function" == typeof t ? t(T.getState()) : t;
              let n = I();
              "object" != typeof e && (e = n),
                Object.keys(n).some((t) => !(t in e)) && (e = n),
                T.setState(e, !0);
            },
            subscribe: (t, e, n) =>
              T.subscribe(
                t,
                e,
                n ? { ...n, fireImmediately: n.emitImmediately } : void 0
              ),
            _internal: {
              mipd: m,
              store: T,
              ssr: !!d,
              syncConnectedChain: u,
              transports: p.transports,
              chains: {
                setState(t) {
                  let e = "function" == typeof t ? t(b.getState()) : t;
                  if (0 !== e.length) return b.setState(e, !0);
                },
                subscribe: (t) => b.subscribe(t),
              },
              connectors: {
                providerDetailToConnector: x,
                setup: C,
                setState: (t) =>
                  E.setState("function" == typeof t ? t(E.getState()) : t, !0),
                subscribe: (t) => E.subscribe(t),
              },
              events: { change: M, connect: B, disconnect: R },
            },
          }
        );
      }
    },
    40662: (t) => {
      "use strict";
      var e,
        n = "object" == typeof Reflect ? Reflect : null,
        r =
          n && "function" == typeof n.apply
            ? n.apply
            : function (t, e, n) {
                return Function.prototype.apply.call(t, e, n);
              };
      e =
        n && "function" == typeof n.ownKeys
          ? n.ownKeys
          : Object.getOwnPropertySymbols
          ? function (t) {
              return Object.getOwnPropertyNames(t).concat(
                Object.getOwnPropertySymbols(t)
              );
            }
          : function (t) {
              return Object.getOwnPropertyNames(t);
            };
      var i =
        Number.isNaN ||
        function (t) {
          return t != t;
        };
      function o() {
        o.init.call(this);
      }
      (t.exports = o),
        (t.exports.once = function (t, e) {
          return new Promise(function (n, r) {
            var i, o, a;
            function s(n) {
              t.removeListener(e, u), r(n);
            }
            function u() {
              "function" == typeof t.removeListener &&
                t.removeListener("error", s),
                n([].slice.call(arguments));
            }
            m(t, e, u, { once: !0 }),
              "error" !== e &&
                ((i = t),
                (o = s),
                (a = { once: !0 }),
                "function" == typeof i.on && m(i, "error", o, a));
          });
        }),
        (o.EventEmitter = o),
        (o.prototype._events = void 0),
        (o.prototype._eventsCount = 0),
        (o.prototype._maxListeners = void 0);
      var a = 10;
      function s(t) {
        if ("function" != typeof t)
          throw TypeError(
            'The "listener" argument must be of type Function. Received type ' +
              typeof t
          );
      }
      function u(t) {
        return void 0 === t._maxListeners
          ? o.defaultMaxListeners
          : t._maxListeners;
      }
      function c(t, e, n, r) {
        if (
          (s(n),
          void 0 === (o = t._events)
            ? ((o = t._events = Object.create(null)), (t._eventsCount = 0))
            : (void 0 !== o.newListener &&
                (t.emit("newListener", e, n.listener ? n.listener : n),
                (o = t._events)),
              (a = o[e])),
          void 0 === a)
        )
          (a = o[e] = n), ++t._eventsCount;
        else if (
          ("function" == typeof a
            ? (a = o[e] = r ? [n, a] : [a, n])
            : r
            ? a.unshift(n)
            : a.push(n),
          (i = u(t)) > 0 && a.length > i && !a.warned)
        ) {
          a.warned = !0;
          var i,
            o,
            a,
            c = Error(
              "Possible EventEmitter memory leak detected. " +
                a.length +
                " " +
                String(e) +
                " listeners added. Use emitter.setMaxListeners() to increase limit"
            );
          (c.name = "MaxListenersExceededWarning"),
            (c.emitter = t),
            (c.type = e),
            (c.count = a.length),
            console && console.warn && console.warn(c);
        }
        return t;
      }
      function l() {
        if (!this.fired)
          return (this.target.removeListener(this.type, this.wrapFn),
          (this.fired = !0),
          0 == arguments.length)
            ? this.listener.call(this.target)
            : this.listener.apply(this.target, arguments);
      }
      function d(t, e, n) {
        var r = { fired: !1, wrapFn: void 0, target: t, type: e, listener: n },
          i = l.bind(r);
        return (i.listener = n), (r.wrapFn = i), i;
      }
      function f(t, e, n) {
        var r = t._events;
        if (void 0 === r) return [];
        var i = r[e];
        return void 0 === i
          ? []
          : "function" == typeof i
          ? n
            ? [i.listener || i]
            : [i]
          : n
          ? (function (t) {
              for (var e = Array(t.length), n = 0; n < e.length; ++n)
                e[n] = t[n].listener || t[n];
              return e;
            })(i)
          : p(i, i.length);
      }
      function h(t) {
        var e = this._events;
        if (void 0 !== e) {
          var n = e[t];
          if ("function" == typeof n) return 1;
          if (void 0 !== n) return n.length;
        }
        return 0;
      }
      function p(t, e) {
        for (var n = Array(e), r = 0; r < e; ++r) n[r] = t[r];
        return n;
      }
      function m(t, e, n, r) {
        if ("function" == typeof t.on) r.once ? t.once(e, n) : t.on(e, n);
        else if ("function" == typeof t.addEventListener)
          t.addEventListener(e, function i(o) {
            r.once && t.removeEventListener(e, i), n(o);
          });
        else
          throw TypeError(
            'The "emitter" argument must be of type EventEmitter. Received type ' +
              typeof t
          );
      }
      Object.defineProperty(o, "defaultMaxListeners", {
        enumerable: !0,
        get: function () {
          return a;
        },
        set: function (t) {
          if ("number" != typeof t || t < 0 || i(t))
            throw RangeError(
              'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' +
                t +
                "."
            );
          a = t;
        },
      }),
        (o.init = function () {
          (void 0 === this._events ||
            this._events === Object.getPrototypeOf(this)._events) &&
            ((this._events = Object.create(null)), (this._eventsCount = 0)),
            (this._maxListeners = this._maxListeners || void 0);
        }),
        (o.prototype.setMaxListeners = function (t) {
          if ("number" != typeof t || t < 0 || i(t))
            throw RangeError(
              'The value of "n" is out of range. It must be a non-negative number. Received ' +
                t +
                "."
            );
          return (this._maxListeners = t), this;
        }),
        (o.prototype.getMaxListeners = function () {
          return u(this);
        }),
        (o.prototype.emit = function (t) {
          for (var e = [], n = 1; n < arguments.length; n++)
            e.push(arguments[n]);
          var i = "error" === t,
            o = this._events;
          if (void 0 !== o) i = i && void 0 === o.error;
          else if (!i) return !1;
          if (i) {
            if ((e.length > 0 && (a = e[0]), a instanceof Error)) throw a;
            var a,
              s = Error("Unhandled error." + (a ? " (" + a.message + ")" : ""));
            throw ((s.context = a), s);
          }
          var u = o[t];
          if (void 0 === u) return !1;
          if ("function" == typeof u) r(u, this, e);
          else
            for (var c = u.length, l = p(u, c), n = 0; n < c; ++n)
              r(l[n], this, e);
          return !0;
        }),
        (o.prototype.addListener = function (t, e) {
          return c(this, t, e, !1);
        }),
        (o.prototype.on = o.prototype.addListener),
        (o.prototype.prependListener = function (t, e) {
          return c(this, t, e, !0);
        }),
        (o.prototype.once = function (t, e) {
          return s(e), this.on(t, d(this, t, e)), this;
        }),
        (o.prototype.prependOnceListener = function (t, e) {
          return s(e), this.prependListener(t, d(this, t, e)), this;
        }),
        (o.prototype.removeListener = function (t, e) {
          var n, r, i, o, a;
          if ((s(e), void 0 === (r = this._events) || void 0 === (n = r[t])))
            return this;
          if (n === e || n.listener === e)
            0 == --this._eventsCount
              ? (this._events = Object.create(null))
              : (delete r[t],
                r.removeListener &&
                  this.emit("removeListener", t, n.listener || e));
          else if ("function" != typeof n) {
            for (i = -1, o = n.length - 1; o >= 0; o--)
              if (n[o] === e || n[o].listener === e) {
                (a = n[o].listener), (i = o);
                break;
              }
            if (i < 0) return this;
            0 === i
              ? n.shift()
              : (function (t, e) {
                  for (; e + 1 < t.length; e++) t[e] = t[e + 1];
                  t.pop();
                })(n, i),
              1 === n.length && (r[t] = n[0]),
              void 0 !== r.removeListener &&
                this.emit("removeListener", t, a || e);
          }
          return this;
        }),
        (o.prototype.off = o.prototype.removeListener),
        (o.prototype.removeAllListeners = function (t) {
          var e, n, r;
          if (void 0 === (n = this._events)) return this;
          if (void 0 === n.removeListener)
            return (
              0 == arguments.length
                ? ((this._events = Object.create(null)),
                  (this._eventsCount = 0))
                : void 0 !== n[t] &&
                  (0 == --this._eventsCount
                    ? (this._events = Object.create(null))
                    : delete n[t]),
              this
            );
          if (0 == arguments.length) {
            var i,
              o = Object.keys(n);
            for (r = 0; r < o.length; ++r)
              "removeListener" !== (i = o[r]) && this.removeAllListeners(i);
            return (
              this.removeAllListeners("removeListener"),
              (this._events = Object.create(null)),
              (this._eventsCount = 0),
              this
            );
          }
          if ("function" == typeof (e = n[t])) this.removeListener(t, e);
          else if (void 0 !== e)
            for (r = e.length - 1; r >= 0; r--) this.removeListener(t, e[r]);
          return this;
        }),
        (o.prototype.listeners = function (t) {
          return f(this, t, !0);
        }),
        (o.prototype.rawListeners = function (t) {
          return f(this, t, !1);
        }),
        (o.listenerCount = function (t, e) {
          return "function" == typeof t.listenerCount
            ? t.listenerCount(e)
            : h.call(t, e);
        }),
        (o.prototype.listenerCount = h),
        (o.prototype.eventNames = function () {
          return this._eventsCount > 0 ? e(this._events) : [];
        });
    },
    41052: (t, e, n) => {
      "use strict";
      n.d(e, { J: () => a });
      var r = n(29995),
        i = n(7441),
        o = n(35109);
      function a(t, e) {
        if (!(t instanceof i.C)) return !1;
        let n = t.walk((t) => t instanceof o.M);
        return (
          n instanceof o.M &&
          (!!(
            n.data?.errorName === "ResolverNotFound" ||
            n.data?.errorName === "ResolverWildcardNotSupported" ||
            n.data?.errorName === "ResolverNotContract" ||
            n.data?.errorName === "ResolverError" ||
            n.data?.errorName === "HttpError" ||
            n.reason?.includes(
              "Wildcard on non-extended resolvers is not supported"
            )
          ) ||
            ("reverse" === e && n.reason === r.fD[50]))
        );
      }
    },
    42221: (t, e, n) => {
      "use strict";
      n.d(e, { o0: () => h });
      var r = n(49509),
        i = function (t, e, n) {
          if (n || 2 == arguments.length)
            for (var r, i = 0, o = e.length; i < o; i++)
              (!r && i in e) ||
                (r || (r = Array.prototype.slice.call(e, 0, i)), (r[i] = e[i]));
          return t.concat(r || Array.prototype.slice.call(e));
        },
        o = function (t, e, n) {
          (this.name = t),
            (this.version = e),
            (this.os = n),
            (this.type = "browser");
        },
        a = function (t) {
          (this.version = t),
            (this.type = "node"),
            (this.name = "node"),
            (this.os = r.platform);
        },
        s = function (t, e, n, r) {
          (this.name = t),
            (this.version = e),
            (this.os = n),
            (this.bot = r),
            (this.type = "bot-device");
        },
        u = function () {
          (this.type = "bot"),
            (this.bot = !0),
            (this.name = "bot"),
            (this.version = null),
            (this.os = null);
        },
        c = function () {
          (this.type = "react-native"),
            (this.name = "react-native"),
            (this.version = null),
            (this.os = null);
        },
        l =
          /(nuhk|curl|Googlebot|Yammybot|Openbot|Slurp|MSNBot|Ask\ Jeeves\/Teoma|ia_archiver)/,
        d = [
          ["aol", /AOLShield\/([0-9\._]+)/],
          ["edge", /Edge\/([0-9\._]+)/],
          ["edge-ios", /EdgiOS\/([0-9\._]+)/],
          ["yandexbrowser", /YaBrowser\/([0-9\._]+)/],
          ["kakaotalk", /KAKAOTALK\s([0-9\.]+)/],
          ["samsung", /SamsungBrowser\/([0-9\.]+)/],
          ["silk", /\bSilk\/([0-9._-]+)\b/],
          ["miui", /MiuiBrowser\/([0-9\.]+)$/],
          ["beaker", /BeakerBrowser\/([0-9\.]+)/],
          ["edge-chromium", /EdgA?\/([0-9\.]+)/],
          [
            "chromium-webview",
            /(?!Chrom.*OPR)wv\).*Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/,
          ],
          ["chrome", /(?!Chrom.*OPR)Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/],
          ["phantomjs", /PhantomJS\/([0-9\.]+)(:?\s|$)/],
          ["crios", /CriOS\/([0-9\.]+)(:?\s|$)/],
          ["firefox", /Firefox\/([0-9\.]+)(?:\s|$)/],
          ["fxios", /FxiOS\/([0-9\.]+)/],
          ["opera-mini", /Opera Mini.*Version\/([0-9\.]+)/],
          ["opera", /Opera\/([0-9\.]+)(?:\s|$)/],
          ["opera", /OPR\/([0-9\.]+)(:?\s|$)/],
          ["pie", /^Microsoft Pocket Internet Explorer\/(\d+\.\d+)$/],
          [
            "pie",
            /^Mozilla\/\d\.\d+\s\(compatible;\s(?:MSP?IE|MSInternet Explorer) (\d+\.\d+);.*Windows CE.*\)$/,
          ],
          ["netfront", /^Mozilla\/\d\.\d+.*NetFront\/(\d.\d)/],
          ["ie", /Trident\/7\.0.*rv\:([0-9\.]+).*\).*Gecko$/],
          ["ie", /MSIE\s([0-9\.]+);.*Trident\/[4-7].0/],
          ["ie", /MSIE\s(7\.0)/],
          ["bb10", /BB10;\sTouch.*Version\/([0-9\.]+)/],
          ["android", /Android\s([0-9\.]+)/],
          ["ios", /Version\/([0-9\._]+).*Mobile.*Safari.*/],
          ["safari", /Version\/([0-9\._]+).*Safari/],
          ["facebook", /FB[AS]V\/([0-9\.]+)/],
          ["instagram", /Instagram\s([0-9\.]+)/],
          ["ios-webview", /AppleWebKit\/([0-9\.]+).*Mobile/],
          ["ios-webview", /AppleWebKit\/([0-9\.]+).*Gecko\)$/],
          ["curl", /^curl\/([0-9\.]+)$/],
          [
            "searchbot",
            /alexa|bot|crawl(er|ing)|facebookexternalhit|feedburner|google web preview|nagios|postrank|pingdom|slurp|spider|yahoo!|yandex/,
          ],
        ],
        f = [
          ["iOS", /iP(hone|od|ad)/],
          ["Android OS", /Android/],
          ["BlackBerry OS", /BlackBerry|BB10/],
          ["Windows Mobile", /IEMobile/],
          ["Amazon OS", /Kindle/],
          ["Windows 3.11", /Win16/],
          ["Windows 95", /(Windows 95)|(Win95)|(Windows_95)/],
          ["Windows 98", /(Windows 98)|(Win98)/],
          ["Windows 2000", /(Windows NT 5.0)|(Windows 2000)/],
          ["Windows XP", /(Windows NT 5.1)|(Windows XP)/],
          ["Windows Server 2003", /(Windows NT 5.2)/],
          ["Windows Vista", /(Windows NT 6.0)/],
          ["Windows 7", /(Windows NT 6.1)/],
          ["Windows 8", /(Windows NT 6.2)/],
          ["Windows 8.1", /(Windows NT 6.3)/],
          ["Windows 10", /(Windows NT 10.0)/],
          ["Windows ME", /Windows ME/],
          ["Windows CE", /Windows CE|WinCE|Microsoft Pocket Internet Explorer/],
          ["Open BSD", /OpenBSD/],
          ["Sun OS", /SunOS/],
          ["Chrome OS", /CrOS/],
          ["Linux", /(Linux)|(X11)/],
          ["Mac OS", /(Mac_PowerPC)|(Macintosh)/],
          ["QNX", /QNX/],
          ["BeOS", /BeOS/],
          ["OS/2", /OS\/2/],
        ];
      function h(t) {
        return t
          ? p(t)
          : "undefined" == typeof document &&
            "undefined" != typeof navigator &&
            "ReactNative" === navigator.product
          ? new c()
          : "undefined" != typeof navigator
          ? p(navigator.userAgent)
          : void 0 !== r && r.version
          ? new a(r.version.slice(1))
          : null;
      }
      function p(t) {
        var e,
          n =
            "" !== (e = t) &&
            d.reduce(function (t, n) {
              var r = n[0],
                i = n[1];
              if (t) return t;
              var o = i.exec(e);
              return !!o && [r, o];
            }, !1);
        if (!n) return null;
        var r = n[0],
          a = n[1];
        if ("searchbot" === r) return new u();
        var c = a[1] && a[1].split(".").join("_").split("_").slice(0, 3);
        c
          ? c.length < 3 &&
            (c = i(
              i([], c, !0),
              (function (t) {
                for (var e = [], n = 0; n < t; n++) e.push("0");
                return e;
              })(3 - c.length),
              !0
            ))
          : (c = []);
        var h = c.join("."),
          p = (function (t) {
            for (var e = 0, n = f.length; e < n; e++) {
              var r = f[e],
                i = r[0];
              if (r[1].exec(t)) return i;
            }
            return null;
          })(t),
          m = l.exec(t);
        return m && m[1] ? new s(r, h, p, m[1]) : new o(r, h, p);
      }
    },
    42750: (t, e, n) => {
      "use strict";
      n.d(e, { B: () => a });
      var r = n(82885),
        i = 0,
        o = function () {
          return i++;
        },
        a = function () {
          return (0, r.M)(o);
        };
    },
    43585: (t, e, n) => {
      let r = n(29343),
        i = n(81685);
      (e.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }),
        (e.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }),
        (e.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }),
        (e.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }),
        (e.MIXED = { bit: -1 }),
        (e.getCharCountIndicator = function (t, e) {
          if (!t.ccBits) throw Error("Invalid mode: " + t);
          if (!r.isValid(e)) throw Error("Invalid version: " + e);
          return e >= 1 && e < 10
            ? t.ccBits[0]
            : e < 27
            ? t.ccBits[1]
            : t.ccBits[2];
        }),
        (e.getBestModeForData = function (t) {
          return i.testNumeric(t)
            ? e.NUMERIC
            : i.testAlphanumeric(t)
            ? e.ALPHANUMERIC
            : i.testKanji(t)
            ? e.KANJI
            : e.BYTE;
        }),
        (e.toString = function (t) {
          if (t && t.id) return t.id;
          throw Error("Invalid mode");
        }),
        (e.isValid = function (t) {
          return t && t.bit && t.ccBits;
        }),
        (e.from = function (t, n) {
          if (e.isValid(t)) return t;
          try {
            if ("string" != typeof t) throw Error("Param is not a string");
            switch (t.toLowerCase()) {
              case "numeric":
                return e.NUMERIC;
              case "alphanumeric":
                return e.ALPHANUMERIC;
              case "kanji":
                return e.KANJI;
              case "byte":
                return e.BYTE;
              default:
                throw Error("Unknown mode: " + t);
            }
          } catch (t) {
            return n;
          }
        });
    },
    46056: (t, e, n) => {
      "use strict";
      n.d(e, { u: () => c });
      var r = n(9894),
        i = n(90113),
        o = n(77752),
        a = n(35883),
        s = n(81379),
        u = n(67622);
      function c(t) {
        let e,
          l,
          d,
          f,
          h,
          p,
          m,
          g,
          v = t.isNewChainsStale ?? !0;
        return (0, r.U)((r) => ({
          id: "walletConnect",
          name: "WalletConnect",
          type: c.type,
          async setup() {
            let t = await this.getProvider().catch(() => null);
            t &&
              (h || ((h = this.onConnect.bind(this)), t.on("connect", h)),
              m ||
                ((m = this.onSessionDelete.bind(this)),
                t.on("session_delete", m)));
          },
          async connect({ chainId: t, ...e } = {}) {
            try {
              let n = await this.getProvider();
              if (!n) throw new i.N();
              p || ((p = this.onDisplayUri), n.on("display_uri", p));
              let o = t;
              if (!o) {
                let t = (await r.storage?.getItem("state")) ?? {};
                o = r.chains.some((e) => e.id === t.chainId)
                  ? t.chainId
                  : r.chains[0]?.id;
              }
              if (!o) throw Error("No chains found on connector.");
              let s = await this.isChainsStale();
              if ((n.session && s && (await n.disconnect()), !n.session || s)) {
                let t = r.chains.filter((t) => t.id !== o).map((t) => t.id);
                await n.connect({
                  optionalChains: [o, ...t],
                  ...("pairingTopic" in e
                    ? { pairingTopic: e.pairingTopic }
                    : {}),
                }),
                  this.setRequestedChainsIds(r.chains.map((t) => t.id));
              }
              let u = (await n.enable()).map((t) => (0, a.b)(t)),
                c = await this.getChainId();
              return (
                p && (n.removeListener("display_uri", p), (p = void 0)),
                h && (n.removeListener("connect", h), (h = void 0)),
                d ||
                  ((d = this.onAccountsChanged.bind(this)),
                  n.on("accountsChanged", d)),
                f ||
                  ((f = this.onChainChanged.bind(this)),
                  n.on("chainChanged", f)),
                g ||
                  ((g = this.onDisconnect.bind(this)), n.on("disconnect", g)),
                m ||
                  ((m = this.onSessionDelete.bind(this)),
                  n.on("session_delete", m)),
                { accounts: u, chainId: c }
              );
            } catch (t) {
              if (/(user rejected|connection request reset)/i.test(t?.message))
                throw new s.vx(t);
              throw t;
            }
          },
          async disconnect() {
            let t = await this.getProvider();
            try {
              await t?.disconnect();
            } catch (t) {
              if (!/No matching key/i.test(t.message)) throw t;
            } finally {
              f && (t?.removeListener("chainChanged", f), (f = void 0)),
                g && (t?.removeListener("disconnect", g), (g = void 0)),
                h || ((h = this.onConnect.bind(this)), t?.on("connect", h)),
                d && (t?.removeListener("accountsChanged", d), (d = void 0)),
                m && (t?.removeListener("session_delete", m), (m = void 0)),
                this.setRequestedChainsIds([]);
            }
          },
          async getAccounts() {
            return (await this.getProvider()).accounts.map((t) => (0, a.b)(t));
          },
          async getProvider({ chainId: i } = {}) {
            async function o() {
              let e = r.chains.map((t) => t.id);
              if (!e.length) return;
              let { EthereumProvider: i } = await n
                .e(9631)
                .then(n.bind(n, 39631));
              return await i.init({
                ...t,
                disableProviderPing: !0,
                optionalChains: e,
                projectId: t.projectId,
                rpcMap: Object.fromEntries(
                  r.chains.map((t) => {
                    let [e] = (function (t) {
                      let { chain: e } = t,
                        n = e.rpcUrls.default.http[0];
                      if (!t.transports) return [n];
                      let r = t.transports?.[e.id]?.({ chain: e });
                      return (r?.value?.transports || [r]).map(
                        ({ value: t }) => t?.url || n
                      );
                    })({ chain: t, transports: r.transports });
                    return [t.id, e];
                  })
                ),
                showQrModal: t.showQrModal ?? !0,
              });
            }
            return (
              e ||
                (l || (l = o()),
                (e = await l),
                e?.events.setMaxListeners(Number.POSITIVE_INFINITY)),
              i && (await this.switchChain?.({ chainId: i })),
              e
            );
          },
          async getChainId() {
            return (await this.getProvider()).chainId;
          },
          async isAuthorized() {
            try {
              let [t, e] = await Promise.all([
                this.getAccounts(),
                this.getProvider(),
              ]);
              if (!t.length) return !1;
              if ((await this.isChainsStale()) && e.session)
                return await e.disconnect().catch(() => {}), !1;
              return !0;
            } catch {
              return !1;
            }
          },
          async switchChain({ addEthereumChainParameter: t, chainId: e }) {
            let n = await this.getProvider();
            if (!n) throw new i.N();
            let a = r.chains.find((t) => t.id === e);
            if (!a) throw new s.ch(new o.nk());
            try {
              await Promise.all([
                new Promise((t) => {
                  let n = ({ chainId: i }) => {
                    i === e && (r.emitter.off("change", n), t());
                  };
                  r.emitter.on("change", n);
                }),
                n.request({
                  method: "wallet_switchEthereumChain",
                  params: [{ chainId: (0, u.cK)(e) }],
                }),
              ]);
              let t = await this.getRequestedChainsIds();
              return this.setRequestedChainsIds([...t, e]), a;
            } catch (r) {
              if (/(user rejected)/i.test(r.message)) throw new s.vx(r);
              try {
                let r, i;
                (r = t?.blockExplorerUrls
                  ? t.blockExplorerUrls
                  : a.blockExplorers?.default.url
                  ? [a.blockExplorers?.default.url]
                  : []),
                  (i = t?.rpcUrls?.length
                    ? t.rpcUrls
                    : [...a.rpcUrls.default.http]);
                let o = {
                  blockExplorerUrls: r,
                  chainId: (0, u.cK)(e),
                  chainName: t?.chainName ?? a.name,
                  iconUrls: t?.iconUrls,
                  nativeCurrency: t?.nativeCurrency ?? a.nativeCurrency,
                  rpcUrls: i,
                };
                await n.request({
                  method: "wallet_addEthereumChain",
                  params: [o],
                });
                let s = await this.getRequestedChainsIds();
                return this.setRequestedChainsIds([...s, e]), a;
              } catch (t) {
                throw new s.vx(t);
              }
            }
          },
          onAccountsChanged(t) {
            0 === t.length
              ? this.onDisconnect()
              : r.emitter.emit("change", {
                  accounts: t.map((t) => (0, a.b)(t)),
                });
          },
          onChainChanged(t) {
            let e = Number(t);
            r.emitter.emit("change", { chainId: e });
          },
          async onConnect(t) {
            let e = Number(t.chainId),
              n = await this.getAccounts();
            r.emitter.emit("connect", { accounts: n, chainId: e });
          },
          async onDisconnect(t) {
            this.setRequestedChainsIds([]), r.emitter.emit("disconnect");
            let e = await this.getProvider();
            d && (e.removeListener("accountsChanged", d), (d = void 0)),
              f && (e.removeListener("chainChanged", f), (f = void 0)),
              g && (e.removeListener("disconnect", g), (g = void 0)),
              m && (e.removeListener("session_delete", m), (m = void 0)),
              h || ((h = this.onConnect.bind(this)), e.on("connect", h));
          },
          onDisplayUri(t) {
            r.emitter.emit("message", { type: "display_uri", data: t });
          },
          onSessionDelete() {
            this.onDisconnect();
          },
          getNamespaceChainsIds: () =>
            e
              ? e.session?.namespaces.eip155?.accounts?.map((t) =>
                  Number.parseInt(t.split(":")[1] || "")
                ) ?? []
              : [],
          async getRequestedChainsIds() {
            return (
              (await r.storage?.getItem(this.requestedChainsStorageKey)) ?? []
            );
          },
          async isChainsStale() {
            if (!v) return !1;
            let t = r.chains.map((t) => t.id),
              e = this.getNamespaceChainsIds();
            if (e.length && !e.some((e) => t.includes(e))) return !1;
            let n = await this.getRequestedChainsIds();
            return !t.every((t) => n.includes(t));
          },
          async setRequestedChainsIds(t) {
            await r.storage?.setItem(this.requestedChainsStorageKey, t);
          },
          get requestedChainsStorageKey() {
            return `${this.id}.requestedChains`;
          },
        }));
      }
      c.type = "walletConnect";
    },
    46087: (t, e) => {
      let n,
        r = [
          0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581,
          655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706,
          1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196,
          3362, 3532, 3706,
        ];
      (e.getSymbolSize = function (t) {
        if (!t) throw Error('"version" cannot be null or undefined');
        if (t < 1 || t > 40)
          throw Error('"version" should be in range from 1 to 40');
        return 4 * t + 17;
      }),
        (e.getSymbolTotalCodewords = function (t) {
          return r[t];
        }),
        (e.getBCHDigit = function (t) {
          let e = 0;
          for (; 0 !== t; ) e++, (t >>>= 1);
          return e;
        }),
        (e.setToSJISFunction = function (t) {
          if ("function" != typeof t)
            throw Error('"toSJISFunc" is not a valid function.');
          n = t;
        }),
        (e.isKanjiModeEnabled = function () {
          return void 0 !== n;
        }),
        (e.toSJIS = function (t) {
          return n(t);
        });
    },
    46514: (t, e, n) => {
      let r = n(8527);
      (e.render = function (t, e, n) {
        var i;
        let o = n,
          a = e;
        void 0 !== o || (e && e.getContext) || ((o = e), (e = void 0)),
          e ||
            (a = (function () {
              try {
                return document.createElement("canvas");
              } catch (t) {
                throw Error("You need to specify a canvas element");
              }
            })()),
          (o = r.getOptions(o));
        let s = r.getImageWidth(t.modules.size, o),
          u = a.getContext("2d"),
          c = u.createImageData(s, s);
        return (
          r.qrToImageData(c.data, t, o),
          (i = a),
          u.clearRect(0, 0, i.width, i.height),
          i.style || (i.style = {}),
          (i.height = s),
          (i.width = s),
          (i.style.height = s + "px"),
          (i.style.width = s + "px"),
          u.putImageData(c, 0, 0),
          a
        );
      }),
        (e.renderToDataURL = function (t, n, r) {
          let i = r;
          void 0 !== i || (n && n.getContext) || ((i = n), (n = void 0)),
            i || (i = {});
          let o = e.render(t, n, i),
            a = i.type || "image/png",
            s = i.rendererOpts || {};
          return o.toDataURL(a, s.quality);
        });
    },
    50330: (t, e, n) => {
      "use strict";
      t.exports = n(30294);
    },
    51508: (t, e, n) => {
      "use strict";
      n.d(e, { Q: () => r });
      var r = (0, n(12115).createContext)({
        transformPagePoint: function (t) {
          return t;
        },
        isStatic: !1,
        reducedMotion: "never",
      });
    },
    51713: (t, e, n) => {
      "use strict";
      n.d(e, { N: () => v });
      var r = n(39249),
        i = n(12115),
        o = n(10292),
        a = n(29590),
        s = n(97494);
      function u() {
        var t = (0, i.useRef)(!1);
        return (
          (0, s.E)(function () {
            return (
              (t.current = !0),
              function () {
                t.current = !1;
              }
            );
          }, []),
          t
        );
      }
      var c = n(80845),
        l = n(82885),
        d = n(42750),
        f = function (t) {
          var e = t.children,
            n = t.initial,
            o = t.isPresent,
            a = t.onExitComplete,
            s = t.custom,
            u = t.presenceAffectsLayout,
            f = (0, l.M)(h),
            p = (0, d.B)(),
            m = (0, i.useMemo)(
              function () {
                return {
                  id: p,
                  initial: n,
                  isPresent: o,
                  custom: s,
                  onExitComplete: function (t) {
                    var e, n;
                    f.set(t, !0);
                    try {
                      for (
                        var i = (0, r.__values)(f.values()), o = i.next();
                        !o.done;
                        o = i.next()
                      )
                        if (!o.value) return;
                    } catch (t) {
                      e = { error: t };
                    } finally {
                      try {
                        o && !o.done && (n = i.return) && n.call(i);
                      } finally {
                        if (e) throw e.error;
                      }
                    }
                    null == a || a();
                  },
                  register: function (t) {
                    return (
                      f.set(t, !1),
                      function () {
                        return f.delete(t);
                      }
                    );
                  },
                };
              },
              u ? void 0 : [o]
            );
          return (
            (0, i.useMemo)(
              function () {
                f.forEach(function (t, e) {
                  return f.set(e, !1);
                });
              },
              [o]
            ),
            i.useEffect(
              function () {
                o || f.size || null == a || a();
              },
              [o]
            ),
            i.createElement(c.t.Provider, { value: m }, e)
          );
        };
      function h() {
        return new Map();
      }
      var p = n(90869),
        m = n(86811),
        g = function (t) {
          return t.key || "";
        },
        v = function (t) {
          var e,
            n,
            c,
            l,
            d,
            h,
            v = t.children,
            y = t.custom,
            A = t.initial,
            w = void 0 === A || A,
            b = t.onExitComplete,
            E = t.exitBeforeEnter,
            C = t.presenceAffectsLayout,
            x = void 0 === C || C,
            S = (0, r.__read)(
              ((e = u()),
              (c = (n = (0, r.__read)((0, i.useState)(0), 2))[0]),
              (l = n[1]),
              (d = (0, i.useCallback)(
                function () {
                  e.current && l(c + 1);
                },
                [c]
              )),
              [
                (0, i.useCallback)(
                  function () {
                    return a.Ay.postRender(d);
                  },
                  [d]
                ),
                c,
              ]),
              1
            )[0],
            I = (0, i.useContext)(p.L).forceRender;
          I && (S = I);
          var P = u(),
            T =
              ((h = []),
              i.Children.forEach(v, function (t) {
                (0, i.isValidElement)(t) && h.push(t);
              }),
              h),
            k = T,
            M = new Set(),
            B = (0, i.useRef)(k),
            R = (0, i.useRef)(new Map()).current,
            O = (0, i.useRef)(!0);
          if (
            ((0, s.E)(function () {
              (O.current = !1),
                T.forEach(function (t) {
                  var e = g(t);
                  R.set(e, t);
                }),
                (B.current = k);
            }),
            (0, m.l)(function () {
              (O.current = !0), R.clear(), M.clear();
            }),
            O.current)
          )
            return i.createElement(
              i.Fragment,
              null,
              k.map(function (t) {
                return i.createElement(
                  f,
                  {
                    key: g(t),
                    isPresent: !0,
                    initial: !!w && void 0,
                    presenceAffectsLayout: x,
                  },
                  t
                );
              })
            );
          k = (0, r.__spreadArray)([], (0, r.__read)(k), !1);
          for (
            var D = B.current.map(g), L = T.map(g), N = D.length, _ = 0;
            _ < N;
            _++
          ) {
            var U = D[_];
            -1 === L.indexOf(U) && M.add(U);
          }
          return (
            E && M.size && (k = []),
            M.forEach(function (t) {
              if (-1 === L.indexOf(t)) {
                var e = R.get(t);
                if (e) {
                  var n = D.indexOf(t);
                  k.splice(
                    n,
                    0,
                    i.createElement(
                      f,
                      {
                        key: g(e),
                        isPresent: !1,
                        onExitComplete: function () {
                          R.delete(t), M.delete(t);
                          var e = B.current.findIndex(function (e) {
                            return e.key === t;
                          });
                          if ((B.current.splice(e, 1), !M.size)) {
                            if (((B.current = T), !1 === P.current)) return;
                            S(), b && b();
                          }
                        },
                        custom: y,
                        presenceAffectsLayout: x,
                      },
                      e
                    )
                  );
                }
              }
            }),
            (k = k.map(function (t) {
              var e = t.key;
              return M.has(e)
                ? t
                : i.createElement(
                    f,
                    { key: g(t), isPresent: !0, presenceAffectsLayout: x },
                    t
                  );
            })),
            "production" !== o._ &&
              E &&
              k.length > 1 &&
              console.warn(
                "You're attempting to animate multiple children within AnimatePresence, but its exitBeforeEnter prop is set to true. This will lead to odd visual behaviour."
              ),
            i.createElement(
              i.Fragment,
              null,
              M.size
                ? k
                : k.map(function (t) {
                    return (0, i.cloneElement)(t);
                  })
            )
          );
        };
    },
    52260: (t, e, n) => {
      "use strict";
      n.d(e, { y: () => f });
      var r = n(26715),
        i = n(94181),
        o = n(70030),
        a = n(62108),
        s = n(19766),
        u = n(18224),
        c = n(53031),
        l = n(6531),
        d = n(12115);
      function f() {
        var t, e;
        let n =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { query: f = {}, watch: h } = n,
          p = (0, c.U)(n),
          m = (0, r.jE)(),
          g = (0, u.i)({ config: p }),
          v = null != (t = n.chainId) ? t : g,
          y = (function (t, e = {}) {
            return {
              gcTime: 0,
              async queryFn({ queryKey: e }) {
                let { scopeKey: n, ...r } = e[1];
                return (
                  (await (function (t, e = {}) {
                    let { chainId: n, ...r } = e,
                      a = t.getClient({ chainId: n });
                    return (0, o.T)(a, i.G, "getBlockNumber")(r);
                  })(t, r)) ?? null
                );
              },
              queryKey: (function (t = {}) {
                return ["blockNumber", (0, a.xO)(t)];
              })(e),
            };
          })(p, { ...n, chainId: v });
        return (
          !(function () {
            var t;
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              { enabled: n = !0, onBlockNumber: r, config: i, ...a } = e,
              s = (0, c.U)(e),
              f = (0, u.i)({ config: s }),
              h = null != (t = e.chainId) ? t : f;
            (0, d.useEffect)(() => {
              if (n && r)
                return (function (t, e) {
                  let n,
                    r,
                    {
                      syncConnectedChain: i = t._internal.syncConnectedChain,
                      ...a
                    } = e,
                    s = (e) => {
                      n && n();
                      let r = t.getClient({ chainId: e });
                      return (n = (0, o.T)(r, l.q, "watchBlockNumber")(a));
                    },
                    u = s(e.chainId);
                  return (
                    i &&
                      !e.chainId &&
                      (r = t.subscribe(
                        ({ chainId: t }) => t,
                        async (t) => s(t)
                      )),
                    () => {
                      u?.(), r?.();
                    }
                  );
                })(s, { ...a, chainId: h, onBlockNumber: r });
            }, [
              h,
              s,
              n,
              r,
              a.onError,
              a.emitMissed,
              a.emitOnBegin,
              a.poll,
              a.pollingInterval,
              a.syncConnectedChain,
            ]);
          })({
            ...{
              config: n.config,
              chainId: n.chainId,
              ...("object" == typeof h ? h : {}),
            },
            enabled: !!(
              (null == (e = f.enabled) || e) &&
              ("object" == typeof h ? h.enabled : h)
            ),
            onBlockNumber(t) {
              m.setQueryData(y.queryKey, t);
            },
          }),
          (0, s.IT)({ ...f, ...y })
        );
      }
    },
    55908: (t, e, n) => {
      let r = n(46087),
        i = n(58976),
        o = n(34122),
        a = n(79621),
        s = n(37788),
        u = n(645),
        c = n(36517),
        l = n(60519),
        d = n(60061),
        f = n(62202),
        h = n(88252),
        p = n(43585),
        m = n(72920);
      function g(t, e, n) {
        let r,
          i,
          o = t.size,
          a = h.getEncodedBits(e, n);
        for (r = 0; r < 15; r++)
          (i = ((a >> r) & 1) == 1),
            r < 6
              ? t.set(r, 8, i, !0)
              : r < 8
              ? t.set(r + 1, 8, i, !0)
              : t.set(o - 15 + r, 8, i, !0),
            r < 8
              ? t.set(8, o - r - 1, i, !0)
              : r < 9
              ? t.set(8, 15 - r - 1 + 1, i, !0)
              : t.set(8, 15 - r - 1, i, !0);
        t.set(o - 8, 8, 1, !0);
      }
      e.create = function (t, e) {
        let n, h;
        if (void 0 === t || "" === t) throw Error("No input text");
        let v = i.M;
        return (
          void 0 !== e &&
            ((v = i.from(e.errorCorrectionLevel, i.M)),
            (n = f.from(e.version)),
            (h = c.from(e.maskPattern)),
            e.toSJISFunc && r.setToSJISFunction(e.toSJISFunc)),
          (function (t, e, n, i) {
            let h;
            if (Array.isArray(t)) h = m.fromArray(t);
            else if ("string" == typeof t) {
              let r = e;
              if (!r) {
                let e = m.rawSplit(t);
                r = f.getBestVersionForData(e, n);
              }
              h = m.fromString(t, r || 40);
            } else throw Error("Invalid data");
            let v = f.getBestVersionForData(h, n);
            if (!v)
              throw Error(
                "The amount of data is too big to be stored in a QR Code"
              );
            if (e) {
              if (e < v)
                throw Error(
                  "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " +
                    v +
                    ".\n"
                );
            } else e = v;
            let y = (function (t, e, n) {
                let i = new o();
                n.forEach(function (e) {
                  i.put(e.mode.bit, 4),
                    i.put(e.getLength(), p.getCharCountIndicator(e.mode, t)),
                    e.write(i);
                });
                let a =
                  (r.getSymbolTotalCodewords(t) -
                    l.getTotalCodewordsCount(t, e)) *
                  8;
                for (
                  i.getLengthInBits() + 4 <= a && i.put(0, 4);
                  i.getLengthInBits() % 8 != 0;

                )
                  i.putBit(0);
                let s = (a - i.getLengthInBits()) / 8;
                for (let t = 0; t < s; t++) i.put(t % 2 ? 17 : 236, 8);
                return (function (t, e, n) {
                  let i,
                    o,
                    a = r.getSymbolTotalCodewords(e),
                    s = a - l.getTotalCodewordsCount(e, n),
                    u = l.getBlocksCount(e, n),
                    c = a % u,
                    f = u - c,
                    h = Math.floor(a / u),
                    p = Math.floor(s / u),
                    m = p + 1,
                    g = h - p,
                    v = new d(g),
                    y = 0,
                    A = Array(u),
                    w = Array(u),
                    b = 0,
                    E = new Uint8Array(t.buffer);
                  for (let t = 0; t < u; t++) {
                    let e = t < f ? p : m;
                    (A[t] = E.slice(y, y + e)),
                      (w[t] = v.encode(A[t])),
                      (y += e),
                      (b = Math.max(b, e));
                  }
                  let C = new Uint8Array(a),
                    x = 0;
                  for (i = 0; i < b; i++)
                    for (o = 0; o < u; o++)
                      i < A[o].length && (C[x++] = A[o][i]);
                  for (i = 0; i < g; i++)
                    for (o = 0; o < u; o++) C[x++] = w[o][i];
                  return C;
                })(i, t, e);
              })(e, n, h),
              A = new a(r.getSymbolSize(e));
            !(function (t, e) {
              let n = t.size,
                r = u.getPositions(e);
              for (let e = 0; e < r.length; e++) {
                let i = r[e][0],
                  o = r[e][1];
                for (let e = -1; e <= 7; e++)
                  if (!(i + e <= -1) && !(n <= i + e))
                    for (let r = -1; r <= 7; r++)
                      o + r <= -1 ||
                        n <= o + r ||
                        ((e >= 0 && e <= 6 && (0 === r || 6 === r)) ||
                        (r >= 0 && r <= 6 && (0 === e || 6 === e)) ||
                        (e >= 2 && e <= 4 && r >= 2 && r <= 4)
                          ? t.set(i + e, o + r, !0, !0)
                          : t.set(i + e, o + r, !1, !0));
              }
            })(A, e);
            let w = A.size;
            for (let t = 8; t < w - 8; t++) {
              let e = t % 2 == 0;
              A.set(t, 6, e, !0), A.set(6, t, e, !0);
            }
            return (
              !(function (t, e) {
                let n = s.getPositions(e);
                for (let e = 0; e < n.length; e++) {
                  let r = n[e][0],
                    i = n[e][1];
                  for (let e = -2; e <= 2; e++)
                    for (let n = -2; n <= 2; n++)
                      -2 === e ||
                      2 === e ||
                      -2 === n ||
                      2 === n ||
                      (0 === e && 0 === n)
                        ? t.set(r + e, i + n, !0, !0)
                        : t.set(r + e, i + n, !1, !0);
                }
              })(A, e),
              g(A, n, 0),
              e >= 7 &&
                (function (t, e) {
                  let n,
                    r,
                    i,
                    o = t.size,
                    a = f.getEncodedBits(e);
                  for (let e = 0; e < 18; e++)
                    (n = Math.floor(e / 3)),
                      (r = (e % 3) + o - 8 - 3),
                      (i = ((a >> e) & 1) == 1),
                      t.set(n, r, i, !0),
                      t.set(r, n, i, !0);
                })(A, e),
              !(function (t, e) {
                let n = t.size,
                  r = -1,
                  i = n - 1,
                  o = 7,
                  a = 0;
                for (let s = n - 1; s > 0; s -= 2)
                  for (6 === s && s--; ; ) {
                    for (let n = 0; n < 2; n++)
                      if (!t.isReserved(i, s - n)) {
                        let r = !1;
                        a < e.length && (r = ((e[a] >>> o) & 1) == 1),
                          t.set(i, s - n, r),
                          -1 == --o && (a++, (o = 7));
                      }
                    if ((i += r) < 0 || n <= i) {
                      (i -= r), (r = -r);
                      break;
                    }
                  }
              })(A, y),
              isNaN(i) && (i = c.getBestMask(A, g.bind(null, A, n))),
              c.applyMask(i, A),
              g(A, n, i),
              {
                modules: A,
                version: e,
                errorCorrectionLevel: n,
                maskPattern: i,
                segments: h,
              }
            );
          })(t, n, v, h)
        );
      };
    },
    56787: (t, e, n) => {
      "use strict";
      n.d(e, { x: () => u });
      var r = n(39249),
        i = n(12115),
        o = n(51508),
        a = n(95500),
        s = n(82885);
      function u(t) {
        var e = t.children,
          n = t.isValidProp,
          u = (0, r.__rest)(t, ["children", "isValidProp"]);
        n && (0, a.D)(n),
          ((u = (0, r.__assign)(
            (0, r.__assign)({}, (0, i.useContext)(o.Q)),
            u
          )).isStatic = (0, s.M)(function () {
            return u.isStatic;
          }));
        var c = (0, i.useMemo)(
          function () {
            return u;
          },
          [JSON.stringify(u.transition), u.transformPagePoint, u.reducedMotion]
        );
        return i.createElement(o.Q.Provider, { value: c }, e);
      }
    },
    57354: (t, e) => {
      let n = new Uint8Array(512),
        r = new Uint8Array(256);
      !(function () {
        let t = 1;
        for (let e = 0; e < 255; e++)
          (n[e] = t), (r[t] = e), 256 & (t <<= 1) && (t ^= 285);
        for (let t = 255; t < 512; t++) n[t] = n[t - 255];
      })(),
        (e.log = function (t) {
          if (t < 1) throw Error("log(" + t + ")");
          return r[t];
        }),
        (e.exp = function (t) {
          return n[t];
        }),
        (e.mul = function (t, e) {
          return 0 === t || 0 === e ? 0 : n[r[t] + r[e]];
        });
    },
    58976: (t, e) => {
      (e.L = { bit: 1 }),
        (e.M = { bit: 0 }),
        (e.Q = { bit: 3 }),
        (e.H = { bit: 2 }),
        (e.isValid = function (t) {
          return t && void 0 !== t.bit && t.bit >= 0 && t.bit < 4;
        }),
        (e.from = function (t, n) {
          if (e.isValid(t)) return t;
          try {
            if ("string" != typeof t) throw Error("Param is not a string");
            switch (t.toLowerCase()) {
              case "l":
              case "low":
                return e.L;
              case "m":
              case "medium":
                return e.M;
              case "q":
              case "quartile":
                return e.Q;
              case "h":
              case "high":
                return e.H;
              default:
                throw Error("Unknown EC Level: " + t);
            }
          } catch (t) {
            return n;
          }
        });
    },
    60061: (t, e, n) => {
      let r = n(91640);
      function i(t) {
        (this.genPoly = void 0),
          (this.degree = t),
          this.degree && this.initialize(this.degree);
      }
      (i.prototype.initialize = function (t) {
        (this.degree = t), (this.genPoly = r.generateECPolynomial(this.degree));
      }),
        (i.prototype.encode = function (t) {
          if (!this.genPoly) throw Error("Encoder not initialized");
          let e = new Uint8Array(t.length + this.degree);
          e.set(t);
          let n = r.mod(e, this.genPoly),
            i = this.degree - n.length;
          if (i > 0) {
            let t = new Uint8Array(this.degree);
            return t.set(n, i), t;
          }
          return n;
        }),
        (t.exports = i);
    },
    60519: (t, e, n) => {
      let r = n(58976),
        i = [
          1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4,
          4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8,
          10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6,
          11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23,
          25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12,
          23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29,
          40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51,
          60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74,
          24, 47, 65, 77, 25, 49, 68, 81,
        ],
        o = [
          7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48,
          72, 88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110,
          160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308,
          104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280,
          408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546, 650,
          224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504,
          750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952,
          1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140,
          1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350,
          1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590,
          1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860,
          2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430,
        ];
      (e.getBlocksCount = function (t, e) {
        switch (e) {
          case r.L:
            return i[(t - 1) * 4 + 0];
          case r.M:
            return i[(t - 1) * 4 + 1];
          case r.Q:
            return i[(t - 1) * 4 + 2];
          case r.H:
            return i[(t - 1) * 4 + 3];
          default:
            return;
        }
      }),
        (e.getTotalCodewordsCount = function (t, e) {
          switch (e) {
            case r.L:
              return o[(t - 1) * 4 + 0];
            case r.M:
              return o[(t - 1) * 4 + 1];
            case r.Q:
              return o[(t - 1) * 4 + 2];
            case r.H:
              return o[(t - 1) * 4 + 3];
            default:
              return;
          }
        });
    },
    62013: (t, e, n) => {
      let r = n(8527);
      function i(t, e) {
        let n = t.a / 255,
          r = e + '="' + t.hex + '"';
        return n < 1
          ? r + " " + e + '-opacity="' + n.toFixed(2).slice(1) + '"'
          : r;
      }
      function o(t, e, n) {
        let r = t + e;
        return void 0 !== n && (r += " " + n), r;
      }
      e.render = function (t, e, n) {
        let a = r.getOptions(e),
          s = t.modules.size,
          u = t.modules.data,
          c = s + 2 * a.margin,
          l = a.color.light.a
            ? "<path " +
              i(a.color.light, "fill") +
              ' d="M0 0h' +
              c +
              "v" +
              c +
              'H0z"/>'
            : "",
          d =
            "<path " +
            i(a.color.dark, "stroke") +
            ' d="' +
            (function (t, e, n) {
              let r = "",
                i = 0,
                a = !1,
                s = 0;
              for (let u = 0; u < t.length; u++) {
                let c = Math.floor(u % e),
                  l = Math.floor(u / e);
                c || a || (a = !0),
                  t[u]
                    ? (s++,
                      (u > 0 && c > 0 && t[u - 1]) ||
                        ((r += a ? o("M", c + n, 0.5 + l + n) : o("m", i, 0)),
                        (i = 0),
                        (a = !1)),
                      (c + 1 < e && t[u + 1]) || ((r += o("h", s)), (s = 0)))
                    : i++;
              }
              return r;
            })(u, s, a.margin) +
            '"/>',
          f =
            '<svg xmlns="http://www.w3.org/2000/svg" ' +
            (a.width
              ? 'width="' + a.width + '" height="' + a.width + '" '
              : "") +
            ('viewBox="0 0 ' + c + " ") +
            c +
            '" shape-rendering="crispEdges">' +
            l +
            d +
            "</svg>\n";
        return "function" == typeof n && n(null, f), f;
      };
    },
    62202: (t, e, n) => {
      let r = n(46087),
        i = n(60519),
        o = n(58976),
        a = n(43585),
        s = n(29343),
        u = r.getBCHDigit(7973);
      function c(t, e) {
        return a.getCharCountIndicator(t, e) + 4;
      }
      (e.from = function (t, e) {
        return s.isValid(t) ? parseInt(t, 10) : e;
      }),
        (e.getCapacity = function (t, e, n) {
          if (!s.isValid(t)) throw Error("Invalid QR Code version");
          void 0 === n && (n = a.BYTE);
          let o =
            (r.getSymbolTotalCodewords(t) - i.getTotalCodewordsCount(t, e)) * 8;
          if (n === a.MIXED) return o;
          let u = o - c(n, t);
          switch (n) {
            case a.NUMERIC:
              return Math.floor((u / 10) * 3);
            case a.ALPHANUMERIC:
              return Math.floor((u / 11) * 2);
            case a.KANJI:
              return Math.floor(u / 13);
            case a.BYTE:
            default:
              return Math.floor(u / 8);
          }
        }),
        (e.getBestVersionForData = function (t, n) {
          let r,
            i = o.from(n, o.M);
          if (Array.isArray(t)) {
            if (t.length > 1) {
              for (let n = 1; n <= 40; n++)
                if (
                  (function (t, e) {
                    let n = 0;
                    return (
                      t.forEach(function (t) {
                        let r = c(t.mode, e);
                        n += r + t.getBitsLength();
                      }),
                      n
                    );
                  })(t, n) <= e.getCapacity(n, i, a.MIXED)
                )
                  return n;
              return;
            }
            if (0 === t.length) return 1;
            r = t[0];
          } else r = t;
          return (function (t, n, r) {
            for (let i = 1; i <= 40; i++)
              if (n <= e.getCapacity(i, r, t)) return i;
          })(r.mode, r.getLength(), i);
        }),
        (e.getEncodedBits = function (t) {
          if (!s.isValid(t) || t < 7) throw Error("Invalid QR Code version");
          let e = t << 12;
          for (; r.getBCHDigit(e) - u >= 0; )
            e ^= 7973 << (r.getBCHDigit(e) - u);
          return (t << 12) | e;
        });
    },
    62243: (t, e, n) => {
      "use strict";
      var r = n(50330),
        i = {
          childContextTypes: !0,
          contextType: !0,
          contextTypes: !0,
          defaultProps: !0,
          displayName: !0,
          getDefaultProps: !0,
          getDerivedStateFromError: !0,
          getDerivedStateFromProps: !0,
          mixins: !0,
          propTypes: !0,
          type: !0,
        },
        o = {
          name: !0,
          length: !0,
          prototype: !0,
          caller: !0,
          callee: !0,
          arguments: !0,
          arity: !0,
        },
        a = {
          $$typeof: !0,
          compare: !0,
          defaultProps: !0,
          displayName: !0,
          propTypes: !0,
          type: !0,
        },
        s = {};
      function u(t) {
        return r.isMemo(t) ? a : s[t.$$typeof] || i;
      }
      (s[r.ForwardRef] = {
        $$typeof: !0,
        render: !0,
        defaultProps: !0,
        displayName: !0,
        propTypes: !0,
      }),
        (s[r.Memo] = a);
      var c = Object.defineProperty,
        l = Object.getOwnPropertyNames,
        d = Object.getOwnPropertySymbols,
        f = Object.getOwnPropertyDescriptor,
        h = Object.getPrototypeOf,
        p = Object.prototype;
      t.exports = function t(e, n, r) {
        if ("string" != typeof n) {
          if (p) {
            var i = h(n);
            i && i !== p && t(e, i, r);
          }
          var a = l(n);
          d && (a = a.concat(d(n)));
          for (var s = u(e), m = u(n), g = 0; g < a.length; ++g) {
            var v = a[g];
            if (!o[v] && !(r && r[v]) && !(m && m[v]) && !(s && s[v])) {
              var y = f(n, v);
              try {
                c(e, v, y);
              } catch (t) {}
            }
          }
        }
        return e;
      };
    },
    66444: (t, e, n) => {
      let r = n(43585);
      function i(t) {
        (this.mode = r.NUMERIC), (this.data = t.toString());
      }
      (i.getBitsLength = function (t) {
        return 10 * Math.floor(t / 3) + (t % 3 ? (t % 3) * 3 + 1 : 0);
      }),
        (i.prototype.getLength = function () {
          return this.data.length;
        }),
        (i.prototype.getBitsLength = function () {
          return i.getBitsLength(this.data.length);
        }),
        (i.prototype.write = function (t) {
          let e, n, r;
          for (e = 0; e + 3 <= this.data.length; e += 3)
            (r = parseInt(this.data.substr(e, 3), 10)), t.put(r, 10);
          let i = this.data.length - e;
          i > 0 &&
            ((r = parseInt(this.data.substr(e), 10)), t.put(r, 3 * i + 1));
        }),
        (t.exports = i);
    },
    68972: (t, e, n) => {
      "use strict";
      n.d(e, { B: () => r });
      var r = "undefined" != typeof document;
    },
    69184: (t, e, n) => {
      let r = n(43585),
        i = [
          "0",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
          " ",
          "$",
          "%",
          "*",
          "+",
          "-",
          ".",
          "/",
          ":",
        ];
      function o(t) {
        (this.mode = r.ALPHANUMERIC), (this.data = t);
      }
      (o.getBitsLength = function (t) {
        return 11 * Math.floor(t / 2) + (t % 2) * 6;
      }),
        (o.prototype.getLength = function () {
          return this.data.length;
        }),
        (o.prototype.getBitsLength = function () {
          return o.getBitsLength(this.data.length);
        }),
        (o.prototype.write = function (t) {
          let e;
          for (e = 0; e + 2 <= this.data.length; e += 2) {
            let n = 45 * i.indexOf(this.data[e]);
            (n += i.indexOf(this.data[e + 1])), t.put(n, 11);
          }
          this.data.length % 2 && t.put(i.indexOf(this.data[e]), 6);
        }),
        (t.exports = o);
    },
    70872: (t, e, n) => {
      "use strict";
      n.d(e, { q: () => i });
      var r = n(32840);
      function i(t) {
        if (66 !== t.length || 0 !== t.indexOf("[") || 65 !== t.indexOf("]"))
          return null;
        let e = `0x${t.slice(1, 65)}`;
        return (0, r.q)(e) ? e : null;
      }
    },
    72920: (t, e, n) => {
      let r = n(43585),
        i = n(66444),
        o = n(69184),
        a = n(87487),
        s = n(15580),
        u = n(81685),
        c = n(46087),
        l = n(98521);
      function d(t) {
        return unescape(encodeURIComponent(t)).length;
      }
      function f(t, e, n) {
        let r,
          i = [];
        for (; null !== (r = t.exec(n)); )
          i.push({ data: r[0], index: r.index, mode: e, length: r[0].length });
        return i;
      }
      function h(t) {
        let e,
          n,
          i = f(u.NUMERIC, r.NUMERIC, t),
          o = f(u.ALPHANUMERIC, r.ALPHANUMERIC, t);
        return (
          c.isKanjiModeEnabled()
            ? ((e = f(u.BYTE, r.BYTE, t)), (n = f(u.KANJI, r.KANJI, t)))
            : ((e = f(u.BYTE_KANJI, r.BYTE, t)), (n = [])),
          i
            .concat(o, e, n)
            .sort(function (t, e) {
              return t.index - e.index;
            })
            .map(function (t) {
              return { data: t.data, mode: t.mode, length: t.length };
            })
        );
      }
      function p(t, e) {
        switch (e) {
          case r.NUMERIC:
            return i.getBitsLength(t);
          case r.ALPHANUMERIC:
            return o.getBitsLength(t);
          case r.KANJI:
            return s.getBitsLength(t);
          case r.BYTE:
            return a.getBitsLength(t);
        }
      }
      function m(t, e) {
        let n,
          u = r.getBestModeForData(t);
        if ((n = r.from(e, u)) !== r.BYTE && n.bit < u.bit)
          throw Error(
            '"' +
              t +
              '" cannot be encoded with mode ' +
              r.toString(n) +
              ".\n Suggested mode is: " +
              r.toString(u)
          );
        switch ((n === r.KANJI && !c.isKanjiModeEnabled() && (n = r.BYTE), n)) {
          case r.NUMERIC:
            return new i(t);
          case r.ALPHANUMERIC:
            return new o(t);
          case r.KANJI:
            return new s(t);
          case r.BYTE:
            return new a(t);
        }
      }
      (e.fromArray = function (t) {
        return t.reduce(function (t, e) {
          return (
            "string" == typeof e
              ? t.push(m(e, null))
              : e.data && t.push(m(e.data, e.mode)),
            t
          );
        }, []);
      }),
        (e.fromString = function (t, n) {
          let i = (function (t, e) {
              let n = {},
                i = { start: {} },
                o = ["start"];
              for (let a = 0; a < t.length; a++) {
                let s = t[a],
                  u = [];
                for (let t = 0; t < s.length; t++) {
                  let c = s[t],
                    l = "" + a + t;
                  u.push(l), (n[l] = { node: c, lastCount: 0 }), (i[l] = {});
                  for (let t = 0; t < o.length; t++) {
                    let a = o[t];
                    n[a] && n[a].node.mode === c.mode
                      ? ((i[a][l] =
                          p(n[a].lastCount + c.length, c.mode) -
                          p(n[a].lastCount, c.mode)),
                        (n[a].lastCount += c.length))
                      : (n[a] && (n[a].lastCount = c.length),
                        (i[a][l] =
                          p(c.length, c.mode) +
                          4 +
                          r.getCharCountIndicator(c.mode, e)));
                  }
                }
                o = u;
              }
              for (let t = 0; t < o.length; t++) i[o[t]].end = 0;
              return { map: i, table: n };
            })(
              (function (t) {
                let e = [];
                for (let n = 0; n < t.length; n++) {
                  let i = t[n];
                  switch (i.mode) {
                    case r.NUMERIC:
                      e.push([
                        i,
                        {
                          data: i.data,
                          mode: r.ALPHANUMERIC,
                          length: i.length,
                        },
                        { data: i.data, mode: r.BYTE, length: i.length },
                      ]);
                      break;
                    case r.ALPHANUMERIC:
                      e.push([
                        i,
                        { data: i.data, mode: r.BYTE, length: i.length },
                      ]);
                      break;
                    case r.KANJI:
                      e.push([
                        i,
                        { data: i.data, mode: r.BYTE, length: d(i.data) },
                      ]);
                      break;
                    case r.BYTE:
                      e.push([
                        { data: i.data, mode: r.BYTE, length: d(i.data) },
                      ]);
                  }
                }
                return e;
              })(h(t, c.isKanjiModeEnabled())),
              n
            ),
            o = l.find_path(i.map, "start", "end"),
            a = [];
          for (let t = 1; t < o.length - 1; t++) a.push(i.table[o[t]].node);
          return e.fromArray(
            a.reduce(function (t, e) {
              let n = t.length - 1 >= 0 ? t[t.length - 1] : null;
              return (
                n && n.mode === e.mode
                  ? (t[t.length - 1].data += e.data)
                  : t.push(e),
                t
              );
            }, [])
          );
        }),
        (e.rawSplit = function (t) {
          return e.fromArray(h(t, c.isKanjiModeEnabled()));
        });
    },
    78519: (t, e, n) => {
      "use strict";
      function r(
        t,
        { errorInstance: e = Error("timed out"), timeout: n, signal: r }
      ) {
        return new Promise((i, o) => {
          (async () => {
            let a;
            try {
              let s = new AbortController();
              n > 0 &&
                (a = setTimeout(() => {
                  r ? s.abort() : o(e);
                }, n)),
                i(await t({ signal: s?.signal || null }));
            } catch (t) {
              t?.name === "AbortError" && o(e), o(t);
            } finally {
              clearTimeout(a);
            }
          })();
        });
      }
      n.d(e, { w: () => r });
    },
    79621: (t) => {
      function e(t) {
        if (!t || t < 1)
          throw Error("BitMatrix size must be defined and greater than 0");
        (this.size = t),
          (this.data = new Uint8Array(t * t)),
          (this.reservedBit = new Uint8Array(t * t));
      }
      (e.prototype.set = function (t, e, n, r) {
        let i = t * this.size + e;
        (this.data[i] = n), r && (this.reservedBit[i] = !0);
      }),
        (e.prototype.get = function (t, e) {
          return this.data[t * this.size + e];
        }),
        (e.prototype.xor = function (t, e, n) {
          this.data[t * this.size + e] ^= n;
        }),
        (e.prototype.isReserved = function (t, e) {
          return this.reservedBit[t * this.size + e];
        }),
        (t.exports = e);
    },
    80845: (t, e, n) => {
      "use strict";
      n.d(e, { t: () => r });
      var r = (0, n(12115).createContext)(null);
    },
    81586: (t, e, n) => {
      "use strict";
      n.d(e, { $: () => j });
      var r = n(3488),
        i = n(7441);
      class o extends i.C {
        constructor({ data: t }) {
          super(
            "Unable to extract image from metadata. The metadata may be malformed or invalid.",
            {
              metaMessages: [
                "- Metadata must be a JSON object with at least an `image`, `image_url` or `image_data` property.",
                "",
                `Provided data: ${JSON.stringify(t)}`,
              ],
              name: "EnsAvatarInvalidMetadataError",
            }
          );
        }
      }
      class a extends i.C {
        constructor({ reason: t }) {
          super(`ENS NFT avatar URI is invalid. ${t}`, {
            name: "EnsAvatarInvalidNftUriError",
          });
        }
      }
      class s extends i.C {
        constructor({ uri: t }) {
          super(
            `Unable to resolve ENS avatar URI "${t}". The URI may be malformed, invalid, or does not respond with a valid image.`,
            { name: "EnsAvatarUriResolutionError" }
          );
        }
      }
      class u extends i.C {
        constructor({ namespace: t }) {
          super(
            `ENS NFT avatar namespace "${t}" is not supported. Must be "erc721" or "erc1155".`,
            { name: "EnsAvatarUnsupportedNamespaceError" }
          );
        }
      }
      let c =
          /(?<protocol>https?:\/\/[^\/]*|ipfs:\/|ipns:\/|ar:\/)?(?<root>\/)?(?<subpath>ipfs\/|ipns\/)?(?<target>[\w\-.]+)(?<subtarget>\/.*)?/,
        l =
          /^(Qm[1-9A-HJ-NP-Za-km-z]{44,}|b[A-Za-z2-7]{58,}|B[A-Z2-7]{58,}|z[1-9A-HJ-NP-Za-km-z]{48,}|F[0-9A-F]{50,})(\/(?<target>[\w\-.]+))?(?<subtarget>\/.*)?$/,
        d = /^data:([a-zA-Z\-/+]*);base64,([^"].*)/,
        f = /^data:([a-zA-Z\-/+]*)?(;[a-zA-Z0-9].*?)?(,)/;
      async function h(t) {
        try {
          let e = await fetch(t, { method: "HEAD" });
          if (200 === e.status) {
            let t = e.headers.get("content-type");
            return t?.startsWith("image/");
          }
          return !1;
        } catch (e) {
          if (
            ("object" == typeof e && void 0 !== e.response) ||
            !globalThis.hasOwnProperty("Image")
          )
            return !1;
          return new Promise((e) => {
            let n = new Image();
            (n.onload = () => {
              e(!0);
            }),
              (n.onerror = () => {
                e(!1);
              }),
              (n.src = t);
          });
        }
      }
      function p(t, e) {
        return t ? (t.endsWith("/") ? t.slice(0, -1) : t) : e;
      }
      function m({ uri: t, gatewayUrls: e }) {
        let n = d.test(t);
        if (n) return { uri: t, isOnChain: !0, isEncoded: n };
        let r = p(e?.ipfs, "https://ipfs.io"),
          i = p(e?.arweave, "https://arweave.net"),
          o = t.match(c),
          {
            protocol: a,
            subpath: u,
            target: h,
            subtarget: m = "",
          } = o?.groups || {},
          g = "ipns:/" === a || "ipns/" === u,
          v = "ipfs:/" === a || "ipfs/" === u || l.test(t);
        if (t.startsWith("http") && !g && !v) {
          let n = t;
          return (
            e?.arweave && (n = t.replace(/https:\/\/arweave.net/g, e?.arweave)),
            { uri: n, isOnChain: !1, isEncoded: !1 }
          );
        }
        if ((g || v) && h)
          return {
            uri: `${r}/${g ? "ipns" : "ipfs"}/${h}${m}`,
            isOnChain: !1,
            isEncoded: !1,
          };
        if ("ar:/" === a && h)
          return { uri: `${i}/${h}${m || ""}`, isOnChain: !1, isEncoded: !1 };
        let y = t.replace(f, "");
        if (
          (y.startsWith("<svg") && (y = `data:image/svg+xml;base64,${btoa(y)}`),
          y.startsWith("data:") || y.startsWith("{"))
        )
          return { uri: y, isOnChain: !0, isEncoded: !1 };
        throw new s({ uri: t });
      }
      function g(t) {
        if (
          "object" != typeof t ||
          (!("image" in t) && !("image_url" in t) && !("image_data" in t))
        )
          throw new o({ data: t });
        return t.image || t.image_url || t.image_data;
      }
      async function v({ gatewayUrls: t, uri: e }) {
        try {
          let n = await fetch(e).then((t) => t.json());
          return await y({ gatewayUrls: t, uri: g(n) });
        } catch {
          throw new s({ uri: e });
        }
      }
      async function y({ gatewayUrls: t, uri: e }) {
        let { uri: n, isOnChain: r } = m({ uri: e, gatewayUrls: t });
        if (r || (await h(n))) return n;
        throw new s({ uri: e });
      }
      async function A(t, { nft: e }) {
        if ("erc721" === e.namespace)
          return (0, r.J)(t, {
            address: e.contractAddress,
            abi: [
              {
                name: "tokenURI",
                type: "function",
                stateMutability: "view",
                inputs: [{ name: "tokenId", type: "uint256" }],
                outputs: [{ name: "", type: "string" }],
              },
            ],
            functionName: "tokenURI",
            args: [BigInt(e.tokenID)],
          });
        if ("erc1155" === e.namespace)
          return (0, r.J)(t, {
            address: e.contractAddress,
            abi: [
              {
                name: "uri",
                type: "function",
                stateMutability: "view",
                inputs: [{ name: "_id", type: "uint256" }],
                outputs: [{ name: "", type: "string" }],
              },
            ],
            functionName: "uri",
            args: [BigInt(e.tokenID)],
          });
        throw new u({ namespace: e.namespace });
      }
      async function w(t, { gatewayUrls: e, record: n }) {
        return /eip155:/i.test(n)
          ? b(t, { gatewayUrls: e, record: n })
          : y({ uri: n, gatewayUrls: e });
      }
      async function b(t, { gatewayUrls: e, record: n }) {
        let r = (function (t) {
            let e = t;
            e.startsWith("did:nft:") &&
              (e = e.replace("did:nft:", "").replace(/_/g, "/"));
            let [n, r, i] = e.split("/"),
              [o, s] = n.split(":"),
              [u, c] = r.split(":");
            if (!o || "eip155" !== o.toLowerCase())
              throw new a({ reason: "Only EIP-155 supported" });
            if (!s) throw new a({ reason: "Chain ID not found" });
            if (!c) throw new a({ reason: "Contract address not found" });
            if (!i) throw new a({ reason: "Token ID not found" });
            if (!u) throw new a({ reason: "ERC namespace not found" });
            return {
              chainID: Number.parseInt(s),
              namespace: u.toLowerCase(),
              contractAddress: c,
              tokenID: i,
            };
          })(n),
          {
            uri: i,
            isOnChain: o,
            isEncoded: s,
          } = m({ uri: await A(t, { nft: r }), gatewayUrls: e });
        if (
          o &&
          (i.includes("data:application/json;base64,") || i.startsWith("{"))
        )
          return y({
            uri: g(
              JSON.parse(
                s ? atob(i.replace("data:application/json;base64,", "")) : i
              )
            ),
            gatewayUrls: e,
          });
        let u = r.tokenID;
        return (
          "erc1155" === r.namespace &&
            (u = u.replace("0x", "").padStart(64, "0")),
          v({ gatewayUrls: e, uri: i.replace(/(?:0x)?{id}/, u) })
        );
      }
      var E = n(34524),
        C = n(14493),
        x = n(69330),
        S = n(60367),
        I = n(13861),
        P = n(67622),
        T = n(41052),
        k = n(95041),
        M = n(32160),
        B = n(7612);
      async function R(t, e) {
        let {
            blockNumber: n,
            blockTag: i,
            key: o,
            name: a,
            gatewayUrls: s,
            strict: u,
          } = e,
          { chain: c } = t,
          l = (() => {
            if (e.universalResolverAddress) return e.universalResolverAddress;
            if (!c)
              throw Error(
                "client chain not configured. universalResolverAddress is required."
              );
            return (0, I.M)({
              blockNumber: n,
              chain: c,
              contract: "ensUniversalResolver",
            });
          })(),
          d = c?.ensTlds;
        if (d && !d.some((t) => a.endsWith(t))) return null;
        try {
          let e = {
              address: l,
              abi: C.Ag,
              functionName: "resolve",
              args: [
                (0, P.nj)((0, B.F)(a)),
                (0, S.p)({
                  abi: C.SJ,
                  functionName: "text",
                  args: [(0, M.k)(a), o],
                }),
                s ?? [k.J],
              ],
              blockNumber: n,
              blockTag: i,
            },
            u = (0, E.T)(t, r.J, "readContract"),
            c = await u(e);
          if ("0x" === c[0]) return null;
          let d = (0, x.e)({ abi: C.SJ, functionName: "text", data: c[0] });
          return "" === d ? null : d;
        } catch (t) {
          if (u) throw t;
          if ((0, T.J)(t, "resolve")) return null;
          throw t;
        }
      }
      async function O(
        t,
        {
          blockNumber: e,
          blockTag: n,
          assetGatewayUrls: r,
          name: i,
          gatewayUrls: o,
          strict: a,
          universalResolverAddress: s,
        }
      ) {
        let u = await (0, E.T)(
          t,
          R,
          "getEnsText"
        )({
          blockNumber: e,
          blockTag: n,
          key: "avatar",
          name: i,
          universalResolverAddress: s,
          gatewayUrls: o,
          strict: a,
        });
        if (!u) return null;
        try {
          return await w(t, { record: u, gatewayUrls: r });
        } catch {
          return null;
        }
      }
      var D = n(70030),
        L = n(62108),
        N = n(19766),
        _ = n(18224),
        U = n(53031);
      function j() {
        var t, e;
        let n =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { name: r, query: i = {} } = n,
          o = (0, U.U)(n),
          a = (0, _.i)({ config: o }),
          s = (function (t, e = {}) {
            return {
              async queryFn({ queryKey: e }) {
                let { name: n, scopeKey: r, ...i } = e[1];
                if (!n) throw Error("name is required");
                let { chainId: o, ...a } = { ...i, name: n },
                  s = t.getClient({ chainId: o });
                return (0, D.T)(s, O, "getEnsAvatar")(a);
              },
              queryKey: (function (t = {}) {
                return ["ensAvatar", (0, L.xO)(t)];
              })(e),
            };
          })(o, { ...n, chainId: null != (t = n.chainId) ? t : a }),
          u = !!(r && (null == (e = i.enabled) || e));
        return (0, N.IT)({ ...i, ...s, enabled: u });
      }
    },
    81685: (t, e) => {
      let n = "[0-9]+",
        r =
          "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+",
        i =
          "(?:(?![A-Z0-9 $%*+\\-./:]|" +
          (r = r.replace(/u/g, "\\u")) +
          ")(?:.|[\r\n]))+";
      (e.KANJI = RegExp(r, "g")),
        (e.BYTE_KANJI = RegExp("[^A-Z0-9 $%*+\\-./:]+", "g")),
        (e.BYTE = RegExp(i, "g")),
        (e.NUMERIC = RegExp(n, "g")),
        (e.ALPHANUMERIC = RegExp("[A-Z $%*+\\-./:]+", "g"));
      let o = RegExp("^" + r + "$"),
        a = RegExp("^" + n + "$"),
        s = RegExp("^[A-Z0-9 $%*+\\-./:]+$");
      (e.testKanji = function (t) {
        return o.test(t);
      }),
        (e.testNumeric = function (t) {
          return a.test(t);
        }),
        (e.testAlphanumeric = function (t) {
          return s.test(t);
        });
    },
    82661: (t) => {
      "use strict";
      var e = Object.prototype.hasOwnProperty,
        n = "~";
      function r() {}
      function i(t, e, n) {
        (this.fn = t), (this.context = e), (this.once = n || !1);
      }
      function o(t, e, r, o, a) {
        if ("function" != typeof r)
          throw TypeError("The listener must be a function");
        var s = new i(r, o || t, a),
          u = n ? n + e : e;
        return (
          t._events[u]
            ? t._events[u].fn
              ? (t._events[u] = [t._events[u], s])
              : t._events[u].push(s)
            : ((t._events[u] = s), t._eventsCount++),
          t
        );
      }
      function a(t, e) {
        0 == --t._eventsCount ? (t._events = new r()) : delete t._events[e];
      }
      function s() {
        (this._events = new r()), (this._eventsCount = 0);
      }
      Object.create &&
        ((r.prototype = Object.create(null)), new r().__proto__ || (n = !1)),
        (s.prototype.eventNames = function () {
          var t,
            r,
            i = [];
          if (0 === this._eventsCount) return i;
          for (r in (t = this._events))
            e.call(t, r) && i.push(n ? r.slice(1) : r);
          return Object.getOwnPropertySymbols
            ? i.concat(Object.getOwnPropertySymbols(t))
            : i;
        }),
        (s.prototype.listeners = function (t) {
          var e = n ? n + t : t,
            r = this._events[e];
          if (!r) return [];
          if (r.fn) return [r.fn];
          for (var i = 0, o = r.length, a = Array(o); i < o; i++)
            a[i] = r[i].fn;
          return a;
        }),
        (s.prototype.listenerCount = function (t) {
          var e = n ? n + t : t,
            r = this._events[e];
          return r ? (r.fn ? 1 : r.length) : 0;
        }),
        (s.prototype.emit = function (t, e, r, i, o, a) {
          var s = n ? n + t : t;
          if (!this._events[s]) return !1;
          var u,
            c,
            l = this._events[s],
            d = arguments.length;
          if (l.fn) {
            switch ((l.once && this.removeListener(t, l.fn, void 0, !0), d)) {
              case 1:
                return l.fn.call(l.context), !0;
              case 2:
                return l.fn.call(l.context, e), !0;
              case 3:
                return l.fn.call(l.context, e, r), !0;
              case 4:
                return l.fn.call(l.context, e, r, i), !0;
              case 5:
                return l.fn.call(l.context, e, r, i, o), !0;
              case 6:
                return l.fn.call(l.context, e, r, i, o, a), !0;
            }
            for (c = 1, u = Array(d - 1); c < d; c++) u[c - 1] = arguments[c];
            l.fn.apply(l.context, u);
          } else {
            var f,
              h = l.length;
            for (c = 0; c < h; c++)
              switch (
                (l[c].once && this.removeListener(t, l[c].fn, void 0, !0), d)
              ) {
                case 1:
                  l[c].fn.call(l[c].context);
                  break;
                case 2:
                  l[c].fn.call(l[c].context, e);
                  break;
                case 3:
                  l[c].fn.call(l[c].context, e, r);
                  break;
                case 4:
                  l[c].fn.call(l[c].context, e, r, i);
                  break;
                default:
                  if (!u)
                    for (f = 1, u = Array(d - 1); f < d; f++)
                      u[f - 1] = arguments[f];
                  l[c].fn.apply(l[c].context, u);
              }
          }
          return !0;
        }),
        (s.prototype.on = function (t, e, n) {
          return o(this, t, e, n, !1);
        }),
        (s.prototype.once = function (t, e, n) {
          return o(this, t, e, n, !0);
        }),
        (s.prototype.removeListener = function (t, e, r, i) {
          var o = n ? n + t : t;
          if (!this._events[o]) return this;
          if (!e) return a(this, o), this;
          var s = this._events[o];
          if (s.fn)
            s.fn !== e ||
              (i && !s.once) ||
              (r && s.context !== r) ||
              a(this, o);
          else {
            for (var u = 0, c = [], l = s.length; u < l; u++)
              (s[u].fn !== e ||
                (i && !s[u].once) ||
                (r && s[u].context !== r)) &&
                c.push(s[u]);
            c.length
              ? (this._events[o] = 1 === c.length ? c[0] : c)
              : a(this, o);
          }
          return this;
        }),
        (s.prototype.removeAllListeners = function (t) {
          var e;
          return (
            t
              ? ((e = n ? n + t : t), this._events[e] && a(this, e))
              : ((this._events = new r()), (this._eventsCount = 0)),
            this
          );
        }),
        (s.prototype.off = s.prototype.removeListener),
        (s.prototype.addListener = s.prototype.on),
        (s.prefixed = n),
        (s.EventEmitter = s),
        (t.exports = s);
    },
    82885: (t, e, n) => {
      "use strict";
      n.d(e, { M: () => i });
      var r = n(12115);
      function i(t) {
        var e = (0, r.useRef)(null);
        return null === e.current && (e.current = t()), e.current;
      }
    },
    84633: (t, e, n) => {
      "use strict";
      n.d(e, { S: () => b });
      var r = n(14493),
        i = n(69330),
        o = n(60367),
        a = n(13861),
        s = n(54335),
        u = n(67622),
        c = n(41052),
        l = n(95041),
        d = n(32160),
        f = n(7612),
        h = n(34524),
        p = n(3488);
      async function m(t, e) {
        let {
            blockNumber: n,
            blockTag: m,
            coinType: g,
            name: v,
            gatewayUrls: y,
            strict: A,
          } = e,
          { chain: w } = t,
          b = (() => {
            if (e.universalResolverAddress) return e.universalResolverAddress;
            if (!w)
              throw Error(
                "client chain not configured. universalResolverAddress is required."
              );
            return (0, a.M)({
              blockNumber: n,
              chain: w,
              contract: "ensUniversalResolver",
            });
          })(),
          E = w?.ensTlds;
        if (E && !E.some((t) => v.endsWith(t))) return null;
        try {
          let e = (0, o.p)({
              abi: r.Rm,
              functionName: "addr",
              ...(null != g
                ? { args: [(0, d.k)(v), BigInt(g)] }
                : { args: [(0, d.k)(v)] }),
            }),
            a = {
              address: b,
              abi: r.Ag,
              functionName: "resolve",
              args: [(0, u.nj)((0, f.F)(v)), e, y ?? [l.J]],
              blockNumber: n,
              blockTag: m,
            },
            c = (0, h.T)(t, p.J, "readContract"),
            A = await c(a);
          if ("0x" === A[0]) return null;
          let w = (0, i.e)({
            abi: r.Rm,
            args: null != g ? [(0, d.k)(v), BigInt(g)] : void 0,
            functionName: "addr",
            data: A[0],
          });
          if ("0x" === w || "0x00" === (0, s.B)(w)) return null;
          return w;
        } catch (t) {
          if (A) throw t;
          if ((0, c.J)(t, "resolve")) return null;
          throw t;
        }
      }
      var g = n(70030),
        v = n(62108),
        y = n(19766),
        A = n(18224),
        w = n(53031);
      function b() {
        var t, e;
        let n =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { name: r, query: i = {} } = n,
          o = (0, w.U)(n),
          a = (0, A.i)({ config: o }),
          s = (function (t, e = {}) {
            return {
              async queryFn({ queryKey: e }) {
                let { name: n, scopeKey: r, ...i } = e[1];
                if (!n) throw Error("name is required");
                let { chainId: o, ...a } = { ...i, name: n },
                  s = t.getClient({ chainId: o });
                return (0, g.T)(s, m, "getEnsAddress")(a);
              },
              queryKey: (function (t = {}) {
                return ["ensAddress", (0, v.xO)(t)];
              })(e),
            };
          })(o, { ...n, chainId: null != (t = n.chainId) ? t : a }),
          u = !!(r && (null == (e = i.enabled) || e));
        return (0, y.IT)({ ...i, ...s, enabled: u });
      }
    },
    86811: (t, e, n) => {
      "use strict";
      n.d(e, { l: () => i });
      var r = n(12115);
      function i(t) {
        return (0, r.useEffect)(function () {
          return function () {
            return t();
          };
        }, []);
      }
    },
    87332: (t, e, n) => {
      "use strict";
      n.d(e, { U: () => a });
      var r = n(87660),
        i = n(12115),
        o = n(53031);
      function a() {
        let t =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { onConnect: e, onDisconnect: n } = t,
          a = (0, o.U)(t);
        (0, i.useEffect)(
          () =>
            (0, r.F)(a, {
              onChange(t, r) {
                if (
                  ("reconnecting" === r.status ||
                    ("connecting" === r.status && void 0 === r.address)) &&
                  "connected" === t.status
                ) {
                  let {
                      address: n,
                      addresses: i,
                      chain: o,
                      chainId: a,
                      connector: s,
                    } = t,
                    u = "reconnecting" === r.status || void 0 === r.status;
                  null == e ||
                    e({
                      address: n,
                      addresses: i,
                      chain: o,
                      chainId: a,
                      connector: s,
                      isReconnected: u,
                    });
                } else
                  "connected" === r.status &&
                    "disconnected" === t.status &&
                    (null == n || n());
              },
            }),
          [a, e, n]
        );
      }
    },
    87487: (t, e, n) => {
      let r = n(43585);
      function i(t) {
        (this.mode = r.BYTE),
          "string" == typeof t
            ? (this.data = new TextEncoder().encode(t))
            : (this.data = new Uint8Array(t));
      }
      (i.getBitsLength = function (t) {
        return 8 * t;
      }),
        (i.prototype.getLength = function () {
          return this.data.length;
        }),
        (i.prototype.getBitsLength = function () {
          return i.getBitsLength(this.data.length);
        }),
        (i.prototype.write = function (t) {
          for (let e = 0, n = this.data.length; e < n; e++)
            t.put(this.data[e], 8);
        }),
        (t.exports = i);
    },
    88252: (t, e, n) => {
      let r = n(46087),
        i = r.getBCHDigit(1335);
      e.getEncodedBits = function (t, e) {
        let n = (t.bit << 3) | e,
          o = n << 10;
        for (; r.getBCHDigit(o) - i >= 0; ) o ^= 1335 << (r.getBCHDigit(o) - i);
        return ((n << 10) | o) ^ 21522;
      };
    },
    90869: (t, e, n) => {
      "use strict";
      n.d(e, { L: () => r });
      var r = (0, n(12115).createContext)({});
    },
    91640: (t, e, n) => {
      let r = n(57354);
      (e.mul = function (t, e) {
        let n = new Uint8Array(t.length + e.length - 1);
        for (let i = 0; i < t.length; i++)
          for (let o = 0; o < e.length; o++) n[i + o] ^= r.mul(t[i], e[o]);
        return n;
      }),
        (e.mod = function (t, e) {
          let n = new Uint8Array(t);
          for (; n.length - e.length >= 0; ) {
            let t = n[0];
            for (let i = 0; i < e.length; i++) n[i] ^= r.mul(e[i], t);
            let i = 0;
            for (; i < n.length && 0 === n[i]; ) i++;
            n = n.slice(i);
          }
          return n;
        }),
        (e.generateECPolynomial = function (t) {
          let n = new Uint8Array([1]);
          for (let i = 0; i < t; i++)
            n = e.mul(n, new Uint8Array([1, r.exp(i)]));
          return n;
        });
    },
    94676: (t) => {
      t.exports = function () {
        return (
          "function" == typeof Promise &&
          Promise.prototype &&
          Promise.prototype.then
        );
      };
    },
    95041: (t, e, n) => {
      "use strict";
      n.d(e, { X: () => v, J: () => g });
      var r = n(14493),
        i = n(29995),
        o = n(99702),
        a = n(93727),
        s = n(21135),
        u = n(43935),
        c = n(21159),
        l = n(79731),
        d = n(95418),
        f = n(57535);
      let h = "/docs/contract/encodeErrorResult";
      function p(t) {
        let { abi: e, errorName: n, args: r } = t,
          i = e[0];
        if (n) {
          let t = (0, f.iY)({ abi: e, args: r, name: n });
          if (!t) throw new o.yy(n, { docsPath: h });
          i = t;
        }
        if ("error" !== i.type) throw new o.yy(void 0, { docsPath: h });
        let a = (0, c.B)(i),
          u = (0, s.V)(a),
          p = "0x";
        if (r && r.length > 0) {
          if (!i.inputs) throw new o.ZP(i.name, { docsPath: h });
          p = (0, d.h)(i.inputs, r);
        }
        return (0, l.aP)([u, p]);
      }
      let m = "/docs/contract/encodeFunctionResult",
        g = "x-batch-gateway:true";
      async function v(t) {
        let { data: e, ccipRequest: n } = t,
          {
            args: [l],
          } = (function (t) {
            let { abi: e, data: n } = t,
              r = (0, a.di)(n, 0, 4),
              i = e.find(
                (t) => "function" === t.type && r === (0, s.V)((0, c.B)(t))
              );
            if (!i)
              throw new o.EB(r, {
                docsPath: "/docs/contract/decodeFunctionData",
              });
            return {
              functionName: i.name,
              args:
                "inputs" in i && i.inputs && i.inputs.length > 0
                  ? (0, u.n)(i.inputs, (0, a.di)(n, 4))
                  : void 0,
            };
          })({ abi: r.b2, data: e }),
          h = [],
          g = [];
        return (
          await Promise.all(
            l.map(async (t, e) => {
              try {
                (g[e] = await n(t)), (h[e] = !1);
              } catch (t) {
                var o;
                (h[e] = !0),
                  (g[e] =
                    "HttpRequestError" === (o = t).name && o.status
                      ? p({
                          abi: r.b2,
                          errorName: "HttpError",
                          args: [o.status, o.shortMessage],
                        })
                      : p({
                          abi: [i.Mc],
                          errorName: "Error",
                          args: [
                            "shortMessage" in o ? o.shortMessage : o.message,
                          ],
                        }));
              }
            })
          ),
          (function (t) {
            let { abi: e, functionName: n, result: r } = t,
              i = e[0];
            if (n) {
              let t = (0, f.iY)({ abi: e, name: n });
              if (!t) throw new o.Iz(n, { docsPath: m });
              i = t;
            }
            if ("function" !== i.type) throw new o.Iz(void 0, { docsPath: m });
            if (!i.outputs) throw new o.MR(i.name, { docsPath: m });
            let a = (() => {
              if (0 === i.outputs.length) return [];
              if (1 === i.outputs.length) return [r];
              if (Array.isArray(r)) return r;
              throw new o.dm(r);
            })();
            return (0, d.h)(i.outputs, a);
          })({ abi: r.b2, functionName: "query", result: [h, g] })
        );
      }
    },
    95500: (t, e, n) => {
      "use strict";
      n.d(e, { J: () => s, D: () => a });
      var r = new Set([
        "initial",
        "animate",
        "exit",
        "style",
        "variants",
        "transition",
        "transformTemplate",
        "transformValues",
        "custom",
        "inherit",
        "layout",
        "layoutId",
        "layoutDependency",
        "onLayoutAnimationStart",
        "onLayoutAnimationComplete",
        "onLayoutMeasure",
        "onBeforeLayoutMeasure",
        "onAnimationStart",
        "onAnimationComplete",
        "onUpdate",
        "onDragStart",
        "onDrag",
        "onDragEnd",
        "onMeasureDragConstraints",
        "onDirectionLock",
        "onDragTransitionEnd",
        "drag",
        "dragControls",
        "dragListener",
        "dragConstraints",
        "dragDirectionLock",
        "dragSnapToOrigin",
        "_dragX",
        "_dragY",
        "dragElastic",
        "dragMomentum",
        "dragPropagation",
        "dragTransition",
        "whileDrag",
        "onPan",
        "onPanStart",
        "onPanEnd",
        "onPanSessionStart",
        "onTap",
        "onTapStart",
        "onTapCancel",
        "onHoverStart",
        "onHoverEnd",
        "whileFocus",
        "whileTap",
        "whileHover",
        "whileInView",
        "onViewportEnter",
        "onViewportLeave",
        "viewport",
        "layoutScroll",
      ]);
      function i(t) {
        return r.has(t);
      }
      var o = function (t) {
        return !i(t);
      };
      function a(t) {
        t &&
          (o = function (e) {
            return e.startsWith("on") ? !i(e) : t(e);
          });
      }
      try {
        a(require("@emotion/is-prop-valid").default);
      } catch (t) {}
      function s(t, e, n) {
        var r = {};
        for (var a in t)
          (o(a) ||
            (!0 === n && i(a)) ||
            (!e && !i(a)) ||
            (t.draggable && a.startsWith("onDrag"))) &&
            (r[a] = t[a]);
        return r;
      }
    },
    97494: (t, e, n) => {
      "use strict";
      n.d(e, { E: () => i });
      var r = n(12115),
        i = n(68972).B ? r.useLayoutEffect : r.useEffect;
    },
    98521: (t) => {
      "use strict";
      var e = {
        single_source_shortest_paths: function (t, n, r) {
          var i,
            o,
            a,
            s,
            u,
            c,
            l,
            d = {},
            f = {};
          f[n] = 0;
          var h = e.PriorityQueue.make();
          for (h.push(n, 0); !h.empty(); )
            for (a in ((o = (i = h.pop()).value),
            (s = i.cost),
            (u = t[o] || {})))
              u.hasOwnProperty(a) &&
                ((c = s + u[a]),
                (l = f[a]),
                (void 0 === f[a] || l > c) &&
                  ((f[a] = c), h.push(a, c), (d[a] = o)));
          if (void 0 !== r && void 0 === f[r])
            throw Error(
              ["Could not find a path from ", n, " to ", r, "."].join("")
            );
          return d;
        },
        extract_shortest_path_from_predecessor_list: function (t, e) {
          for (var n = [], r = e; r; ) n.push(r), t[r], (r = t[r]);
          return n.reverse(), n;
        },
        find_path: function (t, n, r) {
          var i = e.single_source_shortest_paths(t, n, r);
          return e.extract_shortest_path_from_predecessor_list(i, r);
        },
        PriorityQueue: {
          make: function (t) {
            var n,
              r = e.PriorityQueue,
              i = {};
            for (n in ((t = t || {}), r)) r.hasOwnProperty(n) && (i[n] = r[n]);
            return (i.queue = []), (i.sorter = t.sorter || r.default_sorter), i;
          },
          default_sorter: function (t, e) {
            return t.cost - e.cost;
          },
          push: function (t, e) {
            this.queue.push({ value: t, cost: e }),
              this.queue.sort(this.sorter);
          },
          pop: function () {
            return this.queue.shift();
          },
          empty: function () {
            return 0 === this.queue.length;
          },
        },
      };
      t.exports = e;
    },
  },
]);
