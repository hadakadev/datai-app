"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7212],
  {
    5041: (e, t, r) => {
      r.d(t, { n: () => l });
      var n = r(12115),
        s = r(34560),
        o = r(7165),
        i = r(25910),
        a = r(52020),
        u = class extends i.Q {
          #e;
          #t = void 0;
          #r;
          #n;
          constructor(e, t) {
            super(),
              (this.#e = e),
              this.setOptions(t),
              this.bindMethods(),
              this.#s();
          }
          bindMethods() {
            (this.mutate = this.mutate.bind(this)),
              (this.reset = this.reset.bind(this));
          }
          setOptions(e) {
            let t = this.options;
            (this.options = this.#e.defaultMutationOptions(e)),
              (0, a.f8)(this.options, t) ||
                this.#e
                  .getMutationCache()
                  .notify({
                    type: "observerOptionsUpdated",
                    mutation: this.#r,
                    observer: this,
                  }),
              t?.mutationKey &&
              this.options.mutationKey &&
              (0, a.EN)(t.mutationKey) !== (0, a.EN)(this.options.mutationKey)
                ? this.reset()
                : this.#r?.state.status === "pending" &&
                  this.#r.setOptions(this.options);
          }
          onUnsubscribe() {
            this.hasListeners() || this.#r?.removeObserver(this);
          }
          onMutationUpdate(e) {
            this.#s(), this.#o(e);
          }
          getCurrentResult() {
            return this.#t;
          }
          reset() {
            this.#r?.removeObserver(this),
              (this.#r = void 0),
              this.#s(),
              this.#o();
          }
          mutate(e, t) {
            return (
              (this.#n = t),
              this.#r?.removeObserver(this),
              (this.#r = this.#e
                .getMutationCache()
                .build(this.#e, this.options)),
              this.#r.addObserver(this),
              this.#r.execute(e)
            );
          }
          #s() {
            let e = this.#r?.state ?? (0, s.$)();
            this.#t = {
              ...e,
              isPending: "pending" === e.status,
              isSuccess: "success" === e.status,
              isError: "error" === e.status,
              isIdle: "idle" === e.status,
              mutate: this.mutate,
              reset: this.reset,
            };
          }
          #o(e) {
            o.jG.batch(() => {
              if (this.#n && this.hasListeners()) {
                let t = this.#t.variables,
                  r = this.#t.context;
                e?.type === "success"
                  ? (this.#n.onSuccess?.(e.data, t, r),
                    this.#n.onSettled?.(e.data, null, t, r))
                  : e?.type === "error" &&
                    (this.#n.onError?.(e.error, t, r),
                    this.#n.onSettled?.(void 0, e.error, t, r));
              }
              this.listeners.forEach((e) => {
                e(this.#t);
              });
            });
          }
        },
        c = r(26715);
      function l(e, t) {
        let r = (0, c.jE)(t),
          [s] = n.useState(() => new u(r, e));
        n.useEffect(() => {
          s.setOptions(e);
        }, [s, e]);
        let i = n.useSyncExternalStore(
            n.useCallback((e) => s.subscribe(o.jG.batchCalls(e)), [s]),
            () => s.getCurrentResult(),
            () => s.getCurrentResult()
          ),
          l = n.useCallback(
            (e, t) => {
              s.mutate(e, t).catch(a.lQ);
            },
            [s]
          );
        if (i.error && (0, a.GU)(s.options.throwOnError, [i.error]))
          throw i.error;
        return { ...i, mutate: l, mutateAsync: i.mutate };
      }
    },
    6784: (e, t, r) => {
      r.d(t, { II: () => d, v_: () => u, wm: () => l });
      var n = r(50920),
        s = r(21239),
        o = r(73504),
        i = r(52020);
      function a(e) {
        return Math.min(1e3 * 2 ** e, 3e4);
      }
      function u(e) {
        return (e ?? "online") !== "online" || s.t.isOnline();
      }
      var c = class extends Error {
        constructor(e) {
          super("CancelledError"),
            (this.revert = e?.revert),
            (this.silent = e?.silent);
        }
      };
      function l(e) {
        return e instanceof c;
      }
      function d(e) {
        let t,
          r = !1,
          l = 0,
          d = !1,
          h = (0, o.T)(),
          f = () =>
            n.m.isFocused() &&
            ("always" === e.networkMode || s.t.isOnline()) &&
            e.canRun(),
          p = () => u(e.networkMode) && e.canRun(),
          b = (r) => {
            d || ((d = !0), e.onSuccess?.(r), t?.(), h.resolve(r));
          },
          m = (r) => {
            d || ((d = !0), e.onError?.(r), t?.(), h.reject(r));
          },
          y = () =>
            new Promise((r) => {
              (t = (e) => {
                (d || f()) && r(e);
              }),
                e.onPause?.();
            }).then(() => {
              (t = void 0), d || e.onContinue?.();
            }),
          g = () => {
            let t;
            if (d) return;
            let n = 0 === l ? e.initialPromise : void 0;
            try {
              t = n ?? e.fn();
            } catch (e) {
              t = Promise.reject(e);
            }
            Promise.resolve(t)
              .then(b)
              .catch((t) => {
                if (d) return;
                let n = e.retry ?? 3 * !i.S$,
                  s = e.retryDelay ?? a,
                  o = "function" == typeof s ? s(l, t) : s,
                  u =
                    !0 === n ||
                    ("number" == typeof n && l < n) ||
                    ("function" == typeof n && n(l, t));
                if (r || !u) return void m(t);
                l++,
                  e.onFail?.(l, t),
                  (0, i.yy)(o)
                    .then(() => (f() ? void 0 : y()))
                    .then(() => {
                      r ? m(t) : g();
                    });
              });
          };
        return {
          promise: h,
          cancel: (t) => {
            d || (m(new c(t)), e.abort?.());
          },
          continue: () => (t?.(), h),
          cancelRetry: () => {
            r = !0;
          },
          continueRetry: () => {
            r = !1;
          },
          canStart: p,
          start: () => (p() ? g() : y().then(g), h),
        };
      }
    },
    7165: (e, t, r) => {
      r.d(t, { jG: () => s });
      var n = (e) => setTimeout(e, 0),
        s = (function () {
          let e = [],
            t = 0,
            r = (e) => {
              e();
            },
            s = (e) => {
              e();
            },
            o = n,
            i = (n) => {
              t
                ? e.push(n)
                : o(() => {
                    r(n);
                  });
            },
            a = () => {
              let t = e;
              (e = []),
                t.length &&
                  o(() => {
                    s(() => {
                      t.forEach((e) => {
                        r(e);
                      });
                    });
                  });
            };
          return {
            batch: (e) => {
              let r;
              t++;
              try {
                r = e();
              } finally {
                --t || a();
              }
              return r;
            },
            batchCalls:
              (e) =>
              (...t) => {
                i(() => {
                  e(...t);
                });
              },
            schedule: i,
            setNotifyFunction: (e) => {
              r = e;
            },
            setBatchNotifyFunction: (e) => {
              s = e;
            },
            setScheduler: (e) => {
              o = e;
            },
          };
        })();
    },
    7441: (e, t, r) => {
      r.d(t, { C: () => o });
      let n = "2.31.0",
        s = {
          getDocsUrl: ({ docsBaseUrl: e, docsPath: t = "", docsSlug: r }) =>
            t ? `${e ?? "https://viem.sh"}${t}${r ? `#${r}` : ""}` : void 0,
          version: `viem@${n}`,
        };
      class o extends Error {
        constructor(e, t = {}) {
          let r =
              t.cause instanceof o
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details,
            i = (t.cause instanceof o && t.cause.docsPath) || t.docsPath,
            a = s.getDocsUrl?.({ ...t, docsPath: i });
          super(
            [
              e || "An error occurred.",
              "",
              ...(t.metaMessages ? [...t.metaMessages, ""] : []),
              ...(a ? [`Docs: ${a}`] : []),
              ...(r ? [`Details: ${r}`] : []),
              ...(s.version ? [`Version: ${s.version}`] : []),
            ].join("\n"),
            t.cause ? { cause: t.cause } : void 0
          ),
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
            Object.defineProperty(this, "version", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "BaseError",
            }),
            (this.details = r),
            (this.docsPath = i),
            (this.metaMessages = t.metaMessages),
            (this.name = t.name ?? this.name),
            (this.shortMessage = e),
            (this.version = n);
        }
        walk(e) {
          return (function e(t, r) {
            return r?.(t)
              ? t
              : t && "object" == typeof t && "cause" in t && void 0 !== t.cause
              ? e(t.cause, r)
              : r
              ? null
              : t;
          })(this, e);
        }
      }
    },
    10231: (e, t, r) => {
      r.d(t, { u: () => n });
      async function n(e) {
        return new Promise((t) => setTimeout(t, e));
      }
    },
    19405: (e, t, r) => {
      r.d(t, { J: () => n });
      function n(e) {
        return "string" == typeof e ? { address: e, type: "json-rpc" } : e;
      }
    },
    19989: (e, t, r) => {
      r.d(t, {
        Vw: () => w,
        DO: () => o,
        CC: () => a,
        sd: () => i,
        Fe: () => s,
        Ht: () => u,
        My: () => m,
        uH: () => l,
        Id: () => v,
        qj: () => x,
        O8: () => d,
        po: () => O,
        Ow: () => h,
        fd: () => f,
        ZJ: () => g,
        DH: () => c,
      });
      let n =
        "object" == typeof globalThis && "crypto" in globalThis
          ? globalThis.crypto
          : void 0;
      function s(e) {
        if (!Number.isSafeInteger(e) || e < 0)
          throw Error("positive integer expected, got " + e);
      }
      function o(e, ...t) {
        if (
          !(
            e instanceof Uint8Array ||
            (ArrayBuffer.isView(e) && "Uint8Array" === e.constructor.name)
          )
        )
          throw Error("Uint8Array expected");
        if (t.length > 0 && !t.includes(e.length))
          throw Error(
            "Uint8Array expected of length " + t + ", got length=" + e.length
          );
      }
      function i(e) {
        if ("function" != typeof e || "function" != typeof e.create)
          throw Error("Hash should be wrapped by utils.createHasher");
        s(e.outputLen), s(e.blockLen);
      }
      function a(e, t = !0) {
        if (e.destroyed) throw Error("Hash instance has been destroyed");
        if (t && e.finished)
          throw Error("Hash#digest() has already been called");
      }
      function u(e, t) {
        o(e);
        let r = t.outputLen;
        if (e.length < r)
          throw Error(
            "digestInto() expects output buffer of length at least " + r
          );
      }
      function c(e) {
        return new Uint32Array(
          e.buffer,
          e.byteOffset,
          Math.floor(e.byteLength / 4)
        );
      }
      function l(...e) {
        for (let t = 0; t < e.length; t++) e[t].fill(0);
      }
      function d(e) {
        return new DataView(e.buffer, e.byteOffset, e.byteLength);
      }
      function h(e, t) {
        return (e << (32 - t)) | (e >>> t);
      }
      let f =
          68 === new Uint8Array(new Uint32Array([0x11223344]).buffer)[0]
            ? (e) => e
            : function (e) {
                for (let r = 0; r < e.length; r++) {
                  var t;
                  e[r] =
                    (((t = e[r]) << 24) & 0xff000000) |
                    ((t << 8) & 0xff0000) |
                    ((t >>> 8) & 65280) |
                    ((t >>> 24) & 255);
                }
                return e;
              },
        p =
          "function" == typeof Uint8Array.from([]).toHex &&
          "function" == typeof Uint8Array.fromHex,
        b = Array.from({ length: 256 }, (e, t) =>
          t.toString(16).padStart(2, "0")
        );
      function m(e) {
        if ((o(e), p)) return e.toHex();
        let t = "";
        for (let r = 0; r < e.length; r++) t += b[e[r]];
        return t;
      }
      let y = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
      function g(e) {
        return (
          "string" == typeof e &&
            (e = (function (e) {
              if ("string" != typeof e) throw Error("string expected");
              return new Uint8Array(new TextEncoder().encode(e));
            })(e)),
          o(e),
          e
        );
      }
      function v(...e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          let n = e[r];
          o(n), (t += n.length);
        }
        let r = new Uint8Array(t);
        for (let t = 0, n = 0; t < e.length; t++) {
          let s = e[t];
          r.set(s, n), (n += s.length);
        }
        return r;
      }
      class w {}
      function x(e) {
        let t = (t) => e().update(g(t)).digest(),
          r = e();
        return (
          (t.outputLen = r.outputLen),
          (t.blockLen = r.blockLen),
          (t.create = () => e()),
          t
        );
      }
      function O(e = 32) {
        if (n && "function" == typeof n.getRandomValues)
          return n.getRandomValues(new Uint8Array(e));
        if (n && "function" == typeof n.randomBytes)
          return Uint8Array.from(n.randomBytes(e));
        throw Error("crypto.getRandomValues must be defined");
      }
    },
    21239: (e, t, r) => {
      r.d(t, { t: () => o });
      var n = r(25910),
        s = r(52020),
        o = new (class extends n.Q {
          #i = !0;
          #a;
          #u;
          constructor() {
            super(),
              (this.#u = (e) => {
                if (!s.S$ && window.addEventListener) {
                  let t = () => e(!0),
                    r = () => e(!1);
                  return (
                    window.addEventListener("online", t, !1),
                    window.addEventListener("offline", r, !1),
                    () => {
                      window.removeEventListener("online", t),
                        window.removeEventListener("offline", r);
                    }
                  );
                }
              });
          }
          onSubscribe() {
            this.#a || this.setEventListener(this.#u);
          }
          onUnsubscribe() {
            this.hasListeners() || (this.#a?.(), (this.#a = void 0));
          }
          setEventListener(e) {
            (this.#u = e),
              this.#a?.(),
              (this.#a = e(this.setOnline.bind(this)));
          }
          setOnline(e) {
            this.#i !== e &&
              ((this.#i = e),
              this.listeners.forEach((t) => {
                t(e);
              }));
          }
          isOnline() {
            return this.#i;
          }
        })();
    },
    25910: (e, t, r) => {
      r.d(t, { Q: () => n });
      var n = class {
        constructor() {
          (this.listeners = new Set()),
            (this.subscribe = this.subscribe.bind(this));
        }
        subscribe(e) {
          return (
            this.listeners.add(e),
            this.onSubscribe(),
            () => {
              this.listeners.delete(e), this.onUnsubscribe();
            }
          );
        }
        hasListeners() {
          return this.listeners.size > 0;
        }
        onSubscribe() {}
        onUnsubscribe() {}
      };
    },
    26715: (e, t, r) => {
      r.d(t, { Ht: () => a, jE: () => i });
      var n = r(12115),
        s = r(95155),
        o = n.createContext(void 0),
        i = (e) => {
          let t = n.useContext(o);
          if (e) return e;
          if (!t)
            throw Error(
              "No QueryClient set, use QueryClientProvider to set one"
            );
          return t;
        },
        a = (e) => {
          let { client: t, children: r } = e;
          return (
            n.useEffect(
              () => (
                t.mount(),
                () => {
                  t.unmount();
                }
              ),
              [t]
            ),
            (0, s.jsx)(o.Provider, { value: t, children: r })
          );
        };
    },
    27493: (e, t, r) => {
      r.d(t, { IQ: () => l, ME: () => c, Sl: () => a, uU: () => u });
      var n = r(94201),
        s = r(87094),
        o = r(54335),
        i = r(80844);
      function a(e, { size: t }) {
        if ((0, s.E)(e) > t)
          throw new n.u({ givenSize: (0, s.E)(e), maxSize: t });
      }
      function u(e, t = {}) {
        let { signed: r } = t;
        t.size && a(e, { size: t.size });
        let n = BigInt(e);
        if (!r) return n;
        let s = (e.length - 2) / 2;
        return n <= (1n << (8n * BigInt(s) - 1n)) - 1n
          ? n
          : n - BigInt(`0x${"f".padStart(2 * s, "f")}`) - 1n;
      }
      function c(e, t = {}) {
        return Number(u(e, t));
      }
      function l(e, t = {}) {
        let r = (0, i.aT)(e);
        return (
          t.size &&
            (a(r, { size: t.size }), (r = (0, o.B)(r, { dir: "right" }))),
          new TextDecoder().decode(r)
        );
      }
    },
    32840: (e, t, r) => {
      r.d(t, { q: () => n });
      function n(e, { strict: t = !0 } = {}) {
        return (
          !!e &&
          "string" == typeof e &&
          (t ? /^0x[0-9a-fA-F]*$/.test(e) : e.startsWith("0x"))
        );
      }
    },
    34560: (e, t, r) => {
      r.d(t, { $: () => a, s: () => i });
      var n = r(7165),
        s = r(57948),
        o = r(6784),
        i = class extends s.k {
          #c;
          #l;
          #d;
          constructor(e) {
            super(),
              (this.mutationId = e.mutationId),
              (this.#l = e.mutationCache),
              (this.#c = []),
              (this.state = e.state || a()),
              this.setOptions(e.options),
              this.scheduleGc();
          }
          setOptions(e) {
            (this.options = e), this.updateGcTime(this.options.gcTime);
          }
          get meta() {
            return this.options.meta;
          }
          addObserver(e) {
            this.#c.includes(e) ||
              (this.#c.push(e),
              this.clearGcTimeout(),
              this.#l.notify({
                type: "observerAdded",
                mutation: this,
                observer: e,
              }));
          }
          removeObserver(e) {
            (this.#c = this.#c.filter((t) => t !== e)),
              this.scheduleGc(),
              this.#l.notify({
                type: "observerRemoved",
                mutation: this,
                observer: e,
              });
          }
          optionalRemove() {
            this.#c.length ||
              ("pending" === this.state.status
                ? this.scheduleGc()
                : this.#l.remove(this));
          }
          continue() {
            return this.#d?.continue() ?? this.execute(this.state.variables);
          }
          async execute(e) {
            let t = () => {
              this.#h({ type: "continue" });
            };
            this.#d = (0, o.II)({
              fn: () =>
                this.options.mutationFn
                  ? this.options.mutationFn(e)
                  : Promise.reject(Error("No mutationFn found")),
              onFail: (e, t) => {
                this.#h({ type: "failed", failureCount: e, error: t });
              },
              onPause: () => {
                this.#h({ type: "pause" });
              },
              onContinue: t,
              retry: this.options.retry ?? 0,
              retryDelay: this.options.retryDelay,
              networkMode: this.options.networkMode,
              canRun: () => this.#l.canRun(this),
            });
            let r = "pending" === this.state.status,
              n = !this.#d.canStart();
            try {
              if (r) t();
              else {
                this.#h({ type: "pending", variables: e, isPaused: n }),
                  await this.#l.config.onMutate?.(e, this);
                let t = await this.options.onMutate?.(e);
                t !== this.state.context &&
                  this.#h({
                    type: "pending",
                    context: t,
                    variables: e,
                    isPaused: n,
                  });
              }
              let s = await this.#d.start();
              return (
                await this.#l.config.onSuccess?.(
                  s,
                  e,
                  this.state.context,
                  this
                ),
                await this.options.onSuccess?.(s, e, this.state.context),
                await this.#l.config.onSettled?.(
                  s,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                ),
                await this.options.onSettled?.(s, null, e, this.state.context),
                this.#h({ type: "success", data: s }),
                s
              );
            } catch (t) {
              try {
                throw (
                  (await this.#l.config.onError?.(
                    t,
                    e,
                    this.state.context,
                    this
                  ),
                  await this.options.onError?.(t, e, this.state.context),
                  await this.#l.config.onSettled?.(
                    void 0,
                    t,
                    this.state.variables,
                    this.state.context,
                    this
                  ),
                  await this.options.onSettled?.(
                    void 0,
                    t,
                    e,
                    this.state.context
                  ),
                  t)
                );
              } finally {
                this.#h({ type: "error", error: t });
              }
            } finally {
              this.#l.runNext(this);
            }
          }
          #h(e) {
            (this.state = ((t) => {
              switch (e.type) {
                case "failed":
                  return {
                    ...t,
                    failureCount: e.failureCount,
                    failureReason: e.error,
                  };
                case "pause":
                  return { ...t, isPaused: !0 };
                case "continue":
                  return { ...t, isPaused: !1 };
                case "pending":
                  return {
                    ...t,
                    context: e.context,
                    data: void 0,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    isPaused: e.isPaused,
                    status: "pending",
                    variables: e.variables,
                    submittedAt: Date.now(),
                  };
                case "success":
                  return {
                    ...t,
                    data: e.data,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    status: "success",
                    isPaused: !1,
                  };
                case "error":
                  return {
                    ...t,
                    data: void 0,
                    error: e.error,
                    failureCount: t.failureCount + 1,
                    failureReason: e.error,
                    isPaused: !1,
                    status: "error",
                  };
              }
            })(this.state)),
              n.jG.batch(() => {
                this.#c.forEach((t) => {
                  t.onMutationUpdate(e);
                }),
                  this.#l.notify({
                    mutation: this,
                    type: "updated",
                    action: e,
                  });
              });
          }
        };
      function a() {
        return {
          context: void 0,
          data: void 0,
          error: null,
          failureCount: 0,
          failureReason: null,
          isPaused: !1,
          status: "idle",
          variables: void 0,
          submittedAt: 0,
        };
      }
    },
    35883: (e, t, r) => {
      r.d(t, { b: () => l, o: () => c });
      var n = r(36444),
        s = r(80844),
        o = r(81777),
        i = r(65003),
        a = r(81757);
      let u = new i.A(8192);
      function c(e, t) {
        if (u.has(`${e}.${t}`)) return u.get(`${e}.${t}`);
        let r = t ? `${t}${e.toLowerCase()}` : e.substring(2).toLowerCase(),
          n = (0, o.S)((0, s.Af)(r), "bytes"),
          i = (t ? r.substring(`${t}0x`.length) : r).split("");
        for (let e = 0; e < 40; e += 2)
          n[e >> 1] >> 4 >= 8 && i[e] && (i[e] = i[e].toUpperCase()),
            (15 & n[e >> 1]) >= 8 &&
              i[e + 1] &&
              (i[e + 1] = i[e + 1].toUpperCase());
        let a = `0x${i.join("")}`;
        return u.set(`${e}.${t}`, a), a;
      }
      function l(e, t) {
        if (!(0, a.P)(e, { strict: !1 })) throw new n.M({ address: e });
        return c(e, t);
      }
    },
    36444: (e, t, r) => {
      r.d(t, { M: () => s });
      var n = r(7441);
      class s extends n.C {
        constructor({ address: e }) {
          super(`Address "${e}" is invalid.`, {
            metaMessages: [
              "- Address must be a hex value of 20 bytes (40 hex characters).",
              "- Address must match its checksum counterpart.",
            ],
            name: "InvalidAddressError",
          });
        }
      }
    },
    36984: (e, t, r) => {
      r.d(t, { db: () => o, eV: () => s });
      var n = r(58980);
      function s(e, { dir: t, size: r = 32 } = {}) {
        return "string" == typeof e
          ? o(e, { dir: t, size: r })
          : (function (e, { dir: t, size: r = 32 } = {}) {
              if (null === r) return e;
              if (e.length > r)
                throw new n.Fl({
                  size: e.length,
                  targetSize: r,
                  type: "bytes",
                });
              let s = new Uint8Array(r);
              for (let n = 0; n < r; n++) {
                let o = "right" === t;
                s[o ? n : r - n - 1] = e[o ? n : e.length - n - 1];
              }
              return s;
            })(e, { dir: t, size: r });
      }
      function o(e, { dir: t, size: r = 32 } = {}) {
        if (null === r) return e;
        let s = e.replace("0x", "");
        if (s.length > 2 * r)
          throw new n.Fl({
            size: Math.ceil(s.length / 2),
            targetSize: r,
            type: "hex",
          });
        return `0x${s["right" === t ? "padEnd" : "padStart"](2 * r, "0")}`;
      }
    },
    41514: (e, t, r) => {
      r.d(t, { I: () => s, R: () => n });
      let n = (e) => e,
        s = (e) => e;
    },
    42142: (e, t, r) => {
      r.d(t, { b: () => s });
      var n = r(10231);
      function s(
        e,
        { delay: t = 100, retryCount: r = 2, shouldRetry: o = () => !0 } = {}
      ) {
        return new Promise((s, i) => {
          let a = async ({ count: u = 0 } = {}) => {
            let c = async ({ error: e }) => {
              let r = "function" == typeof t ? t({ count: u, error: e }) : t;
              r && (await (0, n.u)(r)), a({ count: u + 1 });
            };
            try {
              let t = await e();
              s(t);
            } catch (e) {
              if (u < r && (await o({ count: u, error: e })))
                return c({ error: e });
              i(e);
            }
          };
          a();
        });
      }
    },
    48701: (e, t, r) => {
      r.d(t, {
        B4: () => f,
        CQ: () => w,
        CW: () => v,
        Ei: () => d,
        F8: () => x,
        P5: () => h,
        TH: () => O,
        Vl: () => y,
        Vr: () => g,
        WM: () => p,
        WQ: () => m,
        im: () => b,
        jm: () => a,
        lD: () => o,
        qh: () => l,
        rE: () => u,
        ry: () => c,
        xn: () => i,
      });
      let n = BigInt(0x100000000 - 1),
        s = BigInt(32);
      function o(e, t = !1) {
        let r = e.length,
          i = new Uint32Array(r),
          a = new Uint32Array(r);
        for (let o = 0; o < r; o++) {
          let { h: r, l: u } = (function (e, t = !1) {
            return t
              ? { h: Number(e & n), l: Number((e >> s) & n) }
              : { h: 0 | Number((e >> s) & n), l: 0 | Number(e & n) };
          })(e[o], t);
          [i[o], a[o]] = [r, u];
        }
        return [i, a];
      }
      let i = (e, t, r) => e >>> r,
        a = (e, t, r) => (e << (32 - r)) | (t >>> r),
        u = (e, t, r) => (e >>> r) | (t << (32 - r)),
        c = (e, t, r) => (e << (32 - r)) | (t >>> r),
        l = (e, t, r) => (e << (64 - r)) | (t >>> (r - 32)),
        d = (e, t, r) => (e >>> (r - 32)) | (t << (64 - r)),
        h = (e, t, r) => (e << r) | (t >>> (32 - r)),
        f = (e, t, r) => (t << r) | (e >>> (32 - r)),
        p = (e, t, r) => (t << (r - 32)) | (e >>> (64 - r)),
        b = (e, t, r) => (e << (r - 32)) | (t >>> (64 - r));
      function m(e, t, r, n) {
        let s = (t >>> 0) + (n >>> 0);
        return { h: (e + r + ((s / 0x100000000) | 0)) | 0, l: 0 | s };
      }
      let y = (e, t, r) => (e >>> 0) + (t >>> 0) + (r >>> 0),
        g = (e, t, r, n) => (t + r + n + ((e / 0x100000000) | 0)) | 0,
        v = (e, t, r, n) => (e >>> 0) + (t >>> 0) + (r >>> 0) + (n >>> 0),
        w = (e, t, r, n, s) => (t + r + n + s + ((e / 0x100000000) | 0)) | 0,
        x = (e, t, r, n, s) =>
          (e >>> 0) + (t >>> 0) + (r >>> 0) + (n >>> 0) + (s >>> 0),
        O = (e, t, r, n, s, o) =>
          (t + r + n + s + o + ((e / 0x100000000) | 0)) | 0;
    },
    50920: (e, t, r) => {
      r.d(t, { m: () => o });
      var n = r(25910),
        s = r(52020),
        o = new (class extends n.Q {
          #f;
          #a;
          #u;
          constructor() {
            super(),
              (this.#u = (e) => {
                if (!s.S$ && window.addEventListener) {
                  let t = () => e();
                  return (
                    window.addEventListener("visibilitychange", t, !1),
                    () => {
                      window.removeEventListener("visibilitychange", t);
                    }
                  );
                }
              });
          }
          onSubscribe() {
            this.#a || this.setEventListener(this.#u);
          }
          onUnsubscribe() {
            this.hasListeners() || (this.#a?.(), (this.#a = void 0));
          }
          setEventListener(e) {
            (this.#u = e),
              this.#a?.(),
              (this.#a = e((e) => {
                "boolean" == typeof e ? this.setFocused(e) : this.onFocus();
              }));
          }
          setFocused(e) {
            this.#f !== e && ((this.#f = e), this.onFocus());
          }
          onFocus() {
            let e = this.isFocused();
            this.listeners.forEach((t) => {
              t(e);
            });
          }
          isFocused() {
            return "boolean" == typeof this.#f
              ? this.#f
              : globalThis.document?.visibilityState !== "hidden";
          }
        })();
    },
    52020: (e, t, r) => {
      r.d(t, {
        BH: () => b,
        Cp: () => p,
        EN: () => f,
        Eh: () => c,
        F$: () => h,
        GU: () => M,
        MK: () => l,
        S$: () => n,
        ZM: () => j,
        ZZ: () => C,
        Zw: () => o,
        d2: () => u,
        f8: () => m,
        gn: () => i,
        hT: () => E,
        j3: () => a,
        lQ: () => s,
        nJ: () => d,
        pl: () => x,
        y9: () => O,
        yy: () => w,
      });
      var n = "undefined" == typeof window || "Deno" in globalThis;
      function s() {}
      function o(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function i(e) {
        return "number" == typeof e && e >= 0 && e !== 1 / 0;
      }
      function a(e, t) {
        return Math.max(e + (t || 0) - Date.now(), 0);
      }
      function u(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function c(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function l(e, t) {
        let {
          type: r = "all",
          exact: n,
          fetchStatus: s,
          predicate: o,
          queryKey: i,
          stale: a,
        } = e;
        if (i) {
          if (n) {
            if (t.queryHash !== h(i, t.options)) return !1;
          } else if (!p(t.queryKey, i)) return !1;
        }
        if ("all" !== r) {
          let e = t.isActive();
          if (("active" === r && !e) || ("inactive" === r && e)) return !1;
        }
        return (
          ("boolean" != typeof a || t.isStale() === a) &&
          (!s || s === t.state.fetchStatus) &&
          (!o || !!o(t))
        );
      }
      function d(e, t) {
        let { exact: r, status: n, predicate: s, mutationKey: o } = e;
        if (o) {
          if (!t.options.mutationKey) return !1;
          if (r) {
            if (f(t.options.mutationKey) !== f(o)) return !1;
          } else if (!p(t.options.mutationKey, o)) return !1;
        }
        return (!n || t.state.status === n) && (!s || !!s(t));
      }
      function h(e, t) {
        return (t?.queryKeyHashFn || f)(e);
      }
      function f(e) {
        return JSON.stringify(e, (e, t) =>
          g(t)
            ? Object.keys(t)
                .sort()
                .reduce((e, r) => ((e[r] = t[r]), e), {})
            : t
        );
      }
      function p(e, t) {
        return (
          e === t ||
          (typeof e == typeof t &&
            !!e &&
            !!t &&
            "object" == typeof e &&
            "object" == typeof t &&
            Object.keys(t).every((r) => p(e[r], t[r])))
        );
      }
      function b(e, t) {
        if (e === t) return e;
        let r = y(e) && y(t);
        if (r || (g(e) && g(t))) {
          let n = r ? e : Object.keys(e),
            s = n.length,
            o = r ? t : Object.keys(t),
            i = o.length,
            a = r ? [] : {},
            u = new Set(n),
            c = 0;
          for (let n = 0; n < i; n++) {
            let s = r ? n : o[n];
            ((!r && u.has(s)) || r) && void 0 === e[s] && void 0 === t[s]
              ? ((a[s] = void 0), c++)
              : ((a[s] = b(e[s], t[s])),
                a[s] === e[s] && void 0 !== e[s] && c++);
          }
          return s === i && c === s ? e : a;
        }
        return t;
      }
      function m(e, t) {
        if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
        for (let r in e) if (e[r] !== t[r]) return !1;
        return !0;
      }
      function y(e) {
        return Array.isArray(e) && e.length === Object.keys(e).length;
      }
      function g(e) {
        if (!v(e)) return !1;
        let t = e.constructor;
        if (void 0 === t) return !0;
        let r = t.prototype;
        return (
          !!v(r) &&
          !!r.hasOwnProperty("isPrototypeOf") &&
          Object.getPrototypeOf(e) === Object.prototype
        );
      }
      function v(e) {
        return "[object Object]" === Object.prototype.toString.call(e);
      }
      function w(e) {
        return new Promise((t) => {
          setTimeout(t, e);
        });
      }
      function x(e, t, r) {
        return "function" == typeof r.structuralSharing
          ? r.structuralSharing(e, t)
          : !1 !== r.structuralSharing
          ? b(e, t)
          : t;
      }
      function O(e, t, r = 0) {
        let n = [...e, t];
        return r && n.length > r ? n.slice(1) : n;
      }
      function C(e, t, r = 0) {
        let n = [t, ...e];
        return r && n.length > r ? n.slice(0, -1) : n;
      }
      var E = Symbol();
      function j(e, t) {
        return !e.queryFn && t?.initialPromise
          ? () => t.initialPromise
          : e.queryFn && e.queryFn !== E
          ? e.queryFn
          : () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));
      }
      function M(e, t) {
        return "function" == typeof e ? e(...t) : !!e;
      }
    },
    54315: (e, t, r) => {
      r.d(t, { o: () => d });
      var n = r(7441),
        s = r(90557),
        o = r(81379),
        i = r(67622);
      let a = new (r(65003).A)(8192);
      var u = r(42142),
        c = r(79183),
        l = r(65368);
      function d(
        {
          key: e,
          methods: t,
          name: r,
          request: d,
          retryCount: h = 3,
          retryDelay: f = 150,
          timeout: p,
          type: b,
        },
        m
      ) {
        return {
          config: {
            key: e,
            methods: t,
            name: r,
            request: d,
            retryCount: h,
            retryDelay: f,
            timeout: p,
            type: b,
          },
          request: (function (e, t = {}) {
            return async (r, l = {}) => {
              let {
                  dedupe: d = !1,
                  methods: h,
                  retryDelay: f = 150,
                  retryCount: p = 3,
                  uid: b,
                } = { ...t, ...l },
                { method: m } = r;
              if (
                h?.exclude?.includes(m) ||
                (h?.include && !h.include.includes(m))
              )
                throw new o.ab(Error("method not supported"), { method: m });
              let y = d ? (0, i.i3)(`${b}.${(0, c.A)(r)}`) : void 0;
              return (function (e, { enabled: t = !0, id: r }) {
                if (!t || !r) return e();
                if (a.get(r)) return a.get(r);
                let n = e().finally(() => a.delete(r));
                return a.set(r, n), n;
              })(
                () =>
                  (0, u.b)(
                    async () => {
                      try {
                        return await e(r);
                      } catch (e) {
                        switch (e.code) {
                          case o.XU.code:
                            throw new o.XU(e);
                          case o.CL.code:
                            throw new o.CL(e);
                          case o.Gi.code:
                            throw new o.Gi(e, { method: r.method });
                          case o.D5.code:
                            throw new o.D5(e);
                          case o.bq.code:
                            throw new o.bq(e);
                          case o.Di.code:
                            throw new o.Di(e);
                          case o.hA.code:
                            throw new o.hA(e);
                          case o.qZ.code:
                            throw new o.qZ(e);
                          case o.YW.code:
                            throw new o.YW(e);
                          case o.ab.code:
                            throw new o.ab(e, { method: r.method });
                          case o.s0.code:
                            throw new o.s0(e);
                          case o.xQ.code:
                            throw new o.xQ(e);
                          case o.vx.code:
                            throw new o.vx(e);
                          case o.sV.code:
                            throw new o.sV(e);
                          case o.Sf.code:
                            throw new o.Sf(e);
                          case o.RV.code:
                            throw new o.RV(e);
                          case o.xq.code:
                            throw new o.xq(e);
                          case o.ch.code:
                            throw new o.ch(e);
                          case o.L5.code:
                            throw new o.L5(e);
                          case o.WT.code:
                            throw new o.WT(e);
                          case o.hl.code:
                            throw new o.hl(e);
                          case o.cg.code:
                            throw new o.cg(e);
                          case o.uL.code:
                            throw new o.uL(e);
                          case o.G1.code:
                            throw new o.G1(e);
                          case o.jz.code:
                            throw new o.jz(e);
                          case 5e3:
                            throw new o.vx(e);
                          default:
                            if (e instanceof n.C) throw e;
                            throw new o.MI(e);
                        }
                      }
                    },
                    {
                      delay: ({ count: e, error: t }) => {
                        if (t && t instanceof s.Ci) {
                          let e = t?.headers?.get("Retry-After");
                          if (e?.match(/\d/)) return 1e3 * Number.parseInt(e);
                        }
                        return ~~(1 << e) * f;
                      },
                      retryCount: p,
                      shouldRetry: ({ error: e }) => {
                        var t;
                        return "code" in (t = e) && "number" == typeof t.code
                          ? -1 === t.code ||
                              t.code === o.s0.code ||
                              t.code === o.bq.code
                          : !(t instanceof s.Ci) ||
                              !t.status ||
                              403 === t.status ||
                              408 === t.status ||
                              413 === t.status ||
                              429 === t.status ||
                              500 === t.status ||
                              502 === t.status ||
                              503 === t.status ||
                              504 === t.status ||
                              !1;
                      },
                    }
                  ),
                { enabled: d, id: y }
              );
            };
          })(d, { methods: t, retryCount: h, retryDelay: f, uid: (0, l.L)() }),
          value: m,
        };
      }
    },
    54335: (e, t, r) => {
      r.d(t, { B: () => n });
      function n(e, { dir: t = "left" } = {}) {
        let r = "string" == typeof e ? e.replace("0x", "") : e,
          s = 0;
        for (let e = 0; e < r.length - 1; e++)
          if ("0" === r["left" === t ? e : r.length - e - 1].toString()) s++;
          else break;
        return ((r = "left" === t ? r.slice(s) : r.slice(0, r.length - s)),
        "string" == typeof e)
          ? (1 === r.length && "right" === t && (r = `${r}0`),
            `0x${r.length % 2 == 1 ? `0${r}` : r}`)
          : r;
      }
    },
    57948: (e, t, r) => {
      r.d(t, { k: () => s });
      var n = r(52020),
        s = class {
          #p;
          destroy() {
            this.clearGcTimeout();
          }
          scheduleGc() {
            this.clearGcTimeout(),
              (0, n.gn)(this.gcTime) &&
                (this.#p = setTimeout(() => {
                  this.optionalRemove();
                }, this.gcTime));
          }
          updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ?? (n.S$ ? 1 / 0 : 3e5));
          }
          clearGcTimeout() {
            this.#p && (clearTimeout(this.#p), (this.#p = void 0));
          }
        };
    },
    58980: (e, t, r) => {
      r.d(t, { Fl: () => o, NV: () => i, ii: () => s });
      var n = r(7441);
      class s extends n.C {
        constructor({ offset: e, position: t, size: r }) {
          super(
            `Slice ${
              "start" === t ? "starting" : "ending"
            } at offset "${e}" is out-of-bounds (size: ${r}).`,
            { name: "SliceOffsetOutOfBoundsError" }
          );
        }
      }
      class o extends n.C {
        constructor({ size: e, targetSize: t, type: r }) {
          super(
            `${r.charAt(0).toUpperCase()}${r
              .slice(1)
              .toLowerCase()} size (${e}) exceeds padding size (${t}).`,
            { name: "SizeExceedsPaddingSizeError" }
          );
        }
      }
      class i extends n.C {
        constructor({ size: e, targetSize: t, type: r }) {
          super(
            `${r.charAt(0).toUpperCase()}${r
              .slice(1)
              .toLowerCase()} is expected to be ${t} ${r} long, but is ${e} ${r} long.`,
            { name: "InvalidBytesLengthError" }
          );
        }
      }
    },
    65003: (e, t, r) => {
      r.d(t, { A: () => n });
      class n extends Map {
        constructor(e) {
          super(),
            Object.defineProperty(this, "maxSize", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.maxSize = e);
        }
        get(e) {
          let t = super.get(e);
          return (
            super.has(e) && void 0 !== t && (this.delete(e), super.set(e, t)), t
          );
        }
        set(e, t) {
          if ((super.set(e, t), this.maxSize && this.size > this.maxSize)) {
            let e = this.keys().next().value;
            e && this.delete(e);
          }
          return this;
        }
      }
    },
    65368: (e, t, r) => {
      let n;
      r.d(t, { L: () => o });
      let s = 256;
      function o(e = 11) {
        if (!n || s + e > 512) {
          (n = ""), (s = 0);
          for (let e = 0; e < 256; e++)
            n += ((256 + 256 * Math.random()) | 0).toString(16).substring(1);
        }
        return n.substring(s, s++ + e);
      }
    },
    67622: (e, t, r) => {
      r.d(t, {
        $P: () => u,
        My: () => c,
        cK: () => l,
        i3: () => h,
        nj: () => a,
      });
      var n = r(94201),
        s = r(36984),
        o = r(27493);
      let i = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function a(e, t = {}) {
        return "number" == typeof e || "bigint" == typeof e
          ? l(e, t)
          : "string" == typeof e
          ? h(e, t)
          : "boolean" == typeof e
          ? u(e, t)
          : c(e, t);
      }
      function u(e, t = {}) {
        let r = `0x${Number(e)}`;
        return "number" == typeof t.size
          ? ((0, o.Sl)(r, { size: t.size }), (0, s.eV)(r, { size: t.size }))
          : r;
      }
      function c(e, t = {}) {
        let r = "";
        for (let t = 0; t < e.length; t++) r += i[e[t]];
        let n = `0x${r}`;
        return "number" == typeof t.size
          ? ((0, o.Sl)(n, { size: t.size }),
            (0, s.eV)(n, { dir: "right", size: t.size }))
          : n;
      }
      function l(e, t = {}) {
        let r,
          { signed: o, size: i } = t,
          a = BigInt(e);
        i
          ? (r = o
              ? (1n << (8n * BigInt(i) - 1n)) - 1n
              : 2n ** (8n * BigInt(i)) - 1n)
          : "number" == typeof e && (r = BigInt(Number.MAX_SAFE_INTEGER));
        let u = "bigint" == typeof r && o ? -r - 1n : 0;
        if ((r && a > r) || a < u) {
          let t = "bigint" == typeof e ? "n" : "";
          throw new n.Ty({
            max: r ? `${r}${t}` : void 0,
            min: `${u}${t}`,
            signed: o,
            size: i,
            value: `${e}${t}`,
          });
        }
        let c = `0x${(o && a < 0
          ? (1n << BigInt(8 * i)) + BigInt(a)
          : a
        ).toString(16)}`;
        return i ? (0, s.eV)(c, { size: i }) : c;
      }
      let d = new TextEncoder();
      function h(e, t = {}) {
        return c(d.encode(e), t);
      }
    },
    70030: (e, t, r) => {
      r.d(t, { T: () => n });
      function n(e, t, r) {
        let n = e[t.name];
        if ("function" == typeof n) return n;
        let s = e[r];
        return "function" == typeof s ? s : (r) => t(e, r);
      }
    },
    73504: (e, t, r) => {
      function n() {
        let e,
          t,
          r = new Promise((r, n) => {
            (e = r), (t = n);
          });
        function n(e) {
          Object.assign(r, e), delete r.resolve, delete r.reject;
        }
        return (
          (r.status = "pending"),
          r.catch(() => {}),
          (r.resolve = (t) => {
            n({ status: "fulfilled", value: t }), e(t);
          }),
          (r.reject = (e) => {
            n({ status: "rejected", reason: e }), t(e);
          }),
          r
        );
      }
      r.d(t, { T: () => n });
    },
    77752: (e, t, r) => {
      r.d(t, {
        HF: () => c,
        aj: () => a,
        gC: () => i,
        nM: () => o,
        nk: () => s,
        xU: () => u,
      });
      var n = r(95782);
      class s extends n.C {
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
      class o extends n.C {
        constructor() {
          super("Connector already connected."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorAlreadyConnectedError",
            });
        }
      }
      class i extends n.C {
        constructor() {
          super("Connector not connected."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorNotConnectedError",
            });
        }
      }
      n.C;
      class a extends n.C {
        constructor({ address: e, connector: t }) {
          super(`Account "${e}" not found for connector "${t.name}".`),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorAccountNotFoundError",
            });
        }
      }
      class u extends n.C {
        constructor({ connectionChainId: e, connectorChainId: t }) {
          super(
            `The current chain of the connector (id: ${t}) does not match the connection's chain (id: ${e}).`,
            {
              metaMessages: [
                `Current Chain ID:  ${t}`,
                `Expected Chain ID: ${e}`,
              ],
            }
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorChainMismatchError",
            });
        }
      }
      class c extends n.C {
        constructor({ connector: e }) {
          super(`Connector "${e.name}" unavailable while reconnecting.`, {
            details:
              "During the reconnection step, the only connector methods guaranteed to be available are: `id`, `name`, `type`, `uid`. All other methods are not guaranteed to be available until reconnection completes and connectors are fully restored. This error commonly occurs for connectors that asynchronously inject after reconnection has already started.",
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorUnavailableReconnectingError",
            });
        }
      }
    },
    79183: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (e, t, r) =>
        JSON.stringify(
          e,
          (e, r) => {
            let n = "bigint" == typeof r ? r.toString() : r;
            return "function" == typeof t ? t(e, n) : n;
          },
          r
        );
    },
    80844: (e, t, r) => {
      r.d(t, { Af: () => f, ZJ: () => c, aT: () => h });
      var n = r(7441),
        s = r(32840),
        o = r(36984),
        i = r(27493),
        a = r(67622);
      let u = new TextEncoder();
      function c(e, t = {}) {
        var r, n;
        return "number" == typeof e || "bigint" == typeof e
          ? ((r = e), (n = t), h((0, a.cK)(r, n)))
          : "boolean" == typeof e
          ? (function (e, t = {}) {
              let r = new Uint8Array(1);
              return ((r[0] = Number(e)), "number" == typeof t.size)
                ? ((0, i.Sl)(r, { size: t.size }),
                  (0, o.eV)(r, { size: t.size }))
                : r;
            })(e, t)
          : (0, s.q)(e)
          ? h(e, t)
          : f(e, t);
      }
      let l = { zero: 48, nine: 57, A: 65, F: 70, a: 97, f: 102 };
      function d(e) {
        return e >= l.zero && e <= l.nine
          ? e - l.zero
          : e >= l.A && e <= l.F
          ? e - (l.A - 10)
          : e >= l.a && e <= l.f
          ? e - (l.a - 10)
          : void 0;
      }
      function h(e, t = {}) {
        let r = e;
        t.size &&
          ((0, i.Sl)(r, { size: t.size }),
          (r = (0, o.eV)(r, { dir: "right", size: t.size })));
        let s = r.slice(2);
        s.length % 2 && (s = `0${s}`);
        let a = s.length / 2,
          u = new Uint8Array(a);
        for (let e = 0, t = 0; e < a; e++) {
          let r = d(s.charCodeAt(t++)),
            o = d(s.charCodeAt(t++));
          if (void 0 === r || void 0 === o)
            throw new n.C(
              `Invalid byte sequence ("${s[t - 2]}${s[t - 1]}" in "${s}").`
            );
          u[e] = 16 * r + o;
        }
        return u;
      }
      function f(e, t = {}) {
        let r = u.encode(e);
        return "number" == typeof t.size
          ? ((0, i.Sl)(r, { size: t.size }),
            (0, o.eV)(r, { dir: "right", size: t.size }))
          : r;
      }
    },
    81379: (e, t, r) => {
      r.d(t, {
        CL: () => u,
        D5: () => l,
        Di: () => h,
        G1: () => R,
        Gi: () => c,
        L5: () => j,
        MI: () => T,
        RV: () => O,
        Sf: () => x,
        WT: () => M,
        XU: () => a,
        YW: () => b,
        ab: () => m,
        bq: () => d,
        cg: () => $,
        ch: () => E,
        hA: () => f,
        hl: () => P,
        jz: () => A,
        qZ: () => p,
        s0: () => y,
        sV: () => w,
        uL: () => S,
        vx: () => v,
        xQ: () => g,
        xq: () => C,
      });
      var n = r(7441),
        s = r(90557);
      class o extends n.C {
        constructor(
          e,
          { code: t, docsPath: r, metaMessages: n, name: o, shortMessage: i }
        ) {
          super(i, {
            cause: e,
            docsPath: r,
            metaMessages: n || e?.metaMessages,
            name: o || "RpcError",
          }),
            Object.defineProperty(this, "code", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.name = o || e.name),
            (this.code = e instanceof s.J8 ? e.code : t ?? -1);
        }
      }
      class i extends o {
        constructor(e, t) {
          super(e, t),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = t.data);
        }
      }
      class a extends o {
        constructor(e) {
          super(e, {
            code: a.code,
            name: "ParseRpcError",
            shortMessage:
              "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text.",
          });
        }
      }
      Object.defineProperty(a, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32700,
      });
      class u extends o {
        constructor(e) {
          super(e, {
            code: u.code,
            name: "InvalidRequestRpcError",
            shortMessage: "JSON is not a valid request object.",
          });
        }
      }
      Object.defineProperty(u, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32600,
      });
      class c extends o {
        constructor(e, { method: t } = {}) {
          super(e, {
            code: c.code,
            name: "MethodNotFoundRpcError",
            shortMessage: `The method${
              t ? ` "${t}"` : ""
            } does not exist / is not available.`,
          });
        }
      }
      Object.defineProperty(c, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32601,
      });
      class l extends o {
        constructor(e) {
          super(e, {
            code: l.code,
            name: "InvalidParamsRpcError",
            shortMessage:
              "Invalid parameters were provided to the RPC method.\nDouble check you have provided the correct parameters.",
          });
        }
      }
      Object.defineProperty(l, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32602,
      });
      class d extends o {
        constructor(e) {
          super(e, {
            code: d.code,
            name: "InternalRpcError",
            shortMessage: "An internal error was received.",
          });
        }
      }
      Object.defineProperty(d, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32603,
      });
      class h extends o {
        constructor(e) {
          super(e, {
            code: h.code,
            name: "InvalidInputRpcError",
            shortMessage:
              "Missing or invalid parameters.\nDouble check you have provided the correct parameters.",
          });
        }
      }
      Object.defineProperty(h, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32e3,
      });
      class f extends o {
        constructor(e) {
          super(e, {
            code: f.code,
            name: "ResourceNotFoundRpcError",
            shortMessage: "Requested resource not found.",
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ResourceNotFoundRpcError",
            });
        }
      }
      Object.defineProperty(f, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32001,
      });
      class p extends o {
        constructor(e) {
          super(e, {
            code: p.code,
            name: "ResourceUnavailableRpcError",
            shortMessage: "Requested resource not available.",
          });
        }
      }
      Object.defineProperty(p, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32002,
      });
      class b extends o {
        constructor(e) {
          super(e, {
            code: b.code,
            name: "TransactionRejectedRpcError",
            shortMessage: "Transaction creation failed.",
          });
        }
      }
      Object.defineProperty(b, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32003,
      });
      class m extends o {
        constructor(e, { method: t } = {}) {
          super(e, {
            code: m.code,
            name: "MethodNotSupportedRpcError",
            shortMessage: `Method${t ? ` "${t}"` : ""} is not supported.`,
          });
        }
      }
      Object.defineProperty(m, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32004,
      });
      class y extends o {
        constructor(e) {
          super(e, {
            code: y.code,
            name: "LimitExceededRpcError",
            shortMessage: "Request exceeds defined limit.",
          });
        }
      }
      Object.defineProperty(y, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32005,
      });
      class g extends o {
        constructor(e) {
          super(e, {
            code: g.code,
            name: "JsonRpcVersionUnsupportedError",
            shortMessage: "Version of JSON-RPC protocol is not supported.",
          });
        }
      }
      Object.defineProperty(g, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32006,
      });
      class v extends i {
        constructor(e) {
          super(e, {
            code: v.code,
            name: "UserRejectedRequestError",
            shortMessage: "User rejected the request.",
          });
        }
      }
      Object.defineProperty(v, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4001,
      });
      class w extends i {
        constructor(e) {
          super(e, {
            code: w.code,
            name: "UnauthorizedProviderError",
            shortMessage:
              "The requested method and/or account has not been authorized by the user.",
          });
        }
      }
      Object.defineProperty(w, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4100,
      });
      class x extends i {
        constructor(e, { method: t } = {}) {
          super(e, {
            code: x.code,
            name: "UnsupportedProviderMethodError",
            shortMessage: `The Provider does not support the requested method${
              t ? ` " ${t}"` : ""
            }.`,
          });
        }
      }
      Object.defineProperty(x, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4200,
      });
      class O extends i {
        constructor(e) {
          super(e, {
            code: O.code,
            name: "ProviderDisconnectedError",
            shortMessage: "The Provider is disconnected from all chains.",
          });
        }
      }
      Object.defineProperty(O, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4900,
      });
      class C extends i {
        constructor(e) {
          super(e, {
            code: C.code,
            name: "ChainDisconnectedError",
            shortMessage:
              "The Provider is not connected to the requested chain.",
          });
        }
      }
      Object.defineProperty(C, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4901,
      });
      class E extends i {
        constructor(e) {
          super(e, {
            code: E.code,
            name: "SwitchChainError",
            shortMessage: "An error occurred when attempting to switch chain.",
          });
        }
      }
      Object.defineProperty(E, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4902,
      });
      class j extends i {
        constructor(e) {
          super(e, {
            code: j.code,
            name: "UnsupportedNonOptionalCapabilityError",
            shortMessage:
              "This Wallet does not support a capability that was not marked as optional.",
          });
        }
      }
      Object.defineProperty(j, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5700,
      });
      class M extends i {
        constructor(e) {
          super(e, {
            code: M.code,
            name: "UnsupportedChainIdError",
            shortMessage:
              "This Wallet does not support the requested chain ID.",
          });
        }
      }
      Object.defineProperty(M, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5710,
      });
      class P extends i {
        constructor(e) {
          super(e, {
            code: P.code,
            name: "DuplicateIdError",
            shortMessage: "There is already a bundle submitted with this ID.",
          });
        }
      }
      Object.defineProperty(P, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5720,
      });
      class $ extends i {
        constructor(e) {
          super(e, {
            code: $.code,
            name: "UnknownBundleIdError",
            shortMessage: "This bundle id is unknown / has not been submitted",
          });
        }
      }
      Object.defineProperty($, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5730,
      });
      class S extends i {
        constructor(e) {
          super(e, {
            code: S.code,
            name: "BundleTooLargeError",
            shortMessage:
              "The call bundle is too large for the Wallet to process.",
          });
        }
      }
      Object.defineProperty(S, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5740,
      });
      class R extends i {
        constructor(e) {
          super(e, {
            code: R.code,
            name: "AtomicReadyWalletRejectedUpgradeError",
            shortMessage:
              "The Wallet can support atomicity after an upgrade, but the user rejected the upgrade.",
          });
        }
      }
      Object.defineProperty(R, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5750,
      });
      class A extends i {
        constructor(e) {
          super(e, {
            code: A.code,
            name: "AtomicityNotSupportedError",
            shortMessage:
              "The wallet does not support atomic execution but the request requires it.",
          });
        }
      }
      Object.defineProperty(A, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 5760,
      });
      class T extends o {
        constructor(e) {
          super(e, {
            name: "UnknownRpcError",
            shortMessage: "An unknown RPC error occurred.",
          });
        }
      }
    },
    81757: (e, t, r) => {
      r.d(t, { P: () => a });
      var n = r(65003),
        s = r(35883);
      let o = /^0x[a-fA-F0-9]{40}$/,
        i = new n.A(8192);
      function a(e, t) {
        let { strict: r = !0 } = t ?? {},
          n = `${e}.${r}`;
        if (i.has(n)) return i.get(n);
        let a =
          !!o.test(e) && (e.toLowerCase() === e || !r || (0, s.o)(e) === e);
        return i.set(n, a), a;
      }
    },
    81777: (e, t, r) => {
      let n, s, o;
      r.d(t, { S: () => P });
      var i = r(48701),
        a = r(19989);
      let u = BigInt(0),
        c = BigInt(1),
        l = BigInt(2),
        d = BigInt(7),
        h = BigInt(256),
        f = BigInt(113),
        p = [],
        b = [],
        m = [];
      for (let e = 0, t = c, r = 1, n = 0; e < 24; e++) {
        ([r, n] = [n, (2 * r + 3 * n) % 5]),
          p.push(2 * (5 * n + r)),
          b.push((((e + 1) * (e + 2)) / 2) % 64);
        let s = u;
        for (let e = 0; e < 7; e++)
          (t = ((t << c) ^ ((t >> d) * f)) % h) & l &&
            (s ^= c << ((c << BigInt(e)) - c));
        m.push(s);
      }
      let y = (0, i.lD)(m, !0),
        g = y[0],
        v = y[1],
        w = (e, t, r) => (r > 32 ? (0, i.WM)(e, t, r) : (0, i.P5)(e, t, r)),
        x = (e, t, r) => (r > 32 ? (0, i.im)(e, t, r) : (0, i.B4)(e, t, r));
      class O extends a.Vw {
        constructor(e, t, r, n = !1, s = 24) {
          if (
            (super(),
            (this.pos = 0),
            (this.posOut = 0),
            (this.finished = !1),
            (this.destroyed = !1),
            (this.enableXOF = !1),
            (this.blockLen = e),
            (this.suffix = t),
            (this.outputLen = r),
            (this.enableXOF = n),
            (this.rounds = s),
            (0, a.Fe)(r),
            !(0 < e && e < 200))
          )
            throw Error("only keccak-f1600 function is supported");
          (this.state = new Uint8Array(200)),
            (this.state32 = (0, a.DH)(this.state));
        }
        clone() {
          return this._cloneInto();
        }
        keccak() {
          (0, a.fd)(this.state32),
            (function (e, t = 24) {
              let r = new Uint32Array(10);
              for (let n = 24 - t; n < 24; n++) {
                for (let t = 0; t < 10; t++)
                  r[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
                for (let t = 0; t < 10; t += 2) {
                  let n = (t + 8) % 10,
                    s = (t + 2) % 10,
                    o = r[s],
                    i = r[s + 1],
                    a = w(o, i, 1) ^ r[n],
                    u = x(o, i, 1) ^ r[n + 1];
                  for (let r = 0; r < 50; r += 10)
                    (e[t + r] ^= a), (e[t + r + 1] ^= u);
                }
                let t = e[2],
                  s = e[3];
                for (let r = 0; r < 24; r++) {
                  let n = b[r],
                    o = w(t, s, n),
                    i = x(t, s, n),
                    a = p[r];
                  (t = e[a]), (s = e[a + 1]), (e[a] = o), (e[a + 1] = i);
                }
                for (let t = 0; t < 50; t += 10) {
                  for (let n = 0; n < 10; n++) r[n] = e[t + n];
                  for (let n = 0; n < 10; n++)
                    e[t + n] ^= ~r[(n + 2) % 10] & r[(n + 4) % 10];
                }
                (e[0] ^= g[n]), (e[1] ^= v[n]);
              }
              (0, a.uH)(r);
            })(this.state32, this.rounds),
            (0, a.fd)(this.state32),
            (this.posOut = 0),
            (this.pos = 0);
        }
        update(e) {
          (0, a.CC)(this), (e = (0, a.ZJ)(e)), (0, a.DO)(e);
          let { blockLen: t, state: r } = this,
            n = e.length;
          for (let s = 0; s < n; ) {
            let o = Math.min(t - this.pos, n - s);
            for (let t = 0; t < o; t++) r[this.pos++] ^= e[s++];
            this.pos === t && this.keccak();
          }
          return this;
        }
        finish() {
          if (this.finished) return;
          this.finished = !0;
          let { state: e, suffix: t, pos: r, blockLen: n } = this;
          (e[r] ^= t),
            (128 & t) != 0 && r === n - 1 && this.keccak(),
            (e[n - 1] ^= 128),
            this.keccak();
        }
        writeInto(e) {
          (0, a.CC)(this, !1), (0, a.DO)(e), this.finish();
          let t = this.state,
            { blockLen: r } = this;
          for (let n = 0, s = e.length; n < s; ) {
            this.posOut >= r && this.keccak();
            let o = Math.min(r - this.posOut, s - n);
            e.set(t.subarray(this.posOut, this.posOut + o), n),
              (this.posOut += o),
              (n += o);
          }
          return e;
        }
        xofInto(e) {
          if (!this.enableXOF)
            throw Error("XOF is not possible for this instance");
          return this.writeInto(e);
        }
        xof(e) {
          return (0, a.Fe)(e), this.xofInto(new Uint8Array(e));
        }
        digestInto(e) {
          if (((0, a.Ht)(e, this), this.finished))
            throw Error("digest() was already called");
          return this.writeInto(e), this.destroy(), e;
        }
        digest() {
          return this.digestInto(new Uint8Array(this.outputLen));
        }
        destroy() {
          (this.destroyed = !0), (0, a.uH)(this.state);
        }
        _cloneInto(e) {
          let {
            blockLen: t,
            suffix: r,
            outputLen: n,
            rounds: s,
            enableXOF: o,
          } = this;
          return (
            e || (e = new O(t, r, n, o, s)),
            e.state32.set(this.state32),
            (e.pos = this.pos),
            (e.posOut = this.posOut),
            (e.finished = this.finished),
            (e.rounds = s),
            (e.suffix = r),
            (e.outputLen = n),
            (e.enableXOF = o),
            (e.destroyed = this.destroyed),
            e
          );
        }
      }
      let C =
        ((n = 1), (s = 136), (o = 32), (0, a.qj)(() => new O(136, 1, 32)));
      var E = r(32840),
        j = r(80844),
        M = r(67622);
      function P(e, t) {
        let r = C((0, E.q)(e, { strict: !1 }) ? (0, j.ZJ)(e) : e);
        return "bytes" === (t || "hex") ? r : (0, M.nj)(r);
      }
    },
    87094: (e, t, r) => {
      r.d(t, { E: () => s });
      var n = r(32840);
      function s(e) {
        return (0, n.q)(e, { strict: !1 })
          ? Math.ceil((e.length - 2) / 2)
          : e.length;
      }
    },
    90557: (e, t, r) => {
      r.d(t, { Ci: () => i, J8: () => a, MU: () => u });
      var n = r(79183),
        s = r(7441),
        o = r(41514);
      class i extends s.C {
        constructor({
          body: e,
          cause: t,
          details: r,
          headers: s,
          status: i,
          url: a,
        }) {
          super("HTTP request failed.", {
            cause: t,
            details: r,
            metaMessages: [
              i && `Status: ${i}`,
              `URL: ${(0, o.I)(a)}`,
              e && `Request body: ${(0, n.A)(e)}`,
            ].filter(Boolean),
            name: "HttpRequestError",
          }),
            Object.defineProperty(this, "body", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "headers", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "status", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "url", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.body = e),
            (this.headers = s),
            (this.status = i),
            (this.url = a);
        }
      }
      s.C;
      class a extends s.C {
        constructor({ body: e, error: t, url: r }) {
          super("RPC Request failed.", {
            cause: t,
            details: t.message,
            metaMessages: [
              `URL: ${(0, o.I)(r)}`,
              `Request body: ${(0, n.A)(e)}`,
            ],
            name: "RpcRequestError",
          }),
            Object.defineProperty(this, "code", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.code = t.code),
            (this.data = t.data);
        }
      }
      s.C;
      class u extends s.C {
        constructor({ body: e, url: t }) {
          super("The request took too long to respond.", {
            details: "The request timed out.",
            metaMessages: [
              `URL: ${(0, o.I)(t)}`,
              `Request body: ${(0, n.A)(e)}`,
            ],
            name: "TimeoutError",
          });
        }
      }
    },
    94201: (e, t, r) => {
      r.d(t, { Ty: () => s, u: () => i, xO: () => o });
      var n = r(7441);
      class s extends n.C {
        constructor({ max: e, min: t, signed: r, size: n, value: s }) {
          super(
            `Number "${s}" is not in safe ${
              n ? `${8 * n}-bit ${r ? "signed" : "unsigned"} ` : ""
            }integer range ${e ? `(${t} to ${e})` : `(above ${t})`}`,
            { name: "IntegerOutOfRangeError" }
          );
        }
      }
      class o extends n.C {
        constructor(e) {
          super(
            `Bytes value "${e}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`,
            { name: "InvalidBytesBooleanError" }
          );
        }
      }
      n.C, n.C;
      class i extends n.C {
        constructor({ givenSize: e, maxSize: t }) {
          super(`Size cannot exceed ${t} bytes. Given size: ${e} bytes.`, {
            name: "SizeOverflowError",
          });
        }
      }
    },
    98078: (e, t, r) => {
      r.d(t, { U: () => o });
      var n = r(19405),
        s = r(65368);
      function o(e) {
        let {
            batch: t,
            chain: r,
            ccipRead: o,
            key: i = "base",
            name: a = "Base Client",
            type: u = "base",
          } = e,
          c = Math.min(
            Math.max(Math.floor((r?.blockTime ?? 12e3) / 2), 500),
            4e3
          ),
          l = e.pollingInterval ?? c,
          d = e.cacheTime ?? l,
          h = e.account ? (0, n.J)(e.account) : void 0,
          {
            config: f,
            request: p,
            value: b,
          } = e.transport({ chain: r, pollingInterval: l }),
          m = {
            account: h,
            batch: t,
            cacheTime: d,
            ccipRead: o,
            chain: r,
            key: i,
            name: a,
            pollingInterval: l,
            request: p,
            transport: { ...f, ...b },
            type: u,
            uid: (0, s.L)(),
          };
        return Object.assign(m, {
          extend: (function e(t) {
            return (r) => {
              let n = r(t);
              for (let e in m) delete n[e];
              let s = { ...t, ...n };
              return Object.assign(s, { extend: e(s) });
            };
          })(m),
        });
      }
    },
  },
]);
