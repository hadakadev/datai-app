(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2700],
  {
    4147: (e) => {
      e.exports = {
        style: { fontFamily: "'Geist', 'Geist Fallback'", fontStyle: "normal" },
        className: "__className_5cfdac",
        variable: "__variable_5cfdac",
      };
    },
    16860: (e, t, a) => {
      "use strict";
      a.d(t, { m: () => c });
      var i = a(9894),
        s = a(77752),
        n = a(35883),
        r = a(81379),
        o = a(67622);
      function c(e = {}) {
        var t, u;
        let l, h, d, f, m, p, y, g, b;
        return "3" === e.version || e.headlessMode
          ? ((t = e),
            (0, i.U)((e) => ({
              id: "coinbaseWalletSDK",
              name: "Coinbase Wallet",
              rdns: "com.coinbase.wallet",
              type: c.type,
              async connect({ chainId: e } = {}) {
                try {
                  let t = await this.getProvider(),
                    a = (
                      await t.request({ method: "eth_requestAccounts" })
                    ).map((e) => (0, n.b)(e));
                  d ||
                    ((d = this.onAccountsChanged.bind(this)),
                    t.on("accountsChanged", d)),
                    f ||
                      ((f = this.onChainChanged.bind(this)),
                      t.on("chainChanged", f)),
                    m ||
                      ((m = this.onDisconnect.bind(this)),
                      t.on("disconnect", m));
                  let i = await this.getChainId();
                  if (e && i !== e) {
                    let t = await this.switchChain({ chainId: e }).catch(
                      (e) => {
                        if (e.code === r.vx.code) throw e;
                        return { id: i };
                      }
                    );
                    i = t?.id ?? i;
                  }
                  return { accounts: a, chainId: i };
                } catch (e) {
                  if (
                    /(user closed modal|accounts received is empty|user denied account)/i.test(
                      e.message
                    )
                  )
                    throw new r.vx(e);
                  throw e;
                }
              },
              async disconnect() {
                let e = await this.getProvider();
                d && (e.removeListener("accountsChanged", d), (d = void 0)),
                  f && (e.removeListener("chainChanged", f), (f = void 0)),
                  m && (e.removeListener("disconnect", m), (m = void 0)),
                  e.disconnect(),
                  e.close();
              },
              async getAccounts() {
                let e = await this.getProvider();
                return (await e.request({ method: "eth_accounts" })).map((e) =>
                  (0, n.b)(e)
                );
              },
              async getChainId() {
                let e = await this.getProvider();
                return Number(await e.request({ method: "eth_chainId" }));
              },
              async getProvider() {
                if (!h) {
                  l = new (await (async () => {
                    let { default: e } = await Promise.all([
                      a.e(6503),
                      a.e(2524),
                      a.e(9466),
                    ]).then(a.t.bind(a, 62524, 19));
                    return "function" != typeof e &&
                      "function" == typeof e.default
                      ? e.default
                      : e;
                  })())({ ...t, reloadOnDisconnect: !1 });
                  let i = l.walletExtension?.getChainId(),
                    s =
                      e.chains.find((e) =>
                        t.chainId ? e.id === t.chainId : e.id === i
                      ) || e.chains[0],
                    n = t.chainId || s?.id,
                    r = t.jsonRpcUrl || s?.rpcUrls.default.http[0];
                  h = l.makeWeb3Provider(r, n);
                }
                return h;
              },
              async isAuthorized() {
                try {
                  return !!(await this.getAccounts()).length;
                } catch {
                  return !1;
                }
              },
              async switchChain({ addEthereumChainParameter: t, chainId: a }) {
                let i = e.chains.find((e) => e.id === a);
                if (!i) throw new r.ch(new s.nk());
                let n = await this.getProvider();
                try {
                  return (
                    await n.request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, o.cK)(i.id) }],
                    }),
                    i
                  );
                } catch (e) {
                  if (4902 === e.code)
                    try {
                      let e, s;
                      (e = t?.blockExplorerUrls
                        ? t.blockExplorerUrls
                        : i.blockExplorers?.default.url
                        ? [i.blockExplorers?.default.url]
                        : []),
                        (s = t?.rpcUrls?.length
                          ? t.rpcUrls
                          : [i.rpcUrls.default?.http[0] ?? ""]);
                      let r = {
                        blockExplorerUrls: e,
                        chainId: (0, o.cK)(a),
                        chainName: t?.chainName ?? i.name,
                        iconUrls: t?.iconUrls,
                        nativeCurrency: t?.nativeCurrency ?? i.nativeCurrency,
                        rpcUrls: s,
                      };
                      return (
                        await n.request({
                          method: "wallet_addEthereumChain",
                          params: [r],
                        }),
                        i
                      );
                    } catch (e) {
                      throw new r.vx(e);
                    }
                  throw new r.ch(e);
                }
              },
              onAccountsChanged(t) {
                0 === t.length
                  ? this.onDisconnect()
                  : e.emitter.emit("change", {
                      accounts: t.map((e) => (0, n.b)(e)),
                    });
              },
              onChainChanged(t) {
                let a = Number(t);
                e.emitter.emit("change", { chainId: a });
              },
              async onDisconnect(t) {
                e.emitter.emit("disconnect");
                let a = await this.getProvider();
                d && (a.removeListener("accountsChanged", d), (d = void 0)),
                  f && (a.removeListener("chainChanged", f), (f = void 0)),
                  m && (a.removeListener("disconnect", m), (m = void 0));
              },
            })))
          : ((u = e),
            (0, i.U)((e) => ({
              id: "coinbaseWalletSDK",
              name: "Coinbase Wallet",
              rdns: "com.coinbase.wallet",
              type: c.type,
              async connect({ chainId: e, ...t } = {}) {
                try {
                  let a = await this.getProvider(),
                    i = (
                      await a.request({
                        method: "eth_requestAccounts",
                        params:
                          "instantOnboarding" in t && t.instantOnboarding
                            ? [{ onboarding: "instant" }]
                            : [],
                      })
                    ).map((e) => (0, n.b)(e));
                  y ||
                    ((y = this.onAccountsChanged.bind(this)),
                    a.on("accountsChanged", y)),
                    g ||
                      ((g = this.onChainChanged.bind(this)),
                      a.on("chainChanged", g)),
                    b ||
                      ((b = this.onDisconnect.bind(this)),
                      a.on("disconnect", b));
                  let s = await this.getChainId();
                  if (e && s !== e) {
                    let t = await this.switchChain({ chainId: e }).catch(
                      (e) => {
                        if (e.code === r.vx.code) throw e;
                        return { id: s };
                      }
                    );
                    s = t?.id ?? s;
                  }
                  return { accounts: i, chainId: s };
                } catch (e) {
                  if (
                    /(user closed modal|accounts received is empty|user denied account|request rejected)/i.test(
                      e.message
                    )
                  )
                    throw new r.vx(e);
                  throw e;
                }
              },
              async disconnect() {
                let e = await this.getProvider();
                y && (e.removeListener("accountsChanged", y), (y = void 0)),
                  g && (e.removeListener("chainChanged", g), (g = void 0)),
                  b && (e.removeListener("disconnect", b), (b = void 0)),
                  e.disconnect(),
                  e.close?.();
              },
              async getAccounts() {
                let e = await this.getProvider();
                return (await e.request({ method: "eth_accounts" })).map((e) =>
                  (0, n.b)(e)
                );
              },
              async getChainId() {
                let e = await this.getProvider();
                return Number(await e.request({ method: "eth_chainId" }));
              },
              async getProvider() {
                if (!p) {
                  let t =
                      "string" == typeof u.preference
                        ? { options: u.preference }
                        : {
                            ...u.preference,
                            options: u.preference?.options ?? "all",
                          },
                    { createCoinbaseWalletSDK: i } = await Promise.all([
                      a.e(2288),
                      a.e(3746),
                    ]).then(a.bind(a, 3746));
                  p = i({
                    ...u,
                    appChainIds: e.chains.map((e) => e.id),
                    preference: t,
                  }).getProvider();
                }
                return p;
              },
              async isAuthorized() {
                try {
                  return !!(await this.getAccounts()).length;
                } catch {
                  return !1;
                }
              },
              async switchChain({ addEthereumChainParameter: t, chainId: a }) {
                let i = e.chains.find((e) => e.id === a);
                if (!i) throw new r.ch(new s.nk());
                let n = await this.getProvider();
                try {
                  return (
                    await n.request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, o.cK)(i.id) }],
                    }),
                    i
                  );
                } catch (e) {
                  if (4902 === e.code)
                    try {
                      let e, s;
                      (e = t?.blockExplorerUrls
                        ? t.blockExplorerUrls
                        : i.blockExplorers?.default.url
                        ? [i.blockExplorers?.default.url]
                        : []),
                        (s = t?.rpcUrls?.length
                          ? t.rpcUrls
                          : [i.rpcUrls.default?.http[0] ?? ""]);
                      let r = {
                        blockExplorerUrls: e,
                        chainId: (0, o.cK)(a),
                        chainName: t?.chainName ?? i.name,
                        iconUrls: t?.iconUrls,
                        nativeCurrency: t?.nativeCurrency ?? i.nativeCurrency,
                        rpcUrls: s,
                      };
                      return (
                        await n.request({
                          method: "wallet_addEthereumChain",
                          params: [r],
                        }),
                        i
                      );
                    } catch (e) {
                      throw new r.vx(e);
                    }
                  throw new r.ch(e);
                }
              },
              onAccountsChanged(t) {
                0 === t.length
                  ? this.onDisconnect()
                  : e.emitter.emit("change", {
                      accounts: t.map((e) => (0, n.b)(e)),
                    });
              },
              onChainChanged(t) {
                let a = Number(t);
                e.emitter.emit("change", { chainId: a });
              },
              async onDisconnect(t) {
                e.emitter.emit("disconnect");
                let a = await this.getProvider();
                y && (a.removeListener("accountsChanged", y), (y = void 0)),
                  g && (a.removeListener("chainChanged", g), (g = void 0)),
                  b && (a.removeListener("disconnect", b), (b = void 0));
              },
            })));
      }
      c.type = "coinbaseWallet";
    },
    35695: (e, t, a) => {
      "use strict";
      var i = a(18999);
      a.o(i, "useParams") &&
        a.d(t, {
          useParams: function () {
            return i.useParams;
          },
        }),
        a.o(i, "usePathname") &&
          a.d(t, {
            usePathname: function () {
              return i.usePathname;
            },
          }),
        a.o(i, "useRouter") &&
          a.d(t, {
            useRouter: function () {
              return i.useRouter;
            },
          });
    },
    38489: (e) => {
      e.exports = {
        style: {
          fontFamily: "'Geist Mono', 'Geist Mono Fallback'",
          fontStyle: "normal",
        },
        className: "__className_9a8899",
        variable: "__variable_9a8899",
      };
    },
    55557: (e, t, a) => {
      "use strict";
      a.d(t, { G: () => i });
      let i = (0, a(22732).x)({
        id: 0xaa36a7,
        name: "Sepolia",
        nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: ["https://sepolia.drpc.org"] } },
        blockExplorers: {
          default: {
            name: "Etherscan",
            url: "https://sepolia.etherscan.io",
            apiUrl: "https://api-sepolia.etherscan.io/api",
          },
        },
        contracts: {
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 751532,
          },
          ensRegistry: {
            address: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
          },
          ensUniversalResolver: {
            address: "0xc8Af999e38273D658BE1b921b88A9Ddf005769cC",
            blockCreated: 5317080,
          },
        },
        testnet: !0,
      });
    },
    65730: (e, t, a) => {
      "use strict";
      a.d(t, { n: () => i });
      let i = (0, a(22732).x)({
        id: 137,
        name: "Polygon",
        nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
        rpcUrls: { default: { http: ["https://polygon-rpc.com"] } },
        blockExplorers: {
          default: {
            name: "PolygonScan",
            url: "https://polygonscan.com",
            apiUrl: "https://api.polygonscan.com/api",
          },
        },
        contracts: {
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 0x18938b0,
          },
        },
      });
    },
    87017: (e, t, a) => {
      "use strict";
      a.d(t, { E: () => p });
      var i = a(52020),
        s = a(39853),
        n = a(7165),
        r = a(25910),
        o = class extends r.Q {
          constructor(e = {}) {
            super(), (this.config = e), (this.#e = new Map());
          }
          #e;
          build(e, t, a) {
            let n = t.queryKey,
              r = t.queryHash ?? (0, i.F$)(n, t),
              o = this.get(r);
            return (
              o ||
                ((o = new s.X({
                  client: e,
                  queryKey: n,
                  queryHash: r,
                  options: e.defaultQueryOptions(t),
                  state: a,
                  defaultOptions: e.getQueryDefaults(n),
                })),
                this.add(o)),
              o
            );
          }
          add(e) {
            this.#e.has(e.queryHash) ||
              (this.#e.set(e.queryHash, e),
              this.notify({ type: "added", query: e }));
          }
          remove(e) {
            let t = this.#e.get(e.queryHash);
            t &&
              (e.destroy(),
              t === e && this.#e.delete(e.queryHash),
              this.notify({ type: "removed", query: e }));
          }
          clear() {
            n.jG.batch(() => {
              this.getAll().forEach((e) => {
                this.remove(e);
              });
            });
          }
          get(e) {
            return this.#e.get(e);
          }
          getAll() {
            return [...this.#e.values()];
          }
          find(e) {
            let t = { exact: !0, ...e };
            return this.getAll().find((e) => (0, i.MK)(t, e));
          }
          findAll(e = {}) {
            let t = this.getAll();
            return Object.keys(e).length > 0
              ? t.filter((t) => (0, i.MK)(e, t))
              : t;
          }
          notify(e) {
            n.jG.batch(() => {
              this.listeners.forEach((t) => {
                t(e);
              });
            });
          }
          onFocus() {
            n.jG.batch(() => {
              this.getAll().forEach((e) => {
                e.onFocus();
              });
            });
          }
          onOnline() {
            n.jG.batch(() => {
              this.getAll().forEach((e) => {
                e.onOnline();
              });
            });
          }
        },
        c = a(34560),
        u = class extends r.Q {
          constructor(e = {}) {
            super(),
              (this.config = e),
              (this.#t = new Set()),
              (this.#a = new Map()),
              (this.#i = 0);
          }
          #t;
          #a;
          #i;
          build(e, t, a) {
            let i = new c.s({
              mutationCache: this,
              mutationId: ++this.#i,
              options: e.defaultMutationOptions(t),
              state: a,
            });
            return this.add(i), i;
          }
          add(e) {
            this.#t.add(e);
            let t = l(e);
            if ("string" == typeof t) {
              let a = this.#a.get(t);
              a ? a.push(e) : this.#a.set(t, [e]);
            }
            this.notify({ type: "added", mutation: e });
          }
          remove(e) {
            if (this.#t.delete(e)) {
              let t = l(e);
              if ("string" == typeof t) {
                let a = this.#a.get(t);
                if (a)
                  if (a.length > 1) {
                    let t = a.indexOf(e);
                    -1 !== t && a.splice(t, 1);
                  } else a[0] === e && this.#a.delete(t);
              }
            }
            this.notify({ type: "removed", mutation: e });
          }
          canRun(e) {
            let t = l(e);
            if ("string" != typeof t) return !0;
            {
              let a = this.#a.get(t),
                i = a?.find((e) => "pending" === e.state.status);
              return !i || i === e;
            }
          }
          runNext(e) {
            let t = l(e);
            if ("string" != typeof t) return Promise.resolve();
            {
              let a = this.#a.get(t)?.find((t) => t !== e && t.state.isPaused);
              return a?.continue() ?? Promise.resolve();
            }
          }
          clear() {
            n.jG.batch(() => {
              this.#t.forEach((e) => {
                this.notify({ type: "removed", mutation: e });
              }),
                this.#t.clear(),
                this.#a.clear();
            });
          }
          getAll() {
            return Array.from(this.#t);
          }
          find(e) {
            let t = { exact: !0, ...e };
            return this.getAll().find((e) => (0, i.nJ)(t, e));
          }
          findAll(e = {}) {
            return this.getAll().filter((t) => (0, i.nJ)(e, t));
          }
          notify(e) {
            n.jG.batch(() => {
              this.listeners.forEach((t) => {
                t(e);
              });
            });
          }
          resumePausedMutations() {
            let e = this.getAll().filter((e) => e.state.isPaused);
            return n.jG.batch(() =>
              Promise.all(e.map((e) => e.continue().catch(i.lQ)))
            );
          }
        };
      function l(e) {
        return e.options.scope?.id;
      }
      var h = a(50920),
        d = a(21239);
      function f(e) {
        return {
          onFetch: (t, a) => {
            let s = t.options,
              n = t.fetchOptions?.meta?.fetchMore?.direction,
              r = t.state.data?.pages || [],
              o = t.state.data?.pageParams || [],
              c = { pages: [], pageParams: [] },
              u = 0,
              l = async () => {
                let a = !1,
                  l = (e) => {
                    Object.defineProperty(e, "signal", {
                      enumerable: !0,
                      get: () => (
                        t.signal.aborted
                          ? (a = !0)
                          : t.signal.addEventListener("abort", () => {
                              a = !0;
                            }),
                        t.signal
                      ),
                    });
                  },
                  h = (0, i.ZM)(t.options, t.fetchOptions),
                  d = async (e, s, n) => {
                    if (a) return Promise.reject();
                    if (null == s && e.pages.length) return Promise.resolve(e);
                    let r = (() => {
                        let e = {
                          client: t.client,
                          queryKey: t.queryKey,
                          pageParam: s,
                          direction: n ? "backward" : "forward",
                          meta: t.options.meta,
                        };
                        return l(e), e;
                      })(),
                      o = await h(r),
                      { maxPages: c } = t.options,
                      u = n ? i.ZZ : i.y9;
                    return {
                      pages: u(e.pages, o, c),
                      pageParams: u(e.pageParams, s, c),
                    };
                  };
                if (n && r.length) {
                  let e = "backward" === n,
                    t = { pages: r, pageParams: o },
                    a = (
                      e
                        ? function (e, { pages: t, pageParams: a }) {
                            return t.length > 0
                              ? e.getPreviousPageParam?.(t[0], t, a[0], a)
                              : void 0;
                          }
                        : m
                    )(s, t);
                  c = await d(t, a, e);
                } else {
                  let t = e ?? r.length;
                  do {
                    let e = 0 === u ? o[0] ?? s.initialPageParam : m(s, c);
                    if (u > 0 && null == e) break;
                    (c = await d(c, e)), u++;
                  } while (u < t);
                }
                return c;
              };
            t.options.persister
              ? (t.fetchFn = () =>
                  t.options.persister?.(
                    l,
                    {
                      client: t.client,
                      queryKey: t.queryKey,
                      meta: t.options.meta,
                      signal: t.signal,
                    },
                    a
                  ))
              : (t.fetchFn = l);
          },
        };
      }
      function m(e, { pages: t, pageParams: a }) {
        let i = t.length - 1;
        return t.length > 0 ? e.getNextPageParam(t[i], t, a[i], a) : void 0;
      }
      var p = class {
        #s;
        #n;
        #r;
        #o;
        #c;
        #u;
        #l;
        #h;
        constructor(e = {}) {
          (this.#s = e.queryCache || new o()),
            (this.#n = e.mutationCache || new u()),
            (this.#r = e.defaultOptions || {}),
            (this.#o = new Map()),
            (this.#c = new Map()),
            (this.#u = 0);
        }
        mount() {
          this.#u++,
            1 === this.#u &&
              ((this.#l = h.m.subscribe(async (e) => {
                e && (await this.resumePausedMutations(), this.#s.onFocus());
              })),
              (this.#h = d.t.subscribe(async (e) => {
                e && (await this.resumePausedMutations(), this.#s.onOnline());
              })));
        }
        unmount() {
          this.#u--,
            0 === this.#u &&
              (this.#l?.(),
              (this.#l = void 0),
              this.#h?.(),
              (this.#h = void 0));
        }
        isFetching(e) {
          return this.#s.findAll({ ...e, fetchStatus: "fetching" }).length;
        }
        isMutating(e) {
          return this.#n.findAll({ ...e, status: "pending" }).length;
        }
        getQueryData(e) {
          let t = this.defaultQueryOptions({ queryKey: e });
          return this.#s.get(t.queryHash)?.state.data;
        }
        ensureQueryData(e) {
          let t = this.defaultQueryOptions(e),
            a = this.#s.build(this, t),
            s = a.state.data;
          return void 0 === s
            ? this.fetchQuery(e)
            : (e.revalidateIfStale &&
                a.isStaleByTime((0, i.d2)(t.staleTime, a)) &&
                this.prefetchQuery(t),
              Promise.resolve(s));
        }
        getQueriesData(e) {
          return this.#s
            .findAll(e)
            .map(({ queryKey: e, state: t }) => [e, t.data]);
        }
        setQueryData(e, t, a) {
          let s = this.defaultQueryOptions({ queryKey: e }),
            n = this.#s.get(s.queryHash),
            r = n?.state.data,
            o = (0, i.Zw)(t, r);
          if (void 0 !== o)
            return this.#s.build(this, s).setData(o, { ...a, manual: !0 });
        }
        setQueriesData(e, t, a) {
          return n.jG.batch(() =>
            this.#s
              .findAll(e)
              .map(({ queryKey: e }) => [e, this.setQueryData(e, t, a)])
          );
        }
        getQueryState(e) {
          let t = this.defaultQueryOptions({ queryKey: e });
          return this.#s.get(t.queryHash)?.state;
        }
        removeQueries(e) {
          let t = this.#s;
          n.jG.batch(() => {
            t.findAll(e).forEach((e) => {
              t.remove(e);
            });
          });
        }
        resetQueries(e, t) {
          let a = this.#s;
          return n.jG.batch(
            () => (
              a.findAll(e).forEach((e) => {
                e.reset();
              }),
              this.refetchQueries({ type: "active", ...e }, t)
            )
          );
        }
        cancelQueries(e, t = {}) {
          let a = { revert: !0, ...t };
          return Promise.all(
            n.jG.batch(() => this.#s.findAll(e).map((e) => e.cancel(a)))
          )
            .then(i.lQ)
            .catch(i.lQ);
        }
        invalidateQueries(e, t = {}) {
          return n.jG.batch(() =>
            (this.#s.findAll(e).forEach((e) => {
              e.invalidate();
            }),
            e?.refetchType === "none")
              ? Promise.resolve()
              : this.refetchQueries(
                  { ...e, type: e?.refetchType ?? e?.type ?? "active" },
                  t
                )
          );
        }
        refetchQueries(e, t = {}) {
          let a = { ...t, cancelRefetch: t.cancelRefetch ?? !0 };
          return Promise.all(
            n.jG.batch(() =>
              this.#s
                .findAll(e)
                .filter((e) => !e.isDisabled() && !e.isStatic())
                .map((e) => {
                  let t = e.fetch(void 0, a);
                  return (
                    a.throwOnError || (t = t.catch(i.lQ)),
                    "paused" === e.state.fetchStatus ? Promise.resolve() : t
                  );
                })
            )
          ).then(i.lQ);
        }
        fetchQuery(e) {
          let t = this.defaultQueryOptions(e);
          void 0 === t.retry && (t.retry = !1);
          let a = this.#s.build(this, t);
          return a.isStaleByTime((0, i.d2)(t.staleTime, a))
            ? a.fetch(t)
            : Promise.resolve(a.state.data);
        }
        prefetchQuery(e) {
          return this.fetchQuery(e).then(i.lQ).catch(i.lQ);
        }
        fetchInfiniteQuery(e) {
          return (e.behavior = f(e.pages)), this.fetchQuery(e);
        }
        prefetchInfiniteQuery(e) {
          return this.fetchInfiniteQuery(e).then(i.lQ).catch(i.lQ);
        }
        ensureInfiniteQueryData(e) {
          return (e.behavior = f(e.pages)), this.ensureQueryData(e);
        }
        resumePausedMutations() {
          return d.t.isOnline()
            ? this.#n.resumePausedMutations()
            : Promise.resolve();
        }
        getQueryCache() {
          return this.#s;
        }
        getMutationCache() {
          return this.#n;
        }
        getDefaultOptions() {
          return this.#r;
        }
        setDefaultOptions(e) {
          this.#r = e;
        }
        setQueryDefaults(e, t) {
          this.#o.set((0, i.EN)(e), { queryKey: e, defaultOptions: t });
        }
        getQueryDefaults(e) {
          let t = [...this.#o.values()],
            a = {};
          return (
            t.forEach((t) => {
              (0, i.Cp)(e, t.queryKey) && Object.assign(a, t.defaultOptions);
            }),
            a
          );
        }
        setMutationDefaults(e, t) {
          this.#c.set((0, i.EN)(e), { mutationKey: e, defaultOptions: t });
        }
        getMutationDefaults(e) {
          let t = [...this.#c.values()],
            a = {};
          return (
            t.forEach((t) => {
              (0, i.Cp)(e, t.mutationKey) && Object.assign(a, t.defaultOptions);
            }),
            a
          );
        }
        defaultQueryOptions(e) {
          if (e._defaulted) return e;
          let t = {
            ...this.#r.queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0,
          };
          return (
            t.queryHash || (t.queryHash = (0, i.F$)(t.queryKey, t)),
            void 0 === t.refetchOnReconnect &&
              (t.refetchOnReconnect = "always" !== t.networkMode),
            void 0 === t.throwOnError && (t.throwOnError = !!t.suspense),
            !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
            t.queryFn === i.hT && (t.enabled = !1),
            t
          );
        }
        defaultMutationOptions(e) {
          return e?._defaulted
            ? e
            : {
                ...this.#r.mutations,
                ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
                ...e,
                _defaulted: !0,
              };
        }
        clear() {
          this.#s.clear(), this.#n.clear();
        }
      };
    },
    91094: (e) => {
      e.exports = {
        style: { fontFamily: "'corporateS', 'corporateS Fallback'" },
        className: "__className_7b7b07",
        variable: "__variable_7b7b07",
      };
    },
    99973: (e) => {
      e.exports = {
        style: { fontFamily: "'paulGrotesk', 'paulGrotesk Fallback'" },
        className: "__className_afb2d4",
        variable: "__variable_afb2d4",
      };
    },
  },
]);
