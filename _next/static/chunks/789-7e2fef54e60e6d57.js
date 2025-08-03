"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [789],
  {
    12914: (e, t, a) => {
      a.d(t, { b4: () => r, uP: () => i });
      var n = a(27493);
      let r = {
        "0x0": "legacy",
        "0x1": "eip2930",
        "0x2": "eip1559",
        "0x3": "eip4844",
        "0x4": "eip7702",
      };
      function i(e) {
        let t = {
          ...e,
          blockHash: e.blockHash ? e.blockHash : null,
          blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
          chainId: e.chainId ? (0, n.ME)(e.chainId) : void 0,
          gas: e.gas ? BigInt(e.gas) : void 0,
          gasPrice: e.gasPrice ? BigInt(e.gasPrice) : void 0,
          maxFeePerBlobGas: e.maxFeePerBlobGas
            ? BigInt(e.maxFeePerBlobGas)
            : void 0,
          maxFeePerGas: e.maxFeePerGas ? BigInt(e.maxFeePerGas) : void 0,
          maxPriorityFeePerGas: e.maxPriorityFeePerGas
            ? BigInt(e.maxPriorityFeePerGas)
            : void 0,
          nonce: e.nonce ? (0, n.ME)(e.nonce) : void 0,
          to: e.to ? e.to : null,
          transactionIndex: e.transactionIndex
            ? Number(e.transactionIndex)
            : null,
          type: e.type ? r[e.type] : void 0,
          typeHex: e.type ? e.type : void 0,
          value: e.value ? BigInt(e.value) : void 0,
          v: e.v ? BigInt(e.v) : void 0,
        };
        return (
          e.authorizationList &&
            (t.authorizationList = e.authorizationList.map((e) => ({
              address: e.address,
              chainId: Number(e.chainId),
              nonce: Number(e.nonce),
              r: e.r,
              s: e.s,
              yParity: Number(e.yParity),
            }))),
          (t.yParity = (() => {
            if (e.yParity) return Number(e.yParity);
            if ("bigint" == typeof t.v) {
              if (0n === t.v || 27n === t.v) return 0;
              if (1n === t.v || 28n === t.v) return 1;
              if (t.v >= 35n) return +(t.v % 2n === 0n);
            }
          })()),
          "legacy" === t.type &&
            (delete t.accessList,
            delete t.maxFeePerBlobGas,
            delete t.maxFeePerGas,
            delete t.maxPriorityFeePerGas,
            delete t.yParity),
          "eip2930" === t.type &&
            (delete t.maxFeePerBlobGas,
            delete t.maxFeePerGas,
            delete t.maxPriorityFeePerGas),
          "eip1559" === t.type && delete t.maxFeePerBlobGas,
          t
        );
      }
    },
    13244: (e, t, a) => {
      a.d(t, { Q: () => c });
      var n = a(9428),
        r = a(62108),
        i = a(19766),
        o = a(18224),
        s = a(53031);
      function c() {
        var e, t, a;
        let c =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { abi: l, address: u, functionName: d, query: h = {} } = c,
          f = c.code,
          m = (0, s.U)(c),
          g = (0, o.i)({ config: m }),
          p = (function (e, t = {}) {
            return {
              async queryFn({ queryKey: a }) {
                let r = t.abi;
                if (!r) throw Error("abi is required");
                let { functionName: i, scopeKey: o, ...s } = a[1],
                  c = (() => {
                    let e = a[1];
                    if (e.address) return { address: e.address };
                    if (e.code) return { code: e.code };
                    throw Error("address or code is required");
                  })();
                if (!i) throw Error("functionName is required");
                return (0, n.J)(e, {
                  abi: r,
                  functionName: i,
                  args: s.args,
                  ...c,
                  ...s,
                });
              },
              queryKey: (function (e = {}) {
                let { abi: t, ...a } = e;
                return ["readContract", (0, r.xO)(a)];
              })(t),
            };
          })(m, { ...c, chainId: null != (e = c.chainId) ? e : g }),
          y = !!((u || f) && l && d && (null == (t = h.enabled) || t));
        return (0, i.IT)({
          ...h,
          ...p,
          enabled: y,
          structuralSharing: null != (a = h.structuralSharing) ? a : r.I_,
        });
      }
    },
    20789: (e, t, a) => {
      a.d(t, { l: () => r });
      var n = a(7441);
      class r extends n.C {
        constructor({ blockHash: e, blockNumber: t }) {
          let a = "Block";
          e && (a = `Block at hash "${e}"`),
            t && (a = `Block at number "${t}"`),
            super(`${a} could not be found.`, { name: "BlockNotFoundError" });
        }
      }
    },
    29266: (e, t, a) => {
      a.d(t, { g: () => F });
      var n = a(27493),
        r = a(20789),
        i = a(69432),
        o = a(34524),
        s = a(72342),
        c = a(62739),
        l = a(42142),
        u = a(79183),
        d = a(98804),
        h = a(67622),
        f = a(12914);
      async function m(
        e,
        { blockHash: t, blockNumber: a, blockTag: n, hash: r, index: o }
      ) {
        let s = n || "latest",
          c = void 0 !== a ? (0, h.cK)(a) : void 0,
          l = null;
        if (
          (r
            ? (l = await e.request(
                { method: "eth_getTransactionByHash", params: [r] },
                { dedupe: !0 }
              ))
            : t
            ? (l = await e.request(
                {
                  method: "eth_getTransactionByBlockHashAndIndex",
                  params: [t, (0, h.cK)(o)],
                },
                { dedupe: !0 }
              ))
            : (c || s) &&
              (l = await e.request(
                {
                  method: "eth_getTransactionByBlockNumberAndIndex",
                  params: [c || s, (0, h.cK)(o)],
                },
                { dedupe: !!c }
              )),
          !l)
        )
          throw new i.Kz({
            blockHash: t,
            blockNumber: a,
            blockTag: s,
            hash: r,
            index: o,
          });
        return (e.chain?.formatters?.transaction?.format || f.uP)(l);
      }
      let g = { "0x0": "reverted", "0x1": "success" };
      async function p(e, { hash: t }) {
        let a = await e.request(
          { method: "eth_getTransactionReceipt", params: [t] },
          { dedupe: !0 }
        );
        if (!a) throw new i.Kc({ hash: t });
        return (
          e.chain?.formatters?.transactionReceipt?.format ||
          function (e) {
            let t = {
              ...e,
              blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
              contractAddress: e.contractAddress ? e.contractAddress : null,
              cumulativeGasUsed: e.cumulativeGasUsed
                ? BigInt(e.cumulativeGasUsed)
                : null,
              effectiveGasPrice: e.effectiveGasPrice
                ? BigInt(e.effectiveGasPrice)
                : null,
              gasUsed: e.gasUsed ? BigInt(e.gasUsed) : null,
              logs: e.logs
                ? e.logs.map((e) =>
                    (function (e, { args: t, eventName: a } = {}) {
                      return {
                        ...e,
                        blockHash: e.blockHash ? e.blockHash : null,
                        blockNumber: e.blockNumber
                          ? BigInt(e.blockNumber)
                          : null,
                        logIndex: e.logIndex ? Number(e.logIndex) : null,
                        transactionHash: e.transactionHash
                          ? e.transactionHash
                          : null,
                        transactionIndex: e.transactionIndex
                          ? Number(e.transactionIndex)
                          : null,
                        ...(a ? { args: t, eventName: a } : {}),
                      };
                    })(e)
                  )
                : null,
              to: e.to ? e.to : null,
              transactionIndex: e.transactionIndex
                ? (0, n.ME)(e.transactionIndex)
                : null,
              status: e.status ? g[e.status] : null,
              type: e.type ? f.b4[e.type] || e.type : null,
            };
            return (
              e.blobGasPrice && (t.blobGasPrice = BigInt(e.blobGasPrice)),
              e.blobGasUsed && (t.blobGasUsed = BigInt(e.blobGasUsed)),
              t
            );
          }
        )(a);
      }
      var y = a(6531);
      async function b(
        e,
        {
          confirmations: t = 1,
          hash: a,
          onReplaced: n,
          pollingInterval: h = e.pollingInterval,
          retryCount: f = 6,
          retryDelay: g = ({ count: e }) => 200 * ~~(1 << e),
          timeout: b = 18e4,
        }
      ) {
        let w,
          v,
          P,
          x,
          B,
          I = (0, u.A)(["waitForTransactionReceipt", e.uid, a]),
          G = !1,
          { promise: F, resolve: T, reject: C } = (0, c.Y)(),
          k = b
            ? setTimeout(() => {
                B(), x(), C(new i.WA({ hash: a }));
              }, b)
            : void 0;
        return (
          (x = (0, s.lB)(I, { onReplaced: n, resolve: T, reject: C }, (n) => {
            B = (0, o.T)(
              e,
              y.q,
              "watchBlockNumber"
            )({
              emitMissed: !0,
              emitOnBegin: !0,
              poll: !0,
              pollingInterval: h,
              async onBlockNumber(s) {
                let c = (e) => {
                    clearTimeout(k), B(), e(), x();
                  },
                  u = s;
                if (!G)
                  try {
                    if (P) {
                      if (
                        t > 1 &&
                        (!P.blockNumber || u - P.blockNumber + 1n < t)
                      )
                        return;
                      c(() => n.resolve(P));
                      return;
                    }
                    if (
                      (w ||
                        ((G = !0),
                        await (0, l.b)(
                          async () => {
                            (w = await (0, o.T)(
                              e,
                              m,
                              "getTransaction"
                            )({ hash: a })).blockNumber && (u = w.blockNumber);
                          },
                          { delay: g, retryCount: f }
                        ),
                        (G = !1)),
                      (P = await (0, o.T)(
                        e,
                        p,
                        "getTransactionReceipt"
                      )({ hash: a })),
                      t > 1 && (!P.blockNumber || u - P.blockNumber + 1n < t))
                    )
                      return;
                    c(() => n.resolve(P));
                  } catch (a) {
                    if (a instanceof i.Kz || a instanceof i.Kc) {
                      if (!w) {
                        G = !1;
                        return;
                      }
                      try {
                        (v = w), (G = !0);
                        let a = await (0, l.b)(
                          () =>
                            (0, o.T)(
                              e,
                              d.g,
                              "getBlock"
                            )({ blockNumber: u, includeTransactions: !0 }),
                          {
                            delay: g,
                            retryCount: f,
                            shouldRetry: ({ error: e }) => e instanceof r.l,
                          }
                        );
                        G = !1;
                        let i = a.transactions.find(
                          ({ from: e, nonce: t }) =>
                            e === v.from && t === v.nonce
                        );
                        if (
                          !i ||
                          ((P = await (0, o.T)(
                            e,
                            p,
                            "getTransactionReceipt"
                          )({ hash: i.hash })),
                          t > 1 &&
                            (!P.blockNumber || u - P.blockNumber + 1n < t))
                        )
                          return;
                        let s = "replaced";
                        i.to === v.to &&
                        i.value === v.value &&
                        i.input === v.input
                          ? (s = "repriced")
                          : i.from === i.to &&
                            0n === i.value &&
                            (s = "cancelled"),
                          c(() => {
                            n.onReplaced?.({
                              reason: s,
                              replacedTransaction: v,
                              transaction: i,
                              transactionReceipt: P,
                            }),
                              n.resolve(P);
                          });
                      } catch (e) {
                        c(() => n.reject(e));
                      }
                    } else c(() => n.reject(a));
                  }
              },
            });
          })),
          F
        );
      }
      var w = a(8333),
        v = a(70030);
      async function P(e, t) {
        let { chainId: a, timeout: r = 0, ...i } = t,
          o = e.getClient({ chainId: a }),
          s = (0, v.T)(o, b, "waitForTransactionReceipt"),
          c = await s({ ...i, timeout: r });
        if ("reverted" === c.status) {
          let e = (0, v.T)(o, m, "getTransaction"),
            t = await e({ hash: c.transactionHash }),
            a = (0, v.T)(o, w.T, "call"),
            r = await a({
              ...t,
              data: t.input,
              gasPrice: "eip1559" !== t.type ? t.gasPrice : void 0,
              maxFeePerGas: "eip1559" === t.type ? t.maxFeePerGas : void 0,
              maxPriorityFeePerGas:
                "eip1559" === t.type ? t.maxPriorityFeePerGas : void 0,
            });
          throw Error(
            r?.data ? (0, n.IQ)(`0x${r.data.substring(138)}`) : "unknown reason"
          );
        }
        return { ...c, chainId: o.chain.id };
      }
      var x = a(62108),
        B = a(19766),
        I = a(18224),
        G = a(53031);
      function F() {
        var e, t;
        let a =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { hash: n, query: r = {} } = a,
          i = (0, G.U)(a),
          o = (0, I.i)({ config: i }),
          s = (function (e, t = {}) {
            return {
              async queryFn({ queryKey: a }) {
                let { hash: n, ...r } = a[1];
                if (!n) throw Error("hash is required");
                return P(e, { ...r, onReplaced: t.onReplaced, hash: n });
              },
              queryKey: (function (e = {}) {
                let { onReplaced: t, ...a } = e;
                return ["waitForTransactionReceipt", (0, x.xO)(a)];
              })(t),
            };
          })(i, { ...a, chainId: null != (e = a.chainId) ? e : o }),
          c = !!(n && (null == (t = r.enabled) || t));
        return (0, B.IT)({ ...r, ...s, enabled: c });
      }
    },
    50431: (e, t, a) => {
      a.d(t, { T: () => r, Z: () => i });
      var n = a(7441);
      class r extends n.C {
        constructor({ docsPath: e } = {}) {
          super(
            "Could not find an Account to execute with this Action.\nPlease provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client.",
            { docsPath: e, docsSlug: "account", name: "AccountNotFoundError" }
          );
        }
      }
      class i extends n.C {
        constructor({ docsPath: e, metaMessages: t, type: a }) {
          super(`Account type "${a}" is not supported.`, {
            docsPath: e,
            metaMessages: t,
            name: "AccountTypeNotSupportedError",
          });
        }
      }
    },
    66748: (e, t, a) => {
      a.d(t, { x: () => el });
      var n = a(5041),
        r = a(19405),
        i = a(50431),
        o = a(60367),
        s = a(54842),
        c = a(34524),
        l = a(7441),
        u = a(35883),
        d = a(81777),
        h = a(32840),
        f = a(87094),
        m = a(27493),
        g = a(67622);
      async function p({ hash: e, signature: t }) {
        let n = (0, h.q)(e) ? e : (0, g.nj)(e),
          { secp256k1: r } = await a.e(4132).then(a.bind(a, 34132)),
          i = (() => {
            if ("object" == typeof t && "r" in t && "s" in t) {
              let { r: e, s: a, v: n, yParity: i } = t,
                o = y(Number(i ?? n));
              return new r.Signature((0, m.uU)(e), (0, m.uU)(a)).addRecoveryBit(
                o
              );
            }
            let e = (0, h.q)(t) ? t : (0, g.nj)(t);
            if (65 !== (0, f.E)(e)) throw Error("invalid signature length");
            let a = y((0, m.ME)(`0x${e.slice(130)}`));
            return r.Signature.fromCompact(e.substring(2, 130)).addRecoveryBit(
              a
            );
          })()
            .recoverPublicKey(n.substring(2))
            .toHex(!1);
        return `0x${i}`;
      }
      function y(e) {
        if (0 === e || 1 === e) return e;
        if (27 === e) return 0;
        if (28 === e) return 1;
        throw Error("Invalid yParityOrV value");
      }
      async function b({ hash: e, signature: t }) {
        var a = await p({ hash: e, signature: t });
        let n = (0, d.S)(`0x${a.substring(4)}`).substring(26);
        return (0, u.o)(`0x${n}`);
      }
      var w = a(79731),
        v = a(80844),
        P = a(54550);
      function x(e) {
        if (e < 256) return 1;
        if (e < 65536) return 2;
        if (e < 0x1000000) return 3;
        if (e < 0x100000000) return 4;
        throw new l.C("Length is too large.");
      }
      async function B(e) {
        let { authorization: t, signature: a } = e;
        return b({
          hash: (function (e) {
            let { chainId: t, nonce: a, to: n } = e,
              r = e.contractAddress ?? e.address,
              i = (0, d.S)(
                (0, w.aP)([
                  "0x05",
                  (function (e, t = "hex") {
                    let a = (function e(t) {
                        return Array.isArray(t)
                          ? (function (e) {
                              let t = e.reduce((e, t) => e + t.length, 0),
                                a = x(t);
                              return {
                                length: t <= 55 ? 1 + t : 1 + a + t,
                                encode(n) {
                                  for (let { encode: r } of (t <= 55
                                    ? n.pushByte(192 + t)
                                    : (n.pushByte(247 + a),
                                      1 === a
                                        ? n.pushUint8(t)
                                        : 2 === a
                                        ? n.pushUint16(t)
                                        : 3 === a
                                        ? n.pushUint24(t)
                                        : n.pushUint32(t)),
                                  e))
                                    r(n);
                                },
                              };
                            })(t.map((t) => e(t)))
                          : (function (e) {
                              let t = "string" == typeof e ? (0, v.aT)(e) : e,
                                a = x(t.length);
                              return {
                                length:
                                  1 === t.length && t[0] < 128
                                    ? 1
                                    : t.length <= 55
                                    ? 1 + t.length
                                    : 1 + a + t.length,
                                encode(e) {
                                  (1 === t.length && t[0] < 128) ||
                                    (t.length <= 55
                                      ? e.pushByte(128 + t.length)
                                      : (e.pushByte(183 + a),
                                        1 === a
                                          ? e.pushUint8(t.length)
                                          : 2 === a
                                          ? e.pushUint16(t.length)
                                          : 3 === a
                                          ? e.pushUint24(t.length)
                                          : e.pushUint32(t.length))),
                                    e.pushBytes(t);
                                },
                              };
                            })(t);
                      })(e),
                      n = (0, P.l)(new Uint8Array(a.length));
                    return (a.encode(n), "hex" === t)
                      ? (0, g.My)(n.bytes)
                      : n.bytes;
                  })([t ? (0, g.cK)(t) : "0x", r, a ? (0, g.cK)(a) : "0x"]),
                ])
              );
            return "bytes" === n ? (0, v.aT)(i) : i;
          })(t),
          signature: a ?? t,
        });
      }
      var I = a(30445),
        G = a(42264),
        F = a(69432),
        T = a(35020),
        C = a(7671),
        k = a(76743),
        N = a(65003),
        E = a(65358);
      async function U(e) {
        let t = await e.request({ method: "eth_chainId" }, { dedupe: !0 });
        return (0, m.ME)(t);
      }
      var q = a(31942);
      class M extends l.C {
        constructor() {
          super("`baseFeeMultiplier` must be greater than 1.", {
            name: "BaseFeeScalarError",
          });
        }
      }
      class $ extends l.C {
        constructor() {
          super("Chain does not support EIP-1559 fees.", {
            name: "Eip1559FeesNotSupportedError",
          });
        }
      }
      class R extends l.C {
        constructor({ maxPriorityFeePerGas: e }) {
          super(
            `\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${(0,
            q.Q)(e)} gwei).`,
            { name: "MaxFeePerGasTooLowError" }
          );
        }
      }
      var A = a(98804);
      async function H(e) {
        return BigInt(await e.request({ method: "eth_gasPrice" }));
      }
      async function z(e, t) {
        let { block: a, chain: n = e.chain, request: r } = t || {};
        try {
          let t = n?.fees?.maxPriorityFeePerGas ?? n?.fees?.defaultPriorityFee;
          if ("function" == typeof t) {
            let n = a || (await (0, c.T)(e, A.g, "getBlock")({})),
              i = await t({ block: n, client: e, request: r });
            if (null === i) throw Error();
            return i;
          }
          if (void 0 !== t) return t;
          let i = await e.request({ method: "eth_maxPriorityFeePerGas" });
          return (0, m.uU)(i);
        } catch {
          let [t, n] = await Promise.all([
            a ? Promise.resolve(a) : (0, c.T)(e, A.g, "getBlock")({}),
            (0, c.T)(e, H, "getGasPrice")({}),
          ]);
          if ("bigint" != typeof t.baseFeePerGas) throw new $();
          let r = n - t.baseFeePerGas;
          if (r < 0n) return 0n;
          return r;
        }
      }
      async function K(e, t) {
        let {
            block: a,
            chain: n = e.chain,
            request: r,
            type: i = "eip1559",
          } = t || {},
          o = await (async () =>
            "function" == typeof n?.fees?.baseFeeMultiplier
              ? n.fees.baseFeeMultiplier({ block: a, client: e, request: r })
              : n?.fees?.baseFeeMultiplier ?? 1.2)();
        if (o < 1) throw new M();
        let s = o.toString().split(".")[1]?.length ?? 0,
          l = 10 ** s,
          u = (e) => (e * BigInt(Math.ceil(o * l))) / BigInt(l),
          d = a || (await (0, c.T)(e, A.g, "getBlock")({}));
        if ("function" == typeof n?.fees?.estimateFeesPerGas) {
          let t = await n.fees.estimateFeesPerGas({
            block: a,
            client: e,
            multiply: u,
            request: r,
            type: i,
          });
          if (null !== t) return t;
        }
        if ("eip1559" === i) {
          if ("bigint" != typeof d.baseFeePerGas) throw new $();
          let t =
              "bigint" == typeof r?.maxPriorityFeePerGas
                ? r.maxPriorityFeePerGas
                : await z(e, { block: d, chain: n, request: r }),
            a = u(d.baseFeePerGas);
          return {
            maxFeePerGas: r?.maxFeePerGas ?? a + t,
            maxPriorityFeePerGas: t,
          };
        }
        return {
          gasPrice: r?.gasPrice ?? u(await (0, c.T)(e, H, "getGasPrice")({})),
        };
      }
      var _ = a(44494);
      class L extends l.C {
        constructor(
          e,
          {
            account: t,
            docsPath: a,
            chain: n,
            data: r,
            gas: i,
            gasPrice: o,
            maxFeePerGas: s,
            maxPriorityFeePerGas: c,
            nonce: l,
            to: u,
            value: d,
          }
        ) {
          super(e.shortMessage, {
            cause: e,
            docsPath: a,
            metaMessages: [
              ...(e.metaMessages ? [...e.metaMessages, " "] : []),
              "Estimate Gas Arguments:",
              (0, F.aO)({
                from: t?.address,
                to: u,
                value:
                  void 0 !== d &&
                  `${(0, _.c)(d)} ${n?.nativeCurrency?.symbol || "ETH"}`,
                data: r,
                gas: i,
                gasPrice: void 0 !== o && `${(0, q.Q)(o)} gwei`,
                maxFeePerGas: void 0 !== s && `${(0, q.Q)(s)} gwei`,
                maxPriorityFeePerGas: void 0 !== c && `${(0, q.Q)(c)} gwei`,
                nonce: l,
              }),
            ].filter(Boolean),
            name: "EstimateGasExecutionError",
          }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.cause = e);
        }
      }
      var S = a(25507),
        j = a(59742);
      async function O(e, t) {
        let { account: a = e.account } = t,
          n = a ? (0, r.J)(a) : void 0;
        try {
          let {
              accessList: a,
              authorizationList: r,
              blobs: o,
              blobVersionedHashes: s,
              blockNumber: c,
              blockTag: u,
              data: d,
              gas: h,
              gasPrice: f,
              maxFeePerBlobGas: m,
              maxFeePerGas: p,
              maxPriorityFeePerGas: y,
              nonce: b,
              value: w,
              stateOverride: v,
              ...P
            } = await ee(e, {
              ...t,
              parameters:
                n?.type === "local" ? void 0 : ["blobVersionedHashes"],
            }),
            x = ("bigint" == typeof c ? (0, g.cK)(c) : void 0) || u,
            I = (0, S.yH)(v),
            G = await (async () =>
              P.to
                ? P.to
                : r && r.length > 0
                ? await B({ authorization: r[0] }).catch(() => {
                    throw new l.C(
                      "`to` is required. Could not infer from `authorizationList`"
                    );
                  })
                : void 0)();
          (0, E.c)(t);
          let F = e.chain?.formatters?.transactionRequest?.format,
            T = (F || k.Bv)({
              ...(0, C.o)(P, { format: F }),
              from: n?.address,
              accessList: a,
              authorizationList: r,
              blobs: o,
              blobVersionedHashes: s,
              data: d,
              gas: h,
              gasPrice: f,
              maxFeePerBlobGas: m,
              maxFeePerGas: p,
              maxPriorityFeePerGas: y,
              nonce: b,
              to: G,
              value: w,
            });
          function i(t) {
            let { block: a, request: n, rpcStateOverride: r } = t;
            return e.request({
              method: "eth_estimateGas",
              params: r ? [n, a ?? "latest", r] : a ? [n, a] : [n],
            });
          }
          let N = BigInt(
            await i({ block: x, request: T, rpcStateOverride: I })
          );
          if (r) {
            let t = await (0, j.r)(e, { address: T.from }),
              a = await Promise.all(
                r.map(async (e) => {
                  let { address: a } = e,
                    r = await i({
                      block: x,
                      request: {
                        authorizationList: void 0,
                        data: d,
                        from: n?.address,
                        to: a,
                        value: (0, g.cK)(t),
                      },
                      rpcStateOverride: I,
                    }).catch(() => 100000n);
                  return 2n * BigInt(r);
                })
              );
            N += a.reduce((e, t) => e + t, 0n);
          }
          return N;
        } catch (a) {
          throw (function (e, { docsPath: t, ...a }) {
            return new L(
              (() => {
                let t = (0, T.l)(e, a);
                return t instanceof G.RM ? e : t;
              })(),
              { docsPath: t, ...a }
            );
          })(a, { ...t, account: n, chain: e.chain });
        }
      }
      async function V(
        e,
        { address: t, blockTag: a = "latest", blockNumber: n }
      ) {
        let r = await e.request(
          {
            method: "eth_getTransactionCount",
            params: [t, "bigint" == typeof n ? (0, g.cK)(n) : a],
          },
          { dedupe: !!n }
        );
        return (0, m.ME)(r);
      }
      function J(e) {
        let { kzg: t } = e,
          a = e.to ?? ("string" == typeof e.blobs[0] ? "hex" : "bytes"),
          n =
            "string" == typeof e.blobs[0]
              ? e.blobs.map((e) => (0, v.aT)(e))
              : e.blobs,
          r = [];
        for (let e of n) r.push(Uint8Array.from(t.blobToKzgCommitment(e)));
        return "bytes" === a ? r : r.map((e) => (0, g.My)(e));
      }
      function Q(e) {
        let { kzg: t } = e,
          a = e.to ?? ("string" == typeof e.blobs[0] ? "hex" : "bytes"),
          n =
            "string" == typeof e.blobs[0]
              ? e.blobs.map((e) => (0, v.aT)(e))
              : e.blobs,
          r =
            "string" == typeof e.commitments[0]
              ? e.commitments.map((e) => (0, v.aT)(e))
              : e.commitments,
          i = [];
        for (let e = 0; e < n.length; e++) {
          let a = n[e],
            o = r[e];
          i.push(Uint8Array.from(t.computeBlobKzgProof(a, o)));
        }
        return "bytes" === a ? i : i.map((e) => (0, g.My)(e));
      }
      var Z = a(62288);
      class D extends l.C {
        constructor({ maxSize: e, size: t }) {
          super("Blob size is too large.", {
            metaMessages: [`Max: ${e} bytes`, `Given: ${t} bytes`],
            name: "BlobSizeTooLargeError",
          });
        }
      }
      class W extends l.C {
        constructor() {
          super("Blob data must not be empty.", { name: "EmptyBlobError" });
        }
      }
      l.C, l.C;
      let Y = [
          "blobVersionedHashes",
          "chainId",
          "fees",
          "gas",
          "nonce",
          "type",
        ],
        X = new Map();
      async function ee(e, t) {
        let a,
          n,
          {
            account: i = e.account,
            blobs: o,
            chain: s,
            gas: l,
            kzg: u,
            nonce: d,
            nonceManager: m,
            parameters: p = Y,
            type: y,
          } = t,
          b = i ? (0, r.J)(i) : i,
          w = { ...t, ...(b ? { from: b?.address } : {}) };
        async function x() {
          return (
            a ||
            (a = await (0, c.T)(e, A.g, "getBlock")({ blockTag: "latest" }))
          );
        }
        async function B() {
          return (
            n ||
            (s
              ? s.id
              : void 0 !== t.chainId
              ? t.chainId
              : (n = await (0, c.T)(e, U, "getChainId")({})))
          );
        }
        if (p.includes("nonce") && void 0 === d && b)
          if (m) {
            let t = await B();
            w.nonce = await m.consume({
              address: b.address,
              chainId: t,
              client: e,
            });
          } else
            w.nonce = await (0, c.T)(
              e,
              V,
              "getTransactionCount"
            )({ address: b.address, blockTag: "pending" });
        if (
          (p.includes("blobVersionedHashes") || p.includes("sidecars")) &&
          o &&
          u
        ) {
          let e = J({ blobs: o, kzg: u });
          if (
            (p.includes("blobVersionedHashes") &&
              (w.blobVersionedHashes = (function (e) {
                let { commitments: t, version: a } = e,
                  n = e.to ?? ("string" == typeof t[0] ? "hex" : "bytes"),
                  r = [];
                for (let e of t)
                  r.push(
                    (function (e) {
                      let { commitment: t, version: a = 1 } = e,
                        n = e.to ?? ("string" == typeof t ? "hex" : "bytes"),
                        r = (function (e, t) {
                          let a = (0, Z.sc)(
                            (0, h.q)(e, { strict: !1 }) ? (0, v.ZJ)(e) : e
                          );
                          return "bytes" === (t || "hex") ? a : (0, g.nj)(a);
                        })(t, "bytes");
                      return r.set([a], 0), "bytes" === n ? r : (0, g.My)(r);
                    })({ commitment: e, to: n, version: a })
                  );
                return r;
              })({ commitments: e, to: "hex" })),
            p.includes("sidecars"))
          ) {
            let t = Q({ blobs: o, commitments: e, kzg: u });
            w.sidecars = (function (e) {
              let { data: t, kzg: a, to: n } = e,
                r =
                  e.blobs ??
                  (function (e) {
                    let t =
                        e.to ?? ("string" == typeof e.data ? "hex" : "bytes"),
                      a =
                        "string" == typeof e.data ? (0, v.aT)(e.data) : e.data,
                      n = (0, f.E)(a);
                    if (!n) throw new W();
                    if (n > 761855) throw new D({ maxSize: 761855, size: n });
                    let r = [],
                      i = !0,
                      o = 0;
                    for (; i; ) {
                      let e = (0, P.l)(new Uint8Array(131072)),
                        t = 0;
                      for (; t < 4096; ) {
                        let n = a.slice(o, o + 31);
                        if ((e.pushByte(0), e.pushBytes(n), n.length < 31)) {
                          e.pushByte(128), (i = !1);
                          break;
                        }
                        t++, (o += 31);
                      }
                      r.push(e);
                    }
                    return "bytes" === t
                      ? r.map((e) => e.bytes)
                      : r.map((e) => (0, g.My)(e.bytes));
                  })({ data: t, to: n }),
                i = e.commitments ?? J({ blobs: r, kzg: a, to: n }),
                o = e.proofs ?? Q({ blobs: r, commitments: i, kzg: a, to: n }),
                s = [];
              for (let e = 0; e < r.length; e++)
                s.push({ blob: r[e], commitment: i[e], proof: o[e] });
              return s;
            })({ blobs: o, commitments: e, proofs: t, to: "hex" });
          }
        }
        if (
          (p.includes("chainId") && (w.chainId = await B()),
          (p.includes("fees") || p.includes("type")) && void 0 === y)
        )
          try {
            w.type = (function (e) {
              if (e.type) return e.type;
              if (void 0 !== e.authorizationList) return "eip7702";
              if (
                void 0 !== e.blobs ||
                void 0 !== e.blobVersionedHashes ||
                void 0 !== e.maxFeePerBlobGas ||
                void 0 !== e.sidecars
              )
                return "eip4844";
              if (
                void 0 !== e.maxFeePerGas ||
                void 0 !== e.maxPriorityFeePerGas
              )
                return "eip1559";
              if (void 0 !== e.gasPrice)
                return void 0 !== e.accessList ? "eip2930" : "legacy";
              throw new F.Vg({ transaction: e });
            })(w);
          } catch {
            let t = X.get(e.uid);
            if (void 0 === t) {
              let a = await x();
              (t = "bigint" == typeof a?.baseFeePerGas), X.set(e.uid, t);
            }
            w.type = t ? "eip1559" : "legacy";
          }
        if (p.includes("fees"))
          if ("legacy" !== w.type && "eip2930" !== w.type) {
            if (
              void 0 === w.maxFeePerGas ||
              void 0 === w.maxPriorityFeePerGas
            ) {
              let a = await x(),
                { maxFeePerGas: n, maxPriorityFeePerGas: r } = await K(e, {
                  block: a,
                  chain: s,
                  request: w,
                });
              if (
                void 0 === t.maxPriorityFeePerGas &&
                t.maxFeePerGas &&
                t.maxFeePerGas < r
              )
                throw new R({ maxPriorityFeePerGas: r });
              (w.maxPriorityFeePerGas = r), (w.maxFeePerGas = n);
            }
          } else {
            if (void 0 !== t.maxFeePerGas || void 0 !== t.maxPriorityFeePerGas)
              throw new $();
            if (void 0 === t.gasPrice) {
              let t = await x(),
                { gasPrice: a } = await K(e, {
                  block: t,
                  chain: s,
                  request: w,
                  type: "legacy",
                });
              w.gasPrice = a;
            }
          }
        return (
          p.includes("gas") &&
            void 0 === l &&
            (w.gas = await (0, c.T)(
              e,
              O,
              "estimateGas"
            )({
              ...w,
              account: b ? { address: b.address, type: "json-rpc" } : b,
            })),
          (0, E.c)(w),
          delete w.parameters,
          w
        );
      }
      async function et(e, { serializedTransaction: t }) {
        return e.request(
          { method: "eth_sendRawTransaction", params: [t] },
          { retryCount: 0 }
        );
      }
      let ea = new N.A(128);
      async function en(e, t) {
        let {
          account: a = e.account,
          chain: n = e.chain,
          accessList: o,
          authorizationList: s,
          blobs: u,
          data: d,
          gas: h,
          gasPrice: f,
          maxFeePerBlobGas: m,
          maxFeePerGas: g,
          maxPriorityFeePerGas: p,
          nonce: y,
          type: b,
          value: w,
          ...v
        } = t;
        if (void 0 === a)
          throw new i.T({ docsPath: "/docs/actions/wallet/sendTransaction" });
        let P = a ? (0, r.J)(a) : null;
        try {
          (0, E.c)(t);
          let a = await (async () =>
            t.to
              ? t.to
              : null !== t.to && s && s.length > 0
              ? await B({ authorization: s[0] }).catch(() => {
                  throw new l.C(
                    "`to` is required. Could not infer from `authorizationList`."
                  );
                })
              : void 0)();
          if (P?.type === "json-rpc" || null === P) {
            let t;
            null !== n &&
              ((t = await (0, c.T)(e, U, "getChainId")({})),
              (function ({ chain: e, currentChainId: t }) {
                if (!e) throw new I.jF();
                if (t !== e.id) throw new I.EH({ chain: e, currentChainId: t });
              })({ currentChainId: t, chain: n }));
            let r = e.chain?.formatters?.transactionRequest?.format,
              i = (r || k.Bv)({
                ...(0, C.o)(v, { format: r }),
                accessList: o,
                authorizationList: s,
                blobs: u,
                chainId: t,
                data: d,
                from: P?.address,
                gas: h,
                gasPrice: f,
                maxFeePerBlobGas: m,
                maxFeePerGas: g,
                maxPriorityFeePerGas: p,
                nonce: y,
                to: a,
                type: b,
                value: w,
              }),
              l = ea.get(e.uid);
            try {
              return await e.request(
                {
                  method: l ? "wallet_sendTransaction" : "eth_sendTransaction",
                  params: [i],
                },
                { retryCount: 0 }
              );
            } catch (t) {
              if (!1 === l) throw t;
              if (
                "InvalidInputRpcError" === t.name ||
                "InvalidParamsRpcError" === t.name ||
                "MethodNotFoundRpcError" === t.name ||
                "MethodNotSupportedRpcError" === t.name
              )
                return await e
                  .request(
                    { method: "wallet_sendTransaction", params: [i] },
                    { retryCount: 0 }
                  )
                  .then((t) => (ea.set(e.uid, !0), t))
                  .catch((a) => {
                    if (
                      "MethodNotFoundRpcError" === a.name ||
                      "MethodNotSupportedRpcError" === a.name
                    )
                      throw (ea.set(e.uid, !1), t);
                    throw a;
                  });
              throw t;
            }
          }
          if (P?.type === "local") {
            let t = await (0, c.T)(
                e,
                ee,
                "prepareTransactionRequest"
              )({
                account: P,
                accessList: o,
                authorizationList: s,
                blobs: u,
                chain: n,
                data: d,
                gas: h,
                gasPrice: f,
                maxFeePerBlobGas: m,
                maxFeePerGas: g,
                maxPriorityFeePerGas: p,
                nonce: y,
                nonceManager: P.nonceManager,
                parameters: [...Y, "sidecars"],
                type: b,
                value: w,
                ...v,
                to: a,
              }),
              r = n?.serializers?.transaction,
              i = await P.signTransaction(t, { serializer: r });
            return await (0, c.T)(
              e,
              et,
              "sendRawTransaction"
            )({ serializedTransaction: i });
          }
          if (P?.type === "smart")
            throw new i.Z({
              metaMessages: [
                "Consider using the `sendUserOperation` Action instead.",
              ],
              docsPath: "/docs/actions/bundler/sendUserOperation",
              type: "smart",
            });
          throw new i.Z({
            docsPath: "/docs/actions/wallet/sendTransaction",
            type: P?.type,
          });
        } catch (e) {
          if (e instanceof i.Z) throw e;
          throw (function (e, { docsPath: t, ...a }) {
            let n = (() => {
              let t = (0, T.l)(e, a);
              return t instanceof G.RM ? e : t;
            })();
            return new F.$s(n, { docsPath: t, ...a });
          })(e, { ...t, account: P, chain: t.chain || void 0 });
        }
      }
      async function er(e, t) {
        let {
          abi: a,
          account: n = e.account,
          address: l,
          args: u,
          dataSuffix: d,
          functionName: h,
          ...f
        } = t;
        if (void 0 === n)
          throw new i.T({ docsPath: "/docs/contract/writeContract" });
        let m = n ? (0, r.J)(n) : null,
          g = (0, o.p)({ abi: a, args: u, functionName: h });
        try {
          return await (0, c.T)(
            e,
            en,
            "sendTransaction"
          )({
            data: `${g}${d ? d.replace("0x", "") : ""}`,
            to: l,
            account: m,
            ...f,
          });
        } catch (e) {
          throw (0, s.j)(e, {
            abi: a,
            address: l,
            args: u,
            docsPath: "/docs/contract/writeContract",
            functionName: h,
            sender: m?.address,
          });
        }
      }
      var ei = a(70030),
        eo = a(95990);
      async function es(e, t) {
        let a,
          { account: n, chainId: r, connector: i, ...o } = t;
        a =
          "object" == typeof n && n?.type === "local"
            ? e.getClient({ chainId: r })
            : await (0, eo.r)(e, {
                account: n ?? void 0,
                chainId: r,
                connector: i,
              });
        let s = (0, ei.T)(a, er, "writeContract");
        return await s({
          ...o,
          ...(n ? { account: n } : {}),
          chain: r ? { id: r } : null,
        });
      }
      var ec = a(53031);
      function el() {
        var e;
        let t =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: a } = t,
          r =
            ((e = (0, ec.U)(t)),
            { mutationFn: (t) => es(e, t), mutationKey: ["writeContract"] }),
          { mutate: i, mutateAsync: o, ...s } = (0, n.n)({ ...a, ...r });
        return { ...s, writeContract: i, writeContractAsync: o };
      }
    },
    94524: (e, t, a) => {
      a.d(t, { g: () => o });
      var n = a(77136),
        r = a(7441);
      class i extends r.C {
        constructor({ value: e }) {
          super(`Number \`${e}\` is not a valid decimal number.`, {
            name: "InvalidDecimalNumberError",
          });
        }
      }
      function o(e, t = "wei") {
        return (function (e, t) {
          if (!/^(-?)([0-9]*)\.?([0-9]*)$/.test(e)) throw new i({ value: e });
          let [a, n = "0"] = e.split("."),
            r = a.startsWith("-");
          if ((r && (a = a.slice(1)), (n = n.replace(/(0+)$/, "")), 0 === t))
            1 === Math.round(Number(`.${n}`)) && (a = `${BigInt(a) + 1n}`),
              (n = "");
          else if (n.length > t) {
            let [e, r, i] = [n.slice(0, t - 1), n.slice(t - 1, t), n.slice(t)],
              o = Math.round(Number(`${r}.${i}`));
            (n =
              o > 9
                ? `${BigInt(e) + BigInt(1)}0`.padStart(e.length + 1, "0")
                : `${e}${o}`).length > t &&
              ((n = n.slice(1)), (a = `${BigInt(a) + 1n}`)),
              (n = n.slice(0, t));
          } else n = n.padEnd(t, "0");
          return BigInt(`${r ? "-" : ""}${a}${n}`);
        })(e, n.eL[t]);
      }
    },
    95990: (e, t, a) => {
      a.d(t, { r: () => c });
      var n = a(98078),
        r = a(54315),
        i = a(19405),
        o = a(35883),
        s = a(77752);
      async function c(e, t = {}) {
        let a;
        if (t.connector) {
          let { connector: n } = t;
          if (
            "reconnecting" === e.state.status &&
            !n.getAccounts &&
            !n.getChainId
          )
            throw new s.HF({ connector: n });
          let [r, i] = await Promise.all([
            n.getAccounts().catch((e) => {
              if (null === t.account) return [];
              throw e;
            }),
            n.getChainId(),
          ]);
          a = { accounts: r, chainId: i, connector: n };
        } else a = e.state.connections.get(e.state.current);
        if (!a) throw new s.gC();
        let l = t.chainId ?? a.chainId,
          u = await a.connector.getChainId();
        if (u !== a.chainId)
          throw new s.xU({ connectionChainId: a.chainId, connectorChainId: u });
        let d = a.connector;
        if (d.getClient) return d.getClient({ chainId: l });
        let h = (0, i.J)(t.account ?? a.accounts[0]);
        if (
          (h && (h.address = (0, o.b)(h.address)),
          t.account &&
            !a.accounts.some(
              (e) => e.toLowerCase() === h.address.toLowerCase()
            ))
        )
          throw new s.aj({ address: h.address, connector: d });
        let f = e.chains.find((e) => e.id === l),
          m = await a.connector.getProvider({ chainId: l });
        return (0, n.U)({
          account: h,
          chain: f,
          name: "Connector Client",
          transport: (e) =>
            (function (e, t = {}) {
              let {
                key: a = "custom",
                methods: n,
                name: i = "Custom Provider",
                retryDelay: o,
              } = t;
              return ({ retryCount: s }) =>
                (0, r.o)({
                  key: a,
                  methods: n,
                  name: i,
                  request: e.request.bind(e),
                  retryCount: t.retryCount ?? s,
                  retryDelay: o,
                  type: "custom",
                });
            })(m)({ ...e, retryCount: 0 }),
        });
      }
    },
    98804: (e, t, a) => {
      a.d(t, { g: () => o });
      var n = a(20789),
        r = a(67622),
        i = a(12914);
      async function o(
        e,
        {
          blockHash: t,
          blockNumber: a,
          blockTag: s,
          includeTransactions: c,
        } = {}
      ) {
        let l = c ?? !1,
          u = void 0 !== a ? (0, r.cK)(a) : void 0,
          d = null;
        if (
          !(d = t
            ? await e.request(
                { method: "eth_getBlockByHash", params: [t, l] },
                { dedupe: !0 }
              )
            : await e.request(
                {
                  method: "eth_getBlockByNumber",
                  params: [u || (s ?? "latest"), l],
                },
                { dedupe: !!u }
              ))
        )
          throw new n.l({ blockHash: t, blockNumber: a });
        return (
          e.chain?.formatters?.block?.format ||
          function (e) {
            let t = (e.transactions ?? []).map((e) =>
              "string" == typeof e ? e : (0, i.uP)(e)
            );
            return {
              ...e,
              baseFeePerGas: e.baseFeePerGas ? BigInt(e.baseFeePerGas) : null,
              blobGasUsed: e.blobGasUsed ? BigInt(e.blobGasUsed) : void 0,
              difficulty: e.difficulty ? BigInt(e.difficulty) : void 0,
              excessBlobGas: e.excessBlobGas ? BigInt(e.excessBlobGas) : void 0,
              gasLimit: e.gasLimit ? BigInt(e.gasLimit) : void 0,
              gasUsed: e.gasUsed ? BigInt(e.gasUsed) : void 0,
              hash: e.hash ? e.hash : null,
              logsBloom: e.logsBloom ? e.logsBloom : null,
              nonce: e.nonce ? e.nonce : null,
              number: e.number ? BigInt(e.number) : null,
              size: e.size ? BigInt(e.size) : void 0,
              timestamp: e.timestamp ? BigInt(e.timestamp) : void 0,
              transactions: t,
              totalDifficulty: e.totalDifficulty
                ? BigInt(e.totalDifficulty)
                : null,
            };
          }
        )(d);
      }
    },
  },
]);
