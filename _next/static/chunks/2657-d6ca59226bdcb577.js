"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2657],
  {
    1405: (e, t, n) => {
      n.d(t, { J: () => r });
      function r(e, t) {
        let n = e.toString(),
          r = n.startsWith("-");
        r && (n = n.slice(1));
        let [s, i] = [
          (n = n.padStart(t, "0")).slice(0, n.length - t),
          n.slice(n.length - t),
        ];
        return (
          (i = i.replace(/(0+)$/, "")),
          `${r ? "-" : ""}${s || "0"}${i ? `.${i}` : ""}`
        );
      }
    },
    3488: (e, t, n) => {
      n.d(t, { J: () => c });
      var r = n(69330),
        s = n(60367),
        i = n(54842),
        a = n(34524),
        o = n(8333);
      async function c(e, t) {
        let { abi: n, address: c, args: u, functionName: l, ...d } = t,
          h = (0, s.p)({ abi: n, args: u, functionName: l });
        try {
          let { data: t } = await (0, a.T)(
            e,
            o.T,
            "call"
          )({ ...d, data: h, to: c });
          return (0, r.e)({
            abi: n,
            args: u,
            functionName: l,
            data: t || "0x",
          });
        } catch (e) {
          throw (0, i.j)(e, {
            abi: n,
            address: c,
            args: u,
            docsPath: "/docs/contract/readContract",
            functionName: l,
          });
        }
      }
    },
    4805: (e, t, n) => {
      n.d(t, { Hi: () => s, ft: () => i, uj: () => o });
      var r = n(7441);
      class s extends r.C {
        constructor({ address: e }) {
          super(`State for account "${e}" is set multiple times.`, {
            name: "AccountStateConflictError",
          });
        }
      }
      class i extends r.C {
        constructor() {
          super("state and stateDiff are set on the same account.", {
            name: "StateAssignmentConflictError",
          });
        }
      }
      function a(e) {
        return e.reduce(
          (e, { slot: t, value: n }) => `${e}        ${t}: ${n}
`,
          ""
        );
      }
      function o(e) {
        return e
          .reduce((e, { address: t, ...n }) => {
            let r = `${e}    ${t}:
`;
            return (
              n.nonce &&
                (r += `      nonce: ${n.nonce}
`),
              n.balance &&
                (r += `      balance: ${n.balance}
`),
              n.code &&
                (r += `      code: ${n.code}
`),
              n.state && ((r += "      state:\n"), (r += a(n.state))),
              n.stateDiff &&
                ((r += "      stateDiff:\n"), (r += a(n.stateDiff))),
              r
            );
          }, "  State Override:\n")
          .slice(0, -1);
      }
    },
    7671: (e, t, n) => {
      n.d(t, { o: () => r });
      function r(e, { format: t }) {
        if (!t) return {};
        let n = {};
        return (
          !(function t(r) {
            for (let s of Object.keys(r))
              s in e && (n[s] = e[s]),
                r[s] &&
                  "object" == typeof r[s] &&
                  !Array.isArray(r[s]) &&
                  t(r[s]);
          })(t(e || {})),
          n
        );
      }
    },
    8333: (e, t, n) => {
      n.d(t, { T: () => eu });
      var r = n(59126);
      let s = /^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/,
        i = /^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/,
        a =
          /^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/,
        o = /^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/,
        c =
          /^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/,
        u = /^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/,
        l = /^receive\(\) external payable$/,
        d = new Set(["indexed"]),
        h = new Set(["calldata", "memory", "storage"]);
      class p extends Error {
        constructor(e, t = {}) {
          let n =
              t.cause instanceof p
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details,
            r = (t.cause instanceof p && t.cause.docsPath) || t.docsPath;
          super(
            [
              e || "An error occurred.",
              "",
              ...(t.metaMessages ? [...t.metaMessages, ""] : []),
              ...(r ? [`Docs: https://abitype.dev${r}`] : []),
              ...(n ? [`Details: ${n}`] : []),
              "Version: abitype@1.0.8",
            ].join("\n")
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
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "AbiTypeError",
            }),
            t.cause && (this.cause = t.cause),
            (this.details = n),
            (this.docsPath = r),
            (this.metaMessages = t.metaMessages),
            (this.shortMessage = e);
        }
      }
      class f extends p {
        constructor({ type: e }) {
          super("Unknown type.", {
            metaMessages: [
              `Type "${e}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "UnknownTypeError",
            });
        }
      }
      class y extends p {
        constructor({ type: e }) {
          super("Unknown type.", {
            metaMessages: [`Type "${e}" is not a valid ABI type.`],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "UnknownSolidityTypeError",
            });
        }
      }
      class m extends p {
        constructor({ param: e }) {
          super("Invalid ABI parameter.", { details: e }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidParameterError",
            });
        }
      }
      class b extends p {
        constructor({ param: e, name: t }) {
          super("Invalid ABI parameter.", {
            details: e,
            metaMessages: [
              `"${t}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "SolidityProtectedKeywordError",
            });
        }
      }
      class g extends p {
        constructor({ param: e, type: t, modifier: n }) {
          super("Invalid ABI parameter.", {
            details: e,
            metaMessages: [
              `Modifier "${n}" not allowed${t ? ` in "${t}" type` : ""}.`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidModifierError",
            });
        }
      }
      class v extends p {
        constructor({ param: e, type: t, modifier: n }) {
          super("Invalid ABI parameter.", {
            details: e,
            metaMessages: [
              `Modifier "${n}" not allowed${t ? ` in "${t}" type` : ""}.`,
              `Data location can only be specified for array, struct, or mapping types, but "${n}" was given.`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidFunctionModifierError",
            });
        }
      }
      class w extends p {
        constructor({ abiParameter: e }) {
          super("Invalid ABI parameter.", {
            details: JSON.stringify(e, null, 2),
            metaMessages: ["ABI parameter type is invalid."],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidAbiTypeParameterError",
            });
        }
      }
      class $ extends p {
        constructor({ signature: e, type: t }) {
          super(`Invalid ${t} signature.`, { details: e }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidSignatureError",
            });
        }
      }
      class x extends p {
        constructor({ signature: e }) {
          super("Unknown signature.", { details: e }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "UnknownSignatureError",
            });
        }
      }
      class P extends p {
        constructor({ signature: e }) {
          super("Invalid struct signature.", {
            details: e,
            metaMessages: ["No properties exist."],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidStructSignatureError",
            });
        }
      }
      class C extends p {
        constructor({ type: e }) {
          super("Circular reference detected.", {
            metaMessages: [`Struct "${e}" is a circular reference.`],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "CircularReferenceError",
            });
        }
      }
      class I extends p {
        constructor({ current: e, depth: t }) {
          super("Unbalanced parentheses.", {
            metaMessages: [
              `"${e.trim()}" has too many ${
                t > 0 ? "opening" : "closing"
              } parentheses.`,
            ],
            details: `Depth "${t}"`,
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidParenthesisError",
            });
        }
      }
      let E = new Map([
          ["address", { type: "address" }],
          ["bool", { type: "bool" }],
          ["bytes", { type: "bytes" }],
          ["bytes32", { type: "bytes32" }],
          ["int", { type: "int256" }],
          ["int256", { type: "int256" }],
          ["string", { type: "string" }],
          ["uint", { type: "uint256" }],
          ["uint8", { type: "uint8" }],
          ["uint16", { type: "uint16" }],
          ["uint24", { type: "uint24" }],
          ["uint32", { type: "uint32" }],
          ["uint64", { type: "uint64" }],
          ["uint96", { type: "uint96" }],
          ["uint112", { type: "uint112" }],
          ["uint160", { type: "uint160" }],
          ["uint192", { type: "uint192" }],
          ["uint256", { type: "uint256" }],
          ["address owner", { type: "address", name: "owner" }],
          ["address to", { type: "address", name: "to" }],
          ["bool approved", { type: "bool", name: "approved" }],
          ["bytes _data", { type: "bytes", name: "_data" }],
          ["bytes data", { type: "bytes", name: "data" }],
          ["bytes signature", { type: "bytes", name: "signature" }],
          ["bytes32 hash", { type: "bytes32", name: "hash" }],
          ["bytes32 r", { type: "bytes32", name: "r" }],
          ["bytes32 root", { type: "bytes32", name: "root" }],
          ["bytes32 s", { type: "bytes32", name: "s" }],
          ["string name", { type: "string", name: "name" }],
          ["string symbol", { type: "string", name: "symbol" }],
          ["string tokenURI", { type: "string", name: "tokenURI" }],
          ["uint tokenId", { type: "uint256", name: "tokenId" }],
          ["uint8 v", { type: "uint8", name: "v" }],
          ["uint256 balance", { type: "uint256", name: "balance" }],
          ["uint256 tokenId", { type: "uint256", name: "tokenId" }],
          ["uint256 value", { type: "uint256", name: "value" }],
          [
            "event:address indexed from",
            { type: "address", name: "from", indexed: !0 },
          ],
          [
            "event:address indexed to",
            { type: "address", name: "to", indexed: !0 },
          ],
          [
            "event:uint indexed tokenId",
            { type: "uint256", name: "tokenId", indexed: !0 },
          ],
          [
            "event:uint256 indexed tokenId",
            { type: "uint256", name: "tokenId", indexed: !0 },
          ],
        ]),
        M =
          /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/,
        R =
          /^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/,
        O = /^u?int$/;
      function A(e, t) {
        var n, s;
        let i,
          a = (function (e, t, n) {
            let r = "";
            if (n)
              for (let e of Object.entries(n)) {
                if (!e) continue;
                let t = "";
                for (let n of e[1])
                  t += `[${n.type}${n.name ? `:${n.name}` : ""}]`;
                r += `(${e[0]}{${t}})`;
              }
            return t ? `${t}:${e}${r}` : e;
          })(e, t?.type, t?.structs);
        if (E.has(a)) return E.get(a);
        let o = r.wj.test(e),
          c = (0, r.Yv)(o ? R : M, e);
        if (!c) throw new m({ param: e });
        if (
          c.name &&
          ("address" === (n = c.name) ||
            "bool" === n ||
            "function" === n ||
            "string" === n ||
            "tuple" === n ||
            r.BD.test(n) ||
            r.Ge.test(n) ||
            F.test(n))
        )
          throw new b({ param: e, name: c.name });
        let u = c.name ? { name: c.name } : {},
          l = "indexed" === c.modifier ? { indexed: !0 } : {},
          d = t?.structs ?? {},
          p = {};
        if (o) {
          i = "tuple";
          let e = S(c.type),
            t = [],
            n = e.length;
          for (let r = 0; r < n; r++) t.push(A(e[r], { structs: d }));
          p = { components: t };
        } else if (c.type in d) (i = "tuple"), (p = { components: d[c.type] });
        else if (O.test(c.type)) i = `${c.type}256`;
        else if (((i = c.type), t?.type !== "struct" && !T(i)))
          throw new y({ type: i });
        if (c.modifier) {
          if (!t?.modifiers?.has?.(c.modifier))
            throw new g({ param: e, type: t?.type, modifier: c.modifier });
          if (
            h.has(c.modifier) &&
            ((s = i),
            !c.array && "bytes" !== s && "string" !== s && "tuple" !== s)
          )
            throw new v({ param: e, type: t?.type, modifier: c.modifier });
        }
        let f = { type: `${i}${c.array ?? ""}`, ...u, ...l, ...p };
        return E.set(a, f), f;
      }
      function S(e, t = [], n = "", r = 0) {
        let s = e.trim().length;
        for (let i = 0; i < s; i++) {
          let s = e[i],
            a = e.slice(i + 1);
          switch (s) {
            case ",":
              return 0 === r ? S(a, [...t, n.trim()]) : S(a, t, `${n}${s}`, r);
            case "(":
              return S(a, t, `${n}${s}`, r + 1);
            case ")":
              return S(a, t, `${n}${s}`, r - 1);
            default:
              return S(a, t, `${n}${s}`, r);
          }
        }
        if ("" === n) return t;
        if (0 !== r) throw new I({ current: n, depth: r });
        return t.push(n.trim()), t;
      }
      function T(e) {
        return (
          "address" === e ||
          "bool" === e ||
          "function" === e ||
          "string" === e ||
          r.BD.test(e) ||
          r.Ge.test(e)
        );
      }
      let F =
          /^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/,
        j = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;
      function B(e) {
        let t = (function (e) {
            let t = {},
              n = e.length;
            for (let s = 0; s < n; s++) {
              let n = e[s];
              if (!o.test(n)) continue;
              let i = (0, r.Yv)(o, n);
              if (!i) throw new $({ signature: n, type: "struct" });
              let a = i.properties.split(";"),
                c = [],
                u = a.length;
              for (let e = 0; e < u; e++) {
                let t = a[e].trim();
                if (!t) continue;
                let n = A(t, { type: "struct" });
                c.push(n);
              }
              if (!c.length) throw new P({ signature: n });
              t[i.name] = c;
            }
            let s = {},
              i = Object.entries(t),
              a = i.length;
            for (let e = 0; e < a; e++) {
              let [n, a] = i[e];
              s[n] = (function e(t, n, s = new Set()) {
                let i = [],
                  a = t.length;
                for (let o = 0; o < a; o++) {
                  let a = t[o];
                  if (r.wj.test(a.type)) i.push(a);
                  else {
                    let t = (0, r.Yv)(j, a.type);
                    if (!t?.type) throw new w({ abiParameter: a });
                    let { array: o, type: c } = t;
                    if (c in n) {
                      if (s.has(c)) throw new C({ type: c });
                      i.push({
                        ...a,
                        type: `tuple${o ?? ""}`,
                        components: e(n[c] ?? [], n, new Set([...s, c])),
                      });
                    } else if (T(c)) i.push(a);
                    else throw new f({ type: c });
                  }
                }
                return i;
              })(a, t);
            }
            return s;
          })(e),
          n = [],
          p = e.length;
        for (let f = 0; f < p; f++) {
          let p = e[f];
          o.test(p) ||
            n.push(
              (function (e, t = {}) {
                if (a.test(e))
                  return (function (e, t = {}) {
                    let n = (0, r.Yv)(a, e);
                    if (!n) throw new $({ signature: e, type: "function" });
                    let s = S(n.parameters),
                      i = [],
                      o = s.length;
                    for (let e = 0; e < o; e++)
                      i.push(
                        A(s[e], { modifiers: h, structs: t, type: "function" })
                      );
                    let c = [];
                    if (n.returns) {
                      let e = S(n.returns),
                        r = e.length;
                      for (let n = 0; n < r; n++)
                        c.push(
                          A(e[n], {
                            modifiers: h,
                            structs: t,
                            type: "function",
                          })
                        );
                    }
                    return {
                      name: n.name,
                      type: "function",
                      stateMutability: n.stateMutability ?? "nonpayable",
                      inputs: i,
                      outputs: c,
                    };
                  })(e, t);
                if (i.test(e))
                  return (function (e, t = {}) {
                    let n = (0, r.Yv)(i, e);
                    if (!n) throw new $({ signature: e, type: "event" });
                    let s = S(n.parameters),
                      a = [],
                      o = s.length;
                    for (let e = 0; e < o; e++)
                      a.push(
                        A(s[e], { modifiers: d, structs: t, type: "event" })
                      );
                    return { name: n.name, type: "event", inputs: a };
                  })(e, t);
                if (s.test(e))
                  return (function (e, t = {}) {
                    let n = (0, r.Yv)(s, e);
                    if (!n) throw new $({ signature: e, type: "error" });
                    let i = S(n.parameters),
                      a = [],
                      o = i.length;
                    for (let e = 0; e < o; e++)
                      a.push(A(i[e], { structs: t, type: "error" }));
                    return { name: n.name, type: "error", inputs: a };
                  })(e, t);
                if (c.test(e))
                  return (function (e, t = {}) {
                    let n = (0, r.Yv)(c, e);
                    if (!n) throw new $({ signature: e, type: "constructor" });
                    let s = S(n.parameters),
                      i = [],
                      a = s.length;
                    for (let e = 0; e < a; e++)
                      i.push(A(s[e], { structs: t, type: "constructor" }));
                    return {
                      type: "constructor",
                      stateMutability: n.stateMutability ?? "nonpayable",
                      inputs: i,
                    };
                  })(e, t);
                if (u.test(e))
                  return (function (e) {
                    let t = (0, r.Yv)(u, e);
                    if (!t) throw new $({ signature: e, type: "fallback" });
                    return {
                      type: "fallback",
                      stateMutability: t.stateMutability ?? "nonpayable",
                    };
                  })(e);
                if (l.test(e))
                  return { type: "receive", stateMutability: "payable" };
                throw new x({ signature: e });
              })(p, t)
            );
        }
        return n;
      }
      class k extends Error {
        constructor(e, t = {}) {
          let n = (() => {
              if (t.cause instanceof k) {
                if (t.cause.details) return t.cause.details;
                if (t.cause.shortMessage) return t.cause.shortMessage;
              }
              return t.cause &&
                "details" in t.cause &&
                "string" == typeof t.cause.details
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details;
            })(),
            r = (t.cause instanceof k && t.cause.docsPath) || t.docsPath,
            s = `https://oxlib.sh${r ?? ""}`;
          super(
            [
              e || "An error occurred.",
              ...(t.metaMessages ? ["", ...t.metaMessages] : []),
              ...(n || r
                ? ["", n ? `Details: ${n}` : void 0, r ? `See: ${s}` : void 0]
                : []),
            ]
              .filter((e) => "string" == typeof e)
              .join("\n"),
            t.cause ? { cause: t.cause } : void 0
          ),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docs", {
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
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "cause", {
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
            Object.defineProperty(this, "version", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ox@0.1.1",
            }),
            (this.cause = t.cause),
            (this.details = n),
            (this.docs = s),
            (this.docsPath = r),
            (this.shortMessage = e);
        }
        walk(e) {
          return (function e(t, n) {
            return n?.(t)
              ? t
              : t && "object" == typeof t && "cause" in t && t.cause
              ? e(t.cause, n)
              : n
              ? null
              : t;
          })(this, e);
        }
      }
      let z = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function U(e, t = {}) {
        let n,
          { signed: r, size: s } = t,
          i = BigInt(e);
        s
          ? (n = r
              ? (1n << (8n * BigInt(s) - 1n)) - 1n
              : 2n ** (8n * BigInt(s)) - 1n)
          : "number" == typeof e && (n = BigInt(Number.MAX_SAFE_INTEGER));
        let a = "bigint" == typeof n && r ? -n - 1n : 0;
        if ((n && i > n) || i < a) {
          let t = "bigint" == typeof e ? "n" : "";
          throw new N({
            max: n ? `${n}${t}` : void 0,
            min: `${a}${t}`,
            signed: r,
            size: s,
            value: `${e}${t}`,
          });
        }
        let o = (r && i < 0 ? (1n << BigInt(8 * s)) + BigInt(i) : i).toString(
            16
          ),
          c = `0x${o}`;
        return s
          ? (function (e, t) {
              return (function (e, t = {}) {
                let { dir: n, size: r = 32 } = t;
                if (0 === r) return e;
                let s = e.replace("0x", "");
                if (s.length > 2 * r)
                  throw new Q({
                    size: Math.ceil(s.length / 2),
                    targetSize: r,
                    type: "Hex",
                  });
                return `0x${s["right" === n ? "padEnd" : "padStart"](
                  2 * r,
                  "0"
                )}`;
              })(e, { dir: "left", size: t });
            })(c, s)
          : c;
      }
      class N extends k {
        constructor({ max: e, min: t, signed: n, size: r, value: s }) {
          super(
            `Number \`${s}\` is not in safe${r ? ` ${8 * r}-bit` : ""}${
              n ? " signed" : " unsigned"
            } integer range ${
              e ? `(\`${t}\` to \`${e}\`)` : `(above \`${t}\`)`
            }`
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.IntegerOutOfRangeError",
            });
        }
      }
      class Q extends k {
        constructor({ size: e, targetSize: t, type: n }) {
          super(
            `${n.charAt(0).toUpperCase()}${n
              .slice(1)
              .toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.SizeExceedsPaddingSizeError",
            });
        }
      }
      function D(e) {
        return {
          address: e.address,
          amount: U(e.amount),
          index: U(e.index),
          validatorIndex: U(e.validatorIndex),
        };
      }
      var _ = n(19405),
        G = n(14493),
        q = n(7441),
        L = n(30445),
        K = n(35109),
        W = n(69330),
        Y = n(99702),
        H = n(79731),
        V = n(95418);
      let Z = "/docs/contract/encodeDeployData";
      function J(e) {
        let { abi: t, args: n, bytecode: r } = e;
        if (!n || 0 === n.length) return r;
        let s = t.find((e) => "type" in e && "constructor" === e.type);
        if (!s) throw new Y.YW({ docsPath: Z });
        if (!("inputs" in s) || !s.inputs || 0 === s.inputs.length)
          throw new Y.YF({ docsPath: Z });
        let i = (0, V.h)(s.inputs, n);
        return (0, H.aP)([r, i]);
      }
      var X = n(60367),
        ee = n(13861),
        et = n(67622),
        en = n(42264),
        er = n(35020),
        es = n(7671),
        ei = n(76743),
        ea = n(85569),
        eo = n(25507),
        ec = n(65358);
      async function eu(e, t) {
        let {
            account: r = e.account,
            authorizationList: s,
            batch: i = !!e.batch?.multicall,
            blockNumber: a,
            blockTag: o = "latest",
            accessList: c,
            blobs: u,
            blockOverrides: l,
            code: d,
            data: h,
            factory: p,
            factoryData: f,
            gas: y,
            gasPrice: m,
            maxFeePerBlobGas: b,
            maxFeePerGas: g,
            maxPriorityFeePerGas: v,
            nonce: w,
            to: $,
            value: x,
            stateOverride: P,
            ...C
          } = t,
          I = r ? (0, _.J)(r) : void 0;
        if (d && (p || f))
          throw new q.C(
            "Cannot provide both `code` & `factory`/`factoryData` as parameters."
          );
        if (d && $)
          throw new q.C("Cannot provide both `code` & `to` as parameters.");
        let E = d && h,
          M = p && f && $ && h,
          R = E || M,
          O = E
            ? (function (e) {
                let { code: t, data: n } = e;
                return J({
                  abi: B(["constructor(bytes, bytes)"]),
                  bytecode:
                    "0x608060405234801561001057600080fd5b5060405161018e38038061018e83398101604081905261002f91610124565b6000808351602085016000f59050803b61004857600080fd5b6000808351602085016000855af16040513d6000823e81610067573d81fd5b3d81f35b634e487b7160e01b600052604160045260246000fd5b600082601f83011261009257600080fd5b81516001600160401b038111156100ab576100ab61006b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156100d9576100d961006b565b6040528181528382016020018510156100f157600080fd5b60005b82811015610110576020818601810151838301820152016100f4565b506000918101602001919091529392505050565b6000806040838503121561013757600080fd5b82516001600160401b0381111561014d57600080fd5b61015985828601610081565b602085015190935090506001600160401b0381111561017757600080fd5b61018385828601610081565b915050925092905056fe",
                  args: [t, n],
                });
              })({ code: d, data: h })
            : M
            ? (function (e) {
                let { data: t, factory: n, factoryData: r, to: s } = e;
                return J({
                  abi: B(["constructor(address, bytes, address, bytes)"]),
                  bytecode:
                    "0x608060405234801561001057600080fd5b506040516102c03803806102c083398101604081905261002f916101e6565b836001600160a01b03163b6000036100e457600080836001600160a01b03168360405161005c9190610270565b6000604051808303816000865af19150503d8060008114610099576040519150601f19603f3d011682016040523d82523d6000602084013e61009e565b606091505b50915091508115806100b857506001600160a01b0386163b155b156100e1578060405163101bb98d60e01b81526004016100d8919061028c565b60405180910390fd5b50505b6000808451602086016000885af16040513d6000823e81610103573d81fd5b3d81f35b80516001600160a01b038116811461011e57600080fd5b919050565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561015457818101518382015260200161013c565b50506000910152565b600082601f83011261016e57600080fd5b81516001600160401b0381111561018757610187610123565b604051601f8201601f19908116603f011681016001600160401b03811182821017156101b5576101b5610123565b6040528181528382016020018510156101cd57600080fd5b6101de826020830160208701610139565b949350505050565b600080600080608085870312156101fc57600080fd5b61020585610107565b60208601519094506001600160401b0381111561022157600080fd5b61022d8782880161015d565b93505061023c60408601610107565b60608601519092506001600160401b0381111561025857600080fd5b6102648782880161015d565b91505092959194509250565b60008251610282818460208701610139565b9190910192915050565b60208152600082518060208401526102ab816040850160208701610139565b601f01601f1916919091016040019291505056fe",
                  args: [s, t, n, r],
                });
              })({ data: h, factory: p, factoryData: f, to: $ })
            : h;
        try {
          (0, ec.c)(t);
          let n = ("bigint" == typeof a ? (0, et.cK)(a) : void 0) || o,
            r = l
              ? {
                  ...("bigint" == typeof l.baseFeePerGas && {
                    baseFeePerGas: U(l.baseFeePerGas),
                  }),
                  ...("bigint" == typeof l.blobBaseFee && {
                    blobBaseFee: U(l.blobBaseFee),
                  }),
                  ...("string" == typeof l.feeRecipient && {
                    feeRecipient: l.feeRecipient,
                  }),
                  ...("bigint" == typeof l.gasLimit && {
                    gasLimit: U(l.gasLimit),
                  }),
                  ...("bigint" == typeof l.number && { number: U(l.number) }),
                  ...("bigint" == typeof l.prevRandao && {
                    prevRandao: U(l.prevRandao),
                  }),
                  ...("bigint" == typeof l.time && { time: U(l.time) }),
                  ...(l.withdrawals && { withdrawals: l.withdrawals.map(D) }),
                }
              : void 0,
            d = (0, eo.yH)(P),
            h = e.chain?.formatters?.transactionRequest?.format,
            p = (h || ei.Bv)({
              ...(0, es.o)(C, { format: h }),
              from: I?.address,
              accessList: c,
              authorizationList: s,
              blobs: u,
              data: O,
              gas: y,
              gasPrice: m,
              maxFeePerBlobGas: b,
              maxFeePerGas: g,
              maxPriorityFeePerGas: v,
              nonce: w,
              to: R ? void 0 : $,
              value: x,
            });
          if (
            i &&
            (function ({ request: e }) {
              let { data: t, to: n, ...r } = e;
              return (
                !(!t || t.startsWith("0x82ad56cb")) &&
                !!n &&
                !(Object.values(r).filter((e) => void 0 !== e).length > 0)
              );
            })({ request: p }) &&
            !d &&
            !r
          )
            try {
              return await el(e, { ...p, blockNumber: a, blockTag: o });
            } catch (e) {
              if (!(e instanceof L.YE) && !(e instanceof L.rj)) throw e;
            }
          let f = (() => {
              let e = [p, n];
              return d && r
                ? [...e, d, r]
                : d
                ? [...e, d]
                : r
                ? [...e, {}, r]
                : e;
            })(),
            E = await e.request({ method: "eth_call", params: f });
          if ("0x" === E) return { data: void 0 };
          return { data: E };
        } catch (a) {
          let r = (function (e) {
              if (!(e instanceof q.C)) return;
              let t = e.walk();
              return "object" == typeof t?.data ? t.data?.data : t.data;
            })(a),
            { offchainLookup: s, offchainLookupSignature: i } = await n
              .e(6144)
              .then(n.bind(n, 66144));
          if (!1 !== e.ccipRead && r?.slice(0, 10) === i && $)
            return { data: await s(e, { data: r, to: $ }) };
          if (R && r?.slice(0, 10) === "0x101bb98d")
            throw new K.Po({ factory: p });
          throw (function (e, { docsPath: t, ...n }) {
            let r = (() => {
              let t = (0, er.l)(e, n);
              return t instanceof en.RM ? e : t;
            })();
            return new K.zX(r, { docsPath: t, ...n });
          })(a, { ...t, account: I, chain: e.chain });
        }
      }
      async function el(e, t) {
        let { batchSize: n = 1024, wait: r = 0 } =
            "object" == typeof e.batch?.multicall ? e.batch.multicall : {},
          {
            blockNumber: s,
            blockTag: i = "latest",
            data: a,
            multicallAddress: o,
            to: c,
          } = t,
          u = o;
        if (!u) {
          if (!e.chain) throw new L.YE();
          u = (0, ee.M)({
            blockNumber: s,
            chain: e.chain,
            contract: "multicall3",
          });
        }
        let l = ("bigint" == typeof s ? (0, et.cK)(s) : void 0) || i,
          { schedule: d } = (0, ea.u)({
            id: `${e.uid}.${l}`,
            wait: r,
            shouldSplitBatch: (e) =>
              e.reduce((e, { data: t }) => e + (t.length - 2), 0) > 2 * n,
            fn: async (t) => {
              let n = t.map((e) => ({
                  allowFailure: !0,
                  callData: e.data,
                  target: e.to,
                })),
                r = (0, X.p)({
                  abi: G.v2,
                  args: [n],
                  functionName: "aggregate3",
                }),
                s = await e.request({
                  method: "eth_call",
                  params: [{ data: r, to: u }, l],
                });
              return (0, W.e)({
                abi: G.v2,
                args: [n],
                functionName: "aggregate3",
                data: s || "0x",
              });
            },
          }),
          [{ returnData: h, success: p }] = await d({ data: a, to: c });
        if (!p) throw new K.$S({ data: h });
        return "0x" === h ? { data: void 0 } : { data: h };
      }
    },
    9428: (e, t, n) => {
      n.d(t, { J: () => i });
      var r = n(3488),
        s = n(70030);
      function i(e, t) {
        let { chainId: n, ...i } = t,
          a = e.getClient({ chainId: n });
        return (0, s.T)(a, r.J, "readContract")(i);
      }
    },
    13861: (e, t, n) => {
      n.d(t, { M: () => s });
      var r = n(30445);
      function s({ blockNumber: e, chain: t, contract: n }) {
        let s = t?.contracts?.[n];
        if (!s) throw new r.rj({ chain: t, contract: { name: n } });
        if (e && s.blockCreated && s.blockCreated > e)
          throw new r.rj({
            blockNumber: e,
            chain: t,
            contract: { name: n, blockCreated: s.blockCreated },
          });
        return s.address;
      }
    },
    14493: (e, t, n) => {
      n.d(t, {
        Ag: () => a,
        Rm: () => u,
        SJ: () => c,
        b2: () => s,
        oX: () => o,
        v2: () => r,
      });
      let r = [
          {
            inputs: [
              {
                components: [
                  { name: "target", type: "address" },
                  { name: "allowFailure", type: "bool" },
                  { name: "callData", type: "bytes" },
                ],
                name: "calls",
                type: "tuple[]",
              },
            ],
            name: "aggregate3",
            outputs: [
              {
                components: [
                  { name: "success", type: "bool" },
                  { name: "returnData", type: "bytes" },
                ],
                name: "returnData",
                type: "tuple[]",
              },
            ],
            stateMutability: "view",
            type: "function",
          },
        ],
        s = [
          {
            name: "query",
            type: "function",
            stateMutability: "view",
            inputs: [
              {
                type: "tuple[]",
                name: "queries",
                components: [
                  { type: "address", name: "sender" },
                  { type: "string[]", name: "urls" },
                  { type: "bytes", name: "data" },
                ],
              },
            ],
            outputs: [
              { type: "bool[]", name: "failures" },
              { type: "bytes[]", name: "responses" },
            ],
          },
          {
            name: "HttpError",
            type: "error",
            inputs: [
              { type: "uint16", name: "status" },
              { type: "string", name: "message" },
            ],
          },
        ],
        i = [
          { inputs: [], name: "ResolverNotFound", type: "error" },
          { inputs: [], name: "ResolverWildcardNotSupported", type: "error" },
          { inputs: [], name: "ResolverNotContract", type: "error" },
          {
            inputs: [{ name: "returnData", type: "bytes" }],
            name: "ResolverError",
            type: "error",
          },
          {
            inputs: [
              {
                components: [
                  { name: "status", type: "uint16" },
                  { name: "message", type: "string" },
                ],
                name: "errors",
                type: "tuple[]",
              },
            ],
            name: "HttpError",
            type: "error",
          },
        ],
        a = [
          ...i,
          {
            name: "resolve",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes" },
              { name: "data", type: "bytes" },
            ],
            outputs: [
              { name: "", type: "bytes" },
              { name: "address", type: "address" },
            ],
          },
          {
            name: "resolve",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes" },
              { name: "data", type: "bytes" },
              { name: "gateways", type: "string[]" },
            ],
            outputs: [
              { name: "", type: "bytes" },
              { name: "address", type: "address" },
            ],
          },
        ],
        o = [
          ...i,
          {
            name: "reverse",
            type: "function",
            stateMutability: "view",
            inputs: [{ type: "bytes", name: "reverseName" }],
            outputs: [
              { type: "string", name: "resolvedName" },
              { type: "address", name: "resolvedAddress" },
              { type: "address", name: "reverseResolver" },
              { type: "address", name: "resolver" },
            ],
          },
          {
            name: "reverse",
            type: "function",
            stateMutability: "view",
            inputs: [
              { type: "bytes", name: "reverseName" },
              { type: "string[]", name: "gateways" },
            ],
            outputs: [
              { type: "string", name: "resolvedName" },
              { type: "address", name: "resolvedAddress" },
              { type: "address", name: "reverseResolver" },
              { type: "address", name: "resolver" },
            ],
          },
        ],
        c = [
          {
            name: "text",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes32" },
              { name: "key", type: "string" },
            ],
            outputs: [{ name: "", type: "string" }],
          },
        ],
        u = [
          {
            name: "addr",
            type: "function",
            stateMutability: "view",
            inputs: [{ name: "name", type: "bytes32" }],
            outputs: [{ name: "", type: "address" }],
          },
          {
            name: "addr",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes32" },
              { name: "coinType", type: "uint256" },
            ],
            outputs: [{ name: "", type: "bytes" }],
          },
        ];
    },
    18224: (e, t, n) => {
      function r(e) {
        return e.state.chainId;
      }
      n.d(t, { i: () => a });
      var s = n(12115),
        i = n(53031);
      function a() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (0, i.U)(e);
        return (0, s.useSyncExternalStore)(
          (e) =>
            (function (e, t) {
              let { onChange: n } = t;
              return e.subscribe((e) => e.chainId, n);
            })(t, { onChange: e }),
          () => r(t),
          () => r(t)
        );
      }
    },
    18969: (e, t, n) => {
      n.d(t, { A: () => A });
      var r = n(27493),
        s = n(54335),
        i = n(1405),
        a = n(59742),
        o = n(70030),
        c = n(77136);
      function u(e) {
        return "number" == typeof e ? e : "wei" === e ? 0 : Math.abs(c.pj[e]);
      }
      var l = n(35109),
        d = n(14493),
        h = n(99702),
        p = n(7441),
        f = n(69330),
        y = n(60367),
        m = n(13861),
        b = n(54842),
        g = n(34524),
        v = n(3488);
      async function w(e, t) {
        let {
            account: n,
            allowFailure: r = !0,
            batchSize: s,
            blockNumber: i,
            blockTag: a,
            multicallAddress: o,
            stateOverride: c,
          } = t,
          u = t.contracts,
          w =
            s ??
            (("object" == typeof e.batch?.multicall &&
              e.batch.multicall.batchSize) ||
              1024),
          $ = o;
        if (!$) {
          if (!e.chain)
            throw Error(
              "client chain not configured. multicallAddress is required."
            );
          $ = (0, m.M)({
            blockNumber: i,
            chain: e.chain,
            contract: "multicall3",
          });
        }
        let x = [[]],
          P = 0,
          C = 0;
        for (let e = 0; e < u.length; e++) {
          let { abi: t, address: s, args: i, functionName: a } = u[e];
          try {
            let e = (0, y.p)({ abi: t, args: i, functionName: a });
            (C += (e.length - 2) / 2),
              w > 0 &&
                C > w &&
                x[P].length > 0 &&
                (P++, (C = (e.length - 2) / 2), (x[P] = [])),
              (x[P] = [...x[P], { allowFailure: !0, callData: e, target: s }]);
          } catch (o) {
            let e = (0, b.j)(o, {
              abi: t,
              address: s,
              args: i,
              docsPath: "/docs/contract/multicall",
              functionName: a,
              sender: n,
            });
            if (!r) throw e;
            x[P] = [...x[P], { allowFailure: !0, callData: "0x", target: s }];
          }
        }
        let I = await Promise.allSettled(
            x.map((t) =>
              (0, g.T)(
                e,
                v.J,
                "readContract"
              )({
                abi: d.v2,
                account: n,
                address: $,
                args: [t],
                blockNumber: i,
                blockTag: a,
                functionName: "aggregate3",
                stateOverride: c,
              })
            )
          ),
          E = [];
        for (let e = 0; e < I.length; e++) {
          let t = I[e];
          if ("rejected" === t.status) {
            if (!r) throw t.reason;
            for (let n = 0; n < x[e].length; n++)
              E.push({ status: "failure", error: t.reason, result: void 0 });
            continue;
          }
          let n = t.value;
          for (let t = 0; t < n.length; t++) {
            let { returnData: s, success: i } = n[t],
              { callData: a } = x[e][t],
              { abi: o, address: c, functionName: d, args: p } = u[E.length];
            try {
              if ("0x" === a) throw new h.O();
              if (!i) throw new l.$S({ data: s });
              let e = (0, f.e)({ abi: o, args: p, data: s, functionName: d });
              E.push(r ? { result: e, status: "success" } : e);
            } catch (t) {
              let e = (0, b.j)(t, {
                abi: o,
                address: c,
                args: p,
                docsPath: "/docs/contract/multicall",
                functionName: d,
              });
              if (!r) throw e;
              E.push({ error: e, result: void 0, status: "failure" });
            }
          }
        }
        if (E.length !== u.length) throw new p.C("multicall results mismatch");
        return E;
      }
      async function $(e, t) {
        let { allowFailure: n = !0, chainId: r, contracts: s, ...i } = t,
          a = e.getClient({ chainId: r });
        return (0, o.T)(
          a,
          w,
          "multicall"
        )({ allowFailure: n, contracts: s, ...i });
      }
      var x = n(9428);
      async function P(e, t) {
        let { allowFailure: n = !0, blockNumber: r, blockTag: s, ...i } = t,
          a = t.contracts;
        try {
          let t = {};
          for (let [n, r] of a.entries()) {
            let s = r.chainId ?? e.state.chainId;
            t[s] || (t[s] = []), t[s]?.push({ contract: r, index: n });
          }
          let o = (
              await Promise.all(
                Object.entries(t).map(([t, a]) =>
                  $(e, {
                    ...i,
                    allowFailure: n,
                    blockNumber: r,
                    blockTag: s,
                    chainId: Number.parseInt(t),
                    contracts: a.map(({ contract: e }) => e),
                  })
                )
              )
            ).flat(),
            c = Object.values(t).flatMap((e) => e.map(({ index: e }) => e));
          return o.reduce((e, t, n) => (e && (e[c[n]] = t), e), []);
        } catch (i) {
          if (i instanceof l.bG) throw i;
          let t = () =>
            a.map((t) => (0, x.J)(e, { ...t, blockNumber: r, blockTag: s }));
          if (n)
            return (await Promise.allSettled(t())).map((e) =>
              "fulfilled" === e.status
                ? { result: e.value, status: "success" }
                : { error: e.reason, result: void 0, status: "failure" }
            );
          return await Promise.all(t());
        }
      }
      async function C(e, t) {
        let {
          address: n,
          blockNumber: c,
          blockTag: l,
          chainId: d,
          token: h,
          unit: p = "ether",
        } = t;
        if (h)
          try {
            return await I(e, {
              balanceAddress: n,
              chainId: d,
              symbolType: "string",
              tokenAddress: h,
            });
          } catch (t) {
            if ("ContractFunctionExecutionError" === t.name) {
              let t = await I(e, {
                  balanceAddress: n,
                  chainId: d,
                  symbolType: "bytes32",
                  tokenAddress: h,
                }),
                i = (0, r.IQ)((0, s.B)(t.symbol, { dir: "right" }));
              return { ...t, symbol: i };
            }
            throw t;
          }
        let f = e.getClient({ chainId: d }),
          y = (0, o.T)(f, a.r, "getBalance"),
          m = await y(
            c ? { address: n, blockNumber: c } : { address: n, blockTag: l }
          ),
          b = e.chains.find((e) => e.id === d) ?? f.chain;
        return {
          decimals: b.nativeCurrency.decimals,
          formatted: (0, i.J)(m, u(p)),
          symbol: b.nativeCurrency.symbol,
          value: m,
        };
      }
      async function I(e, t) {
        let {
            balanceAddress: n,
            chainId: r,
            symbolType: s,
            tokenAddress: a,
            unit: o,
          } = t,
          c = {
            abi: [
              {
                type: "function",
                name: "balanceOf",
                stateMutability: "view",
                inputs: [{ type: "address" }],
                outputs: [{ type: "uint256" }],
              },
              {
                type: "function",
                name: "decimals",
                stateMutability: "view",
                inputs: [],
                outputs: [{ type: "uint8" }],
              },
              {
                type: "function",
                name: "symbol",
                stateMutability: "view",
                inputs: [],
                outputs: [{ type: s }],
              },
            ],
            address: a,
          },
          [l, d, h] = await P(e, {
            allowFailure: !1,
            contracts: [
              { ...c, functionName: "balanceOf", args: [n], chainId: r },
              { ...c, functionName: "decimals", chainId: r },
              { ...c, functionName: "symbol", chainId: r },
            ],
          }),
          p = (0, i.J)(l ?? "0", u(o ?? d));
        return { decimals: d, formatted: p, symbol: h, value: l };
      }
      var E = n(62108),
        M = n(19766),
        R = n(18224),
        O = n(53031);
      function A() {
        var e, t;
        let n =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { address: r, query: s = {} } = n,
          i = (0, O.U)(n),
          a = (0, R.i)({ config: i }),
          o = (function (e, t = {}) {
            return {
              async queryFn({ queryKey: t }) {
                let { address: n, scopeKey: r, ...s } = t[1];
                if (!n) throw Error("address is required");
                return (await C(e, { ...s, address: n })) ?? null;
              },
              queryKey: (function (e = {}) {
                return ["balance", (0, E.xO)(e)];
              })(t),
            };
          })(i, { ...n, chainId: null != (e = n.chainId) ? e : a }),
          c = !!(r && (null == (t = s.enabled) || t));
        return (0, M.IT)({ ...s, ...o, enabled: c });
      }
    },
    19766: (e, t, n) => {
      n.d(t, { IT: () => R });
      var r = n(50920),
        s = n(7165),
        i = n(39853),
        a = n(25910),
        o = n(73504),
        c = n(52020),
        u = class extends a.Q {
          constructor(e, t) {
            super(),
              (this.options = t),
              (this.#e = e),
              (this.#t = null),
              (this.#n = (0, o.T)()),
              this.options.experimental_prefetchInRender ||
                this.#n.reject(
                  Error(
                    "experimental_prefetchInRender feature flag is not enabled"
                  )
                ),
              this.bindMethods(),
              this.setOptions(t);
          }
          #e;
          #r = void 0;
          #s = void 0;
          #i = void 0;
          #a;
          #o;
          #n;
          #t;
          #c;
          #u;
          #l;
          #d;
          #h;
          #p;
          #f = new Set();
          bindMethods() {
            this.refetch = this.refetch.bind(this);
          }
          onSubscribe() {
            1 === this.listeners.size &&
              (this.#r.addObserver(this),
              l(this.#r, this.options) ? this.#y() : this.updateResult(),
              this.#m());
          }
          onUnsubscribe() {
            this.hasListeners() || this.destroy();
          }
          shouldFetchOnReconnect() {
            return d(this.#r, this.options, this.options.refetchOnReconnect);
          }
          shouldFetchOnWindowFocus() {
            return d(this.#r, this.options, this.options.refetchOnWindowFocus);
          }
          destroy() {
            (this.listeners = new Set()),
              this.#b(),
              this.#g(),
              this.#r.removeObserver(this);
          }
          setOptions(e) {
            let t = this.options,
              n = this.#r;
            if (
              ((this.options = this.#e.defaultQueryOptions(e)),
              void 0 !== this.options.enabled &&
                "boolean" != typeof this.options.enabled &&
                "function" != typeof this.options.enabled &&
                "boolean" != typeof (0, c.Eh)(this.options.enabled, this.#r))
            )
              throw Error(
                "Expected enabled to be a boolean or a callback that returns a boolean"
              );
            this.#v(),
              this.#r.setOptions(this.options),
              t._defaulted &&
                !(0, c.f8)(this.options, t) &&
                this.#e
                  .getQueryCache()
                  .notify({
                    type: "observerOptionsUpdated",
                    query: this.#r,
                    observer: this,
                  });
            let r = this.hasListeners();
            r && h(this.#r, n, this.options, t) && this.#y(),
              this.updateResult(),
              r &&
                (this.#r !== n ||
                  (0, c.Eh)(this.options.enabled, this.#r) !==
                    (0, c.Eh)(t.enabled, this.#r) ||
                  (0, c.d2)(this.options.staleTime, this.#r) !==
                    (0, c.d2)(t.staleTime, this.#r)) &&
                this.#w();
            let s = this.#$();
            r &&
              (this.#r !== n ||
                (0, c.Eh)(this.options.enabled, this.#r) !==
                  (0, c.Eh)(t.enabled, this.#r) ||
                s !== this.#p) &&
              this.#x(s);
          }
          getOptimisticResult(e) {
            var t, n;
            let r = this.#e.getQueryCache().build(this.#e, e),
              s = this.createResult(r, e);
            return (
              (t = this),
              (n = s),
              (0, c.f8)(t.getCurrentResult(), n) ||
                ((this.#i = s),
                (this.#o = this.options),
                (this.#a = this.#r.state)),
              s
            );
          }
          getCurrentResult() {
            return this.#i;
          }
          trackResult(e, t) {
            return new Proxy(e, {
              get: (e, n) => (this.trackProp(n), t?.(n), Reflect.get(e, n)),
            });
          }
          trackProp(e) {
            this.#f.add(e);
          }
          getCurrentQuery() {
            return this.#r;
          }
          refetch({ ...e } = {}) {
            return this.fetch({ ...e });
          }
          fetchOptimistic(e) {
            let t = this.#e.defaultQueryOptions(e),
              n = this.#e.getQueryCache().build(this.#e, t);
            return n.fetch().then(() => this.createResult(n, t));
          }
          fetch(e) {
            return this.#y({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
              () => (this.updateResult(), this.#i)
            );
          }
          #y(e) {
            this.#v();
            let t = this.#r.fetch(this.options, e);
            return e?.throwOnError || (t = t.catch(c.lQ)), t;
          }
          #w() {
            this.#b();
            let e = (0, c.d2)(this.options.staleTime, this.#r);
            if (c.S$ || this.#i.isStale || !(0, c.gn)(e)) return;
            let t = (0, c.j3)(this.#i.dataUpdatedAt, e);
            this.#d = setTimeout(() => {
              this.#i.isStale || this.updateResult();
            }, t + 1);
          }
          #$() {
            return (
              ("function" == typeof this.options.refetchInterval
                ? this.options.refetchInterval(this.#r)
                : this.options.refetchInterval) ?? !1
            );
          }
          #x(e) {
            this.#g(),
              (this.#p = e),
              !c.S$ &&
                !1 !== (0, c.Eh)(this.options.enabled, this.#r) &&
                (0, c.gn)(this.#p) &&
                0 !== this.#p &&
                (this.#h = setInterval(() => {
                  (this.options.refetchIntervalInBackground ||
                    r.m.isFocused()) &&
                    this.#y();
                }, this.#p));
          }
          #m() {
            this.#w(), this.#x(this.#$());
          }
          #b() {
            this.#d && (clearTimeout(this.#d), (this.#d = void 0));
          }
          #g() {
            this.#h && (clearInterval(this.#h), (this.#h = void 0));
          }
          createResult(e, t) {
            let n,
              r = this.#r,
              s = this.options,
              a = this.#i,
              u = this.#a,
              d = this.#o,
              f = e !== r ? e.state : this.#s,
              { state: y } = e,
              m = { ...y },
              b = !1;
            if (t._optimisticResults) {
              let n = this.hasListeners(),
                a = !n && l(e, t),
                o = n && h(e, r, t, s);
              (a || o) && (m = { ...m, ...(0, i.k)(y.data, e.options) }),
                "isRestoring" === t._optimisticResults &&
                  (m.fetchStatus = "idle");
            }
            let { error: g, errorUpdatedAt: v, status: w } = m;
            n = m.data;
            let $ = !1;
            if (
              void 0 !== t.placeholderData &&
              void 0 === n &&
              "pending" === w
            ) {
              let e;
              a?.isPlaceholderData && t.placeholderData === d?.placeholderData
                ? ((e = a.data), ($ = !0))
                : (e =
                    "function" == typeof t.placeholderData
                      ? t.placeholderData(this.#l?.state.data, this.#l)
                      : t.placeholderData),
                void 0 !== e &&
                  ((w = "success"), (n = (0, c.pl)(a?.data, e, t)), (b = !0));
            }
            if (t.select && void 0 !== n && !$)
              if (a && n === u?.data && t.select === this.#c) n = this.#u;
              else
                try {
                  (this.#c = t.select),
                    (n = t.select(n)),
                    (n = (0, c.pl)(a?.data, n, t)),
                    (this.#u = n),
                    (this.#t = null);
                } catch (e) {
                  this.#t = e;
                }
            this.#t &&
              ((g = this.#t), (n = this.#u), (v = Date.now()), (w = "error"));
            let x = "fetching" === m.fetchStatus,
              P = "pending" === w,
              C = "error" === w,
              I = P && x,
              E = void 0 !== n,
              M = {
                status: w,
                fetchStatus: m.fetchStatus,
                isPending: P,
                isSuccess: "success" === w,
                isError: C,
                isInitialLoading: I,
                isLoading: I,
                data: n,
                dataUpdatedAt: m.dataUpdatedAt,
                error: g,
                errorUpdatedAt: v,
                failureCount: m.fetchFailureCount,
                failureReason: m.fetchFailureReason,
                errorUpdateCount: m.errorUpdateCount,
                isFetched: m.dataUpdateCount > 0 || m.errorUpdateCount > 0,
                isFetchedAfterMount:
                  m.dataUpdateCount > f.dataUpdateCount ||
                  m.errorUpdateCount > f.errorUpdateCount,
                isFetching: x,
                isRefetching: x && !P,
                isLoadingError: C && !E,
                isPaused: "paused" === m.fetchStatus,
                isPlaceholderData: b,
                isRefetchError: C && E,
                isStale: p(e, t),
                refetch: this.refetch,
                promise: this.#n,
              };
            if (this.options.experimental_prefetchInRender) {
              let t = (e) => {
                  "error" === M.status
                    ? e.reject(M.error)
                    : void 0 !== M.data && e.resolve(M.data);
                },
                n = () => {
                  t((this.#n = M.promise = (0, o.T)()));
                },
                s = this.#n;
              switch (s.status) {
                case "pending":
                  e.queryHash === r.queryHash && t(s);
                  break;
                case "fulfilled":
                  ("error" === M.status || M.data !== s.value) && n();
                  break;
                case "rejected":
                  ("error" !== M.status || M.error !== s.reason) && n();
              }
            }
            return M;
          }
          updateResult() {
            let e = this.#i,
              t = this.createResult(this.#r, this.options);
            (this.#a = this.#r.state),
              (this.#o = this.options),
              void 0 !== this.#a.data && (this.#l = this.#r),
              (0, c.f8)(t, e) ||
                ((this.#i = t),
                this.#P({
                  listeners: (() => {
                    if (!e) return !0;
                    let { notifyOnChangeProps: t } = this.options,
                      n = "function" == typeof t ? t() : t;
                    if ("all" === n || (!n && !this.#f.size)) return !0;
                    let r = new Set(n ?? this.#f);
                    return (
                      this.options.throwOnError && r.add("error"),
                      Object.keys(this.#i).some(
                        (t) => this.#i[t] !== e[t] && r.has(t)
                      )
                    );
                  })(),
                }));
          }
          #v() {
            let e = this.#e.getQueryCache().build(this.#e, this.options);
            if (e === this.#r) return;
            let t = this.#r;
            (this.#r = e),
              (this.#s = e.state),
              this.hasListeners() &&
                (t?.removeObserver(this), e.addObserver(this));
          }
          onQueryUpdate() {
            this.updateResult(), this.hasListeners() && this.#m();
          }
          #P(e) {
            s.jG.batch(() => {
              e.listeners &&
                this.listeners.forEach((e) => {
                  e(this.#i);
                }),
                this.#e
                  .getQueryCache()
                  .notify({ query: this.#r, type: "observerResultsUpdated" });
            });
          }
        };
      function l(e, t) {
        return (
          (!1 !== (0, c.Eh)(t.enabled, e) &&
            void 0 === e.state.data &&
            ("error" !== e.state.status || !1 !== t.retryOnMount)) ||
          (void 0 !== e.state.data && d(e, t, t.refetchOnMount))
        );
      }
      function d(e, t, n) {
        if (
          !1 !== (0, c.Eh)(t.enabled, e) &&
          "static" !== (0, c.d2)(t.staleTime, e)
        ) {
          let r = "function" == typeof n ? n(e) : n;
          return "always" === r || (!1 !== r && p(e, t));
        }
        return !1;
      }
      function h(e, t, n, r) {
        return (
          (e !== t || !1 === (0, c.Eh)(r.enabled, e)) &&
          (!n.suspense || "error" !== e.state.status) &&
          p(e, n)
        );
      }
      function p(e, t) {
        return (
          !1 !== (0, c.Eh)(t.enabled, e) &&
          e.isStaleByTime((0, c.d2)(t.staleTime, e))
        );
      }
      var f = n(12115),
        y = n(26715);
      n(95155);
      var m = f.createContext(
          (function () {
            let e = !1;
            return {
              clearReset: () => {
                e = !1;
              },
              reset: () => {
                e = !0;
              },
              isReset: () => e,
            };
          })()
        ),
        b = () => f.useContext(m),
        g = (e, t) => {
          (e.suspense || e.throwOnError || e.experimental_prefetchInRender) &&
            !t.isReset() &&
            (e.retryOnMount = !1);
        },
        v = (e) => {
          f.useEffect(() => {
            e.clearReset();
          }, [e]);
        },
        w = (e) => {
          let {
            result: t,
            errorResetBoundary: n,
            throwOnError: r,
            query: s,
            suspense: i,
          } = e;
          return (
            t.isError &&
            !n.isReset() &&
            !t.isFetching &&
            s &&
            ((i && void 0 === t.data) || (0, c.GU)(r, [t.error, s]))
          );
        },
        $ = f.createContext(!1),
        x = () => f.useContext($);
      $.Provider;
      var P = (e) => {
          if (e.suspense) {
            let t = (e) => ("static" === e ? e : Math.max(e ?? 1e3, 1e3)),
              n = e.staleTime;
            (e.staleTime =
              "function" == typeof n ? (...e) => t(n(...e)) : t(n)),
              "number" == typeof e.gcTime &&
                (e.gcTime = Math.max(e.gcTime, 1e3));
          }
        },
        C = (e, t) => e.isLoading && e.isFetching && !t,
        I = (e, t) => e?.suspense && t.isPending,
        E = (e, t, n) =>
          t.fetchOptimistic(e).catch(() => {
            n.clearReset();
          }),
        M = n(62108);
      function R(e) {
        let t = (function (e, t, n) {
          var r, i, a, o, u;
          let l = x(),
            d = b(),
            h = (0, y.jE)(n),
            p = h.defaultQueryOptions(e);
          null == (i = h.getDefaultOptions().queries) ||
            null == (r = i._experimental_beforeQuery) ||
            r.call(i, p),
            (p._optimisticResults = l ? "isRestoring" : "optimistic"),
            P(p),
            g(p, d),
            v(d);
          let m = !h.getQueryCache().get(p.queryHash),
            [$] = f.useState(() => new t(h, p)),
            M = $.getOptimisticResult(p),
            R = !l && !1 !== e.subscribed;
          if (
            (f.useSyncExternalStore(
              f.useCallback(
                (e) => {
                  let t = R ? $.subscribe(s.jG.batchCalls(e)) : c.lQ;
                  return $.updateResult(), t;
                },
                [$, R]
              ),
              () => $.getCurrentResult(),
              () => $.getCurrentResult()
            ),
            f.useEffect(() => {
              $.setOptions(p);
            }, [p, $]),
            I(p, M))
          )
            throw E(p, $, d);
          if (
            w({
              result: M,
              errorResetBoundary: d,
              throwOnError: p.throwOnError,
              query: h.getQueryCache().get(p.queryHash),
              suspense: p.suspense,
            })
          )
            throw M.error;
          if (
            (null == (o = h.getDefaultOptions().queries) ||
              null == (a = o._experimental_afterQuery) ||
              a.call(o, p, M),
            p.experimental_prefetchInRender && !c.S$ && C(M, l))
          ) {
            let e = m
              ? E(p, $, d)
              : null == (u = h.getQueryCache().get(p.queryHash))
              ? void 0
              : u.promise;
            null == e ||
              e.catch(c.lQ).finally(() => {
                $.updateResult();
              });
          }
          return p.notifyOnChangeProps ? M : $.trackResult(M);
        })({ ...e, queryKeyHashFn: M.Zi }, u, void 0);
        return (t.queryKey = e.queryKey), t;
      }
    },
    21135: (e, t, n) => {
      n.d(t, { V: () => i });
      var r = n(93727),
        s = n(80698);
      let i = (e) => (0, r.di)((0, s.k)(e), 0, 4);
    },
    21159: (e, t, n) => {
      n.d(t, { A: () => i, B: () => s });
      var r = n(99702);
      function s(e, { includeName: t = !1 } = {}) {
        if ("function" !== e.type && "event" !== e.type && "error" !== e.type)
          throw new r.d_(e.type);
        return `${e.name}(${i(e.inputs, { includeName: t })})`;
      }
      function i(e, { includeName: t = !1 } = {}) {
        return e
          ? e
              .map((e) =>
                (function (e, { includeName: t }) {
                  return e.type.startsWith("tuple")
                    ? `(${i(e.components, { includeName: t })})${e.type.slice(
                        5
                      )}`
                    : e.type + (t && e.name ? ` ${e.name}` : "");
                })(e, { includeName: t })
              )
              .join(t ? ", " : ",")
          : "";
      }
    },
    25507: (e, t, n) => {
      n.d(t, { yH: () => u });
      var r = n(36444),
        s = n(58980),
        i = n(4805),
        a = n(81757),
        o = n(67622);
      function c(e) {
        if (e && 0 !== e.length)
          return e.reduce((e, { slot: t, value: n }) => {
            if (66 !== t.length)
              throw new s.NV({ size: t.length, targetSize: 66, type: "hex" });
            if (66 !== n.length)
              throw new s.NV({ size: n.length, targetSize: 66, type: "hex" });
            return (e[t] = n), e;
          }, {});
      }
      function u(e) {
        if (!e) return;
        let t = {};
        for (let { address: n, ...s } of e) {
          if (!(0, a.P)(n, { strict: !1 })) throw new r.M({ address: n });
          if (t[n]) throw new i.Hi({ address: n });
          t[n] = (function (e) {
            let { balance: t, nonce: n, state: r, stateDiff: s, code: a } = e,
              u = {};
            if (
              (void 0 !== a && (u.code = a),
              void 0 !== t && (u.balance = (0, o.cK)(t)),
              void 0 !== n && (u.nonce = (0, o.cK)(n)),
              void 0 !== r && (u.state = c(r)),
              void 0 !== s)
            ) {
              if (u.state) throw new i.ft();
              u.stateDiff = c(s);
            }
            return u;
          })(s);
        }
        return t;
      }
    },
    26719: (e, t, n) => {
      n.d(t, { u: () => l });
      var r = n(5041);
      async function s(e, t = {}) {
        let n;
        if (t.connector) n = t.connector;
        else {
          let { connections: t, current: r } = e.state,
            s = t.get(r);
          n = s?.connector;
        }
        let r = e.state.connections;
        n &&
          (await n.disconnect(),
          n.emitter.off("change", e._internal.events.change),
          n.emitter.off("disconnect", e._internal.events.disconnect),
          n.emitter.on("connect", e._internal.events.connect),
          r.delete(n.uid)),
          e.setState((e) => {
            if (0 === r.size)
              return {
                ...e,
                connections: new Map(),
                current: null,
                status: "disconnected",
              };
            let t = r.values().next().value;
            return { ...e, connections: new Map(r), current: t.connector.uid };
          });
        {
          let t = e.state.current;
          if (!t) return;
          let n = e.state.connections.get(t)?.connector;
          if (!n) return;
          await e.storage?.setItem("recentConnectorId", n.id);
        }
      }
      var i = n(53031),
        a = n(34250);
      let o = [];
      function c(e) {
        let t = [...e.state.connections.values()];
        return "reconnecting" === e.state.status || (0, a.b)(o, t)
          ? o
          : ((o = t), t);
      }
      var u = n(12115);
      function l() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: t } = e,
          n = (0, i.U)(e),
          o = { mutationFn: (e) => s(n, e), mutationKey: ["disconnect"] },
          { mutate: l, mutateAsync: d, ...h } = (0, r.n)({ ...t, ...o });
        return {
          ...h,
          connectors: (function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = (0, i.U)(e);
            return (0, u.useSyncExternalStore)(
              (e) =>
                (function (e, t) {
                  let { onChange: n } = t;
                  return e.subscribe(() => c(e), n, { equalityFn: a.b });
                })(t, { onChange: e }),
              () => c(t),
              () => c(t)
            );
          })({ config: n }).map((e) => e.connector),
          disconnect: l,
          disconnectAsync: d,
        };
      }
    },
    29889: (e, t, n) => {
      n.d(t, { U: () => c });
      var r = n(34250);
      let s = [];
      function i(e) {
        let t = e.connectors;
        return (0, r.b)(s, t) ? s : ((s = t), t);
      }
      var a = n(12115),
        o = n(53031);
      function c() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (0, o.U)(e);
        return (0, a.useSyncExternalStore)(
          (e) =>
            (function (e, t) {
              let { onChange: n } = t;
              return e._internal.connectors.subscribe((e, t) => {
                n(Object.values(e), t);
              });
            })(t, { onChange: e }),
          () => i(t),
          () => i(t)
        );
      }
    },
    29995: (e, t, n) => {
      n.d(t, { J9: () => i, Mc: () => s, fD: () => r });
      let r = {
          1: "An `assert` condition failed.",
          17: "Arithmetic operation resulted in underflow or overflow.",
          18: "Division or modulo by zero (e.g. `5 / 0` or `23 % 0`).",
          33: "Attempted to convert to an invalid type.",
          34: "Attempted to access a storage byte array that is incorrectly encoded.",
          49: "Performed `.pop()` on an empty array",
          50: "Array index is out of bounds.",
          65: "Allocated too much memory or created an array which is too large.",
          81: "Attempted to call a zero-initialized variable of internal function type.",
        },
        s = {
          inputs: [{ name: "message", type: "string" }],
          name: "Error",
          type: "error",
        },
        i = {
          inputs: [{ name: "reason", type: "uint256" }],
          name: "Panic",
          type: "error",
        };
    },
    30445: (e, t, n) => {
      n.d(t, { EH: () => i, YE: () => o, jF: () => a, rj: () => s });
      var r = n(7441);
      class s extends r.C {
        constructor({ blockNumber: e, chain: t, contract: n }) {
          super(`Chain "${t.name}" does not support contract "${n.name}".`, {
            metaMessages: [
              "This could be due to any of the following:",
              ...(e && n.blockCreated && n.blockCreated > e
                ? [
                    `- The contract "${n.name}" was not deployed until block ${n.blockCreated} (current block ${e}).`,
                  ]
                : [
                    `- The chain does not have the contract "${n.name}" configured.`,
                  ]),
            ],
            name: "ChainDoesNotSupportContract",
          });
        }
      }
      class i extends r.C {
        constructor({ chain: e, currentChainId: t }) {
          super(
            `The current chain of the wallet (id: ${t}) does not match the target chain for the transaction (id: ${e.id} – ${e.name}).`,
            {
              metaMessages: [
                `Current Chain ID:  ${t}`,
                `Expected Chain ID: ${e.id} – ${e.name}`,
              ],
              name: "ChainMismatchError",
            }
          );
        }
      }
      class a extends r.C {
        constructor() {
          super(
            "No chain was provided to the request.\nPlease provide a chain with the `chain` argument on the Action, or by supplying a `chain` to WalletClient.",
            { name: "ChainNotFoundError" }
          );
        }
      }
      class o extends r.C {
        constructor() {
          super("No chain was provided to the Client.", {
            name: "ClientChainNotConfiguredError",
          });
        }
      }
      r.C;
    },
    31942: (e, t, n) => {
      n.d(t, { Q: () => i });
      var r = n(77136),
        s = n(1405);
      function i(e, t = "wei") {
        return (0, s.J)(e, r.sz[t]);
      }
    },
    34524: (e, t, n) => {
      n.d(t, { T: () => r });
      function r(e, t, n) {
        let r = e[t.name];
        if ("function" == typeof r) return r;
        let s = e[n];
        return "function" == typeof s ? s : (n) => t(e, n);
      }
    },
    35020: (e, t, n) => {
      n.d(t, { l: () => i });
      var r = n(7441),
        s = n(42264);
      function i(e, t) {
        let n = (e.details || "").toLowerCase(),
          i = e instanceof r.C ? e.walk((e) => e?.code === s.A7.code) : e;
        return i instanceof r.C
          ? new s.A7({ cause: e, message: i.details })
          : s.A7.nodeMessage.test(n)
          ? new s.A7({ cause: e, message: e.details })
          : s.BG.nodeMessage.test(n)
          ? new s.BG({ cause: e, maxFeePerGas: t?.maxFeePerGas })
          : s.jj.nodeMessage.test(n)
          ? new s.jj({ cause: e, maxFeePerGas: t?.maxFeePerGas })
          : s.K0.nodeMessage.test(n)
          ? new s.K0({ cause: e, nonce: t?.nonce })
          : s.Oh.nodeMessage.test(n)
          ? new s.Oh({ cause: e, nonce: t?.nonce })
          : s.vW.nodeMessage.test(n)
          ? new s.vW({ cause: e, nonce: t?.nonce })
          : s.k5.nodeMessage.test(n)
          ? new s.k5({ cause: e })
          : s.lY.nodeMessage.test(n)
          ? new s.lY({ cause: e, gas: t?.gas })
          : s.Fo.nodeMessage.test(n)
          ? new s.Fo({ cause: e, gas: t?.gas })
          : s.uC.nodeMessage.test(n)
          ? new s.uC({ cause: e })
          : s.lN.nodeMessage.test(n)
          ? new s.lN({
              cause: e,
              maxFeePerGas: t?.maxFeePerGas,
              maxPriorityFeePerGas: t?.maxPriorityFeePerGas,
            })
          : new s.RM({ cause: e });
      }
    },
    35109: (e, t, n) => {
      n.d(t, {
        zX: () => b,
        bG: () => g,
        M: () => v,
        rR: () => w,
        Po: () => $,
        $S: () => x,
      });
      var r = n(19405),
        s = n(29995),
        i = n(47826),
        a = n(21159),
        o = n(79183);
      function c({
        abiItem: e,
        args: t,
        includeFunctionName: n = !0,
        includeName: r = !1,
      }) {
        if ("name" in e && "inputs" in e && e.inputs)
          return `${n ? e.name : ""}(${e.inputs
            .map(
              (e, n) =>
                `${r && e.name ? `${e.name}: ` : ""}${
                  "object" == typeof t[n] ? (0, o.A)(t[n]) : t[n]
                }`
            )
            .join(", ")})`;
      }
      var u = n(57535),
        l = n(44494),
        d = n(31942),
        h = n(99702),
        p = n(7441),
        f = n(4805),
        y = n(69432),
        m = n(41514);
      class b extends p.C {
        constructor(
          e,
          {
            account: t,
            docsPath: n,
            chain: s,
            data: i,
            gas: a,
            gasPrice: o,
            maxFeePerGas: c,
            maxPriorityFeePerGas: u,
            nonce: h,
            to: p,
            value: m,
            stateOverride: b,
          }
        ) {
          let g = t ? (0, r.J)(t) : void 0,
            v = (0, y.aO)({
              from: g?.address,
              to: p,
              value:
                void 0 !== m &&
                `${(0, l.c)(m)} ${s?.nativeCurrency?.symbol || "ETH"}`,
              data: i,
              gas: a,
              gasPrice: void 0 !== o && `${(0, d.Q)(o)} gwei`,
              maxFeePerGas: void 0 !== c && `${(0, d.Q)(c)} gwei`,
              maxPriorityFeePerGas: void 0 !== u && `${(0, d.Q)(u)} gwei`,
              nonce: h,
            });
          b &&
            (v += `
${(0, f.uj)(b)}`),
            super(e.shortMessage, {
              cause: e,
              docsPath: n,
              metaMessages: [
                ...(e.metaMessages ? [...e.metaMessages, " "] : []),
                "Raw Call Arguments:",
                v,
              ].filter(Boolean),
              name: "CallExecutionError",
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
      class g extends p.C {
        constructor(
          e,
          {
            abi: t,
            args: n,
            contractAddress: r,
            docsPath: s,
            functionName: i,
            sender: o,
          }
        ) {
          let l = (0, u.iY)({ abi: t, args: n, name: i }),
            d = l
              ? c({
                  abiItem: l,
                  args: n,
                  includeFunctionName: !1,
                  includeName: !1,
                })
              : void 0,
            h = l ? (0, a.B)(l, { includeName: !0 }) : void 0,
            p = (0, y.aO)({
              address: r && (0, m.R)(r),
              function: h,
              args:
                d &&
                "()" !== d &&
                `${[...Array(i?.length ?? 0).keys()]
                  .map(() => " ")
                  .join("")}${d}`,
              sender: o,
            });
          super(
            e.shortMessage ||
              `An unknown error occurred while executing the contract function "${i}".`,
            {
              cause: e,
              docsPath: s,
              metaMessages: [
                ...(e.metaMessages ? [...e.metaMessages, " "] : []),
                p && "Contract Call:",
                p,
              ].filter(Boolean),
              name: "ContractFunctionExecutionError",
            }
          ),
            Object.defineProperty(this, "abi", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "args", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "contractAddress", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "formattedArgs", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "functionName", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "sender", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.abi = t),
            (this.args = n),
            (this.cause = e),
            (this.contractAddress = r),
            (this.functionName = i),
            (this.sender = o);
        }
      }
      class v extends p.C {
        constructor({ abi: e, data: t, functionName: n, message: r }) {
          let o, u, l, d, p;
          if (t && "0x" !== t)
            try {
              let {
                abiItem: n,
                errorName: r,
                args: o,
              } = (p = (0, i.W)({ abi: e, data: t }));
              if ("Error" === r) l = o[0];
              else if ("Panic" === r) {
                let [e] = o;
                l = s.fD[e];
              } else {
                let e = n ? (0, a.B)(n, { includeName: !0 }) : void 0,
                  t =
                    n && o
                      ? c({
                          abiItem: n,
                          args: o,
                          includeFunctionName: !1,
                          includeName: !1,
                        })
                      : void 0;
                u = [
                  e ? `Error: ${e}` : "",
                  t && "()" !== t
                    ? `       ${[...Array(r?.length ?? 0).keys()]
                        .map(() => " ")
                        .join("")}${t}`
                    : "",
                ];
              }
            } catch (e) {
              o = e;
            }
          else r && (l = r);
          o instanceof h.Wq &&
            ((d = o.signature),
            (u = [
              `Unable to decode signature "${d}" as it was not found on the provided ABI.`,
              "Make sure you are using the correct ABI and that the error exists on it.",
              `You can look up the decoded signature here: https://openchain.xyz/signatures?query=${d}.`,
            ])),
            super(
              (l && "execution reverted" !== l) || d
                ? [
                    `The contract function "${n}" reverted with the following ${
                      d ? "signature" : "reason"
                    }:`,
                    l || d,
                  ].join("\n")
                : `The contract function "${n}" reverted.`,
              {
                cause: o,
                metaMessages: u,
                name: "ContractFunctionRevertedError",
              }
            ),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "raw", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "reason", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "signature", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = p),
            (this.raw = t),
            (this.reason = l),
            (this.signature = d);
        }
      }
      class w extends p.C {
        constructor({ functionName: e }) {
          super(`The contract function "${e}" returned no data ("0x").`, {
            metaMessages: [
              "This could be due to any of the following:",
              `  - The contract does not have the function "${e}",`,
              "  - The parameters passed to the contract function may be invalid, or",
              "  - The address is not a contract.",
            ],
            name: "ContractFunctionZeroDataError",
          });
        }
      }
      class $ extends p.C {
        constructor({ factory: e }) {
          super(
            `Deployment for counterfactual contract call failed${
              e ? ` for factory "${e}".` : ""
            }`,
            {
              metaMessages: [
                "Please ensure:",
                "- The `factory` is a valid contract deployment factory (ie. Create2 Factory, ERC-4337 Factory, etc).",
                "- The `factoryData` is a valid encoded function call for contract deployment function on the factory.",
              ],
              name: "CounterfactualDeploymentFailedError",
            }
          );
        }
      }
      class x extends p.C {
        constructor({ data: e, message: t }) {
          super(t || "", { name: "RawContractError" }),
            Object.defineProperty(this, "code", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 3,
            }),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = e);
        }
      }
    },
    39853: (e, t, n) => {
      n.d(t, { X: () => o, k: () => c });
      var r = n(52020),
        s = n(7165),
        i = n(6784),
        a = n(57948),
        o = class extends a.k {
          #C;
          #I;
          #E;
          #e;
          #M;
          #R;
          #O;
          constructor(e) {
            super(),
              (this.#O = !1),
              (this.#R = e.defaultOptions),
              this.setOptions(e.options),
              (this.observers = []),
              (this.#e = e.client),
              (this.#E = this.#e.getQueryCache()),
              (this.queryKey = e.queryKey),
              (this.queryHash = e.queryHash),
              (this.#C = (function (e) {
                let t =
                    "function" == typeof e.initialData
                      ? e.initialData()
                      : e.initialData,
                  n = void 0 !== t,
                  r = n
                    ? "function" == typeof e.initialDataUpdatedAt
                      ? e.initialDataUpdatedAt()
                      : e.initialDataUpdatedAt
                    : 0;
                return {
                  data: t,
                  dataUpdateCount: 0,
                  dataUpdatedAt: n ? r ?? Date.now() : 0,
                  error: null,
                  errorUpdateCount: 0,
                  errorUpdatedAt: 0,
                  fetchFailureCount: 0,
                  fetchFailureReason: null,
                  fetchMeta: null,
                  isInvalidated: !1,
                  status: n ? "success" : "pending",
                  fetchStatus: "idle",
                };
              })(this.options)),
              (this.state = e.state ?? this.#C),
              this.scheduleGc();
          }
          get meta() {
            return this.options.meta;
          }
          get promise() {
            return this.#M?.promise;
          }
          setOptions(e) {
            (this.options = { ...this.#R, ...e }),
              this.updateGcTime(this.options.gcTime);
          }
          optionalRemove() {
            this.observers.length ||
              "idle" !== this.state.fetchStatus ||
              this.#E.remove(this);
          }
          setData(e, t) {
            let n = (0, r.pl)(this.state.data, e, this.options);
            return (
              this.#A({
                data: n,
                type: "success",
                dataUpdatedAt: t?.updatedAt,
                manual: t?.manual,
              }),
              n
            );
          }
          setState(e, t) {
            this.#A({ type: "setState", state: e, setStateOptions: t });
          }
          cancel(e) {
            let t = this.#M?.promise;
            return (
              this.#M?.cancel(e),
              t ? t.then(r.lQ).catch(r.lQ) : Promise.resolve()
            );
          }
          destroy() {
            super.destroy(), this.cancel({ silent: !0 });
          }
          reset() {
            this.destroy(), this.setState(this.#C);
          }
          isActive() {
            return this.observers.some(
              (e) => !1 !== (0, r.Eh)(e.options.enabled, this)
            );
          }
          isDisabled() {
            return this.getObserversCount() > 0
              ? !this.isActive()
              : this.options.queryFn === r.hT ||
                  this.state.dataUpdateCount + this.state.errorUpdateCount ===
                    0;
          }
          isStatic() {
            return (
              this.getObserversCount() > 0 &&
              this.observers.some(
                (e) => "static" === (0, r.d2)(e.options.staleTime, this)
              )
            );
          }
          isStale() {
            return this.getObserversCount() > 0
              ? this.observers.some((e) => e.getCurrentResult().isStale)
              : void 0 === this.state.data || this.state.isInvalidated;
          }
          isStaleByTime(e = 0) {
            return (
              void 0 === this.state.data ||
              ("static" !== e &&
                (!!this.state.isInvalidated ||
                  !(0, r.j3)(this.state.dataUpdatedAt, e)))
            );
          }
          onFocus() {
            let e = this.observers.find((e) => e.shouldFetchOnWindowFocus());
            e?.refetch({ cancelRefetch: !1 }), this.#M?.continue();
          }
          onOnline() {
            let e = this.observers.find((e) => e.shouldFetchOnReconnect());
            e?.refetch({ cancelRefetch: !1 }), this.#M?.continue();
          }
          addObserver(e) {
            this.observers.includes(e) ||
              (this.observers.push(e),
              this.clearGcTimeout(),
              this.#E.notify({
                type: "observerAdded",
                query: this,
                observer: e,
              }));
          }
          removeObserver(e) {
            this.observers.includes(e) &&
              ((this.observers = this.observers.filter((t) => t !== e)),
              this.observers.length ||
                (this.#M &&
                  (this.#O
                    ? this.#M.cancel({ revert: !0 })
                    : this.#M.cancelRetry()),
                this.scheduleGc()),
              this.#E.notify({
                type: "observerRemoved",
                query: this,
                observer: e,
              }));
          }
          getObserversCount() {
            return this.observers.length;
          }
          invalidate() {
            this.state.isInvalidated || this.#A({ type: "invalidate" });
          }
          fetch(e, t) {
            if ("idle" !== this.state.fetchStatus) {
              if (void 0 !== this.state.data && t?.cancelRefetch)
                this.cancel({ silent: !0 });
              else if (this.#M) return this.#M.continueRetry(), this.#M.promise;
            }
            if ((e && this.setOptions(e), !this.options.queryFn)) {
              let e = this.observers.find((e) => e.options.queryFn);
              e && this.setOptions(e.options);
            }
            let n = new AbortController(),
              s = (e) => {
                Object.defineProperty(e, "signal", {
                  enumerable: !0,
                  get: () => ((this.#O = !0), n.signal),
                });
              },
              a = () => {
                let e = (0, r.ZM)(this.options, t),
                  n = (() => {
                    let e = {
                      client: this.#e,
                      queryKey: this.queryKey,
                      meta: this.meta,
                    };
                    return s(e), e;
                  })();
                return ((this.#O = !1), this.options.persister)
                  ? this.options.persister(e, n, this)
                  : e(n);
              },
              o = (() => {
                let e = {
                  fetchOptions: t,
                  options: this.options,
                  queryKey: this.queryKey,
                  client: this.#e,
                  state: this.state,
                  fetchFn: a,
                };
                return s(e), e;
              })();
            this.options.behavior?.onFetch(o, this),
              (this.#I = this.state),
              ("idle" === this.state.fetchStatus ||
                this.state.fetchMeta !== o.fetchOptions?.meta) &&
                this.#A({ type: "fetch", meta: o.fetchOptions?.meta });
            let c = (e) => {
              ((0, i.wm)(e) && e.silent) ||
                this.#A({ type: "error", error: e }),
                (0, i.wm)(e) ||
                  (this.#E.config.onError?.(e, this),
                  this.#E.config.onSettled?.(this.state.data, e, this)),
                this.scheduleGc();
            };
            return (
              (this.#M = (0, i.II)({
                initialPromise: t?.initialPromise,
                fn: o.fetchFn,
                abort: n.abort.bind(n),
                onSuccess: (e) => {
                  if (void 0 === e)
                    return void c(Error(`${this.queryHash} data is undefined`));
                  try {
                    this.setData(e);
                  } catch (e) {
                    c(e);
                    return;
                  }
                  this.#E.config.onSuccess?.(e, this),
                    this.#E.config.onSettled?.(e, this.state.error, this),
                    this.scheduleGc();
                },
                onError: c,
                onFail: (e, t) => {
                  this.#A({ type: "failed", failureCount: e, error: t });
                },
                onPause: () => {
                  this.#A({ type: "pause" });
                },
                onContinue: () => {
                  this.#A({ type: "continue" });
                },
                retry: o.options.retry,
                retryDelay: o.options.retryDelay,
                networkMode: o.options.networkMode,
                canRun: () => !0,
              })),
              this.#M.start()
            );
          }
          #A(e) {
            (this.state = ((t) => {
              switch (e.type) {
                case "failed":
                  return {
                    ...t,
                    fetchFailureCount: e.failureCount,
                    fetchFailureReason: e.error,
                  };
                case "pause":
                  return { ...t, fetchStatus: "paused" };
                case "continue":
                  return { ...t, fetchStatus: "fetching" };
                case "fetch":
                  return {
                    ...t,
                    ...c(t.data, this.options),
                    fetchMeta: e.meta ?? null,
                  };
                case "success":
                  return {
                    ...t,
                    data: e.data,
                    dataUpdateCount: t.dataUpdateCount + 1,
                    dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
                    error: null,
                    isInvalidated: !1,
                    status: "success",
                    ...(!e.manual && {
                      fetchStatus: "idle",
                      fetchFailureCount: 0,
                      fetchFailureReason: null,
                    }),
                  };
                case "error":
                  let n = e.error;
                  if ((0, i.wm)(n) && n.revert && this.#I)
                    return { ...this.#I, fetchStatus: "idle" };
                  return {
                    ...t,
                    error: n,
                    errorUpdateCount: t.errorUpdateCount + 1,
                    errorUpdatedAt: Date.now(),
                    fetchFailureCount: t.fetchFailureCount + 1,
                    fetchFailureReason: n,
                    fetchStatus: "idle",
                    status: "error",
                  };
                case "invalidate":
                  return { ...t, isInvalidated: !0 };
                case "setState":
                  return { ...t, ...e.state };
              }
            })(this.state)),
              s.jG.batch(() => {
                this.observers.forEach((e) => {
                  e.onQueryUpdate();
                }),
                  this.#E.notify({ query: this, type: "updated", action: e });
              });
          }
        };
      function c(e, t) {
        return {
          fetchFailureCount: 0,
          fetchFailureReason: null,
          fetchStatus: (0, i.v_)(t.networkMode) ? "fetching" : "paused",
          ...(void 0 === e && { error: null, status: "pending" }),
        };
      }
    },
    42264: (e, t, n) => {
      n.d(t, {
        A7: () => i,
        BG: () => a,
        Fo: () => p,
        K0: () => c,
        Oh: () => u,
        RM: () => m,
        jj: () => o,
        k5: () => d,
        lN: () => y,
        lY: () => h,
        uC: () => f,
        vW: () => l,
      });
      var r = n(31942),
        s = n(7441);
      class i extends s.C {
        constructor({ cause: e, message: t } = {}) {
          let n = t
            ?.replace("execution reverted: ", "")
            ?.replace("execution reverted", "");
          super(
            `Execution reverted ${
              n ? `with reason: ${n}` : "for an unknown reason"
            }.`,
            { cause: e, name: "ExecutionRevertedError" }
          );
        }
      }
      Object.defineProperty(i, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 3,
      }),
        Object.defineProperty(i, "nodeMessage", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: /execution reverted/,
        });
      class a extends s.C {
        constructor({ cause: e, maxFeePerGas: t } = {}) {
          super(
            `The fee cap (\`maxFeePerGas\`${
              t ? ` = ${(0, r.Q)(t)} gwei` : ""
            }) cannot be higher than the maximum allowed value (2^256-1).`,
            { cause: e, name: "FeeCapTooHighError" }
          );
        }
      }
      Object.defineProperty(a, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value:
          /max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/,
      });
      class o extends s.C {
        constructor({ cause: e, maxFeePerGas: t } = {}) {
          super(
            `The fee cap (\`maxFeePerGas\`${
              t ? ` = ${(0, r.Q)(t)}` : ""
            } gwei) cannot be lower than the block base fee.`,
            { cause: e, name: "FeeCapTooLowError" }
          );
        }
      }
      Object.defineProperty(o, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value:
          /max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/,
      });
      class c extends s.C {
        constructor({ cause: e, nonce: t } = {}) {
          super(
            `Nonce provided for the transaction ${
              t ? `(${t}) ` : ""
            }is higher than the next one expected.`,
            { cause: e, name: "NonceTooHighError" }
          );
        }
      }
      Object.defineProperty(c, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /nonce too high/,
      });
      class u extends s.C {
        constructor({ cause: e, nonce: t } = {}) {
          super(
            `Nonce provided for the transaction ${
              t ? `(${t}) ` : ""
            }is lower than the current nonce of the account.
Try increasing the nonce or find the latest nonce with \`getTransactionCount\`.`,
            { cause: e, name: "NonceTooLowError" }
          );
        }
      }
      Object.defineProperty(u, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /nonce too low|transaction already imported|already known/,
      });
      class l extends s.C {
        constructor({ cause: e, nonce: t } = {}) {
          super(
            `Nonce provided for the transaction ${
              t ? `(${t}) ` : ""
            }exceeds the maximum allowed nonce.`,
            { cause: e, name: "NonceMaxValueError" }
          );
        }
      }
      Object.defineProperty(l, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /nonce has max value/,
      });
      class d extends s.C {
        constructor({ cause: e } = {}) {
          super(
            "The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account.",
            {
              cause: e,
              metaMessages: [
                "This error could arise when the account does not have enough funds to:",
                " - pay for the total gas fee,",
                " - pay for the value to send.",
                " ",
                "The cost of the transaction is calculated as `gas * gas fee + value`, where:",
                " - `gas` is the amount of gas needed for transaction to execute,",
                " - `gas fee` is the gas fee,",
                " - `value` is the amount of ether to send to the recipient.",
              ],
              name: "InsufficientFundsError",
            }
          );
        }
      }
      Object.defineProperty(d, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /insufficient funds|exceeds transaction sender account balance/,
      });
      class h extends s.C {
        constructor({ cause: e, gas: t } = {}) {
          super(
            `The amount of gas ${
              t ? `(${t}) ` : ""
            }provided for the transaction exceeds the limit allowed for the block.`,
            { cause: e, name: "IntrinsicGasTooHighError" }
          );
        }
      }
      Object.defineProperty(h, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /intrinsic gas too high|gas limit reached/,
      });
      class p extends s.C {
        constructor({ cause: e, gas: t } = {}) {
          super(
            `The amount of gas ${
              t ? `(${t}) ` : ""
            }provided for the transaction is too low.`,
            { cause: e, name: "IntrinsicGasTooLowError" }
          );
        }
      }
      Object.defineProperty(p, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /intrinsic gas too low/,
      });
      class f extends s.C {
        constructor({ cause: e }) {
          super("The transaction type is not supported for this chain.", {
            cause: e,
            name: "TransactionTypeNotSupportedError",
          });
        }
      }
      Object.defineProperty(f, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /transaction type not valid/,
      });
      class y extends s.C {
        constructor({
          cause: e,
          maxPriorityFeePerGas: t,
          maxFeePerGas: n,
        } = {}) {
          super(
            `The provided tip (\`maxPriorityFeePerGas\`${
              t ? ` = ${(0, r.Q)(t)} gwei` : ""
            }) cannot be higher than the fee cap (\`maxFeePerGas\`${
              n ? ` = ${(0, r.Q)(n)} gwei` : ""
            }).`,
            { cause: e, name: "TipAboveFeeCapError" }
          );
        }
      }
      Object.defineProperty(y, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value:
          /max priority fee per gas higher than max fee per gas|tip higher than fee cap/,
      });
      class m extends s.C {
        constructor({ cause: e }) {
          super(`An error occurred while executing: ${e?.shortMessage}`, {
            cause: e,
            name: "UnknownNodeError",
          });
        }
      }
    },
    43935: (e, t, n) => {
      n.d(t, { n: () => y });
      var r = n(99702),
        s = n(35883),
        i = n(54550),
        a = n(87094),
        o = n(93727),
        c = n(54335),
        u = n(94201),
        l = n(27493),
        d = n(67622);
      function h(e, t = {}) {
        void 0 !== t.size && (0, l.Sl)(e, { size: t.size });
        let n = (0, d.My)(e, t);
        return (0, l.ME)(n, t);
      }
      var p = n(80844),
        f = n(95418);
      function y(e, t) {
        let n = "string" == typeof t ? (0, p.aT)(t) : t,
          y = (0, i.l)(n);
        if (0 === (0, a.E)(n) && e.length > 0) throw new r.O();
        if ((0, a.E)(t) && 32 > (0, a.E)(t))
          throw new r.Iy({
            data: "string" == typeof t ? t : (0, d.My)(t),
            params: e,
            size: (0, a.E)(t),
          });
        let b = 0,
          g = [];
        for (let t = 0; t < e.length; ++t) {
          let n = e[t];
          y.setPosition(b);
          let [i, a] = (function e(t, n, { staticPosition: i }) {
            let a = (0, f.k)(n.type);
            if (a) {
              let [r, s] = a;
              return (function (t, n, { length: r, staticPosition: s }) {
                if (!r) {
                  let r = s + h(t.readBytes(32)),
                    i = r + 32;
                  t.setPosition(r);
                  let a = h(t.readBytes(32)),
                    o = m(n),
                    c = 0,
                    u = [];
                  for (let r = 0; r < a; ++r) {
                    t.setPosition(i + (o ? 32 * r : c));
                    let [s, a] = e(t, n, { staticPosition: i });
                    (c += a), u.push(s);
                  }
                  return t.setPosition(s + 32), [u, 32];
                }
                if (m(n)) {
                  let i = s + h(t.readBytes(32)),
                    a = [];
                  for (let s = 0; s < r; ++s) {
                    t.setPosition(i + 32 * s);
                    let [r] = e(t, n, { staticPosition: i });
                    a.push(r);
                  }
                  return t.setPosition(s + 32), [a, 32];
                }
                let i = 0,
                  a = [];
                for (let o = 0; o < r; ++o) {
                  let [r, o] = e(t, n, { staticPosition: s + i });
                  (i += o), a.push(r);
                }
                return [a, i];
              })(t, { ...n, type: s }, { length: r, staticPosition: i });
            }
            if ("tuple" === n.type)
              return (function (t, n, { staticPosition: r }) {
                let s =
                    0 === n.components.length ||
                    n.components.some(({ name: e }) => !e),
                  i = s ? [] : {},
                  a = 0;
                if (m(n)) {
                  let o = r + h(t.readBytes(32));
                  for (let r = 0; r < n.components.length; ++r) {
                    let c = n.components[r];
                    t.setPosition(o + a);
                    let [u, l] = e(t, c, { staticPosition: o });
                    (a += l), (i[s ? r : c?.name] = u);
                  }
                  return t.setPosition(r + 32), [i, 32];
                }
                for (let o = 0; o < n.components.length; ++o) {
                  let c = n.components[o],
                    [u, l] = e(t, c, { staticPosition: r });
                  (i[s ? o : c?.name] = u), (a += l);
                }
                return [i, a];
              })(t, n, { staticPosition: i });
            if ("address" === n.type) {
              var p = t;
              let e = p.readBytes(32);
              return [(0, s.o)((0, d.My)((0, o.A1)(e, -20))), 32];
            }
            if ("bool" === n.type)
              return [
                (function (e, t = {}) {
                  let n = e;
                  if (
                    (void 0 !== t.size &&
                      ((0, l.Sl)(n, { size: t.size }), (n = (0, c.B)(n))),
                    n.length > 1 || n[0] > 1)
                  )
                    throw new u.xO(n);
                  return !!n[0];
                })(t.readBytes(32), { size: 32 }),
                32,
              ];
            if (n.type.startsWith("bytes"))
              return (function (e, t, { staticPosition: n }) {
                let [r, s] = t.type.split("bytes");
                if (!s) {
                  let t = h(e.readBytes(32));
                  e.setPosition(n + t);
                  let r = h(e.readBytes(32));
                  if (0 === r) return e.setPosition(n + 32), ["0x", 32];
                  let s = e.readBytes(r);
                  return e.setPosition(n + 32), [(0, d.My)(s), 32];
                }
                return [(0, d.My)(e.readBytes(Number.parseInt(s), 32)), 32];
              })(t, n, { staticPosition: i });
            if (n.type.startsWith("uint") || n.type.startsWith("int")) {
              var y = t,
                b = n;
              let e = b.type.startsWith("int"),
                r = Number.parseInt(b.type.split("int")[1] || "256"),
                s = y.readBytes(32);
              return [
                r > 48
                  ? (function (e, t = {}) {
                      void 0 !== t.size && (0, l.Sl)(e, { size: t.size });
                      let n = (0, d.My)(e, t);
                      return (0, l.uU)(n, t);
                    })(s, { signed: e })
                  : h(s, { signed: e }),
                32,
              ];
            }
            if ("string" === n.type)
              return (function (e, { staticPosition: t }) {
                let n = h(e.readBytes(32));
                e.setPosition(t + n);
                let r = h(e.readBytes(32));
                if (0 === r) return e.setPosition(t + 32), ["", 32];
                let s = e.readBytes(r, 32),
                  i = (function (e, t = {}) {
                    let n = e;
                    return (
                      void 0 !== t.size &&
                        ((0, l.Sl)(n, { size: t.size }),
                        (n = (0, c.B)(n, { dir: "right" }))),
                      new TextDecoder().decode(n)
                    );
                  })((0, c.B)(s));
                return e.setPosition(t + 32), [i, 32];
              })(t, { staticPosition: i });
            throw new r.j(n.type, {
              docsPath: "/docs/contract/decodeAbiParameters",
            });
          })(y, n, { staticPosition: 0 });
          (b += a), g.push(i);
        }
        return g;
      }
      function m(e) {
        let { type: t } = e;
        if ("string" === t || "bytes" === t || t.endsWith("[]")) return !0;
        if ("tuple" === t) return e.components?.some(m);
        let n = (0, f.k)(e.type);
        return !!(n && m({ ...e, type: n[1] }));
      }
    },
    44494: (e, t, n) => {
      n.d(t, { c: () => i });
      var r = n(77136),
        s = n(1405);
      function i(e, t = "wei") {
        return (0, s.J)(e, r.eL[t]);
      }
    },
    47826: (e, t, n) => {
      n.d(t, { W: () => u });
      var r = n(29995),
        s = n(99702),
        i = n(93727),
        a = n(21135),
        o = n(43935),
        c = n(21159);
      function u(e) {
        let { abi: t, data: n } = e,
          u = (0, i.di)(n, 0, 4);
        if ("0x" === u) throw new s.O();
        let l = [...(t || []), r.Mc, r.J9].find(
          (e) => "error" === e.type && u === (0, a.V)((0, c.B)(e))
        );
        if (!l)
          throw new s.Wq(u, { docsPath: "/docs/contract/decodeErrorResult" });
        return {
          abiItem: l,
          args:
            "inputs" in l && l.inputs && l.inputs.length > 0
              ? (0, o.n)(l.inputs, (0, i.di)(n, 4))
              : void 0,
          errorName: l.name,
        };
      }
    },
    54550: (e, t, n) => {
      n.d(t, { l: () => c });
      var r = n(7441);
      class s extends r.C {
        constructor({ offset: e }) {
          super(`Offset \`${e}\` cannot be negative.`, {
            name: "NegativeOffsetError",
          });
        }
      }
      class i extends r.C {
        constructor({ length: e, position: t }) {
          super(
            `Position \`${t}\` is out of bounds (\`0 < position < ${e}\`).`,
            { name: "PositionOutOfBoundsError" }
          );
        }
      }
      class a extends r.C {
        constructor({ count: e, limit: t }) {
          super(
            `Recursive read limit of \`${t}\` exceeded (recursive read count: \`${e}\`).`,
            { name: "RecursiveReadLimitExceededError" }
          );
        }
      }
      let o = {
        bytes: new Uint8Array(),
        dataView: new DataView(new ArrayBuffer(0)),
        position: 0,
        positionReadCount: new Map(),
        recursiveReadCount: 0,
        recursiveReadLimit: Number.POSITIVE_INFINITY,
        assertReadLimit() {
          if (this.recursiveReadCount >= this.recursiveReadLimit)
            throw new a({
              count: this.recursiveReadCount + 1,
              limit: this.recursiveReadLimit,
            });
        },
        assertPosition(e) {
          if (e < 0 || e > this.bytes.length - 1)
            throw new i({ length: this.bytes.length, position: e });
        },
        decrementPosition(e) {
          if (e < 0) throw new s({ offset: e });
          let t = this.position - e;
          this.assertPosition(t), (this.position = t);
        },
        getReadCount(e) {
          return this.positionReadCount.get(e || this.position) || 0;
        },
        incrementPosition(e) {
          if (e < 0) throw new s({ offset: e });
          let t = this.position + e;
          this.assertPosition(t), (this.position = t);
        },
        inspectByte(e) {
          let t = e ?? this.position;
          return this.assertPosition(t), this.bytes[t];
        },
        inspectBytes(e, t) {
          let n = t ?? this.position;
          return this.assertPosition(n + e - 1), this.bytes.subarray(n, n + e);
        },
        inspectUint8(e) {
          let t = e ?? this.position;
          return this.assertPosition(t), this.bytes[t];
        },
        inspectUint16(e) {
          let t = e ?? this.position;
          return this.assertPosition(t + 1), this.dataView.getUint16(t);
        },
        inspectUint24(e) {
          let t = e ?? this.position;
          return (
            this.assertPosition(t + 2),
            (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2)
          );
        },
        inspectUint32(e) {
          let t = e ?? this.position;
          return this.assertPosition(t + 3), this.dataView.getUint32(t);
        },
        pushByte(e) {
          this.assertPosition(this.position),
            (this.bytes[this.position] = e),
            this.position++;
        },
        pushBytes(e) {
          this.assertPosition(this.position + e.length - 1),
            this.bytes.set(e, this.position),
            (this.position += e.length);
        },
        pushUint8(e) {
          this.assertPosition(this.position),
            (this.bytes[this.position] = e),
            this.position++;
        },
        pushUint16(e) {
          this.assertPosition(this.position + 1),
            this.dataView.setUint16(this.position, e),
            (this.position += 2);
        },
        pushUint24(e) {
          this.assertPosition(this.position + 2),
            this.dataView.setUint16(this.position, e >> 8),
            this.dataView.setUint8(this.position + 2, 255 & e),
            (this.position += 3);
        },
        pushUint32(e) {
          this.assertPosition(this.position + 3),
            this.dataView.setUint32(this.position, e),
            (this.position += 4);
        },
        readByte() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectByte();
          return this.position++, e;
        },
        readBytes(e, t) {
          this.assertReadLimit(), this._touch();
          let n = this.inspectBytes(e);
          return (this.position += t ?? e), n;
        },
        readUint8() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint8();
          return (this.position += 1), e;
        },
        readUint16() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint16();
          return (this.position += 2), e;
        },
        readUint24() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint24();
          return (this.position += 3), e;
        },
        readUint32() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint32();
          return (this.position += 4), e;
        },
        get remaining() {
          return this.bytes.length - this.position;
        },
        setPosition(e) {
          let t = this.position;
          return (
            this.assertPosition(e),
            (this.position = e),
            () => (this.position = t)
          );
        },
        _touch() {
          if (this.recursiveReadLimit === Number.POSITIVE_INFINITY) return;
          let e = this.getReadCount();
          this.positionReadCount.set(this.position, e + 1),
            e > 0 && this.recursiveReadCount++;
        },
      };
      function c(e, { recursiveReadLimit: t = 8192 } = {}) {
        let n = Object.create(o);
        return (
          (n.bytes = e),
          (n.dataView = new DataView(e.buffer, e.byteOffset, e.byteLength)),
          (n.positionReadCount = new Map()),
          (n.recursiveReadLimit = t),
          n
        );
      }
    },
    54842: (e, t, n) => {
      n.d(t, { j: () => c });
      var r = n(99702),
        s = n(7441),
        i = n(35109),
        a = n(90557),
        o = n(81379);
      function c(
        e,
        { abi: t, address: n, args: c, docsPath: u, functionName: l, sender: d }
      ) {
        let h =
            e instanceof i.$S
              ? e
              : e instanceof s.C
              ? e.walk((e) => "data" in e) || e.walk()
              : {},
          { code: p, data: f, details: y, message: m, shortMessage: b } = h,
          g =
            e instanceof r.O
              ? new i.rR({ functionName: l })
              : [3, o.bq.code].includes(p) && (f || y || m || b)
              ? new i.M({
                  abi: t,
                  data: "object" == typeof f ? f.data : f,
                  functionName: l,
                  message: h instanceof a.J8 ? y : b ?? m,
                })
              : e;
        return new i.bG(g, {
          abi: t,
          args: c,
          contractAddress: n,
          docsPath: u,
          functionName: l,
          sender: d,
        });
      }
    },
    57535: (e, t, n) => {
      n.d(t, { iY: () => c });
      var r = n(99702),
        s = n(32840),
        i = n(81757);
      let a = n(80698).k;
      var o = n(21135);
      function c(e) {
        let t,
          { abi: n, args: c = [], name: u } = e,
          l = (0, s.q)(u, { strict: !1 }),
          d = n.filter((e) =>
            l
              ? "function" === e.type
                ? (0, o.V)(e) === u
                : "event" === e.type && a(e) === u
              : "name" in e && e.name === u
          );
        if (0 !== d.length) {
          if (1 === d.length) return d[0];
          for (let e of d) {
            if ("inputs" in e) {
              if (!c || 0 === c.length) {
                if (!e.inputs || 0 === e.inputs.length) return e;
                continue;
              }
              if (
                e.inputs &&
                0 !== e.inputs.length &&
                e.inputs.length === c.length &&
                c.every((t, n) => {
                  let r = "inputs" in e && e.inputs[n];
                  return (
                    !!r &&
                    (function e(t, n) {
                      let r = typeof t,
                        s = n.type;
                      switch (s) {
                        case "address":
                          return (0, i.P)(t, { strict: !1 });
                        case "bool":
                          return "boolean" === r;
                        case "function":
                        case "string":
                          return "string" === r;
                        default:
                          if ("tuple" === s && "components" in n)
                            return Object.values(n.components).every((n, r) =>
                              e(Object.values(t)[r], n)
                            );
                          if (
                            /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(
                              s
                            )
                          )
                            return "number" === r || "bigint" === r;
                          if (/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(s))
                            return "string" === r || t instanceof Uint8Array;
                          if (/[a-z]+[1-9]{0,3}(\[[0-9]{0,}\])+$/.test(s))
                            return (
                              Array.isArray(t) &&
                              t.every((t) =>
                                e(t, {
                                  ...n,
                                  type: s.replace(/(\[[0-9]{0,}\])$/, ""),
                                })
                              )
                            );
                          return !1;
                      }
                    })(t, r)
                  );
                })
              ) {
                if (t && "inputs" in t && t.inputs) {
                  let n = (function e(t, n, r) {
                    for (let s in t) {
                      let a = t[s],
                        o = n[s];
                      if (
                        "tuple" === a.type &&
                        "tuple" === o.type &&
                        "components" in a &&
                        "components" in o
                      )
                        return e(a.components, o.components, r[s]);
                      let c = [a.type, o.type];
                      if (
                        (c.includes("address") && c.includes("bytes20")) ||
                        (((c.includes("address") && c.includes("string")) ||
                          (c.includes("address") && c.includes("bytes"))) &&
                          (0, i.P)(r[s], { strict: !1 }))
                      )
                        return c;
                    }
                  })(e.inputs, t.inputs, c);
                  if (n)
                    throw new r.nM(
                      { abiItem: e, type: n[0] },
                      { abiItem: t, type: n[1] }
                    );
                }
                t = e;
              }
            }
          }
          return t || d[0];
        }
      }
    },
    59126: (e, t, n) => {
      function r(e, t) {
        let n = e.exec(t);
        return n?.groups;
      }
      n.d(t, { BD: () => s, Ge: () => i, Yv: () => r, wj: () => a });
      let s = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/,
        i =
          /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/,
        a = /^\(.+?\).*?$/;
    },
    59742: (e, t, n) => {
      n.d(t, { r: () => s });
      var r = n(67622);
      async function s(
        e,
        { address: t, blockNumber: n, blockTag: s = "latest" }
      ) {
        let i = "bigint" == typeof n ? (0, r.cK)(n) : void 0;
        return BigInt(
          await e.request({ method: "eth_getBalance", params: [t, i || s] })
        );
      }
    },
    60367: (e, t, n) => {
      n.d(t, { p: () => l });
      var r = n(79731),
        s = n(95418),
        i = n(99702),
        a = n(21135),
        o = n(21159),
        c = n(57535);
      let u = "/docs/contract/encodeFunctionData";
      function l(e) {
        let { args: t } = e,
          { abi: n, functionName: l } = (() => {
            if (1 === e.abi.length && e.functionName?.startsWith("0x"))
              return e;
            let { abi: t, args: n, functionName: r } = e,
              s = t[0];
            if (r) {
              let e = (0, c.iY)({ abi: t, args: n, name: r });
              if (!e) throw new i.Iz(r, { docsPath: u });
              s = e;
            }
            if ("function" !== s.type) throw new i.Iz(void 0, { docsPath: u });
            return { abi: [s], functionName: (0, a.V)((0, o.B)(s)) };
          })(),
          d = n[0],
          h = "inputs" in d && d.inputs ? (0, s.h)(d.inputs, t ?? []) : void 0;
        return (0, r.aP)([l, h ?? "0x"]);
      }
    },
    62108: (e, t, n) => {
      n.d(t, { I_: () => s, Zi: () => i, xO: () => o });
      var r = n(52020);
      function s(e, t) {
        return (0, r.BH)(e, t);
      }
      function i(e) {
        return JSON.stringify(e, (e, t) =>
          !(function (e) {
            if (!a(e)) return !1;
            let t = e.constructor;
            if (void 0 === t) return !0;
            let n = t.prototype;
            return !!a(n) && !!n.hasOwnProperty("isPrototypeOf");
          })(t)
            ? "bigint" == typeof t
              ? t.toString()
              : t
            : Object.keys(t)
                .sort()
                .reduce((e, n) => ((e[n] = t[n]), e), {})
        );
      }
      function a(e) {
        return "[object Object]" === Object.prototype.toString.call(e);
      }
      function o(e) {
        let {
          _defaulted: t,
          behavior: n,
          gcTime: r,
          initialData: s,
          initialDataUpdatedAt: i,
          maxPages: a,
          meta: o,
          networkMode: c,
          queryFn: u,
          queryHash: l,
          queryKey: d,
          queryKeyHashFn: h,
          retry: p,
          retryDelay: f,
          structuralSharing: y,
          getPreviousPageParam: m,
          getNextPageParam: b,
          initialPageParam: g,
          _optimisticResults: v,
          enabled: w,
          notifyOnChangeProps: $,
          placeholderData: x,
          refetchInterval: P,
          refetchIntervalInBackground: C,
          refetchOnMount: I,
          refetchOnReconnect: E,
          refetchOnWindowFocus: M,
          retryOnMount: R,
          select: O,
          staleTime: A,
          suspense: S,
          throwOnError: T,
          config: F,
          connector: j,
          query: B,
          ...k
        } = e;
        return k;
      }
    },
    62739: (e, t, n) => {
      n.d(t, { Y: () => r });
      function r() {
        let e = () => void 0,
          t = () => void 0;
        return {
          promise: new Promise((n, r) => {
            (e = n), (t = r);
          }),
          resolve: e,
          reject: t,
        };
      }
    },
    65358: (e, t, n) => {
      n.d(t, { c: () => u });
      var r = n(19405);
      let s = 2n ** 256n - 1n;
      var i = n(36444),
        a = n(42264),
        o = n(69432),
        c = n(81757);
      function u(e) {
        let {
            account: t,
            gasPrice: n,
            maxFeePerGas: u,
            maxPriorityFeePerGas: l,
            to: d,
          } = e,
          h = t ? (0, r.J)(t) : void 0;
        if (h && !(0, c.P)(h.address)) throw new i.M({ address: h.address });
        if (d && !(0, c.P)(d)) throw new i.M({ address: d });
        if (void 0 !== n && (void 0 !== u || void 0 !== l)) throw new o.n3();
        if (u && u > s) throw new a.BG({ maxFeePerGas: u });
        if (l && u && l > u)
          throw new a.lN({ maxFeePerGas: u, maxPriorityFeePerGas: l });
      }
    },
    69330: (e, t, n) => {
      n.d(t, { e: () => o });
      var r = n(99702),
        s = n(43935),
        i = n(57535);
      let a = "/docs/contract/decodeFunctionResult";
      function o(e) {
        let { abi: t, args: n, functionName: o, data: c } = e,
          u = t[0];
        if (o) {
          let e = (0, i.iY)({ abi: t, args: n, name: o });
          if (!e) throw new r.Iz(o, { docsPath: a });
          u = e;
        }
        if ("function" !== u.type) throw new r.Iz(void 0, { docsPath: a });
        if (!u.outputs) throw new r.MR(u.name, { docsPath: a });
        let l = (0, s.n)(u.outputs, c);
        return l && l.length > 1 ? l : l && 1 === l.length ? l[0] : void 0;
      }
    },
    69432: (e, t, n) => {
      n.d(t, {
        $s: () => u,
        Kc: () => d,
        Kz: () => l,
        Vg: () => c,
        WA: () => h,
        aO: () => a,
        n3: () => o,
      });
      var r = n(44494),
        s = n(31942),
        i = n(7441);
      function a(e) {
        let t = Object.entries(e)
            .map(([e, t]) => (void 0 === t || !1 === t ? null : [e, t]))
            .filter(Boolean),
          n = t.reduce((e, [t]) => Math.max(e, t.length), 0);
        return t.map(([e, t]) => `  ${`${e}:`.padEnd(n + 1)}  ${t}`).join("\n");
      }
      class o extends i.C {
        constructor() {
          super(
            "Cannot specify both a `gasPrice` and a `maxFeePerGas`/`maxPriorityFeePerGas`.\nUse `maxFeePerGas`/`maxPriorityFeePerGas` for EIP-1559 compatible networks, and `gasPrice` for others.",
            { name: "FeeConflictError" }
          );
        }
      }
      i.C;
      class c extends i.C {
        constructor({ transaction: e }) {
          super("Cannot infer a transaction type from provided transaction.", {
            metaMessages: [
              "Provided Transaction:",
              "{",
              a(e),
              "}",
              "",
              "To infer the type, either provide:",
              "- a `type` to the Transaction, or",
              "- an EIP-1559 Transaction with `maxFeePerGas`, or",
              "- an EIP-2930 Transaction with `gasPrice` & `accessList`, or",
              "- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or",
              "- an EIP-7702 Transaction with `authorizationList`, or",
              "- a Legacy Transaction with `gasPrice`",
            ],
            name: "InvalidSerializableTransactionError",
          });
        }
      }
      i.C, i.C, i.C;
      class u extends i.C {
        constructor(
          e,
          {
            account: t,
            docsPath: n,
            chain: i,
            data: o,
            gas: c,
            gasPrice: u,
            maxFeePerGas: l,
            maxPriorityFeePerGas: d,
            nonce: h,
            to: p,
            value: f,
          }
        ) {
          super(e.shortMessage, {
            cause: e,
            docsPath: n,
            metaMessages: [
              ...(e.metaMessages ? [...e.metaMessages, " "] : []),
              "Request Arguments:",
              a({
                chain: i && `${i?.name} (id: ${i?.id})`,
                from: t?.address,
                to: p,
                value:
                  void 0 !== f &&
                  `${(0, r.c)(f)} ${i?.nativeCurrency?.symbol || "ETH"}`,
                data: o,
                gas: c,
                gasPrice: void 0 !== u && `${(0, s.Q)(u)} gwei`,
                maxFeePerGas: void 0 !== l && `${(0, s.Q)(l)} gwei`,
                maxPriorityFeePerGas: void 0 !== d && `${(0, s.Q)(d)} gwei`,
                nonce: h,
              }),
            ].filter(Boolean),
            name: "TransactionExecutionError",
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
      class l extends i.C {
        constructor({
          blockHash: e,
          blockNumber: t,
          blockTag: n,
          hash: r,
          index: s,
        }) {
          let i = "Transaction";
          n &&
            void 0 !== s &&
            (i = `Transaction at block time "${n}" at index "${s}"`),
            e &&
              void 0 !== s &&
              (i = `Transaction at block hash "${e}" at index "${s}"`),
            t &&
              void 0 !== s &&
              (i = `Transaction at block number "${t}" at index "${s}"`),
            r && (i = `Transaction with hash "${r}"`),
            super(`${i} could not be found.`, {
              name: "TransactionNotFoundError",
            });
        }
      }
      class d extends i.C {
        constructor({ hash: e }) {
          super(
            `Transaction receipt with hash "${e}" could not be found. The Transaction may not be processed on a block yet.`,
            { name: "TransactionReceiptNotFoundError" }
          );
        }
      }
      class h extends i.C {
        constructor({ hash: e }) {
          super(
            `Timed out while waiting for transaction with hash "${e}" to be confirmed.`,
            { name: "WaitForTransactionReceiptTimeoutError" }
          );
        }
      }
    },
    75887: (e, t, n) => {
      n.d(t, { R: () => h });
      var r = n(5041),
        s = n(77752),
        i = n(90113);
      async function a(e, t) {
        let { addEthereumChainParameter: n, chainId: r } = t,
          a = e.state.connections.get(t.connector?.uid ?? e.state.current);
        if (a) {
          let e = a.connector;
          if (!e.switchChain) throw new i.V({ connector: e });
          return await e.switchChain({
            addEthereumChainParameter: n,
            chainId: r,
          });
        }
        let o = e.chains.find((e) => e.id === r);
        if (!o) throw new s.nk();
        return e.setState((e) => ({ ...e, chainId: r })), o;
      }
      var o = n(34250);
      let c = [];
      function u(e) {
        let t = e.chains;
        return (0, o.b)(c, t) ? c : ((c = t), t);
      }
      var l = n(12115),
        d = n(53031);
      function h() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: t } = e,
          n = (0, d.U)(e),
          s = { mutationFn: (e) => a(n, e), mutationKey: ["switchChain"] },
          { mutate: i, mutateAsync: o, ...c } = (0, r.n)({ ...t, ...s });
        return {
          ...c,
          chains: (function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = (0, d.U)(e);
            return (0, l.useSyncExternalStore)(
              (e) =>
                (function (e, t) {
                  let { onChange: n } = t;
                  return e._internal.chains.subscribe((e, t) => {
                    n(e, t);
                  });
                })(t, { onChange: e }),
              () => u(t),
              () => u(t)
            );
          })({ config: n }),
          switchChain: i,
          switchChainAsync: o,
        };
      }
    },
    76149: (e, t, n) => {
      n.d(t, { e: () => u });
      var r = n(5041),
        s = n(77752);
      async function i(e, t) {
        let n;
        if (
          (n =
            "function" == typeof t.connector
              ? e._internal.connectors.setup(t.connector)
              : t.connector).uid === e.state.current
        )
          throw new s.nM();
        try {
          e.setState((e) => ({ ...e, status: "connecting" })),
            n.emitter.emit("message", { type: "connecting" });
          let { connector: r, ...s } = t,
            i = await n.connect(s),
            a = i.accounts;
          return (
            n.emitter.off("connect", e._internal.events.connect),
            n.emitter.on("change", e._internal.events.change),
            n.emitter.on("disconnect", e._internal.events.disconnect),
            await e.storage?.setItem("recentConnectorId", n.id),
            e.setState((e) => ({
              ...e,
              connections: new Map(e.connections).set(n.uid, {
                accounts: a,
                chainId: i.chainId,
                connector: n,
              }),
              current: n.uid,
              status: "connected",
            })),
            { accounts: a, chainId: i.chainId }
          );
        } catch (t) {
          throw (
            (e.setState((e) => ({
              ...e,
              status: e.current ? "connected" : "disconnected",
            })),
            t)
          );
        }
      }
      var a = n(12115),
        o = n(53031),
        c = n(29889);
      function u() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: t } = e,
          n = (0, o.U)(e),
          s = { mutationFn: (e) => i(n, e), mutationKey: ["connect"] },
          { mutate: u, mutateAsync: l, ...d } = (0, r.n)({ ...t, ...s });
        return (
          (0, a.useEffect)(
            () =>
              n.subscribe(
                (e) => {
                  let { status: t } = e;
                  return t;
                },
                (e, t) => {
                  "connected" === t && "disconnected" === e && d.reset();
                }
              ),
            [n, d.reset]
          ),
          {
            ...d,
            connect: u,
            connectAsync: l,
            connectors: (0, c.U)({ config: n }),
          }
        );
      }
    },
    76743: (e, t, n) => {
      n.d(t, { Bv: () => i });
      var r = n(67622);
      let s = {
        legacy: "0x0",
        eip2930: "0x1",
        eip1559: "0x2",
        eip4844: "0x3",
        eip7702: "0x4",
      };
      function i(e) {
        let t = {};
        return (
          void 0 !== e.authorizationList &&
            (t.authorizationList = e.authorizationList.map((e) => ({
              address: e.address,
              r: e.r ? (0, r.cK)(BigInt(e.r)) : e.r,
              s: e.s ? (0, r.cK)(BigInt(e.s)) : e.s,
              chainId: (0, r.cK)(e.chainId),
              nonce: (0, r.cK)(e.nonce),
              ...(void 0 !== e.yParity
                ? { yParity: (0, r.cK)(e.yParity) }
                : {}),
              ...(void 0 !== e.v && void 0 === e.yParity
                ? { v: (0, r.cK)(e.v) }
                : {}),
            }))),
          void 0 !== e.accessList && (t.accessList = e.accessList),
          void 0 !== e.blobVersionedHashes &&
            (t.blobVersionedHashes = e.blobVersionedHashes),
          void 0 !== e.blobs &&
            ("string" != typeof e.blobs[0]
              ? (t.blobs = e.blobs.map((e) => (0, r.My)(e)))
              : (t.blobs = e.blobs)),
          void 0 !== e.data && (t.data = e.data),
          void 0 !== e.from && (t.from = e.from),
          void 0 !== e.gas && (t.gas = (0, r.cK)(e.gas)),
          void 0 !== e.gasPrice && (t.gasPrice = (0, r.cK)(e.gasPrice)),
          void 0 !== e.maxFeePerBlobGas &&
            (t.maxFeePerBlobGas = (0, r.cK)(e.maxFeePerBlobGas)),
          void 0 !== e.maxFeePerGas &&
            (t.maxFeePerGas = (0, r.cK)(e.maxFeePerGas)),
          void 0 !== e.maxPriorityFeePerGas &&
            (t.maxPriorityFeePerGas = (0, r.cK)(e.maxPriorityFeePerGas)),
          void 0 !== e.nonce && (t.nonce = (0, r.cK)(e.nonce)),
          void 0 !== e.to && (t.to = e.to),
          void 0 !== e.type && (t.type = s[e.type]),
          void 0 !== e.value && (t.value = (0, r.cK)(e.value)),
          t
        );
      }
    },
    77136: (e, t, n) => {
      n.d(t, { eL: () => r, pj: () => i, sz: () => s });
      let r = { gwei: 9, wei: 18 },
        s = { ether: -9, wei: 9 },
        i = { ether: -18, gwei: -9 };
    },
    79731: (e, t, n) => {
      function r(e) {
        return "string" == typeof e[0]
          ? s(e)
          : (function (e) {
              let t = 0;
              for (let n of e) t += n.length;
              let n = new Uint8Array(t),
                r = 0;
              for (let t of e) n.set(t, r), (r += t.length);
              return n;
            })(e);
      }
      function s(e) {
        return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
      }
      n.d(t, { aP: () => s, xW: () => r });
    },
    80698: (e, t, n) => {
      n.d(t, { k: () => d });
      var r = n(80844),
        s = n(81777);
      let i = (e) => (0, s.S)((0, r.ZJ)(e));
      var a = n(59126);
      let o = /^tuple(?<array>(\[(\d*)\])*)$/;
      function c(e) {
        let t = "",
          n = e.length;
        for (let r = 0; r < n; r++)
          (t += (function e(t) {
            let n = t.type;
            if (o.test(t.type) && "components" in t) {
              n = "(";
              let r = t.components.length;
              for (let s = 0; s < r; s++)
                (n += e(t.components[s])), s < r - 1 && (n += ", ");
              let s = (0, a.Yv)(o, t.type);
              return (n += `)${s?.array ?? ""}`), e({ ...t, type: n });
            }
            return ("indexed" in t && t.indexed && (n = `${n} indexed`), t.name)
              ? `${n} ${t.name}`
              : n;
          })(e[r])),
            r !== n - 1 && (t += ", ");
        return t;
      }
      var u = n(7441);
      let l = (e) =>
        (function (e) {
          let t = !0,
            n = "",
            r = 0,
            s = "",
            i = !1;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            if (
              (["(", ")", ","].includes(o) && (t = !0),
              "(" === o && r++,
              ")" === o && r--,
              t)
            ) {
              if (0 === r) {
                if (" " === o && ["event", "function", ""].includes(s)) s = "";
                else if (((s += o), ")" === o)) {
                  i = !0;
                  break;
                }
                continue;
              }
              if (" " === o) {
                "," !== e[a - 1] &&
                  "," !== n &&
                  ",(" !== n &&
                  ((n = ""), (t = !1));
                continue;
              }
              (s += o), (n += o);
            }
          }
          if (!i) throw new u.C("Unable to normalize signature.");
          return s;
        })(
          "string" == typeof e
            ? e
            : (function (e) {
                return "function" === e.type
                  ? `function ${e.name}(${c(e.inputs)})${
                      e.stateMutability && "nonpayable" !== e.stateMutability
                        ? ` ${e.stateMutability}`
                        : ""
                    }${e.outputs?.length ? ` returns (${c(e.outputs)})` : ""}`
                  : "event" === e.type
                  ? `event ${e.name}(${c(e.inputs)})`
                  : "error" === e.type
                  ? `error ${e.name}(${c(e.inputs)})`
                  : "constructor" === e.type
                  ? `constructor(${c(e.inputs)})${
                      "payable" === e.stateMutability ? " payable" : ""
                    }`
                  : "fallback" === e.type
                  ? `fallback() external${
                      "payable" === e.stateMutability ? " payable" : ""
                    }`
                  : "receive() external payable";
              })(e)
        );
      function d(e) {
        return i(l(e));
      }
    },
    85569: (e, t, n) => {
      n.d(t, { u: () => i });
      var r = n(62739);
      let s = new Map();
      function i({ fn: e, id: t, shouldSplitBatch: n, wait: i = 0, sort: a }) {
        let o = async () => {
            let t = l();
            c();
            let n = t.map(({ args: e }) => e);
            0 !== n.length &&
              e(n)
                .then((e) => {
                  a && Array.isArray(e) && e.sort(a);
                  for (let n = 0; n < t.length; n++) {
                    let { resolve: r } = t[n];
                    r?.([e[n], e]);
                  }
                })
                .catch((e) => {
                  for (let n = 0; n < t.length; n++) {
                    let { reject: r } = t[n];
                    r?.(e);
                  }
                });
          },
          c = () => s.delete(t),
          u = () => l().map(({ args: e }) => e),
          l = () => s.get(t) || [],
          d = (e) => s.set(t, [...l(), e]);
        return {
          flush: c,
          async schedule(e) {
            let { promise: t, resolve: s, reject: a } = (0, r.Y)();
            return (
              (n?.([...u(), e]) && o(), l().length > 0)
                ? d({ args: e, resolve: s, reject: a })
                : (d({ args: e, resolve: s, reject: a }), setTimeout(o, i)),
              t
            );
          },
        };
      }
    },
    90113: (e, t, n) => {
      n.d(t, { N: () => s, V: () => i });
      var r = n(95782);
      class s extends r.C {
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
      class i extends r.C {
        constructor({ connector: e }) {
          super(`"${e.name}" does not support programmatic chain switching.`),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "SwitchChainNotSupportedError",
            });
        }
      }
    },
    93727: (e, t, n) => {
      n.d(t, { A1: () => u, di: () => a });
      var r = n(58980),
        s = n(32840),
        i = n(87094);
      function a(e, t, n, { strict: r } = {}) {
        return (0, s.q)(e, { strict: !1 })
          ? (function (e, t, n, { strict: r } = {}) {
              o(e, t);
              let s = `0x${e
                .replace("0x", "")
                .slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
              return r && c(s, t, n), s;
            })(e, t, n, { strict: r })
          : u(e, t, n, { strict: r });
      }
      function o(e, t) {
        if ("number" == typeof t && t > 0 && t > (0, i.E)(e) - 1)
          throw new r.ii({ offset: t, position: "start", size: (0, i.E)(e) });
      }
      function c(e, t, n) {
        if (
          "number" == typeof t &&
          "number" == typeof n &&
          (0, i.E)(e) !== n - t
        )
          throw new r.ii({ offset: n, position: "end", size: (0, i.E)(e) });
      }
      function u(e, t, n, { strict: r } = {}) {
        o(e, t);
        let s = e.slice(t, n);
        return r && c(s, t, n), s;
      }
    },
    95418: (e, t, n) => {
      n.d(t, { h: () => f, k: () => m });
      var r = n(99702),
        s = n(36444),
        i = n(7441),
        a = n(94201),
        o = n(81757),
        c = n(79731),
        u = n(36984),
        l = n(87094),
        d = n(93727),
        h = n(67622);
      let p =
        /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
      function f(e, t) {
        if (e.length !== t.length)
          throw new r.YE({ expectedLength: e.length, givenLength: t.length });
        let n = y(
          (function ({ params: e, values: t }) {
            let n = [];
            for (let f = 0; f < e.length; f++)
              n.push(
                (function e({ param: t, value: n }) {
                  let f = m(t.type);
                  if (f) {
                    let [s, i] = f;
                    return (function (t, { length: n, param: s }) {
                      let i = null === n;
                      if (!Array.isArray(t)) throw new r.dm(t);
                      if (!i && t.length !== n)
                        throw new r.Nc({
                          expectedLength: n,
                          givenLength: t.length,
                          type: `${s.type}[${n}]`,
                        });
                      let a = !1,
                        o = [];
                      for (let n = 0; n < t.length; n++) {
                        let r = e({ param: s, value: t[n] });
                        r.dynamic && (a = !0), o.push(r);
                      }
                      if (i || a) {
                        let e = y(o);
                        if (i) {
                          let t = (0, h.cK)(o.length, { size: 32 });
                          return {
                            dynamic: !0,
                            encoded: o.length > 0 ? (0, c.xW)([t, e]) : t,
                          };
                        }
                        if (a) return { dynamic: !0, encoded: e };
                      }
                      return {
                        dynamic: !1,
                        encoded: (0, c.xW)(o.map(({ encoded: e }) => e)),
                      };
                    })(n, { length: s, param: { ...t, type: i } });
                  }
                  if ("tuple" === t.type)
                    return (function (t, { param: n }) {
                      let r = !1,
                        s = [];
                      for (let i = 0; i < n.components.length; i++) {
                        let a = n.components[i],
                          o = Array.isArray(t) ? i : a.name,
                          c = e({ param: a, value: t[o] });
                        s.push(c), c.dynamic && (r = !0);
                      }
                      return {
                        dynamic: r,
                        encoded: r
                          ? y(s)
                          : (0, c.xW)(s.map(({ encoded: e }) => e)),
                      };
                    })(n, { param: t });
                  if ("address" === t.type) {
                    var b = n;
                    if (!(0, o.P)(b)) throw new s.M({ address: b });
                    return { dynamic: !1, encoded: (0, u.db)(b.toLowerCase()) };
                  }
                  if ("bool" === t.type) {
                    var g = n;
                    if ("boolean" != typeof g)
                      throw new i.C(
                        `Invalid boolean value: "${g}" (type: ${typeof g}). Expected: \`true\` or \`false\`.`
                      );
                    return { dynamic: !1, encoded: (0, u.db)((0, h.$P)(g)) };
                  }
                  if (t.type.startsWith("uint") || t.type.startsWith("int")) {
                    let e = t.type.startsWith("int"),
                      [, , r = "256"] = p.exec(t.type) ?? [];
                    return (function (e, { signed: t, size: n = 256 }) {
                      if ("number" == typeof n) {
                        let r = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n,
                          s = t ? -r - 1n : 0n;
                        if (e > r || e < s)
                          throw new a.Ty({
                            max: r.toString(),
                            min: s.toString(),
                            signed: t,
                            size: n / 8,
                            value: e.toString(),
                          });
                      }
                      return {
                        dynamic: !1,
                        encoded: (0, h.cK)(e, { size: 32, signed: t }),
                      };
                    })(n, { signed: e, size: Number(r) });
                  }
                  if (t.type.startsWith("bytes"))
                    return (function (e, { param: t }) {
                      let [, n] = t.type.split("bytes"),
                        s = (0, l.E)(e);
                      if (!n) {
                        let t = e;
                        return (
                          s % 32 != 0 &&
                            (t = (0, u.db)(t, {
                              dir: "right",
                              size: 32 * Math.ceil((e.length - 2) / 2 / 32),
                            })),
                          {
                            dynamic: !0,
                            encoded: (0, c.xW)([
                              (0, u.db)((0, h.cK)(s, { size: 32 })),
                              t,
                            ]),
                          }
                        );
                      }
                      if (s !== Number.parseInt(n))
                        throw new r.gH({
                          expectedSize: Number.parseInt(n),
                          value: e,
                        });
                      return {
                        dynamic: !1,
                        encoded: (0, u.db)(e, { dir: "right" }),
                      };
                    })(n, { param: t });
                  if ("string" === t.type) {
                    var v = n;
                    let e = (0, h.i3)(v),
                      t = Math.ceil((0, l.E)(e) / 32),
                      r = [];
                    for (let n = 0; n < t; n++)
                      r.push(
                        (0, u.db)((0, d.di)(e, 32 * n, (n + 1) * 32), {
                          dir: "right",
                        })
                      );
                    return {
                      dynamic: !0,
                      encoded: (0, c.xW)([
                        (0, u.db)((0, h.cK)((0, l.E)(e), { size: 32 })),
                        ...r,
                      ]),
                    };
                  }
                  throw new r.nK(t.type, {
                    docsPath: "/docs/contract/encodeAbiParameters",
                  });
                })({ param: e[f], value: t[f] })
              );
            return n;
          })({ params: e, values: t })
        );
        return 0 === n.length ? "0x" : n;
      }
      function y(e) {
        let t = 0;
        for (let n = 0; n < e.length; n++) {
          let { dynamic: r, encoded: s } = e[n];
          r ? (t += 32) : (t += (0, l.E)(s));
        }
        let n = [],
          r = [],
          s = 0;
        for (let i = 0; i < e.length; i++) {
          let { dynamic: a, encoded: o } = e[i];
          a
            ? (n.push((0, h.cK)(t + s, { size: 32 })),
              r.push(o),
              (s += (0, l.E)(o)))
            : n.push(o);
        }
        return (0, c.xW)([...n, ...r]);
      }
      function m(e) {
        let t = e.match(/^(.*)\[(\d+)?\]$/);
        return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
      }
    },
    99702: (e, t, n) => {
      n.d(t, {
        EB: () => g,
        Iy: () => c,
        Iz: () => m,
        MR: () => b,
        Nc: () => l,
        O: () => u,
        Wq: () => y,
        YE: () => h,
        YF: () => o,
        YW: () => a,
        ZP: () => p,
        d_: () => P,
        dm: () => x,
        gH: () => d,
        j: () => $,
        nK: () => w,
        nM: () => v,
        yy: () => f,
      });
      var r = n(21159),
        s = n(87094),
        i = n(7441);
      class a extends i.C {
        constructor({ docsPath: e }) {
          super(
            "A constructor was not found on the ABI.\nMake sure you are using the correct ABI and that the constructor exists on it.",
            { docsPath: e, name: "AbiConstructorNotFoundError" }
          );
        }
      }
      class o extends i.C {
        constructor({ docsPath: e }) {
          super(
            "Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.\nMake sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists.",
            { docsPath: e, name: "AbiConstructorParamsNotFoundError" }
          );
        }
      }
      i.C;
      class c extends i.C {
        constructor({ data: e, params: t, size: n }) {
          super(`Data size of ${n} bytes is too small for given parameters.`, {
            metaMessages: [
              `Params: (${(0, r.A)(t, { includeName: !0 })})`,
              `Data:   ${e} (${n} bytes)`,
            ],
            name: "AbiDecodingDataSizeTooSmallError",
          }),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "params", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "size", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = e),
            (this.params = t),
            (this.size = n);
        }
      }
      class u extends i.C {
        constructor() {
          super('Cannot decode zero data ("0x") with ABI parameters.', {
            name: "AbiDecodingZeroDataError",
          });
        }
      }
      class l extends i.C {
        constructor({ expectedLength: e, givenLength: t, type: n }) {
          super(
            `ABI encoding array length mismatch for type ${n}.
Expected length: ${e}
Given length: ${t}`,
            { name: "AbiEncodingArrayLengthMismatchError" }
          );
        }
      }
      class d extends i.C {
        constructor({ expectedSize: e, value: t }) {
          super(
            `Size of bytes "${t}" (bytes${(0, s.E)(
              t
            )}) does not match expected size (bytes${e}).`,
            { name: "AbiEncodingBytesSizeMismatchError" }
          );
        }
      }
      class h extends i.C {
        constructor({ expectedLength: e, givenLength: t }) {
          super(
            `ABI encoding params/values length mismatch.
Expected length (params): ${e}
Given length (values): ${t}`,
            { name: "AbiEncodingLengthMismatchError" }
          );
        }
      }
      class p extends i.C {
        constructor(e, { docsPath: t }) {
          super(
            `Arguments (\`args\`) were provided to "${e}", but "${e}" on the ABI does not contain any parameters (\`inputs\`).
Cannot encode error result without knowing what the parameter types are.
Make sure you are using the correct ABI and that the inputs exist on it.`,
            { docsPath: t, name: "AbiErrorInputsNotFoundError" }
          );
        }
      }
      class f extends i.C {
        constructor(e, { docsPath: t } = {}) {
          super(
            `Error ${e ? `"${e}" ` : ""}not found on ABI.
Make sure you are using the correct ABI and that the error exists on it.`,
            { docsPath: t, name: "AbiErrorNotFoundError" }
          );
        }
      }
      class y extends i.C {
        constructor(e, { docsPath: t }) {
          super(
            `Encoded error signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the error exists on it.
You can look up the decoded signature here: https://openchain.xyz/signatures?query=${e}.`,
            { docsPath: t, name: "AbiErrorSignatureNotFoundError" }
          ),
            Object.defineProperty(this, "signature", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.signature = e);
        }
      }
      i.C, i.C, i.C;
      class m extends i.C {
        constructor(e, { docsPath: t } = {}) {
          super(
            `Function ${e ? `"${e}" ` : ""}not found on ABI.
Make sure you are using the correct ABI and that the function exists on it.`,
            { docsPath: t, name: "AbiFunctionNotFoundError" }
          );
        }
      }
      class b extends i.C {
        constructor(e, { docsPath: t }) {
          super(
            `Function "${e}" does not contain any \`outputs\` on ABI.
Cannot decode function result without knowing what the parameter types are.
Make sure you are using the correct ABI and that the function exists on it.`,
            { docsPath: t, name: "AbiFunctionOutputsNotFoundError" }
          );
        }
      }
      class g extends i.C {
        constructor(e, { docsPath: t }) {
          super(
            `Encoded function signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the function exists on it.
You can look up the signature here: https://openchain.xyz/signatures?query=${e}.`,
            { docsPath: t, name: "AbiFunctionSignatureNotFoundError" }
          );
        }
      }
      class v extends i.C {
        constructor(e, t) {
          super("Found ambiguous types in overloaded ABI items.", {
            metaMessages: [
              `\`${e.type}\` in \`${(0, r.B)(e.abiItem)}\`, and`,
              `\`${t.type}\` in \`${(0, r.B)(t.abiItem)}\``,
              "",
              "These types encode differently and cannot be distinguished at runtime.",
              "Remove one of the ambiguous items in the ABI.",
            ],
            name: "AbiItemAmbiguityError",
          });
        }
      }
      i.C, i.C, i.C;
      class w extends i.C {
        constructor(e, { docsPath: t }) {
          super(
            `Type "${e}" is not a valid encoding type.
Please provide a valid ABI type.`,
            { docsPath: t, name: "InvalidAbiEncodingType" }
          );
        }
      }
      class $ extends i.C {
        constructor(e, { docsPath: t }) {
          super(
            `Type "${e}" is not a valid decoding type.
Please provide a valid ABI type.`,
            { docsPath: t, name: "InvalidAbiDecodingType" }
          );
        }
      }
      class x extends i.C {
        constructor(e) {
          super(`Value "${e}" is not a valid array.`, {
            name: "InvalidArrayError",
          });
        }
      }
      class P extends i.C {
        constructor(e) {
          super(
            `"${e}" is not a valid definition type.
Valid types: "function", "event", "error"`,
            { name: "InvalidDefinitionTypeError" }
          );
        }
      }
      i.C;
    },
  },
]);
