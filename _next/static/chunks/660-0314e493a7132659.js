(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [660],
  {
    193: (e, t, r) => {
      "use strict";
      r.d(t, { dz: () => n, YW: () => d, dg: () => u, _v: () => x });
      var n,
        a,
        i = r(45849);
      let o = new (r(83928).Vy)("strings/5.8.0");
      function f(e, t, r, n, i) {
        if (e === a.BAD_PREFIX || e === a.UNEXPECTED_CONTINUE) {
          let e = 0;
          for (let n = t + 1; n < r.length && r[n] >> 6 == 2; n++) e++;
          return e;
        }
        return e === a.OVERRUN ? r.length - t - 1 : 0;
      }
      !(function (e) {
        (e.current = ""),
          (e.NFC = "NFC"),
          (e.NFD = "NFD"),
          (e.NFKC = "NFKC"),
          (e.NFKD = "NFKD");
      })(n || (n = {})),
        (function (e) {
          (e.UNEXPECTED_CONTINUE = "unexpected continuation byte"),
            (e.BAD_PREFIX = "bad codepoint prefix"),
            (e.OVERRUN = "string overrun"),
            (e.MISSING_CONTINUE = "missing continuation byte"),
            (e.OUT_OF_RANGE = "out of UTF-8 range"),
            (e.UTF16_SURROGATE = "UTF-16 surrogate"),
            (e.OVERLONG = "overlong representation");
        })(a || (a = {}));
      let c = Object.freeze({
        error: function (e, t, r, n, a) {
          return o.throwArgumentError(
            `invalid codepoint at offset ${t}; ${e}`,
            "bytes",
            r
          );
        },
        ignore: f,
        replace: function (e, t, r, n, i) {
          return e === a.OVERLONG
            ? (n.push(i), 0)
            : (n.push(65533), f(e, t, r, n, i));
        },
      });
      function s(e, t) {
        null == t && (t = c.error), (e = (0, i.k9)(e));
        let r = [],
          n = 0;
        for (; n < e.length; ) {
          let i = e[n++];
          if (i >> 7 == 0) {
            r.push(i);
            continue;
          }
          let o = null,
            f = null;
          if ((224 & i) == 192) (o = 1), (f = 127);
          else if ((240 & i) == 224) (o = 2), (f = 2047);
          else if ((248 & i) == 240) (o = 3), (f = 65535);
          else {
            (192 & i) == 128
              ? (n += t(a.UNEXPECTED_CONTINUE, n - 1, e, r))
              : (n += t(a.BAD_PREFIX, n - 1, e, r));
            continue;
          }
          if (n - 1 + o >= e.length) {
            n += t(a.OVERRUN, n - 1, e, r);
            continue;
          }
          let c = i & ((1 << (8 - o - 1)) - 1);
          for (let i = 0; i < o; i++) {
            let i = e[n];
            if ((192 & i) != 128) {
              (n += t(a.MISSING_CONTINUE, n, e, r)), (c = null);
              break;
            }
            (c = (c << 6) | (63 & i)), n++;
          }
          if (null !== c) {
            if (c > 1114111) {
              n += t(a.OUT_OF_RANGE, n - 1 - o, e, r, c);
              continue;
            }
            if (c >= 55296 && c <= 57343) {
              n += t(a.UTF16_SURROGATE, n - 1 - o, e, r, c);
              continue;
            }
            if (c <= f) {
              n += t(a.OVERLONG, n - 1 - o, e, r, c);
              continue;
            }
            r.push(c);
          }
        }
        return r;
      }
      function d(e, t = n.current) {
        t != n.current && (o.checkNormalize(), (e = e.normalize(t)));
        let r = [];
        for (let t = 0; t < e.length; t++) {
          let n = e.charCodeAt(t);
          if (n < 128) r.push(n);
          else if (n < 2048) r.push((n >> 6) | 192), r.push((63 & n) | 128);
          else if ((64512 & n) == 55296) {
            t++;
            let a = e.charCodeAt(t);
            if (t >= e.length || (64512 & a) != 56320)
              throw Error("invalid utf-8 string");
            let i = 65536 + ((1023 & n) << 10) + (1023 & a);
            r.push((i >> 18) | 240),
              r.push(((i >> 12) & 63) | 128),
              r.push(((i >> 6) & 63) | 128),
              r.push((63 & i) | 128);
          } else
            r.push((n >> 12) | 224),
              r.push(((n >> 6) & 63) | 128),
              r.push((63 & n) | 128);
        }
        return (0, i.k9)(r);
      }
      function x(e, t) {
        return s(e, t)
          .map((e) =>
            e <= 65535
              ? String.fromCharCode(e)
              : String.fromCharCode(
                  (((e -= 65536) >> 10) & 1023) + 55296,
                  (1023 & e) + 56320
                )
          )
          .join("");
      }
      function u(e, t = n.current) {
        return s(d(e, t));
      }
    },
    2742: function (e) {
      "use strict";
      !(function (t) {
        function r(e) {
          let t = new Uint32Array([
              0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b,
              0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
              0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7,
              0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 0x240ca1cc,
              0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152,
              0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
              0x6ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc,
              0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
              0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819,
              0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08,
              0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f,
              0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
              0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
            ]),
            r = 0x6a09e667,
            n = 0xbb67ae85,
            a = 0x3c6ef372,
            i = 0xa54ff53a,
            o = 0x510e527f,
            f = 0x9b05688c,
            c = 0x1f83d9ab,
            s = 0x5be0cd19,
            d = new Uint32Array(64);
          function x(e) {
            let x = 0,
              u = e.length;
            for (; u >= 64; ) {
              let l = r,
                h = n,
                b = a,
                p = i,
                g = o,
                m = f,
                y = c,
                v = s,
                w,
                E,
                S,
                A,
                _;
              for (E = 0; E < 16; E++)
                (S = x + 4 * E),
                  (d[E] =
                    ((255 & e[S]) << 24) |
                    ((255 & e[S + 1]) << 16) |
                    ((255 & e[S + 2]) << 8) |
                    (255 & e[S + 3]));
              for (E = 16; E < 64; E++)
                (A =
                  (((w = d[E - 2]) >>> 17) | (w << 15)) ^
                  ((w >>> 19) | (w << 13)) ^
                  (w >>> 10)),
                  (_ =
                    (((w = d[E - 15]) >>> 7) | (w << 25)) ^
                    ((w >>> 18) | (w << 14)) ^
                    (w >>> 3)),
                  (d[E] = (((A + d[E - 7]) | 0) + ((_ + d[E - 16]) | 0)) | 0);
              for (E = 0; E < 64; E++)
                (A =
                  ((((((g >>> 6) | (g << 26)) ^
                    ((g >>> 11) | (g << 21)) ^
                    ((g >>> 25) | (g << 7))) +
                    ((g & m) ^ (~g & y))) |
                    0) +
                    ((v + ((t[E] + d[E]) | 0)) | 0)) |
                  0),
                  (_ =
                    ((((l >>> 2) | (l << 30)) ^
                      ((l >>> 13) | (l << 19)) ^
                      ((l >>> 22) | (l << 10))) +
                      ((l & h) ^ (l & b) ^ (h & b))) |
                    0),
                  (v = y),
                  (y = m),
                  (m = g),
                  (g = (p + A) | 0),
                  (p = b),
                  (b = h),
                  (h = l),
                  (l = (A + _) | 0);
              (r = (r + l) | 0),
                (n = (n + h) | 0),
                (a = (a + b) | 0),
                (i = (i + p) | 0),
                (o = (o + g) | 0),
                (f = (f + m) | 0),
                (c = (c + y) | 0),
                (s = (s + v) | 0),
                (x += 64),
                (u -= 64);
            }
          }
          x(e);
          let u,
            l = e.length % 64,
            h = (e.length / 0x20000000) | 0,
            b = e.length << 3,
            p = l < 56 ? 56 : 120,
            g = e.slice(e.length - l, e.length);
          for (g.push(128), u = l + 1; u < p; u++) g.push(0);
          return (
            g.push((h >>> 24) & 255),
            g.push((h >>> 16) & 255),
            g.push((h >>> 8) & 255),
            g.push((h >>> 0) & 255),
            g.push((b >>> 24) & 255),
            g.push((b >>> 16) & 255),
            g.push((b >>> 8) & 255),
            g.push((b >>> 0) & 255),
            x(g),
            [
              (r >>> 24) & 255,
              (r >>> 16) & 255,
              (r >>> 8) & 255,
              (r >>> 0) & 255,
              (n >>> 24) & 255,
              (n >>> 16) & 255,
              (n >>> 8) & 255,
              (n >>> 0) & 255,
              (a >>> 24) & 255,
              (a >>> 16) & 255,
              (a >>> 8) & 255,
              (a >>> 0) & 255,
              (i >>> 24) & 255,
              (i >>> 16) & 255,
              (i >>> 8) & 255,
              (i >>> 0) & 255,
              (o >>> 24) & 255,
              (o >>> 16) & 255,
              (o >>> 8) & 255,
              (o >>> 0) & 255,
              (f >>> 24) & 255,
              (f >>> 16) & 255,
              (f >>> 8) & 255,
              (f >>> 0) & 255,
              (c >>> 24) & 255,
              (c >>> 16) & 255,
              (c >>> 8) & 255,
              (c >>> 0) & 255,
              (s >>> 24) & 255,
              (s >>> 16) & 255,
              (s >>> 8) & 255,
              (s >>> 0) & 255,
            ]
          );
        }
        function n(e, t, n) {
          let a;
          e = e.length <= 64 ? e : r(e);
          let i = 64 + t.length + 4,
            o = Array(i),
            f = Array(64),
            c = [];
          for (a = 0; a < 64; a++) o[a] = 54;
          for (a = 0; a < e.length; a++) o[a] ^= e[a];
          for (a = 0; a < t.length; a++) o[64 + a] = t[a];
          for (a = i - 4; a < i; a++) o[a] = 0;
          for (a = 0; a < 64; a++) f[a] = 92;
          for (a = 0; a < e.length; a++) f[a] ^= e[a];
          function s() {
            for (let e = i - 1; e >= i - 4; e--) {
              if ((o[e]++, o[e] <= 255)) return;
              o[e] = 0;
            }
          }
          for (; n >= 32; ) s(), (c = c.concat(r(f.concat(r(o))))), (n -= 32);
          return (
            n > 0 && (s(), (c = c.concat(r(f.concat(r(o))).slice(0, n)))), c
          );
        }
        function a(e, t, r, n, a) {
          let c;
          for (f(e, (2 * r - 1) * 16, a, 0, 16), c = 0; c < 2 * r; c++)
            o(e, 16 * c, a, 16),
              (function (e, t) {
                f(e, 0, t, 0, 16);
                for (let e = 8; e > 0; e -= 2)
                  (t[4] ^= i(t[0] + t[12], 7)),
                    (t[8] ^= i(t[4] + t[0], 9)),
                    (t[12] ^= i(t[8] + t[4], 13)),
                    (t[0] ^= i(t[12] + t[8], 18)),
                    (t[9] ^= i(t[5] + t[1], 7)),
                    (t[13] ^= i(t[9] + t[5], 9)),
                    (t[1] ^= i(t[13] + t[9], 13)),
                    (t[5] ^= i(t[1] + t[13], 18)),
                    (t[14] ^= i(t[10] + t[6], 7)),
                    (t[2] ^= i(t[14] + t[10], 9)),
                    (t[6] ^= i(t[2] + t[14], 13)),
                    (t[10] ^= i(t[6] + t[2], 18)),
                    (t[3] ^= i(t[15] + t[11], 7)),
                    (t[7] ^= i(t[3] + t[15], 9)),
                    (t[11] ^= i(t[7] + t[3], 13)),
                    (t[15] ^= i(t[11] + t[7], 18)),
                    (t[1] ^= i(t[0] + t[3], 7)),
                    (t[2] ^= i(t[1] + t[0], 9)),
                    (t[3] ^= i(t[2] + t[1], 13)),
                    (t[0] ^= i(t[3] + t[2], 18)),
                    (t[6] ^= i(t[5] + t[4], 7)),
                    (t[7] ^= i(t[6] + t[5], 9)),
                    (t[4] ^= i(t[7] + t[6], 13)),
                    (t[5] ^= i(t[4] + t[7], 18)),
                    (t[11] ^= i(t[10] + t[9], 7)),
                    (t[8] ^= i(t[11] + t[10], 9)),
                    (t[9] ^= i(t[8] + t[11], 13)),
                    (t[10] ^= i(t[9] + t[8], 18)),
                    (t[12] ^= i(t[15] + t[14], 7)),
                    (t[13] ^= i(t[12] + t[15], 9)),
                    (t[14] ^= i(t[13] + t[12], 13)),
                    (t[15] ^= i(t[14] + t[13], 18));
                for (let r = 0; r < 16; ++r) e[r] += t[r];
              })(a, n),
              f(a, 0, e, t + 16 * c, 16);
          for (c = 0; c < r; c++) f(e, t + 2 * c * 16, e, 16 * c, 16);
          for (c = 0; c < r; c++)
            f(e, t + (2 * c + 1) * 16, e, (c + r) * 16, 16);
        }
        function i(e, t) {
          return (e << t) | (e >>> (32 - t));
        }
        function o(e, t, r, n) {
          for (let a = 0; a < n; a++) r[a] ^= e[t + a];
        }
        function f(e, t, r, n, a) {
          for (; a--; ) r[n++] = e[t++];
        }
        function c(e) {
          if (!e || "number" != typeof e.length) return !1;
          for (let t = 0; t < e.length; t++) {
            let r = e[t];
            if ("number" != typeof r || r % 1 || r < 0 || r >= 256) return !1;
          }
          return !0;
        }
        function s(e, t) {
          if ("number" != typeof e || e % 1) throw Error("invalid " + t);
          return e;
        }
        function d(e, t, r, i, d, x, u) {
          let l;
          if (
            ((r = s(r, "N")),
            (i = s(i, "r")),
            (d = s(d, "p")),
            (x = s(x, "dkLen")),
            0 === r || (r & (r - 1)) != 0)
          )
            throw Error("N must be power of 2");
          if (r > 0x7fffffff / 128 / i) throw Error("N too large");
          if (i > 0x7fffffff / 128 / d) throw Error("r too large");
          if (!c(e)) throw Error("password must be an array or buffer");
          if (((e = Array.prototype.slice.call(e)), !c(t)))
            throw Error("salt must be an array or buffer");
          t = Array.prototype.slice.call(t);
          let h = n(e, t, 128 * d * i),
            b = new Uint32Array(32 * d * i);
          for (let e = 0; e < b.length; e++) {
            let t = 4 * e;
            b[e] =
              ((255 & h[t + 3]) << 24) |
              ((255 & h[t + 2]) << 16) |
              ((255 & h[t + 1]) << 8) |
              (255 & h[t + 0]);
          }
          let p = new Uint32Array(64 * i),
            g = new Uint32Array(32 * i * r),
            m = 32 * i,
            y = new Uint32Array(16),
            v = new Uint32Array(16),
            w = d * r * 2,
            E = 0,
            S = null,
            A = !1,
            _ = 0,
            P = 0,
            R,
            C = u ? parseInt(1e3 / i) : 0xffffffff,
            k = "undefined" != typeof setImmediate ? setImmediate : setTimeout,
            N = function () {
              let t;
              if (A) return u(Error("cancelled"), E / w);
              switch (_) {
                case 0:
                  f(b, (l = 32 * P * i), p, 0, m), (_ = 1), (R = 0);
                case 1:
                  (t = r - R) > C && (t = C);
                  for (let e = 0; e < t; e++)
                    f(p, 0, g, (R + e) * m, m), a(p, m, i, y, v);
                  if (((R += t), (E += t), u)) {
                    let e = parseInt((1e3 * E) / w);
                    if (e !== S) {
                      if ((A = u(null, E / w))) break;
                      S = e;
                    }
                  }
                  if (R < r) break;
                  (R = 0), (_ = 2);
                case 2:
                  (t = r - R) > C && (t = C);
                  for (let e = 0; e < t; e++)
                    o(g, (p[(2 * i - 1) * 16] & (r - 1)) * m, p, m),
                      a(p, m, i, y, v);
                  if (((R += t), (E += t), u)) {
                    let e = parseInt((1e3 * E) / w);
                    if (e !== S) {
                      if ((A = u(null, E / w))) break;
                      S = e;
                    }
                  }
                  if (R < r) break;
                  if ((f(p, 0, b, l, m), ++P < d)) {
                    _ = 0;
                    break;
                  }
                  h = [];
                  for (let e = 0; e < b.length; e++)
                    h.push((0 | b[e]) & 255),
                      h.push((b[e] >> 8) & 255),
                      h.push((b[e] >> 16) & 255),
                      h.push((b[e] >> 24) & 255);
                  let c = n(e, h, x);
                  return u && u(null, 1, c), c;
              }
              u && k(N);
            };
          if (!u)
            for (;;) {
              let e = N();
              if (void 0 != e) return e;
            }
          N();
        }
        e.exports = {
          scrypt: function (e, t, r, n, a, i, o) {
            return new Promise(function (f, c) {
              let s = 0;
              o && o(0),
                d(e, t, r, n, a, i, function (e, t, r) {
                  if (e) c(e);
                  else if (r) o && 1 !== s && o(1), f(new Uint8Array(r));
                  else if (o && t !== s) return (s = t), o(t);
                });
            });
          },
          syncScrypt: function (e, t, r, n, a, i) {
            return new Uint8Array(d(e, t, r, n, a, i));
          },
        };
      })(0);
    },
    2953: (e, t, r) => {
      (t.utils = r(42539)),
        (t.common = r(68711)),
        (t.sha = r(90340)),
        (t.ripemd = r(98625)),
        (t.hmac = r(71861)),
        (t.sha1 = t.sha.sha1),
        (t.sha256 = t.sha.sha256),
        (t.sha224 = t.sha.sha224),
        (t.sha384 = t.sha.sha384),
        (t.sha512 = t.sha.sha512),
        (t.ripemd160 = t.ripemd.ripemd160);
    },
    6861: (e, t, r) => {
      "use strict";
      r.d(t, { hR: () => V, uN: () => G, jL: () => K });
      var n = r(92437),
        a = r.n(n),
        i = r(2953),
        o = r.n(i);
      function f(e, t, r) {
        return (
          e(
            (r = {
              path: t,
              exports: {},
              require: function (e, t) {
                throw (
                  (null == t && r.path,
                  Error(
                    "Dynamic requires are not currently supported by @rollup/plugin-commonjs"
                  ))
                );
              },
            }),
            r.exports
          ),
          r.exports
        );
      }
      "undefined" != typeof globalThis ||
        ("undefined" != typeof window
          ? window
          : void 0 !== r.g
          ? r.g
          : "undefined" != typeof self && self);
      var c = s;
      function s(e, t) {
        if (!e) throw Error(t || "Assertion failed");
      }
      s.equal = function (e, t, r) {
        if (e != t) throw Error(r || "Assertion failed: " + e + " != " + t);
      };
      var d = f(function (e, t) {
          function r(e) {
            return 1 === e.length ? "0" + e : e;
          }
          function n(e) {
            for (var t = "", n = 0; n < e.length; n++)
              t += r(e[n].toString(16));
            return t;
          }
          (t.toArray = function (e, t) {
            if (Array.isArray(e)) return e.slice();
            if (!e) return [];
            var r = [];
            if ("string" != typeof e) {
              for (var n = 0; n < e.length; n++) r[n] = 0 | e[n];
              return r;
            }
            if ("hex" === t) {
              (e = e.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0 &&
                (e = "0" + e);
              for (var n = 0; n < e.length; n += 2)
                r.push(parseInt(e[n] + e[n + 1], 16));
            } else
              for (var n = 0; n < e.length; n++) {
                var a = e.charCodeAt(n),
                  i = a >> 8,
                  o = 255 & a;
                i ? r.push(i, o) : r.push(o);
              }
            return r;
          }),
            (t.zero2 = r),
            (t.toHex = n),
            (t.encode = function (e, t) {
              return "hex" === t ? n(e) : e;
            });
        }),
        x = f(function (e, t) {
          (t.assert = c),
            (t.toArray = d.toArray),
            (t.zero2 = d.zero2),
            (t.toHex = d.toHex),
            (t.encode = d.encode),
            (t.getNAF = function (e, t, r) {
              var n = Array(Math.max(e.bitLength(), r) + 1);
              for (o = 0; o < n.length; o += 1) n[o] = 0;
              var a = 1 << (t + 1),
                i = e.clone();
              for (o = 0; o < n.length; o++) {
                var o,
                  f,
                  c = i.andln(a - 1);
                i.isOdd()
                  ? ((f = c > (a >> 1) - 1 ? (a >> 1) - c : c), i.isubn(f))
                  : (f = 0),
                  (n[o] = f),
                  i.iushrn(1);
              }
              return n;
            }),
            (t.getJSF = function (e, t) {
              var r = [[], []];
              (e = e.clone()), (t = t.clone());
              for (var n = 0, a = 0; e.cmpn(-n) > 0 || t.cmpn(-a) > 0; ) {
                var i,
                  o,
                  f,
                  c = (e.andln(3) + n) & 3,
                  s = (t.andln(3) + a) & 3;
                3 === c && (c = -1),
                  3 === s && (s = -1),
                  (o =
                    (1 & c) == 0
                      ? 0
                      : (3 == (i = (e.andln(7) + n) & 7) || 5 === i) && 2 === s
                      ? -c
                      : c),
                  r[0].push(o),
                  (f =
                    (1 & s) == 0
                      ? 0
                      : (3 == (i = (t.andln(7) + a) & 7) || 5 === i) && 2 === c
                      ? -s
                      : s),
                  r[1].push(f),
                  2 * n === o + 1 && (n = 1 - n),
                  2 * a === f + 1 && (a = 1 - a),
                  e.iushrn(1),
                  t.iushrn(1);
              }
              return r;
            }),
            (t.cachedProperty = function (e, t, r) {
              var n = "_" + t;
              e.prototype[t] = function () {
                return void 0 !== this[n] ? this[n] : (this[n] = r.call(this));
              };
            }),
            (t.parseBytes = function (e) {
              return "string" == typeof e ? t.toArray(e, "hex") : e;
            }),
            (t.intFromLE = function (e) {
              return new (a())(e, "hex", "le");
            });
        }),
        u = x.getNAF,
        l = x.getJSF,
        h = x.assert;
      function b(e, t) {
        (this.type = e),
          (this.p = new (a())(t.p, 16)),
          (this.red = t.prime ? a().red(t.prime) : a().mont(this.p)),
          (this.zero = new (a())(0).toRed(this.red)),
          (this.one = new (a())(1).toRed(this.red)),
          (this.two = new (a())(2).toRed(this.red)),
          (this.n = t.n && new (a())(t.n, 16)),
          (this.g = t.g && this.pointFromJSON(t.g, t.gRed)),
          (this._wnafT1 = [, , , ,]),
          (this._wnafT2 = [, , , ,]),
          (this._wnafT3 = [, , , ,]),
          (this._wnafT4 = [, , , ,]),
          (this._bitLength = this.n ? this.n.bitLength() : 0);
        var r = this.n && this.p.div(this.n);
        !r || r.cmpn(100) > 0
          ? (this.redN = null)
          : ((this._maxwellTrick = !0), (this.redN = this.n.toRed(this.red)));
      }
      function p(e, t) {
        (this.curve = e), (this.type = t), (this.precomputed = null);
      }
      (b.prototype.point = function () {
        throw Error("Not implemented");
      }),
        (b.prototype.validate = function () {
          throw Error("Not implemented");
        }),
        (b.prototype._fixedNafMul = function (e, t) {
          h(e.precomputed);
          var r,
            n,
            a = e._getDoubles(),
            i = u(t, 1, this._bitLength),
            o = (1 << (a.step + 1)) - (a.step % 2 == 0 ? 2 : 1);
          o /= 3;
          var f = [];
          for (r = 0; r < i.length; r += a.step) {
            n = 0;
            for (var c = r + a.step - 1; c >= r; c--) n = (n << 1) + i[c];
            f.push(n);
          }
          for (
            var s = this.jpoint(null, null, null),
              d = this.jpoint(null, null, null),
              x = o;
            x > 0;
            x--
          ) {
            for (r = 0; r < f.length; r++)
              (n = f[r]) === x
                ? (d = d.mixedAdd(a.points[r]))
                : n === -x && (d = d.mixedAdd(a.points[r].neg()));
            s = s.add(d);
          }
          return s.toP();
        }),
        (b.prototype._wnafMul = function (e, t) {
          var r = 4,
            n = e._getNAFPoints(r);
          r = n.wnd;
          for (
            var a = n.points,
              i = u(t, r, this._bitLength),
              o = this.jpoint(null, null, null),
              f = i.length - 1;
            f >= 0;
            f--
          ) {
            for (var c = 0; f >= 0 && 0 === i[f]; f--) c++;
            if ((f >= 0 && c++, (o = o.dblp(c)), f < 0)) break;
            var s = i[f];
            h(0 !== s),
              (o =
                "affine" === e.type
                  ? s > 0
                    ? o.mixedAdd(a[(s - 1) >> 1])
                    : o.mixedAdd(a[(-s - 1) >> 1].neg())
                  : s > 0
                  ? o.add(a[(s - 1) >> 1])
                  : o.add(a[(-s - 1) >> 1].neg()));
          }
          return "affine" === e.type ? o.toP() : o;
        }),
        (b.prototype._wnafMulAdd = function (e, t, r, n, a) {
          var i,
            o,
            f,
            c = this._wnafT1,
            s = this._wnafT2,
            d = this._wnafT3,
            x = 0;
          for (i = 0; i < n; i++) {
            var h = (f = t[i])._getNAFPoints(e);
            (c[i] = h.wnd), (s[i] = h.points);
          }
          for (i = n - 1; i >= 1; i -= 2) {
            var b = i - 1,
              p = i;
            if (1 !== c[b] || 1 !== c[p]) {
              (d[b] = u(r[b], c[b], this._bitLength)),
                (d[p] = u(r[p], c[p], this._bitLength)),
                (x = Math.max(d[b].length, x)),
                (x = Math.max(d[p].length, x));
              continue;
            }
            var g = [t[b], null, null, t[p]];
            0 === t[b].y.cmp(t[p].y)
              ? ((g[1] = t[b].add(t[p])),
                (g[2] = t[b].toJ().mixedAdd(t[p].neg())))
              : 0 === t[b].y.cmp(t[p].y.redNeg())
              ? ((g[1] = t[b].toJ().mixedAdd(t[p])),
                (g[2] = t[b].add(t[p].neg())))
              : ((g[1] = t[b].toJ().mixedAdd(t[p])),
                (g[2] = t[b].toJ().mixedAdd(t[p].neg())));
            var m = [-3, -1, -5, -7, 0, 7, 5, 1, 3],
              y = l(r[b], r[p]);
            for (
              o = 0,
                x = Math.max(y[0].length, x),
                d[b] = Array(x),
                d[p] = Array(x);
              o < x;
              o++
            ) {
              var v = 0 | y[0][o],
                w = 0 | y[1][o];
              (d[b][o] = m[(v + 1) * 3 + (w + 1)]), (d[p][o] = 0), (s[b] = g);
            }
          }
          var E = this.jpoint(null, null, null),
            S = this._wnafT4;
          for (i = x; i >= 0; i--) {
            for (var A = 0; i >= 0; ) {
              var _ = !0;
              for (o = 0; o < n; o++)
                (S[o] = 0 | d[o][i]), 0 !== S[o] && (_ = !1);
              if (!_) break;
              A++, i--;
            }
            if ((i >= 0 && A++, (E = E.dblp(A)), i < 0)) break;
            for (o = 0; o < n; o++) {
              var P = S[o];
              0 !== P &&
                (P > 0
                  ? (f = s[o][(P - 1) >> 1])
                  : P < 0 && (f = s[o][(-P - 1) >> 1].neg()),
                (E = "affine" === f.type ? E.mixedAdd(f) : E.add(f)));
            }
          }
          for (i = 0; i < n; i++) s[i] = null;
          return a ? E : E.toP();
        }),
        (b.BasePoint = p),
        (p.prototype.eq = function () {
          throw Error("Not implemented");
        }),
        (p.prototype.validate = function () {
          return this.curve.validate(this);
        }),
        (b.prototype.decodePoint = function (e, t) {
          e = x.toArray(e, t);
          var r = this.p.byteLength();
          if ((4 === e[0] || 6 === e[0] || 7 === e[0]) && e.length - 1 == 2 * r)
            return (
              6 === e[0]
                ? h(e[e.length - 1] % 2 == 0)
                : 7 === e[0] && h(e[e.length - 1] % 2 == 1),
              this.point(e.slice(1, 1 + r), e.slice(1 + r, 1 + 2 * r))
            );
          if ((2 === e[0] || 3 === e[0]) && e.length - 1 === r)
            return this.pointFromX(e.slice(1, 1 + r), 3 === e[0]);
          throw Error("Unknown point format");
        }),
        (p.prototype.encodeCompressed = function (e) {
          return this.encode(e, !0);
        }),
        (p.prototype._encode = function (e) {
          var t = this.curve.p.byteLength(),
            r = this.getX().toArray("be", t);
          return e
            ? [this.getY().isEven() ? 2 : 3].concat(r)
            : [4].concat(r, this.getY().toArray("be", t));
        }),
        (p.prototype.encode = function (e, t) {
          return x.encode(this._encode(t), e);
        }),
        (p.prototype.precompute = function (e) {
          if (this.precomputed) return this;
          var t = { doubles: null, naf: null, beta: null };
          return (
            (t.naf = this._getNAFPoints(8)),
            (t.doubles = this._getDoubles(4, e)),
            (t.beta = this._getBeta()),
            (this.precomputed = t),
            this
          );
        }),
        (p.prototype._hasDoubles = function (e) {
          if (!this.precomputed) return !1;
          var t = this.precomputed.doubles;
          return (
            !!t && t.points.length >= Math.ceil((e.bitLength() + 1) / t.step)
          );
        }),
        (p.prototype._getDoubles = function (e, t) {
          if (this.precomputed && this.precomputed.doubles)
            return this.precomputed.doubles;
          for (var r = [this], n = this, a = 0; a < t; a += e) {
            for (var i = 0; i < e; i++) n = n.dbl();
            r.push(n);
          }
          return { step: e, points: r };
        }),
        (p.prototype._getNAFPoints = function (e) {
          if (this.precomputed && this.precomputed.naf)
            return this.precomputed.naf;
          for (
            var t = [this],
              r = (1 << e) - 1,
              n = 1 === r ? null : this.dbl(),
              a = 1;
            a < r;
            a++
          )
            t[a] = t[a - 1].add(n);
          return { wnd: e, points: t };
        }),
        (p.prototype._getBeta = function () {
          return null;
        }),
        (p.prototype.dblp = function (e) {
          for (var t = this, r = 0; r < e; r++) t = t.dbl();
          return t;
        });
      var g = f(function (e) {
          "function" == typeof Object.create
            ? (e.exports = function (e, t) {
                t &&
                  ((e.super_ = t),
                  (e.prototype = Object.create(t.prototype, {
                    constructor: {
                      value: e,
                      enumerable: !1,
                      writable: !0,
                      configurable: !0,
                    },
                  })));
              })
            : (e.exports = function (e, t) {
                if (t) {
                  e.super_ = t;
                  var r = function () {};
                  (r.prototype = t.prototype),
                    (e.prototype = new r()),
                    (e.prototype.constructor = e);
                }
              });
        }),
        m = x.assert;
      function y(e) {
        b.call(this, "short", e),
          (this.a = new (a())(e.a, 16).toRed(this.red)),
          (this.b = new (a())(e.b, 16).toRed(this.red)),
          (this.tinv = this.two.redInvm()),
          (this.zeroA = 0 === this.a.fromRed().cmpn(0)),
          (this.threeA = 0 === this.a.fromRed().sub(this.p).cmpn(-3)),
          (this.endo = this._getEndomorphism(e)),
          (this._endoWnafT1 = [, , , ,]),
          (this._endoWnafT2 = [, , , ,]);
      }
      function v(e, t, r, n) {
        b.BasePoint.call(this, e, "affine"),
          null === t && null === r
            ? ((this.x = null), (this.y = null), (this.inf = !0))
            : ((this.x = new (a())(t, 16)),
              (this.y = new (a())(r, 16)),
              n &&
                (this.x.forceRed(this.curve.red),
                this.y.forceRed(this.curve.red)),
              this.x.red || (this.x = this.x.toRed(this.curve.red)),
              this.y.red || (this.y = this.y.toRed(this.curve.red)),
              (this.inf = !1));
      }
      function w(e, t, r, n) {
        b.BasePoint.call(this, e, "jacobian"),
          null === t && null === r && null === n
            ? ((this.x = this.curve.one),
              (this.y = this.curve.one),
              (this.z = new (a())(0)))
            : ((this.x = new (a())(t, 16)),
              (this.y = new (a())(r, 16)),
              (this.z = new (a())(n, 16))),
          this.x.red || (this.x = this.x.toRed(this.curve.red)),
          this.y.red || (this.y = this.y.toRed(this.curve.red)),
          this.z.red || (this.z = this.z.toRed(this.curve.red)),
          (this.zOne = this.z === this.curve.one);
      }
      g(y, b),
        (y.prototype._getEndomorphism = function (e) {
          if (this.zeroA && this.g && this.n && 1 === this.p.modn(3)) {
            if (e.beta) t = new (a())(e.beta, 16).toRed(this.red);
            else {
              var t,
                r,
                n,
                i = this._getEndoRoots(this.p);
              t = (t = 0 > i[0].cmp(i[1]) ? i[0] : i[1]).toRed(this.red);
            }
            if (e.lambda) r = new (a())(e.lambda, 16);
            else {
              var o = this._getEndoRoots(this.n);
              0 === this.g.mul(o[0]).x.cmp(this.g.x.redMul(t))
                ? (r = o[0])
                : ((r = o[1]),
                  m(0 === this.g.mul(r).x.cmp(this.g.x.redMul(t))));
            }
            return (
              (n = e.basis
                ? e.basis.map(function (e) {
                    return { a: new (a())(e.a, 16), b: new (a())(e.b, 16) };
                  })
                : this._getEndoBasis(r)),
              { beta: t, lambda: r, basis: n }
            );
          }
        }),
        (y.prototype._getEndoRoots = function (e) {
          var t = e === this.p ? this.red : a().mont(e),
            r = new (a())(2).toRed(t).redInvm(),
            n = r.redNeg(),
            i = new (a())(3).toRed(t).redNeg().redSqrt().redMul(r);
          return [n.redAdd(i).fromRed(), n.redSub(i).fromRed()];
        }),
        (y.prototype._getEndoBasis = function (e) {
          for (
            var t,
              r,
              n,
              i,
              o,
              f,
              c,
              s,
              d,
              x = this.n.ushrn(Math.floor(this.n.bitLength() / 2)),
              u = e,
              l = this.n.clone(),
              h = new (a())(1),
              b = new (a())(0),
              p = new (a())(0),
              g = new (a())(1),
              m = 0;
            0 !== u.cmpn(0);

          ) {
            var y = l.div(u);
            (s = l.sub(y.mul(u))), (d = p.sub(y.mul(h)));
            var v = g.sub(y.mul(b));
            if (!n && 0 > s.cmp(x))
              (t = c.neg()), (r = h), (n = s.neg()), (i = d);
            else if (n && 2 == ++m) break;
            (c = s), (l = u), (u = s), (p = h), (h = d), (g = b), (b = v);
          }
          (o = s.neg()), (f = d);
          var w = n.sqr().add(i.sqr());
          return (
            o.sqr().add(f.sqr()).cmp(w) >= 0 && ((o = t), (f = r)),
            n.negative && ((n = n.neg()), (i = i.neg())),
            o.negative && ((o = o.neg()), (f = f.neg())),
            [
              { a: n, b: i },
              { a: o, b: f },
            ]
          );
        }),
        (y.prototype._endoSplit = function (e) {
          var t = this.endo.basis,
            r = t[0],
            n = t[1],
            a = n.b.mul(e).divRound(this.n),
            i = r.b.neg().mul(e).divRound(this.n),
            o = a.mul(r.a),
            f = i.mul(n.a),
            c = a.mul(r.b),
            s = i.mul(n.b);
          return { k1: e.sub(o).sub(f), k2: c.add(s).neg() };
        }),
        (y.prototype.pointFromX = function (e, t) {
          (e = new (a())(e, 16)).red || (e = e.toRed(this.red));
          var r = e
              .redSqr()
              .redMul(e)
              .redIAdd(e.redMul(this.a))
              .redIAdd(this.b),
            n = r.redSqrt();
          if (0 !== n.redSqr().redSub(r).cmp(this.zero))
            throw Error("invalid point");
          var i = n.fromRed().isOdd();
          return ((t && !i) || (!t && i)) && (n = n.redNeg()), this.point(e, n);
        }),
        (y.prototype.validate = function (e) {
          if (e.inf) return !0;
          var t = e.x,
            r = e.y,
            n = this.a.redMul(t),
            a = t.redSqr().redMul(t).redIAdd(n).redIAdd(this.b);
          return 0 === r.redSqr().redISub(a).cmpn(0);
        }),
        (y.prototype._endoWnafMulAdd = function (e, t, r) {
          for (
            var n = this._endoWnafT1, a = this._endoWnafT2, i = 0;
            i < e.length;
            i++
          ) {
            var o = this._endoSplit(t[i]),
              f = e[i],
              c = f._getBeta();
            o.k1.negative && (o.k1.ineg(), (f = f.neg(!0))),
              o.k2.negative && (o.k2.ineg(), (c = c.neg(!0))),
              (n[2 * i] = f),
              (n[2 * i + 1] = c),
              (a[2 * i] = o.k1),
              (a[2 * i + 1] = o.k2);
          }
          for (
            var s = this._wnafMulAdd(1, n, a, 2 * i, r), d = 0;
            d < 2 * i;
            d++
          )
            (n[d] = null), (a[d] = null);
          return s;
        }),
        g(v, b.BasePoint),
        (y.prototype.point = function (e, t, r) {
          return new v(this, e, t, r);
        }),
        (y.prototype.pointFromJSON = function (e, t) {
          return v.fromJSON(this, e, t);
        }),
        (v.prototype._getBeta = function () {
          if (this.curve.endo) {
            var e = this.precomputed;
            if (e && e.beta) return e.beta;
            var t = this.curve.point(
              this.x.redMul(this.curve.endo.beta),
              this.y
            );
            if (e) {
              var r = this.curve,
                n = function (e) {
                  return r.point(e.x.redMul(r.endo.beta), e.y);
                };
              (e.beta = t),
                (t.precomputed = {
                  beta: null,
                  naf: e.naf && { wnd: e.naf.wnd, points: e.naf.points.map(n) },
                  doubles: e.doubles && {
                    step: e.doubles.step,
                    points: e.doubles.points.map(n),
                  },
                });
            }
            return t;
          }
        }),
        (v.prototype.toJSON = function () {
          return this.precomputed
            ? [
                this.x,
                this.y,
                this.precomputed && {
                  doubles: this.precomputed.doubles && {
                    step: this.precomputed.doubles.step,
                    points: this.precomputed.doubles.points.slice(1),
                  },
                  naf: this.precomputed.naf && {
                    wnd: this.precomputed.naf.wnd,
                    points: this.precomputed.naf.points.slice(1),
                  },
                },
              ]
            : [this.x, this.y];
        }),
        (v.fromJSON = function (e, t, r) {
          "string" == typeof t && (t = JSON.parse(t));
          var n = e.point(t[0], t[1], r);
          if (!t[2]) return n;
          function a(t) {
            return e.point(t[0], t[1], r);
          }
          var i = t[2];
          return (
            (n.precomputed = {
              beta: null,
              doubles: i.doubles && {
                step: i.doubles.step,
                points: [n].concat(i.doubles.points.map(a)),
              },
              naf: i.naf && {
                wnd: i.naf.wnd,
                points: [n].concat(i.naf.points.map(a)),
              },
            }),
            n
          );
        }),
        (v.prototype.inspect = function () {
          return this.isInfinity()
            ? "<EC Point Infinity>"
            : "<EC Point x: " +
                this.x.fromRed().toString(16, 2) +
                " y: " +
                this.y.fromRed().toString(16, 2) +
                ">";
        }),
        (v.prototype.isInfinity = function () {
          return this.inf;
        }),
        (v.prototype.add = function (e) {
          if (this.inf) return e;
          if (e.inf) return this;
          if (this.eq(e)) return this.dbl();
          if (this.neg().eq(e) || 0 === this.x.cmp(e.x))
            return this.curve.point(null, null);
          var t = this.y.redSub(e.y);
          0 !== t.cmpn(0) && (t = t.redMul(this.x.redSub(e.x).redInvm()));
          var r = t.redSqr().redISub(this.x).redISub(e.x),
            n = t.redMul(this.x.redSub(r)).redISub(this.y);
          return this.curve.point(r, n);
        }),
        (v.prototype.dbl = function () {
          if (this.inf) return this;
          var e = this.y.redAdd(this.y);
          if (0 === e.cmpn(0)) return this.curve.point(null, null);
          var t = this.curve.a,
            r = this.x.redSqr(),
            n = e.redInvm(),
            a = r.redAdd(r).redIAdd(r).redIAdd(t).redMul(n),
            i = a.redSqr().redISub(this.x.redAdd(this.x)),
            o = a.redMul(this.x.redSub(i)).redISub(this.y);
          return this.curve.point(i, o);
        }),
        (v.prototype.getX = function () {
          return this.x.fromRed();
        }),
        (v.prototype.getY = function () {
          return this.y.fromRed();
        }),
        (v.prototype.mul = function (e) {
          return ((e = new (a())(e, 16)), this.isInfinity())
            ? this
            : this._hasDoubles(e)
            ? this.curve._fixedNafMul(this, e)
            : this.curve.endo
            ? this.curve._endoWnafMulAdd([this], [e])
            : this.curve._wnafMul(this, e);
        }),
        (v.prototype.mulAdd = function (e, t, r) {
          var n = [this, t],
            a = [e, r];
          return this.curve.endo
            ? this.curve._endoWnafMulAdd(n, a)
            : this.curve._wnafMulAdd(1, n, a, 2);
        }),
        (v.prototype.jmulAdd = function (e, t, r) {
          var n = [this, t],
            a = [e, r];
          return this.curve.endo
            ? this.curve._endoWnafMulAdd(n, a, !0)
            : this.curve._wnafMulAdd(1, n, a, 2, !0);
        }),
        (v.prototype.eq = function (e) {
          return (
            this === e ||
            (this.inf === e.inf &&
              (this.inf || (0 === this.x.cmp(e.x) && 0 === this.y.cmp(e.y))))
          );
        }),
        (v.prototype.neg = function (e) {
          if (this.inf) return this;
          var t = this.curve.point(this.x, this.y.redNeg());
          if (e && this.precomputed) {
            var r = this.precomputed,
              n = function (e) {
                return e.neg();
              };
            t.precomputed = {
              naf: r.naf && { wnd: r.naf.wnd, points: r.naf.points.map(n) },
              doubles: r.doubles && {
                step: r.doubles.step,
                points: r.doubles.points.map(n),
              },
            };
          }
          return t;
        }),
        (v.prototype.toJ = function () {
          return this.inf
            ? this.curve.jpoint(null, null, null)
            : this.curve.jpoint(this.x, this.y, this.curve.one);
        }),
        g(w, b.BasePoint),
        (y.prototype.jpoint = function (e, t, r) {
          return new w(this, e, t, r);
        }),
        (w.prototype.toP = function () {
          if (this.isInfinity()) return this.curve.point(null, null);
          var e = this.z.redInvm(),
            t = e.redSqr(),
            r = this.x.redMul(t),
            n = this.y.redMul(t).redMul(e);
          return this.curve.point(r, n);
        }),
        (w.prototype.neg = function () {
          return this.curve.jpoint(this.x, this.y.redNeg(), this.z);
        }),
        (w.prototype.add = function (e) {
          if (this.isInfinity()) return e;
          if (e.isInfinity()) return this;
          var t = e.z.redSqr(),
            r = this.z.redSqr(),
            n = this.x.redMul(t),
            a = e.x.redMul(r),
            i = this.y.redMul(t.redMul(e.z)),
            o = e.y.redMul(r.redMul(this.z)),
            f = n.redSub(a),
            c = i.redSub(o);
          if (0 === f.cmpn(0))
            if (0 !== c.cmpn(0)) return this.curve.jpoint(null, null, null);
            else return this.dbl();
          var s = f.redSqr(),
            d = s.redMul(f),
            x = n.redMul(s),
            u = c.redSqr().redIAdd(d).redISub(x).redISub(x),
            l = c.redMul(x.redISub(u)).redISub(i.redMul(d)),
            h = this.z.redMul(e.z).redMul(f);
          return this.curve.jpoint(u, l, h);
        }),
        (w.prototype.mixedAdd = function (e) {
          if (this.isInfinity()) return e.toJ();
          if (e.isInfinity()) return this;
          var t = this.z.redSqr(),
            r = this.x,
            n = e.x.redMul(t),
            a = this.y,
            i = e.y.redMul(t).redMul(this.z),
            o = r.redSub(n),
            f = a.redSub(i);
          if (0 === o.cmpn(0))
            if (0 !== f.cmpn(0)) return this.curve.jpoint(null, null, null);
            else return this.dbl();
          var c = o.redSqr(),
            s = c.redMul(o),
            d = r.redMul(c),
            x = f.redSqr().redIAdd(s).redISub(d).redISub(d),
            u = f.redMul(d.redISub(x)).redISub(a.redMul(s)),
            l = this.z.redMul(o);
          return this.curve.jpoint(x, u, l);
        }),
        (w.prototype.dblp = function (e) {
          if (0 === e || this.isInfinity()) return this;
          if (!e) return this.dbl();
          if (this.curve.zeroA || this.curve.threeA) {
            var t,
              r = this;
            for (t = 0; t < e; t++) r = r.dbl();
            return r;
          }
          var n = this.curve.a,
            a = this.curve.tinv,
            i = this.x,
            o = this.y,
            f = this.z,
            c = f.redSqr().redSqr(),
            s = o.redAdd(o);
          for (t = 0; t < e; t++) {
            var d = i.redSqr(),
              x = s.redSqr(),
              u = x.redSqr(),
              l = d.redAdd(d).redIAdd(d).redIAdd(n.redMul(c)),
              h = i.redMul(x),
              b = l.redSqr().redISub(h.redAdd(h)),
              p = h.redISub(b),
              g = l.redMul(p);
            g = g.redIAdd(g).redISub(u);
            var m = s.redMul(f);
            t + 1 < e && (c = c.redMul(u)), (i = b), (f = m), (s = g);
          }
          return this.curve.jpoint(i, s.redMul(a), f);
        }),
        (w.prototype.dbl = function () {
          return this.isInfinity()
            ? this
            : this.curve.zeroA
            ? this._zeroDbl()
            : this.curve.threeA
            ? this._threeDbl()
            : this._dbl();
        }),
        (w.prototype._zeroDbl = function () {
          if (this.zOne) {
            var e,
              t,
              r,
              n = this.x.redSqr(),
              a = this.y.redSqr(),
              i = a.redSqr(),
              o = this.x.redAdd(a).redSqr().redISub(n).redISub(i);
            o = o.redIAdd(o);
            var f = n.redAdd(n).redIAdd(n),
              c = f.redSqr().redISub(o).redISub(o),
              s = i.redIAdd(i);
            (s = (s = s.redIAdd(s)).redIAdd(s)),
              (e = c),
              (t = f.redMul(o.redISub(c)).redISub(s)),
              (r = this.y.redAdd(this.y));
          } else {
            var d = this.x.redSqr(),
              x = this.y.redSqr(),
              u = x.redSqr(),
              l = this.x.redAdd(x).redSqr().redISub(d).redISub(u);
            l = l.redIAdd(l);
            var h = d.redAdd(d).redIAdd(d),
              b = h.redSqr(),
              p = u.redIAdd(u);
            (p = (p = p.redIAdd(p)).redIAdd(p)),
              (e = b.redISub(l).redISub(l)),
              (t = h.redMul(l.redISub(e)).redISub(p)),
              (r = (r = this.y.redMul(this.z)).redIAdd(r));
          }
          return this.curve.jpoint(e, t, r);
        }),
        (w.prototype._threeDbl = function () {
          if (this.zOne) {
            var e,
              t,
              r,
              n = this.x.redSqr(),
              a = this.y.redSqr(),
              i = a.redSqr(),
              o = this.x.redAdd(a).redSqr().redISub(n).redISub(i);
            o = o.redIAdd(o);
            var f = n.redAdd(n).redIAdd(n).redIAdd(this.curve.a),
              c = f.redSqr().redISub(o).redISub(o);
            e = c;
            var s = i.redIAdd(i);
            (s = (s = s.redIAdd(s)).redIAdd(s)),
              (t = f.redMul(o.redISub(c)).redISub(s)),
              (r = this.y.redAdd(this.y));
          } else {
            var d = this.z.redSqr(),
              x = this.y.redSqr(),
              u = this.x.redMul(x),
              l = this.x.redSub(d).redMul(this.x.redAdd(d));
            l = l.redAdd(l).redIAdd(l);
            var h = u.redIAdd(u),
              b = (h = h.redIAdd(h)).redAdd(h);
            (e = l.redSqr().redISub(b)),
              (r = this.y.redAdd(this.z).redSqr().redISub(x).redISub(d));
            var p = x.redSqr();
            (p = (p = (p = p.redIAdd(p)).redIAdd(p)).redIAdd(p)),
              (t = l.redMul(h.redISub(e)).redISub(p));
          }
          return this.curve.jpoint(e, t, r);
        }),
        (w.prototype._dbl = function () {
          var e = this.curve.a,
            t = this.x,
            r = this.y,
            n = this.z,
            a = n.redSqr().redSqr(),
            i = t.redSqr(),
            o = r.redSqr(),
            f = i.redAdd(i).redIAdd(i).redIAdd(e.redMul(a)),
            c = t.redAdd(t),
            s = (c = c.redIAdd(c)).redMul(o),
            d = f.redSqr().redISub(s.redAdd(s)),
            x = s.redISub(d),
            u = o.redSqr();
          u = (u = (u = u.redIAdd(u)).redIAdd(u)).redIAdd(u);
          var l = f.redMul(x).redISub(u),
            h = r.redAdd(r).redMul(n);
          return this.curve.jpoint(d, l, h);
        }),
        (w.prototype.trpl = function () {
          if (!this.curve.zeroA) return this.dbl().add(this);
          var e = this.x.redSqr(),
            t = this.y.redSqr(),
            r = this.z.redSqr(),
            n = t.redSqr(),
            a = e.redAdd(e).redIAdd(e),
            i = a.redSqr(),
            o = this.x.redAdd(t).redSqr().redISub(e).redISub(n),
            f = (o = (o = (o = o.redIAdd(o)).redAdd(o).redIAdd(o)).redISub(
              i
            )).redSqr(),
            c = n.redIAdd(n);
          c = (c = (c = c.redIAdd(c)).redIAdd(c)).redIAdd(c);
          var s = a.redIAdd(o).redSqr().redISub(i).redISub(f).redISub(c),
            d = t.redMul(s);
          d = (d = d.redIAdd(d)).redIAdd(d);
          var x = this.x.redMul(f).redISub(d);
          x = (x = x.redIAdd(x)).redIAdd(x);
          var u = this.y.redMul(s.redMul(c.redISub(s)).redISub(o.redMul(f)));
          u = (u = (u = u.redIAdd(u)).redIAdd(u)).redIAdd(u);
          var l = this.z.redAdd(o).redSqr().redISub(r).redISub(f);
          return this.curve.jpoint(x, u, l);
        }),
        (w.prototype.mul = function (e, t) {
          return (e = new (a())(e, t)), this.curve._wnafMul(this, e);
        }),
        (w.prototype.eq = function (e) {
          if ("affine" === e.type) return this.eq(e.toJ());
          if (this === e) return !0;
          var t = this.z.redSqr(),
            r = e.z.redSqr();
          if (0 !== this.x.redMul(r).redISub(e.x.redMul(t)).cmpn(0)) return !1;
          var n = t.redMul(this.z),
            a = r.redMul(e.z);
          return 0 === this.y.redMul(a).redISub(e.y.redMul(n)).cmpn(0);
        }),
        (w.prototype.eqXToP = function (e) {
          var t = this.z.redSqr(),
            r = e.toRed(this.curve.red).redMul(t);
          if (0 === this.x.cmp(r)) return !0;
          for (var n = e.clone(), a = this.curve.redN.redMul(t); ; ) {
            if ((n.iadd(this.curve.n), n.cmp(this.curve.p) >= 0)) return !1;
            if ((r.redIAdd(a), 0 === this.x.cmp(r))) return !0;
          }
        }),
        (w.prototype.inspect = function () {
          return this.isInfinity()
            ? "<EC JPoint Infinity>"
            : "<EC JPoint x: " +
                this.x.toString(16, 2) +
                " y: " +
                this.y.toString(16, 2) +
                " z: " +
                this.z.toString(16, 2) +
                ">";
        }),
        (w.prototype.isInfinity = function () {
          return 0 === this.z.cmpn(0);
        });
      var E = f(function (e, t) {
          (t.base = b), (t.short = y), (t.mont = null), (t.edwards = null);
        }),
        S = f(function (e, t) {
          var r,
            n = x.assert;
          function a(e) {
            "short" === e.type
              ? (this.curve = new E.short(e))
              : "edwards" === e.type
              ? (this.curve = new E.edwards(e))
              : (this.curve = new E.mont(e)),
              (this.g = this.curve.g),
              (this.n = this.curve.n),
              (this.hash = e.hash),
              n(this.g.validate(), "Invalid curve"),
              n(this.g.mul(this.n).isInfinity(), "Invalid curve, G*N != O");
          }
          function i(e, r) {
            Object.defineProperty(t, e, {
              configurable: !0,
              enumerable: !0,
              get: function () {
                var n = new a(r);
                return (
                  Object.defineProperty(t, e, {
                    configurable: !0,
                    enumerable: !0,
                    value: n,
                  }),
                  n
                );
              },
            });
          }
          (t.PresetCurve = a),
            i("p192", {
              type: "short",
              prime: "p192",
              p: "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff",
              a: "ffffffff ffffffff ffffffff fffffffe ffffffff fffffffc",
              b: "64210519 e59c80e7 0fa7e9ab 72243049 feb8deec c146b9b1",
              n: "ffffffff ffffffff ffffffff 99def836 146bc9b1 b4d22831",
              hash: o().sha256,
              gRed: !1,
              g: [
                "188da80e b03090f6 7cbf20eb 43a18800 f4ff0afd 82ff1012",
                "07192b95 ffc8da78 631011ed 6b24cdd5 73f977a1 1e794811",
              ],
            }),
            i("p224", {
              type: "short",
              prime: "p224",
              p: "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001",
              a: "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff fffffffe",
              b: "b4050a85 0c04b3ab f5413256 5044b0b7 d7bfd8ba 270b3943 2355ffb4",
              n: "ffffffff ffffffff ffffffff ffff16a2 e0b8f03e 13dd2945 5c5c2a3d",
              hash: o().sha256,
              gRed: !1,
              g: [
                "b70e0cbd 6bb4bf7f 321390b9 4a03c1d3 56c21122 343280d6 115c1d21",
                "bd376388 b5f723fb 4c22dfe6 cd4375a0 5a074764 44d58199 85007e34",
              ],
            }),
            i("p256", {
              type: "short",
              prime: null,
              p: "ffffffff 00000001 00000000 00000000 00000000 ffffffff ffffffff ffffffff",
              a: "ffffffff 00000001 00000000 00000000 00000000 ffffffff ffffffff fffffffc",
              b: "5ac635d8 aa3a93e7 b3ebbd55 769886bc 651d06b0 cc53b0f6 3bce3c3e 27d2604b",
              n: "ffffffff 00000000 ffffffff ffffffff bce6faad a7179e84 f3b9cac2 fc632551",
              hash: o().sha256,
              gRed: !1,
              g: [
                "6b17d1f2 e12c4247 f8bce6e5 63a440f2 77037d81 2deb33a0 f4a13945 d898c296",
                "4fe342e2 fe1a7f9b 8ee7eb4a 7c0f9e16 2bce3357 6b315ece cbb64068 37bf51f5",
              ],
            }),
            i("p384", {
              type: "short",
              prime: null,
              p: "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe ffffffff 00000000 00000000 ffffffff",
              a: "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe ffffffff 00000000 00000000 fffffffc",
              b: "b3312fa7 e23ee7e4 988e056b e3f82d19 181d9c6e fe814112 0314088f 5013875a c656398d 8a2ed19d 2a85c8ed d3ec2aef",
              n: "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff c7634d81 f4372ddf 581a0db2 48b0a77a ecec196a ccc52973",
              hash: o().sha384,
              gRed: !1,
              g: [
                "aa87ca22 be8b0537 8eb1c71e f320ad74 6e1d3b62 8ba79b98 59f741e0 82542a38 5502f25d bf55296c 3a545e38 72760ab7",
                "3617de4a 96262c6f 5d9e98bf 9292dc29 f8f41dbd 289a147c e9da3113 b5f0b8c0 0a60b1ce 1d7e819d 7a431d7c 90ea0e5f",
              ],
            }),
            i("p521", {
              type: "short",
              prime: null,
              p: "000001ff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff",
              a: "000001ff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffc",
              b: "00000051 953eb961 8e1c9a1f 929a21a0 b68540ee a2da725b 99b315f3 b8b48991 8ef109e1 56193951 ec7e937b 1652c0bd 3bb1bf07 3573df88 3d2c34f1 ef451fd4 6b503f00",
              n: "000001ff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffa 51868783 bf2f966b 7fcc0148 f709a5d0 3bb5c9b8 899c47ae bb6fb71e 91386409",
              hash: o().sha512,
              gRed: !1,
              g: [
                "000000c6 858e06b7 0404e9cd 9e3ecb66 2395b442 9c648139 053fb521 f828af60 6b4d3dba a14b5e77 efe75928 fe1dc127 a2ffa8de 3348b3c1 856a429b f97e7e31 c2e5bd66",
                "00000118 39296a78 9a3bc004 5c8a5fb4 2c7d1bd9 98f54449 579b4468 17afbd17 273e662c 97ee7299 5ef42640 c550b901 3fad0761 353c7086 a272c240 88be9476 9fd16650",
              ],
            }),
            i("curve25519", {
              type: "mont",
              prime: "p25519",
              p: "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed",
              a: "76d06",
              b: "1",
              n: "1000000000000000 0000000000000000 14def9dea2f79cd6 5812631a5cf5d3ed",
              hash: o().sha256,
              gRed: !1,
              g: ["9"],
            }),
            i("ed25519", {
              type: "edwards",
              prime: "p25519",
              p: "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed",
              a: "-1",
              c: "1",
              d: "52036cee2b6ffe73 8cc740797779e898 00700a4d4141d8ab 75eb4dca135978a3",
              n: "1000000000000000 0000000000000000 14def9dea2f79cd6 5812631a5cf5d3ed",
              hash: o().sha256,
              gRed: !1,
              g: [
                "216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a",
                "6666666666666666666666666666666666666666666666666666666666666658",
              ],
            });
          try {
            r = null.crash();
          } catch (e) {
            r = void 0;
          }
          i("secp256k1", {
            type: "short",
            prime: "k256",
            p: "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f",
            a: "0",
            b: "7",
            n: "ffffffff ffffffff ffffffff fffffffe baaedce6 af48a03b bfd25e8c d0364141",
            h: "1",
            hash: o().sha256,
            beta: "7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee",
            lambda:
              "5363ad4cc05c30e0a5261c028812645a122e22ea20816678df02967c1b23bd72",
            basis: [
              {
                a: "3086d221a7d46bcde86c90e49284eb15",
                b: "-e4437ed6010e88286f547fa90abfe4c3",
              },
              {
                a: "114ca50f7a8e2f3f657c1108d9d44cfd8",
                b: "3086d221a7d46bcde86c90e49284eb15",
              },
            ],
            gRed: !1,
            g: [
              "79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798",
              "483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8",
              r,
            ],
          });
        });
      function A(e) {
        if (!(this instanceof A)) return new A(e);
        (this.hash = e.hash),
          (this.predResist = !!e.predResist),
          (this.outLen = this.hash.outSize),
          (this.minEntropy = e.minEntropy || this.hash.hmacStrength),
          (this._reseed = null),
          (this.reseedInterval = null),
          (this.K = null),
          (this.V = null);
        var t = d.toArray(e.entropy, e.entropyEnc || "hex"),
          r = d.toArray(e.nonce, e.nonceEnc || "hex"),
          n = d.toArray(e.pers, e.persEnc || "hex");
        c(
          t.length >= this.minEntropy / 8,
          "Not enough entropy. Minimum is: " + this.minEntropy + " bits"
        ),
          this._init(t, r, n);
      }
      (A.prototype._init = function (e, t, r) {
        var n = e.concat(t).concat(r);
        (this.K = Array(this.outLen / 8)), (this.V = Array(this.outLen / 8));
        for (var a = 0; a < this.V.length; a++)
          (this.K[a] = 0), (this.V[a] = 1);
        this._update(n),
          (this._reseed = 1),
          (this.reseedInterval = 0x1000000000000);
      }),
        (A.prototype._hmac = function () {
          return new (o().hmac)(this.hash, this.K);
        }),
        (A.prototype._update = function (e) {
          var t = this._hmac().update(this.V).update([0]);
          e && (t = t.update(e)),
            (this.K = t.digest()),
            (this.V = this._hmac().update(this.V).digest()),
            e &&
              ((this.K = this._hmac()
                .update(this.V)
                .update([1])
                .update(e)
                .digest()),
              (this.V = this._hmac().update(this.V).digest()));
        }),
        (A.prototype.reseed = function (e, t, r, n) {
          "string" != typeof t && ((n = r), (r = t), (t = null)),
            (e = d.toArray(e, t)),
            (r = d.toArray(r, n)),
            c(
              e.length >= this.minEntropy / 8,
              "Not enough entropy. Minimum is: " + this.minEntropy + " bits"
            ),
            this._update(e.concat(r || [])),
            (this._reseed = 1);
        }),
        (A.prototype.generate = function (e, t, r, n) {
          if (this._reseed > this.reseedInterval)
            throw Error("Reseed is required");
          "string" != typeof t && ((n = r), (r = t), (t = null)),
            r && ((r = d.toArray(r, n || "hex")), this._update(r));
          for (var a = []; a.length < e; )
            (this.V = this._hmac().update(this.V).digest()),
              (a = a.concat(this.V));
          var i = a.slice(0, e);
          return this._update(r), this._reseed++, d.encode(i, t);
        });
      var _ = x.assert;
      function P(e, t) {
        (this.ec = e),
          (this.priv = null),
          (this.pub = null),
          t.priv && this._importPrivate(t.priv, t.privEnc),
          t.pub && this._importPublic(t.pub, t.pubEnc);
      }
      (P.fromPublic = function (e, t, r) {
        return t instanceof P ? t : new P(e, { pub: t, pubEnc: r });
      }),
        (P.fromPrivate = function (e, t, r) {
          return t instanceof P ? t : new P(e, { priv: t, privEnc: r });
        }),
        (P.prototype.validate = function () {
          var e = this.getPublic();
          return e.isInfinity()
            ? { result: !1, reason: "Invalid public key" }
            : e.validate()
            ? e.mul(this.ec.curve.n).isInfinity()
              ? { result: !0, reason: null }
              : { result: !1, reason: "Public key * N != O" }
            : { result: !1, reason: "Public key is not a point" };
        }),
        (P.prototype.getPublic = function (e, t) {
          return ("string" == typeof e && ((t = e), (e = null)),
          this.pub || (this.pub = this.ec.g.mul(this.priv)),
          t)
            ? this.pub.encode(t, e)
            : this.pub;
        }),
        (P.prototype.getPrivate = function (e) {
          return "hex" === e ? this.priv.toString(16, 2) : this.priv;
        }),
        (P.prototype._importPrivate = function (e, t) {
          (this.priv = new (a())(e, t || 16)),
            (this.priv = this.priv.umod(this.ec.curve.n));
        }),
        (P.prototype._importPublic = function (e, t) {
          if (e.x || e.y) {
            "mont" === this.ec.curve.type
              ? _(e.x, "Need x coordinate")
              : ("short" === this.ec.curve.type ||
                  "edwards" === this.ec.curve.type) &&
                _(e.x && e.y, "Need both x and y coordinate"),
              (this.pub = this.ec.curve.point(e.x, e.y));
            return;
          }
          this.pub = this.ec.curve.decodePoint(e, t);
        }),
        (P.prototype.derive = function (e) {
          return (
            e.validate() || _(e.validate(), "public point not validated"),
            e.mul(this.priv).getX()
          );
        }),
        (P.prototype.sign = function (e, t, r) {
          return this.ec.sign(e, this, t, r);
        }),
        (P.prototype.verify = function (e, t, r) {
          return this.ec.verify(e, t, this, void 0, r);
        }),
        (P.prototype.inspect = function () {
          return (
            "<Key priv: " +
            (this.priv && this.priv.toString(16, 2)) +
            " pub: " +
            (this.pub && this.pub.inspect()) +
            " >"
          );
        });
      var R = x.assert;
      function C(e, t) {
        if (e instanceof C) return e;
        this._importDER(e, t) ||
          (R(e.r && e.s, "Signature without r or s"),
          (this.r = new (a())(e.r, 16)),
          (this.s = new (a())(e.s, 16)),
          void 0 === e.recoveryParam
            ? (this.recoveryParam = null)
            : (this.recoveryParam = e.recoveryParam));
      }
      function k() {
        this.place = 0;
      }
      function N(e, t) {
        var r = e[t.place++];
        if (!(128 & r)) return r;
        var n = 15 & r;
        if (0 === n || n > 4 || 0 === e[t.place]) return !1;
        for (var a = 0, i = 0, o = t.place; i < n; i++, o++)
          (a <<= 8), (a |= e[o]), (a >>>= 0);
        return !(a <= 127) && ((t.place = o), a);
      }
      function I(e) {
        for (var t = 0, r = e.length - 1; !e[t] && !(128 & e[t + 1]) && t < r; )
          t++;
        return 0 === t ? e : e.slice(t);
      }
      function T(e, t) {
        if (t < 128) return void e.push(t);
        var r = 1 + ((Math.log(t) / Math.LN2) >>> 3);
        for (e.push(128 | r); --r; ) e.push((t >>> (r << 3)) & 255);
        e.push(t);
      }
      (C.prototype._importDER = function (e, t) {
        e = x.toArray(e, t);
        var r = new k();
        if (48 !== e[r.place++]) return !1;
        var n = N(e, r);
        if (!1 === n || n + r.place !== e.length || 2 !== e[r.place++])
          return !1;
        var i = N(e, r);
        if (!1 === i || (128 & e[r.place]) != 0) return !1;
        var o = e.slice(r.place, i + r.place);
        if (((r.place += i), 2 !== e[r.place++])) return !1;
        var f = N(e, r);
        if (!1 === f || e.length !== f + r.place || (128 & e[r.place]) != 0)
          return !1;
        var c = e.slice(r.place, f + r.place);
        if (0 === o[0])
          if (!(128 & o[1])) return !1;
          else o = o.slice(1);
        if (0 === c[0])
          if (!(128 & c[1])) return !1;
          else c = c.slice(1);
        return (
          (this.r = new (a())(o)),
          (this.s = new (a())(c)),
          (this.recoveryParam = null),
          !0
        );
      }),
        (C.prototype.toDER = function (e) {
          var t = this.r.toArray(),
            r = this.s.toArray();
          for (
            128 & t[0] && (t = [0].concat(t)),
              128 & r[0] && (r = [0].concat(r)),
              t = I(t),
              r = I(r);
            !r[0] && !(128 & r[1]);

          )
            r = r.slice(1);
          var n = [2];
          T(n, t.length), (n = n.concat(t)).push(2), T(n, r.length);
          var a = n.concat(r),
            i = [48];
          return T(i, a.length), (i = i.concat(a)), x.encode(i, e);
        });
      var O = function () {
          throw Error("unsupported");
        },
        F = x.assert;
      function U(e) {
        if (!(this instanceof U)) return new U(e);
        "string" == typeof e &&
          (F(Object.prototype.hasOwnProperty.call(S, e), "Unknown curve " + e),
          (e = S[e])),
          e instanceof S.PresetCurve && (e = { curve: e }),
          (this.curve = e.curve.curve),
          (this.n = this.curve.n),
          (this.nh = this.n.ushrn(1)),
          (this.g = this.curve.g),
          (this.g = e.curve.g),
          this.g.precompute(e.curve.n.bitLength() + 1),
          (this.hash = e.hash || e.curve.hash);
      }
      (U.prototype.keyPair = function (e) {
        return new P(this, e);
      }),
        (U.prototype.keyFromPrivate = function (e, t) {
          return P.fromPrivate(this, e, t);
        }),
        (U.prototype.keyFromPublic = function (e, t) {
          return P.fromPublic(this, e, t);
        }),
        (U.prototype.genKeyPair = function (e) {
          e || (e = {});
          for (
            var t = new A({
                hash: this.hash,
                pers: e.pers,
                persEnc: e.persEnc || "utf8",
                entropy: e.entropy || O(this.hash.hmacStrength),
                entropyEnc: (e.entropy && e.entropyEnc) || "utf8",
                nonce: this.n.toArray(),
              }),
              r = this.n.byteLength(),
              n = this.n.sub(new (a())(2));
            ;

          ) {
            var i = new (a())(t.generate(r));
            if (!(i.cmp(n) > 0)) return i.iaddn(1), this.keyFromPrivate(i);
          }
        }),
        (U.prototype._truncateToN = function (e, t, r) {
          if (a().isBN(e) || "number" == typeof e)
            n = (e = new (a())(e, 16)).byteLength();
          else if ("object" == typeof e) (n = e.length), (e = new (a())(e, 16));
          else {
            var n,
              i = e.toString();
            (n = (i.length + 1) >>> 1), (e = new (a())(i, 16));
          }
          "number" != typeof r && (r = 8 * n);
          var o = r - this.n.bitLength();
          return (o > 0 && (e = e.ushrn(o)), !t && e.cmp(this.n) >= 0)
            ? e.sub(this.n)
            : e;
        }),
        (U.prototype.sign = function (e, t, r, n) {
          if (
            ("object" == typeof r && ((n = r), (r = null)),
            n || (n = {}),
            "string" != typeof e && "number" != typeof e && !a().isBN(e))
          ) {
            F(
              "object" == typeof e && e && "number" == typeof e.length,
              "Expected message to be an array-like, a hex string, or a BN instance"
            ),
              F(e.length >>> 0 === e.length);
            for (var i = 0; i < e.length; i++) F((255 & e[i]) === e[i]);
          }
          (t = this.keyFromPrivate(t, r)),
            F(
              !(e = this._truncateToN(e, !1, n.msgBitLength)).isNeg(),
              "Can not sign a negative message"
            );
          var o = this.n.byteLength(),
            f = t.getPrivate().toArray("be", o),
            c = e.toArray("be", o);
          F(new (a())(c).eq(e), "Can not sign message");
          for (
            var s = new A({
                hash: this.hash,
                entropy: f,
                nonce: c,
                pers: n.pers,
                persEnc: n.persEnc || "utf8",
              }),
              d = this.n.sub(new (a())(1)),
              x = 0;
            ;
            x++
          ) {
            var u = n.k ? n.k(x) : new (a())(s.generate(this.n.byteLength()));
            if (0 >= (u = this._truncateToN(u, !0)).cmpn(1) || u.cmp(d) >= 0)
              continue;
            var l = this.g.mul(u);
            if (!l.isInfinity()) {
              var h = l.getX(),
                b = h.umod(this.n);
              if (0 !== b.cmpn(0)) {
                var p = u.invm(this.n).mul(b.mul(t.getPrivate()).iadd(e));
                if (0 !== (p = p.umod(this.n)).cmpn(0)) {
                  var g = !!l.getY().isOdd() | (2 * (0 !== h.cmp(b)));
                  return (
                    n.canonical &&
                      p.cmp(this.nh) > 0 &&
                      ((p = this.n.sub(p)), (g ^= 1)),
                    new C({ r: b, s: p, recoveryParam: g })
                  );
                }
              }
            }
          }
        }),
        (U.prototype.verify = function (e, t, r, n, a) {
          a || (a = {}),
            (e = this._truncateToN(e, !1, a.msgBitLength)),
            (r = this.keyFromPublic(r, n));
          var i,
            o = (t = new C(t, "hex")).r,
            f = t.s;
          if (
            0 > o.cmpn(1) ||
            o.cmp(this.n) >= 0 ||
            0 > f.cmpn(1) ||
            f.cmp(this.n) >= 0
          )
            return !1;
          var c = f.invm(this.n),
            s = c.mul(e).umod(this.n),
            d = c.mul(o).umod(this.n);
          return this.curve._maxwellTrick
            ? !(i = this.g.jmulAdd(s, r.getPublic(), d)).isInfinity() &&
                i.eqXToP(o)
            : !(i = this.g.mulAdd(s, r.getPublic(), d)).isInfinity() &&
                0 === i.getX().umod(this.n).cmp(o);
        }),
        (U.prototype.recoverPubKey = function (e, t, r, n) {
          F((3 & r) === r, "The recovery param is more than two bits"),
            (t = new C(t, n));
          var i = this.n,
            o = new (a())(e),
            f = t.r,
            c = t.s,
            s = 1 & r,
            d = r >> 1;
          if (f.cmp(this.curve.p.umod(this.curve.n)) >= 0 && d)
            throw Error("Unable to find sencond key candinate");
          f = d
            ? this.curve.pointFromX(f.add(this.curve.n), s)
            : this.curve.pointFromX(f, s);
          var x = t.r.invm(i),
            u = i.sub(o).mul(x).umod(i),
            l = c.mul(x).umod(i);
          return this.g.mulAdd(u, f, l);
        }),
        (U.prototype.getKeyRecoveryParam = function (e, t, r, n) {
          if (null !== (t = new C(t, n)).recoveryParam) return t.recoveryParam;
          for (var a, i = 0; i < 4; i++) {
            try {
              a = this.recoverPubKey(e, t, i);
            } catch (e) {
              continue;
            }
            if (a.eq(r)) return i;
          }
          throw Error("Unable to find valid recovery factor");
        });
      var M = f(function (e, t) {
          (t.version = "6.6.1"),
            (t.utils = x),
            (t.rand = function () {
              throw Error("unsupported");
            }),
            (t.curve = E),
            (t.curves = S),
            (t.ec = U),
            (t.eddsa = null);
        }).ec,
        D = r(45849),
        L = r(49435);
      let B = new (r(83928).Vy)("signing-key/5.8.0"),
        j = null;
      function z() {
        return j || (j = new M("secp256k1")), j;
      }
      class V {
        constructor(e) {
          (0, L.yY)(this, "curve", "secp256k1"),
            (0, L.yY)(this, "privateKey", (0, D.c$)(e)),
            32 !== (0, D.cm)(this.privateKey) &&
              B.throwArgumentError(
                "invalid private key",
                "privateKey",
                "[[ REDACTED ]]"
              );
          let t = z().keyFromPrivate((0, D.k9)(this.privateKey));
          (0, L.yY)(this, "publicKey", "0x" + t.getPublic(!1, "hex")),
            (0, L.yY)(
              this,
              "compressedPublicKey",
              "0x" + t.getPublic(!0, "hex")
            ),
            (0, L.yY)(this, "_isSigningKey", !0);
        }
        _addPoint(e) {
          let t = z().keyFromPublic((0, D.k9)(this.publicKey)),
            r = z().keyFromPublic((0, D.k9)(e));
          return "0x" + t.pub.add(r.pub).encodeCompressed("hex");
        }
        signDigest(e) {
          let t = z().keyFromPrivate((0, D.k9)(this.privateKey)),
            r = (0, D.k9)(e);
          32 !== r.length &&
            B.throwArgumentError("bad digest length", "digest", e);
          let n = t.sign(r, { canonical: !0 });
          return (0, D.Pc)({
            recoveryParam: n.recoveryParam,
            r: (0, D.bj)("0x" + n.r.toString(16), 32),
            s: (0, D.bj)("0x" + n.s.toString(16), 32),
          });
        }
        computeSharedSecret(e) {
          let t = z().keyFromPrivate((0, D.k9)(this.privateKey)),
            r = z().keyFromPublic((0, D.k9)(G(e)));
          return (0, D.bj)("0x" + t.derive(r.getPublic()).toString(16), 32);
        }
        static isSigningKey(e) {
          return !!(e && e._isSigningKey);
        }
      }
      function K(e, t) {
        let r = (0, D.Pc)(t),
          n = { r: (0, D.k9)(r.r), s: (0, D.k9)(r.s) };
        return (
          "0x" +
          z()
            .recoverPubKey((0, D.k9)(e), n, r.recoveryParam)
            .encode("hex", !1)
        );
      }
      function G(e, t) {
        let r = (0, D.k9)(e);
        if (32 === r.length) {
          let e = new V(r);
          return t
            ? "0x" + z().keyFromPrivate(r).getPublic(!0, "hex")
            : e.publicKey;
        }
        return 33 === r.length
          ? t
            ? (0, D.c$)(r)
            : "0x" + z().keyFromPublic(r).getPublic(!1, "hex")
          : 65 === r.length
          ? t
            ? "0x" + z().keyFromPublic(r).getPublic(!0, "hex")
            : (0, D.c$)(r)
          : B.throwArgumentError(
              "invalid public or private key",
              "key",
              "[REDACTED]"
            );
      }
    },
    8839: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(68711),
        i = r(23124),
        o = n.rotr64_hi,
        f = n.rotr64_lo,
        c = n.shr64_hi,
        s = n.shr64_lo,
        d = n.sum64,
        x = n.sum64_hi,
        u = n.sum64_lo,
        l = n.sum64_4_hi,
        h = n.sum64_4_lo,
        b = n.sum64_5_hi,
        p = n.sum64_5_lo,
        g = a.BlockHash,
        m = [
          0x428a2f98, 0xd728ae22, 0x71374491, 0x23ef65cd, 0xb5c0fbcf,
          0xec4d3b2f, 0xe9b5dba5, 0x8189dbbc, 0x3956c25b, 0xf348b538,
          0x59f111f1, 0xb605d019, 0x923f82a4, 0xaf194f9b, 0xab1c5ed5,
          0xda6d8118, 0xd807aa98, 0xa3030242, 0x12835b01, 0x45706fbe,
          0x243185be, 0x4ee4b28c, 0x550c7dc3, 0xd5ffb4e2, 0x72be5d74,
          0xf27b896f, 0x80deb1fe, 0x3b1696b1, 0x9bdc06a7, 0x25c71235,
          0xc19bf174, 0xcf692694, 0xe49b69c1, 0x9ef14ad2, 0xefbe4786,
          0x384f25e3, 0xfc19dc6, 0x8b8cd5b5, 0x240ca1cc, 0x77ac9c65, 0x2de92c6f,
          0x592b0275, 0x4a7484aa, 0x6ea6e483, 0x5cb0a9dc, 0xbd41fbd4,
          0x76f988da, 0x831153b5, 0x983e5152, 0xee66dfab, 0xa831c66d,
          0x2db43210, 0xb00327c8, 0x98fb213f, 0xbf597fc7, 0xbeef0ee4,
          0xc6e00bf3, 0x3da88fc2, 0xd5a79147, 0x930aa725, 0x6ca6351, 0xe003826f,
          0x14292967, 0xa0e6e70, 0x27b70a85, 0x46d22ffc, 0x2e1b2138, 0x5c26c926,
          0x4d2c6dfc, 0x5ac42aed, 0x53380d13, 0x9d95b3df, 0x650a7354,
          0x8baf63de, 0x766a0abb, 0x3c77b2a8, 0x81c2c92e, 0x47edaee6,
          0x92722c85, 0x1482353b, 0xa2bfe8a1, 0x4cf10364, 0xa81a664b,
          0xbc423001, 0xc24b8b70, 0xd0f89791, 0xc76c51a3, 0x654be30, 0xd192e819,
          0xd6ef5218, 0xd6990624, 0x5565a910, 0xf40e3585, 0x5771202a,
          0x106aa070, 0x32bbd1b8, 0x19a4c116, 0xb8d2d0c8, 0x1e376c08,
          0x5141ab53, 0x2748774c, 0xdf8eeb99, 0x34b0bcb5, 0xe19b48a8,
          0x391c0cb3, 0xc5c95a63, 0x4ed8aa4a, 0xe3418acb, 0x5b9cca4f,
          0x7763e373, 0x682e6ff3, 0xd6b2b8a3, 0x748f82ee, 0x5defb2fc,
          0x78a5636f, 0x43172f60, 0x84c87814, 0xa1f0ab72, 0x8cc70208,
          0x1a6439ec, 0x90befffa, 0x23631e28, 0xa4506ceb, 0xde82bde9,
          0xbef9a3f7, 0xb2c67915, 0xc67178f2, 0xe372532b, 0xca273ece,
          0xea26619c, 0xd186b8c7, 0x21c0c207, 0xeada7dd6, 0xcde0eb1e,
          0xf57d4f7f, 0xee6ed178, 0x6f067aa, 0x72176fba, 0xa637dc5, 0xa2c898a6,
          0x113f9804, 0xbef90dae, 0x1b710b35, 0x131c471b, 0x28db77f5,
          0x23047d84, 0x32caab7b, 0x40c72493, 0x3c9ebe0a, 0x15c9bebc,
          0x431d67c4, 0x9c100d4c, 0x4cc5d4be, 0xcb3e42b6, 0x597f299c,
          0xfc657e2a, 0x5fcb6fab, 0x3ad6faec, 0x6c44198c, 0x4a475817,
        ];
      function y() {
        if (!(this instanceof y)) return new y();
        g.call(this),
          (this.h = [
            0x6a09e667, 0xf3bcc908, 0xbb67ae85, 0x84caa73b, 0x3c6ef372,
            0xfe94f82b, 0xa54ff53a, 0x5f1d36f1, 0x510e527f, 0xade682d1,
            0x9b05688c, 0x2b3e6c1f, 0x1f83d9ab, 0xfb41bd6b, 0x5be0cd19,
            0x137e2179,
          ]),
          (this.k = m),
          (this.W = Array(160));
      }
      n.inherits(y, g),
        (e.exports = y),
        (y.blockSize = 1024),
        (y.outSize = 512),
        (y.hmacStrength = 192),
        (y.padLength = 128),
        (y.prototype._prepareBlock = function (e, t) {
          for (var r = this.W, n = 0; n < 32; n++) r[n] = e[t + n];
          for (; n < r.length; n += 2) {
            var a = (function (e, t) {
                var r = o(e, t, 19) ^ o(t, e, 29) ^ c(e, t, 6);
                return r < 0 && (r += 0x100000000), r;
              })(r[n - 4], r[n - 3]),
              i = (function (e, t) {
                var r = f(e, t, 19) ^ f(t, e, 29) ^ s(e, t, 6);
                return r < 0 && (r += 0x100000000), r;
              })(r[n - 4], r[n - 3]),
              d = r[n - 14],
              x = r[n - 13],
              u = (function (e, t) {
                var r = o(e, t, 1) ^ o(e, t, 8) ^ c(e, t, 7);
                return r < 0 && (r += 0x100000000), r;
              })(r[n - 30], r[n - 29]),
              b = (function (e, t) {
                var r = f(e, t, 1) ^ f(e, t, 8) ^ s(e, t, 7);
                return r < 0 && (r += 0x100000000), r;
              })(r[n - 30], r[n - 29]),
              p = r[n - 32],
              g = r[n - 31];
            (r[n] = l(a, i, d, x, u, b, p, g)),
              (r[n + 1] = h(a, i, d, x, u, b, p, g));
          }
        }),
        (y.prototype._update = function (e, t) {
          this._prepareBlock(e, t);
          var r = this.W,
            n = this.h[0],
            a = this.h[1],
            c = this.h[2],
            s = this.h[3],
            l = this.h[4],
            h = this.h[5],
            g = this.h[6],
            m = this.h[7],
            y = this.h[8],
            v = this.h[9],
            w = this.h[10],
            E = this.h[11],
            S = this.h[12],
            A = this.h[13],
            _ = this.h[14],
            P = this.h[15];
          i(this.k.length === r.length);
          for (var R = 0; R < r.length; R += 2) {
            var C = _,
              k = P,
              N = (function (e, t) {
                var r = o(e, t, 14) ^ o(e, t, 18) ^ o(t, e, 9);
                return r < 0 && (r += 0x100000000), r;
              })(y, v),
              I = (function (e, t) {
                var r = f(e, t, 14) ^ f(e, t, 18) ^ f(t, e, 9);
                return r < 0 && (r += 0x100000000), r;
              })(y, v),
              T = (function (e, t, r, n, a) {
                var i = (e & r) ^ (~e & a);
                return i < 0 && (i += 0x100000000), i;
              })(y, 0, w, 0, S, A),
              O = (function (e, t, r, n, a, i) {
                var o = (t & n) ^ (~t & i);
                return o < 0 && (o += 0x100000000), o;
              })(0, v, 0, E, 0, A),
              F = this.k[R],
              U = this.k[R + 1],
              M = r[R],
              D = r[R + 1],
              L = b(C, k, N, I, T, O, F, U, M, D),
              B = p(C, k, N, I, T, O, F, U, M, D);
            (C = (function (e, t) {
              var r = o(e, t, 28) ^ o(t, e, 2) ^ o(t, e, 7);
              return r < 0 && (r += 0x100000000), r;
            })(n, a)),
              (k = (function (e, t) {
                var r = f(e, t, 28) ^ f(t, e, 2) ^ f(t, e, 7);
                return r < 0 && (r += 0x100000000), r;
              })(n, a));
            var j = x(
                C,
                k,
                (N = (function (e, t, r, n, a) {
                  var i = (e & r) ^ (e & a) ^ (r & a);
                  return i < 0 && (i += 0x100000000), i;
                })(n, 0, c, 0, l, h)),
                (I = (function (e, t, r, n, a, i) {
                  var o = (t & n) ^ (t & i) ^ (n & i);
                  return o < 0 && (o += 0x100000000), o;
                })(0, a, 0, s, 0, h))
              ),
              z = u(C, k, N, I);
            (_ = S),
              (P = A),
              (S = w),
              (A = E),
              (w = y),
              (E = v),
              (y = x(g, m, L, B)),
              (v = u(m, m, L, B)),
              (g = l),
              (m = h),
              (l = c),
              (h = s),
              (c = n),
              (s = a),
              (n = x(L, B, j, z)),
              (a = u(L, B, j, z));
          }
          d(this.h, 0, n, a),
            d(this.h, 2, c, s),
            d(this.h, 4, l, h),
            d(this.h, 6, g, m),
            d(this.h, 8, y, v),
            d(this.h, 10, w, E),
            d(this.h, 12, S, A),
            d(this.h, 14, _, P);
        }),
        (y.prototype._digest = function (e) {
          return "hex" === e
            ? n.toHex32(this.h, "big")
            : n.split32(this.h, "big");
        });
    },
    9044: (e, t, r) => {
      "use strict";
      r.d(t, { Js: () => w });
      var n = r(45849),
        a = r(83928),
        i = r(17746),
        o = r(84784);
      let f = new a.Vy(i.r),
        c = {},
        s = o.gH.from(0),
        d = o.gH.from(-1);
      function x(e, t, r, n) {
        let i = { fault: t, operation: r };
        return (
          void 0 !== n && (i.value = n),
          f.throwError(e, a.Vy.errors.NUMERIC_FAULT, i)
        );
      }
      let u = "0";
      for (; u.length < 256; ) u += u;
      function l(e) {
        if ("number" != typeof e)
          try {
            e = o.gH.from(e).toNumber();
          } catch (e) {}
        return "number" == typeof e && e >= 0 && e <= 256 && !(e % 1)
          ? "1" + u.substring(0, e)
          : f.throwArgumentError("invalid decimal size", "decimals", e);
      }
      function h(e, t) {
        null == t && (t = 0);
        let r = l(t),
          n = (e = o.gH.from(e)).lt(s);
        n && (e = e.mul(d));
        let a = e.mod(r).toString();
        for (; a.length < r.length - 1; ) a = "0" + a;
        a = a.match(/^([0-9]*[1-9]|0)(0*)/)[1];
        let i = e.div(r).toString();
        return (e = 1 === r.length ? i : i + "." + a), n && (e = "-" + e), e;
      }
      function b(e, t) {
        null == t && (t = 0);
        let r = l(t);
        ("string" == typeof e && e.match(/^-?[0-9.]+$/)) ||
          f.throwArgumentError("invalid decimal value", "value", e);
        let n = "-" === e.substring(0, 1);
        n && (e = e.substring(1)),
          "." === e && f.throwArgumentError("missing value", "value", e);
        let a = e.split(".");
        a.length > 2 &&
          f.throwArgumentError("too many decimal points", "value", e);
        let i = a[0],
          c = a[1];
        for (i || (i = "0"), c || (c = "0"); "0" === c[c.length - 1]; )
          c = c.substring(0, c.length - 1);
        for (
          c.length > r.length - 1 &&
            x(
              "fractional component exceeds decimals",
              "underflow",
              "parseFixed"
            ),
            "" === c && (c = "0");
          c.length < r.length - 1;

        )
          c += "0";
        let s = o.gH.from(i),
          u = o.gH.from(c),
          h = s.mul(r).add(u);
        return n && (h = h.mul(d)), h;
      }
      class p {
        constructor(e, t, r, n) {
          e !== c &&
            f.throwError(
              "cannot use FixedFormat constructor; use FixedFormat.from",
              a.Vy.errors.UNSUPPORTED_OPERATION,
              { operation: "new FixedFormat" }
            ),
            (this.signed = t),
            (this.width = r),
            (this.decimals = n),
            (this.name =
              (t ? "" : "u") + "fixed" + String(r) + "x" + String(n)),
            (this._multiplier = l(n)),
            Object.freeze(this);
        }
        static from(e) {
          if (e instanceof p) return e;
          "number" == typeof e && (e = `fixed128x${e}`);
          let t = !0,
            r = 128,
            n = 18;
          if ("string" == typeof e)
            if ("fixed" === e);
            else if ("ufixed" === e) t = !1;
            else {
              let a = e.match(/^(u?)fixed([0-9]+)x([0-9]+)$/);
              a || f.throwArgumentError("invalid fixed format", "format", e),
                (t = "u" !== a[1]),
                (r = parseInt(a[2])),
                (n = parseInt(a[3]));
            }
          else if (e) {
            let a = (t, r, n) =>
              null == e[t]
                ? n
                : (typeof e[t] !== r &&
                    f.throwArgumentError(
                      "invalid fixed format (" + t + " not " + r + ")",
                      "format." + t,
                      e[t]
                    ),
                  e[t]);
            (t = a("signed", "boolean", t)),
              (r = a("width", "number", r)),
              (n = a("decimals", "number", n));
          }
          return (
            r % 8 &&
              f.throwArgumentError(
                "invalid fixed format width (not byte aligned)",
                "format.width",
                r
              ),
            n > 80 &&
              f.throwArgumentError(
                "invalid fixed format (decimals too large)",
                "format.decimals",
                n
              ),
            new p(c, t, r, n)
          );
        }
      }
      class g {
        constructor(e, t, r, n) {
          e !== c &&
            f.throwError(
              "cannot use FixedNumber constructor; use FixedNumber.from",
              a.Vy.errors.UNSUPPORTED_OPERATION,
              { operation: "new FixedFormat" }
            ),
            (this.format = n),
            (this._hex = t),
            (this._value = r),
            (this._isFixedNumber = !0),
            Object.freeze(this);
        }
        _checkFormat(e) {
          this.format.name !== e.format.name &&
            f.throwArgumentError(
              "incompatible format; use fixedNumber.toFormat",
              "other",
              e
            );
        }
        addUnsafe(e) {
          this._checkFormat(e);
          let t = b(this._value, this.format.decimals),
            r = b(e._value, e.format.decimals);
          return g.fromValue(t.add(r), this.format.decimals, this.format);
        }
        subUnsafe(e) {
          this._checkFormat(e);
          let t = b(this._value, this.format.decimals),
            r = b(e._value, e.format.decimals);
          return g.fromValue(t.sub(r), this.format.decimals, this.format);
        }
        mulUnsafe(e) {
          this._checkFormat(e);
          let t = b(this._value, this.format.decimals),
            r = b(e._value, e.format.decimals);
          return g.fromValue(
            t.mul(r).div(this.format._multiplier),
            this.format.decimals,
            this.format
          );
        }
        divUnsafe(e) {
          this._checkFormat(e);
          let t = b(this._value, this.format.decimals),
            r = b(e._value, e.format.decimals);
          return g.fromValue(
            t.mul(this.format._multiplier).div(r),
            this.format.decimals,
            this.format
          );
        }
        floor() {
          let e = this.toString().split(".");
          1 === e.length && e.push("0");
          let t = g.from(e[0], this.format),
            r = !e[1].match(/^(0*)$/);
          return (
            this.isNegative() && r && (t = t.subUnsafe(m.toFormat(t.format))), t
          );
        }
        ceiling() {
          let e = this.toString().split(".");
          1 === e.length && e.push("0");
          let t = g.from(e[0], this.format),
            r = !e[1].match(/^(0*)$/);
          return (
            !this.isNegative() && r && (t = t.addUnsafe(m.toFormat(t.format))),
            t
          );
        }
        round(e) {
          null == e && (e = 0);
          let t = this.toString().split(".");
          if (
            (1 === t.length && t.push("0"),
            (e < 0 || e > 80 || e % 1) &&
              f.throwArgumentError("invalid decimal count", "decimals", e),
            t[1].length <= e)
          )
            return this;
          let r = g.from("1" + u.substring(0, e), this.format),
            n = y.toFormat(this.format);
          return this.mulUnsafe(r).addUnsafe(n).floor().divUnsafe(r);
        }
        isZero() {
          return "0.0" === this._value || "0" === this._value;
        }
        isNegative() {
          return "-" === this._value[0];
        }
        toString() {
          return this._value;
        }
        toHexString(e) {
          if (null == e) return this._hex;
          e % 8 && f.throwArgumentError("invalid byte width", "width", e);
          let t = o.gH
            .from(this._hex)
            .fromTwos(this.format.width)
            .toTwos(e)
            .toHexString();
          return (0, n.bj)(t, e / 8);
        }
        toUnsafeFloat() {
          return parseFloat(this.toString());
        }
        toFormat(e) {
          return g.fromString(this._value, e);
        }
        static fromValue(e, t, r) {
          return (
            null != r || null == t || (0, o.YR)(t) || ((r = t), (t = null)),
            null == t && (t = 0),
            null == r && (r = "fixed"),
            g.fromString(h(e, t), p.from(r))
          );
        }
        static fromString(e, t) {
          null == t && (t = "fixed");
          let r = p.from(t),
            a = b(e, r.decimals);
          !r.signed &&
            a.lt(s) &&
            x("unsigned value cannot be negative", "overflow", "value", e);
          let i = null;
          return (
            r.signed
              ? (i = a.toTwos(r.width).toHexString())
              : ((i = a.toHexString()), (i = (0, n.bj)(i, r.width / 8))),
            new g(c, i, h(a, r.decimals), r)
          );
        }
        static fromBytes(e, t) {
          null == t && (t = "fixed");
          let r = p.from(t);
          if ((0, n.k9)(e).length > r.width / 8) throw Error("overflow");
          let a = o.gH.from(e);
          return (
            r.signed && (a = a.fromTwos(r.width)),
            new g(
              c,
              a.toTwos(+!r.signed + r.width).toHexString(),
              h(a, r.decimals),
              r
            )
          );
        }
        static from(e, t) {
          if ("string" == typeof e) return g.fromString(e, t);
          if ((0, n.aY)(e)) return g.fromBytes(e, t);
          try {
            return g.fromValue(e, 0, t);
          } catch (e) {
            if (e.code !== a.Vy.errors.INVALID_ARGUMENT) throw e;
          }
          return f.throwArgumentError("invalid FixedNumber value", "value", e);
        }
        static isFixedNumber(e) {
          return !!(e && e._isFixedNumber);
        }
      }
      let m = g.from(1),
        y = g.from("0.5"),
        v =
          (new a.Vy("units/5.8.0"),
          ["wei", "kwei", "mwei", "gwei", "szabo", "finney", "ether"]);
      function w(e, t) {
        if ("string" == typeof t) {
          let e = v.indexOf(t);
          -1 !== e && (t = 3 * e);
        }
        return h(e, null != t ? t : 18);
      }
    },
    9516: (e, t, r) => {
      "use strict";
      r.d(t, { uW: () => eu });
      var n = r(68652),
        a = r(85700),
        i = r(61157),
        o = r(45849),
        f = r(53099),
        c = r(193),
        s = r(30299),
        d = r(13235),
        x = r(84784),
        u = r(14606);
      function l(e, t, r, n, a) {
        let i, f, c;
        (e = (0, o.k9)(e)), (t = (0, o.k9)(t));
        let s = 1,
          d = new Uint8Array(n),
          x = new Uint8Array(t.length + 4);
        x.set(t);
        for (let l = 1; l <= s; l++) {
          (x[t.length] = (l >> 24) & 255),
            (x[t.length + 1] = (l >> 16) & 255),
            (x[t.length + 2] = (l >> 8) & 255),
            (x[t.length + 3] = 255 & l);
          let h = (0, o.k9)((0, u.L5)(a, e, x));
          i ||
            ((c = new Uint8Array((i = h.length))),
            (s = Math.ceil(n / i)),
            (f = n - (s - 1) * i)),
            c.set(h);
          for (let t = 1; t < r; t++) {
            h = (0, o.k9)((0, u.L5)(a, e, h));
            for (let e = 0; e < i; e++) c[e] ^= h[e];
          }
          let b = (l - 1) * i,
            p = l === s ? f : i;
          d.set((0, o.k9)(c).slice(0, p), b);
        }
        return (0, o.c$)(d);
      }
      var h = r(49435),
        b = r(6861),
        p = r(87105),
        g = r(80977),
        m = r(83777),
        y = r(83928);
      let v = new y.Vy("wordlists/5.8.0");
      class w {
        constructor(e) {
          v.checkAbstract(new.target, w), (0, h.yY)(this, "locale", e);
        }
        split(e) {
          return e.toLowerCase().split(/ +/g);
        }
        join(e) {
          return e.join(" ");
        }
        static check(e) {
          let t = [];
          for (let r = 0; r < 2048; r++) {
            let n = e.getWord(r);
            if (r !== e.getWordIndex(n)) return "0x";
            t.push(n);
          }
          return (0, m.id)(t.join("\n") + "\n");
        }
        static register(e, t) {
          t || (t = e.locale);
        }
      }
      let E = null;
      function S(e) {
        if (
          null == E &&
          ((E =
            "AbandonAbilityAbleAboutAboveAbsentAbsorbAbstractAbsurdAbuseAccessAccidentAccountAccuseAchieveAcidAcousticAcquireAcrossActActionActorActressActualAdaptAddAddictAddressAdjustAdmitAdultAdvanceAdviceAerobicAffairAffordAfraidAgainAgeAgentAgreeAheadAimAirAirportAisleAlarmAlbumAlcoholAlertAlienAllAlleyAllowAlmostAloneAlphaAlreadyAlsoAlterAlwaysAmateurAmazingAmongAmountAmusedAnalystAnchorAncientAngerAngleAngryAnimalAnkleAnnounceAnnualAnotherAnswerAntennaAntiqueAnxietyAnyApartApologyAppearAppleApproveAprilArchArcticAreaArenaArgueArmArmedArmorArmyAroundArrangeArrestArriveArrowArtArtefactArtistArtworkAskAspectAssaultAssetAssistAssumeAsthmaAthleteAtomAttackAttendAttitudeAttractAuctionAuditAugustAuntAuthorAutoAutumnAverageAvocadoAvoidAwakeAwareAwayAwesomeAwfulAwkwardAxisBabyBachelorBaconBadgeBagBalanceBalconyBallBambooBananaBannerBarBarelyBargainBarrelBaseBasicBasketBattleBeachBeanBeautyBecauseBecomeBeefBeforeBeginBehaveBehindBelieveBelowBeltBenchBenefitBestBetrayBetterBetweenBeyondBicycleBidBikeBindBiologyBirdBirthBitterBlackBladeBlameBlanketBlastBleakBlessBlindBloodBlossomBlouseBlueBlurBlushBoardBoatBodyBoilBombBoneBonusBookBoostBorderBoringBorrowBossBottomBounceBoxBoyBracketBrainBrandBrassBraveBreadBreezeBrickBridgeBriefBrightBringBriskBroccoliBrokenBronzeBroomBrotherBrownBrushBubbleBuddyBudgetBuffaloBuildBulbBulkBulletBundleBunkerBurdenBurgerBurstBusBusinessBusyButterBuyerBuzzCabbageCabinCableCactusCageCakeCallCalmCameraCampCanCanalCancelCandyCannonCanoeCanvasCanyonCapableCapitalCaptainCarCarbonCardCargoCarpetCarryCartCaseCashCasinoCastleCasualCatCatalogCatchCategoryCattleCaughtCauseCautionCaveCeilingCeleryCementCensusCenturyCerealCertainChairChalkChampionChangeChaosChapterChargeChaseChatCheapCheckCheeseChefCherryChestChickenChiefChildChimneyChoiceChooseChronicChuckleChunkChurnCigarCinnamonCircleCitizenCityCivilClaimClapClarifyClawClayCleanClerkCleverClickClientCliffClimbClinicClipClockClogCloseClothCloudClownClubClumpClusterClutchCoachCoastCoconutCodeCoffeeCoilCoinCollectColorColumnCombineComeComfortComicCommonCompanyConcertConductConfirmCongressConnectConsiderControlConvinceCookCoolCopperCopyCoralCoreCornCorrectCostCottonCouchCountryCoupleCourseCousinCoverCoyoteCrackCradleCraftCramCraneCrashCraterCrawlCrazyCreamCreditCreekCrewCricketCrimeCrispCriticCropCrossCrouchCrowdCrucialCruelCruiseCrumbleCrunchCrushCryCrystalCubeCultureCupCupboardCuriousCurrentCurtainCurveCushionCustomCuteCycleDadDamageDampDanceDangerDaringDashDaughterDawnDayDealDebateDebrisDecadeDecemberDecideDeclineDecorateDecreaseDeerDefenseDefineDefyDegreeDelayDeliverDemandDemiseDenialDentistDenyDepartDependDepositDepthDeputyDeriveDescribeDesertDesignDeskDespairDestroyDetailDetectDevelopDeviceDevoteDiagramDialDiamondDiaryDiceDieselDietDifferDigitalDignityDilemmaDinnerDinosaurDirectDirtDisagreeDiscoverDiseaseDishDismissDisorderDisplayDistanceDivertDivideDivorceDizzyDoctorDocumentDogDollDolphinDomainDonateDonkeyDonorDoorDoseDoubleDoveDraftDragonDramaDrasticDrawDreamDressDriftDrillDrinkDripDriveDropDrumDryDuckDumbDuneDuringDustDutchDutyDwarfDynamicEagerEagleEarlyEarnEarthEasilyEastEasyEchoEcologyEconomyEdgeEditEducateEffortEggEightEitherElbowElderElectricElegantElementElephantElevatorEliteElseEmbarkEmbodyEmbraceEmergeEmotionEmployEmpowerEmptyEnableEnactEndEndlessEndorseEnemyEnergyEnforceEngageEngineEnhanceEnjoyEnlistEnoughEnrichEnrollEnsureEnterEntireEntryEnvelopeEpisodeEqualEquipEraEraseErodeErosionErrorEruptEscapeEssayEssenceEstateEternalEthicsEvidenceEvilEvokeEvolveExactExampleExcessExchangeExciteExcludeExcuseExecuteExerciseExhaustExhibitExileExistExitExoticExpandExpectExpireExplainExposeExpressExtendExtraEyeEyebrowFabricFaceFacultyFadeFaintFaithFallFalseFameFamilyFamousFanFancyFantasyFarmFashionFatFatalFatherFatigueFaultFavoriteFeatureFebruaryFederalFeeFeedFeelFemaleFenceFestivalFetchFeverFewFiberFictionFieldFigureFileFilmFilterFinalFindFineFingerFinishFireFirmFirstFiscalFishFitFitnessFixFlagFlameFlashFlatFlavorFleeFlightFlipFloatFlockFloorFlowerFluidFlushFlyFoamFocusFogFoilFoldFollowFoodFootForceForestForgetForkFortuneForumForwardFossilFosterFoundFoxFragileFrameFrequentFreshFriendFringeFrogFrontFrostFrownFrozenFruitFuelFunFunnyFurnaceFuryFutureGadgetGainGalaxyGalleryGameGapGarageGarbageGardenGarlicGarmentGasGaspGateGatherGaugeGazeGeneralGeniusGenreGentleGenuineGestureGhostGiantGiftGiggleGingerGiraffeGirlGiveGladGlanceGlareGlassGlideGlimpseGlobeGloomGloryGloveGlowGlueGoatGoddessGoldGoodGooseGorillaGospelGossipGovernGownGrabGraceGrainGrantGrapeGrassGravityGreatGreenGridGriefGritGroceryGroupGrowGruntGuardGuessGuideGuiltGuitarGunGymHabitHairHalfHammerHamsterHandHappyHarborHardHarshHarvestHatHaveHawkHazardHeadHealthHeartHeavyHedgehogHeightHelloHelmetHelpHenHeroHiddenHighHillHintHipHireHistoryHobbyHockeyHoldHoleHolidayHollowHomeHoneyHoodHopeHornHorrorHorseHospitalHostHotelHourHoverHubHugeHumanHumbleHumorHundredHungryHuntHurdleHurryHurtHusbandHybridIceIconIdeaIdentifyIdleIgnoreIllIllegalIllnessImageImitateImmenseImmuneImpactImposeImproveImpulseInchIncludeIncomeIncreaseIndexIndicateIndoorIndustryInfantInflictInformInhaleInheritInitialInjectInjuryInmateInnerInnocentInputInquiryInsaneInsectInsideInspireInstallIntactInterestIntoInvestInviteInvolveIronIslandIsolateIssueItemIvoryJacketJaguarJarJazzJealousJeansJellyJewelJobJoinJokeJourneyJoyJudgeJuiceJumpJungleJuniorJunkJustKangarooKeenKeepKetchupKeyKickKidKidneyKindKingdomKissKitKitchenKiteKittenKiwiKneeKnifeKnockKnowLabLabelLaborLadderLadyLakeLampLanguageLaptopLargeLaterLatinLaughLaundryLavaLawLawnLawsuitLayerLazyLeaderLeafLearnLeaveLectureLeftLegLegalLegendLeisureLemonLendLengthLensLeopardLessonLetterLevelLiarLibertyLibraryLicenseLifeLiftLightLikeLimbLimitLinkLionLiquidListLittleLiveLizardLoadLoanLobsterLocalLockLogicLonelyLongLoopLotteryLoudLoungeLoveLoyalLuckyLuggageLumberLunarLunchLuxuryLyricsMachineMadMagicMagnetMaidMailMainMajorMakeMammalManManageMandateMangoMansionManualMapleMarbleMarchMarginMarineMarketMarriageMaskMassMasterMatchMaterialMathMatrixMatterMaximumMazeMeadowMeanMeasureMeatMechanicMedalMediaMelodyMeltMemberMemoryMentionMenuMercyMergeMeritMerryMeshMessageMetalMethodMiddleMidnightMilkMillionMimicMindMinimumMinorMinuteMiracleMirrorMiseryMissMistakeMixMixedMixtureMobileModelModifyMomMomentMonitorMonkeyMonsterMonthMoonMoralMoreMorningMosquitoMotherMotionMotorMountainMouseMoveMovieMuchMuffinMuleMultiplyMuscleMuseumMushroomMusicMustMutualMyselfMysteryMythNaiveNameNapkinNarrowNastyNationNatureNearNeckNeedNegativeNeglectNeitherNephewNerveNestNetNetworkNeutralNeverNewsNextNiceNightNobleNoiseNomineeNoodleNormalNorthNoseNotableNoteNothingNoticeNovelNowNuclearNumberNurseNutOakObeyObjectObligeObscureObserveObtainObviousOccurOceanOctoberOdorOffOfferOfficeOftenOilOkayOldOliveOlympicOmitOnceOneOnionOnlineOnlyOpenOperaOpinionOpposeOptionOrangeOrbitOrchardOrderOrdinaryOrganOrientOriginalOrphanOstrichOtherOutdoorOuterOutputOutsideOvalOvenOverOwnOwnerOxygenOysterOzonePactPaddlePagePairPalacePalmPandaPanelPanicPantherPaperParadeParentParkParrotPartyPassPatchPathPatientPatrolPatternPausePavePaymentPeacePeanutPearPeasantPelicanPenPenaltyPencilPeoplePepperPerfectPermitPersonPetPhonePhotoPhrasePhysicalPianoPicnicPicturePiecePigPigeonPillPilotPinkPioneerPipePistolPitchPizzaPlacePlanetPlasticPlatePlayPleasePledgePluckPlugPlungePoemPoetPointPolarPolePolicePondPonyPoolPopularPortionPositionPossiblePostPotatoPotteryPovertyPowderPowerPracticePraisePredictPreferPreparePresentPrettyPreventPricePridePrimaryPrintPriorityPrisonPrivatePrizeProblemProcessProduceProfitProgramProjectPromoteProofPropertyProsperProtectProudProvidePublicPuddingPullPulpPulsePumpkinPunchPupilPuppyPurchasePurityPurposePursePushPutPuzzlePyramidQualityQuantumQuarterQuestionQuickQuitQuizQuoteRabbitRaccoonRaceRackRadarRadioRailRainRaiseRallyRampRanchRandomRangeRapidRareRateRatherRavenRawRazorReadyRealReasonRebelRebuildRecallReceiveRecipeRecordRecycleReduceReflectReformRefuseRegionRegretRegularRejectRelaxReleaseReliefRelyRemainRememberRemindRemoveRenderRenewRentReopenRepairRepeatReplaceReportRequireRescueResembleResistResourceResponseResultRetireRetreatReturnReunionRevealReviewRewardRhythmRibRibbonRiceRichRideRidgeRifleRightRigidRingRiotRippleRiskRitualRivalRiverRoadRoastRobotRobustRocketRomanceRoofRookieRoomRoseRotateRoughRoundRouteRoyalRubberRudeRugRuleRunRunwayRuralSadSaddleSadnessSafeSailSaladSalmonSalonSaltSaluteSameSampleSandSatisfySatoshiSauceSausageSaveSayScaleScanScareScatterSceneSchemeSchoolScienceScissorsScorpionScoutScrapScreenScriptScrubSeaSearchSeasonSeatSecondSecretSectionSecuritySeedSeekSegmentSelectSellSeminarSeniorSenseSentenceSeriesServiceSessionSettleSetupSevenShadowShaftShallowShareShedShellSheriffShieldShiftShineShipShiverShockShoeShootShopShortShoulderShoveShrimpShrugShuffleShySiblingSickSideSiegeSightSignSilentSilkSillySilverSimilarSimpleSinceSingSirenSisterSituateSixSizeSkateSketchSkiSkillSkinSkirtSkullSlabSlamSleepSlenderSliceSlideSlightSlimSloganSlotSlowSlushSmallSmartSmileSmokeSmoothSnackSnakeSnapSniffSnowSoapSoccerSocialSockSodaSoftSolarSoldierSolidSolutionSolveSomeoneSongSoonSorrySortSoulSoundSoupSourceSouthSpaceSpareSpatialSpawnSpeakSpecialSpeedSpellSpendSphereSpiceSpiderSpikeSpinSpiritSplitSpoilSponsorSpoonSportSpotSpraySpreadSpringSpySquareSqueezeSquirrelStableStadiumStaffStageStairsStampStandStartStateStaySteakSteelStemStepStereoStickStillStingStockStomachStoneStoolStoryStoveStrategyStreetStrikeStrongStruggleStudentStuffStumbleStyleSubjectSubmitSubwaySuccessSuchSuddenSufferSugarSuggestSuitSummerSunSunnySunsetSuperSupplySupremeSureSurfaceSurgeSurpriseSurroundSurveySuspectSustainSwallowSwampSwapSwarmSwearSweetSwiftSwimSwingSwitchSwordSymbolSymptomSyrupSystemTableTackleTagTailTalentTalkTankTapeTargetTaskTasteTattooTaxiTeachTeamTellTenTenantTennisTentTermTestTextThankThatThemeThenTheoryThereTheyThingThisThoughtThreeThriveThrowThumbThunderTicketTideTigerTiltTimberTimeTinyTipTiredTissueTitleToastTobaccoTodayToddlerToeTogetherToiletTokenTomatoTomorrowToneTongueTonightToolToothTopTopicToppleTorchTornadoTortoiseTossTotalTouristTowardTowerTownToyTrackTradeTrafficTragicTrainTransferTrapTrashTravelTrayTreatTreeTrendTrialTribeTrickTriggerTrimTripTrophyTroubleTruckTrueTrulyTrumpetTrustTruthTryTubeTuitionTumbleTunaTunnelTurkeyTurnTurtleTwelveTwentyTwiceTwinTwistTwoTypeTypicalUglyUmbrellaUnableUnawareUncleUncoverUnderUndoUnfairUnfoldUnhappyUniformUniqueUnitUniverseUnknownUnlockUntilUnusualUnveilUpdateUpgradeUpholdUponUpperUpsetUrbanUrgeUsageUseUsedUsefulUselessUsualUtilityVacantVacuumVagueValidValleyValveVanVanishVaporVariousVastVaultVehicleVelvetVendorVentureVenueVerbVerifyVersionVeryVesselVeteranViableVibrantViciousVictoryVideoViewVillageVintageViolinVirtualVirusVisaVisitVisualVitalVividVocalVoiceVoidVolcanoVolumeVoteVoyageWageWagonWaitWalkWallWalnutWantWarfareWarmWarriorWashWaspWasteWaterWaveWayWealthWeaponWearWeaselWeatherWebWeddingWeekendWeirdWelcomeWestWetWhaleWhatWheatWheelWhenWhereWhipWhisperWideWidthWifeWildWillWinWindowWineWingWinkWinnerWinterWireWisdomWiseWishWitnessWolfWomanWonderWoodWoolWordWorkWorldWorryWorthWrapWreckWrestleWristWriteWrongYardYearYellowYouYoungYouthZebraZeroZoneZoo"
              .replace(/([A-Z])/g, " $1")
              .toLowerCase()
              .substring(1)
              .split(" ")),
          "0x3c8acc1e7b08d8e76f9fda015ef48dc8c710a73cb7e0f77b2c18a9b5a7adde60" !==
            w.check(e))
        )
          throw ((E = null), Error("BIP39 Wordlist for en (English) FAILED"));
      }
      class A extends w {
        constructor() {
          super("en");
        }
        getWord(e) {
          return S(this), E[e];
        }
        getWordIndex(e) {
          return S(this), E.indexOf(e);
        }
      }
      let _ = new A();
      w.register(_);
      let P = { en: _ },
        R = new y.Vy("hdnode/5.8.0"),
        C = x.gH.from(
          "0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"
        ),
        k = (0, c.YW)("Bitcoin seed");
      function N(e) {
        return ((1 << e) - 1) << (8 - e);
      }
      function I(e) {
        return (0, o.bj)((0, o.c$)(e), 32);
      }
      function T(e) {
        return d.zn.encode(
          (0, o.xW)([e, (0, o.Ab)((0, u.sc)((0, u.sc)(e)), 0, 4)])
        );
      }
      function O(e) {
        if (null == e) return P.en;
        if ("string" == typeof e) {
          let t = P[e];
          return (
            null == t && R.throwArgumentError("unknown locale", "wordlist", e),
            t
          );
        }
        return e;
      }
      let F = {},
        U = "m/44'/60'/0'/0/0";
      class M {
        constructor(e, t, r, n, a, i, f, c) {
          if (e !== F)
            throw Error("HDNode constructor cannot be called directly");
          if (t) {
            let e = new b.hR(t);
            (0, h.yY)(this, "privateKey", e.privateKey),
              (0, h.yY)(this, "publicKey", e.compressedPublicKey);
          } else
            (0, h.yY)(this, "privateKey", null),
              (0, h.yY)(this, "publicKey", (0, o.c$)(r));
          (0, h.yY)(this, "parentFingerprint", n),
            (0, h.yY)(
              this,
              "fingerprint",
              (0, o.Ab)((0, u.HE)((0, u.sc)(this.publicKey)), 0, 4)
            ),
            (0, h.yY)(this, "address", (0, g.Kt)(this.publicKey)),
            (0, h.yY)(this, "chainCode", a),
            (0, h.yY)(this, "index", i),
            (0, h.yY)(this, "depth", f),
            null == c
              ? ((0, h.yY)(this, "mnemonic", null),
                (0, h.yY)(this, "path", null))
              : "string" == typeof c
              ? ((0, h.yY)(this, "mnemonic", null), (0, h.yY)(this, "path", c))
              : ((0, h.yY)(this, "mnemonic", c),
                (0, h.yY)(this, "path", c.path));
        }
        get extendedKey() {
          if (this.depth >= 256) throw Error("Depth too large!");
          return T(
            (0, o.xW)([
              null != this.privateKey ? "0x0488ADE4" : "0x0488B21E",
              (0, o.c$)(this.depth),
              this.parentFingerprint,
              (0, o.bj)((0, o.c$)(this.index), 4),
              this.chainCode,
              null != this.privateKey
                ? (0, o.xW)(["0x00", this.privateKey])
                : this.publicKey,
            ])
          );
        }
        neuter() {
          return new M(
            F,
            null,
            this.publicKey,
            this.parentFingerprint,
            this.chainCode,
            this.index,
            this.depth,
            this.path
          );
        }
        _derive(e) {
          if (e > 0xffffffff) throw Error("invalid index - " + String(e));
          let t = this.path;
          t && (t += "/" + (0x7fffffff & e));
          let r = new Uint8Array(37);
          if (0x80000000 & e) {
            if (!this.privateKey)
              throw Error("cannot derive child of neutered node");
            r.set((0, o.k9)(this.privateKey), 1), t && (t += "'");
          } else r.set((0, o.k9)(this.publicKey));
          for (let t = 24; t >= 0; t -= 8)
            r[33 + (t >> 3)] = (e >> (24 - t)) & 255;
          let n = (0, o.k9)((0, u.L5)(p.q.sha512, this.chainCode, r)),
            a = n.slice(0, 32),
            i = n.slice(32),
            f = null,
            c = null;
          this.privateKey
            ? (f = I(x.gH.from(a).add(this.privateKey).mod(C)))
            : (c = new b.hR((0, o.c$)(a))._addPoint(this.publicKey));
          let s = t,
            d = this.mnemonic;
          return (
            d &&
              (s = Object.freeze({
                phrase: d.phrase,
                path: t,
                locale: d.locale || "en",
              })),
            new M(F, f, c, this.fingerprint, I(i), e, this.depth + 1, s)
          );
        }
        derivePath(e) {
          let t = e.split("/");
          if (0 === t.length || ("m" === t[0] && 0 !== this.depth))
            throw Error("invalid path - " + e);
          "m" === t[0] && t.shift();
          let r = this;
          for (let e = 0; e < t.length; e++) {
            let n = t[e];
            if (n.match(/^[0-9]+'$/)) {
              let e = parseInt(n.substring(0, n.length - 1));
              if (e >= 0x80000000) throw Error("invalid path index - " + n);
              r = r._derive(0x80000000 + e);
            } else if (n.match(/^[0-9]+$/)) {
              let e = parseInt(n);
              if (e >= 0x80000000) throw Error("invalid path index - " + n);
              r = r._derive(e);
            } else throw Error("invalid path component - " + n);
          }
          return r;
        }
        static _fromSeed(e, t) {
          let r = (0, o.k9)(e);
          if (r.length < 16 || r.length > 64) throw Error("invalid seed");
          let n = (0, o.k9)((0, u.L5)(p.q.sha512, k, r));
          return new M(
            F,
            I(n.slice(0, 32)),
            null,
            "0x00000000",
            I(n.slice(32)),
            0,
            0,
            t
          );
        }
        static fromMnemonic(e, t, r) {
          return (
            (r = O(r)),
            (e = L(D(e, r), r)),
            M._fromSeed(
              (function (e, t) {
                t || (t = "");
                let r = (0, c.YW)("mnemonic" + t, c.dz.NFKD);
                return l((0, c.YW)(e, c.dz.NFKD), r, 2048, 64, "sha512");
              })(e, t),
              { phrase: e, path: "m", locale: r.locale }
            )
          );
        }
        static fromSeed(e) {
          return M._fromSeed(e, null);
        }
        static fromExtendedKey(e) {
          let t = d.zn.decode(e);
          (82 !== t.length || T(t.slice(0, 78)) !== e) &&
            R.throwArgumentError(
              "invalid extended key",
              "extendedKey",
              "[REDACTED]"
            );
          let r = t[4],
            n = (0, o.c$)(t.slice(5, 9)),
            a = parseInt((0, o.c$)(t.slice(9, 13)).substring(2), 16),
            i = (0, o.c$)(t.slice(13, 45)),
            f = t.slice(45, 78);
          switch ((0, o.c$)(t.slice(0, 4))) {
            case "0x0488b21e":
            case "0x043587cf":
              return new M(F, null, (0, o.c$)(f), n, i, a, r, null);
            case "0x0488ade4":
            case "0x04358394 ":
              if (0 !== f[0]) break;
              return new M(F, (0, o.c$)(f.slice(1)), null, n, i, a, r, null);
          }
          return R.throwArgumentError(
            "invalid extended key",
            "extendedKey",
            "[REDACTED]"
          );
        }
      }
      function D(e, t) {
        (t = O(t)), R.checkNormalize();
        let r = t.split(e);
        if (r.length % 3 != 0) throw Error("invalid mnemonic");
        let n = (0, o.k9)(new Uint8Array(Math.ceil((11 * r.length) / 8))),
          a = 0;
        for (let e = 0; e < r.length; e++) {
          let i = t.getWordIndex(r[e].normalize("NFKD"));
          if (-1 === i) throw Error("invalid mnemonic");
          for (let e = 0; e < 11; e++)
            i & (1 << (10 - e)) && (n[a >> 3] |= 1 << (7 - (a % 8))), a++;
        }
        let i = (32 * r.length) / 3,
          f = N(r.length / 3);
        if (
          ((0, o.k9)((0, u.sc)(n.slice(0, i / 8)))[0] & f) !=
          (n[n.length - 1] & f)
        )
          throw Error("invalid checksum");
        return (0, o.c$)(n.slice(0, i / 8));
      }
      function L(e, t) {
        if (
          ((t = O(t)),
          (e = (0, o.k9)(e)).length % 4 != 0 || e.length < 16 || e.length > 32)
        )
          throw Error("invalid entropy");
        let r = [0],
          n = 11;
        for (let t = 0; t < e.length; t++)
          n > 8
            ? ((r[r.length - 1] <<= 8), (r[r.length - 1] |= e[t]), (n -= 8))
            : ((r[r.length - 1] <<= n),
              (r[r.length - 1] |= e[t] >> (8 - n)),
              r.push(e[t] & ((1 << (8 - n)) - 1)),
              (n += 3));
        let a = e.length / 4,
          i = (0, o.k9)((0, u.sc)(e))[0] & N(a);
        return (
          (r[r.length - 1] <<= a),
          (r[r.length - 1] |= i >> (8 - a)),
          t.join(r.map((e) => t.getWord(e)))
        );
      }
      let B = new y.Vy("random/5.8.0"),
        j = (function () {
          if ("undefined" != typeof self) return self;
          if ("undefined" != typeof window) return window;
          if (void 0 !== r.g) return r.g;
          throw Error("unable to locate global object");
        })(),
        z = j.crypto || j.msCrypto;
      function V(e) {
        (e <= 0 || e > 1024 || e % 1 || e != e) &&
          B.throwArgumentError("invalid length", "length", e);
        let t = new Uint8Array(e);
        return z.getRandomValues(t), (0, o.k9)(t);
      }
      (z && z.getRandomValues) ||
        (B.warn("WARNING: Missing strong random number source"),
        (z = {
          getRandomValues: function (e) {
            return B.throwError(
              "no secure random source avaialble",
              y.Vy.errors.UNSUPPORTED_OPERATION,
              { operation: "crypto.getRandomValues" }
            );
          },
        }));
      var K = r(33781),
        G = r.n(K),
        H = r(2742),
        q = r.n(H);
      function W(e) {
        return (
          "string" == typeof e && "0x" !== e.substring(0, 2) && (e = "0x" + e),
          (0, o.k9)(e)
        );
      }
      function $(e, t) {
        for (e = String(e); e.length < t; ) e = "0" + e;
        return e;
      }
      function J(e) {
        return "string" == typeof e ? (0, c.YW)(e, c.dz.NFKC) : (0, o.k9)(e);
      }
      function Y(e, t) {
        let r = e,
          n = t.toLowerCase().split("/");
        for (let e = 0; e < n.length; e++) {
          let t = null;
          for (let a in r)
            if (a.toLowerCase() === n[e]) {
              t = r[a];
              break;
            }
          if (null === t) return null;
          r = t;
        }
        return r;
      }
      let X = "json-wallets/5.8.0",
        Z = new y.Vy(X);
      function Q(e) {
        return null != e && e.mnemonic && e.mnemonic.phrase;
      }
      class ee extends h.VY {
        isKeystoreAccount(e) {
          return !!(e && e._isKeystoreAccount);
        }
      }
      function et(e, t) {
        let r = W(Y(e, "crypto/ciphertext"));
        if (
          (0, o.c$)((0, f.S)((0, o.xW)([t.slice(16, 32), r]))).substring(2) !==
          Y(e, "crypto/mac").toLowerCase()
        )
          throw Error("invalid password");
        let a = (function (e, t, r) {
          if ("aes-128-ctr" === Y(e, "crypto/cipher")) {
            let n = W(Y(e, "crypto/cipherparams/iv")),
              a = new (G().Counter)(n),
              i = new (G().ModeOfOperation.ctr)(t, a);
            return (0, o.k9)(i.decrypt(r));
          }
          return null;
        })(e, t.slice(0, 16), r);
        a ||
          Z.throwError(
            "unsupported cipher",
            y.Vy.errors.UNSUPPORTED_OPERATION,
            { operation: "decrypt" }
          );
        let i = t.slice(32, 64),
          c = (0, g.Kt)(a);
        if (e.address) {
          let t = e.address.toLowerCase();
          if (
            ("0x" !== t.substring(0, 2) && (t = "0x" + t), (0, n.bv)(t) !== c)
          )
            throw Error("address mismatch");
        }
        let s = {
          _isKeystoreAccount: !0,
          address: c,
          privateKey: (0, o.c$)(a),
        };
        if ("0.1" === Y(e, "x-ethers/version")) {
          let t = W(Y(e, "x-ethers/mnemonicCiphertext")),
            r = W(Y(e, "x-ethers/mnemonicCounter")),
            n = new (G().Counter)(r),
            a = new (G().ModeOfOperation.ctr)(i, n),
            f = Y(e, "x-ethers/path") || U,
            c = Y(e, "x-ethers/locale") || "en",
            d = (0, o.k9)(a.decrypt(t));
          try {
            let e = L(d, c),
              t = M.fromMnemonic(e, null, c).derivePath(f);
            if (t.privateKey != s.privateKey) throw Error("mnemonic mismatch");
            s.mnemonic = t.mnemonic;
          } catch (e) {
            if (
              e.code !== y.Vy.errors.INVALID_ARGUMENT ||
              "wordlist" !== e.argument
            )
              throw e;
          }
        }
        return new ee(s);
      }
      function er(e, t, r, n, a) {
        return (0, o.k9)(l(e, t, r, n, a));
      }
      function en(e, t, r, n, a) {
        return Promise.resolve(er(e, t, r, n, a));
      }
      function ea(e, t, r, n, a) {
        let i = J(t),
          o = Y(e, "crypto/kdf");
        if (o && "string" == typeof o) {
          let t = function (e, t) {
            return Z.throwArgumentError(
              "invalid key-derivation function parameters",
              e,
              t
            );
          };
          if ("scrypt" === o.toLowerCase()) {
            let r = W(Y(e, "crypto/kdfparams/salt")),
              f = parseInt(Y(e, "crypto/kdfparams/n")),
              c = parseInt(Y(e, "crypto/kdfparams/r")),
              s = parseInt(Y(e, "crypto/kdfparams/p"));
            (f && c && s) || t("kdf", o), (f & (f - 1)) != 0 && t("N", f);
            let d = parseInt(Y(e, "crypto/kdfparams/dklen"));
            return 32 !== d && t("dklen", d), n(i, r, f, c, s, 64, a);
          }
          if ("pbkdf2" === o.toLowerCase()) {
            let n = W(Y(e, "crypto/kdfparams/salt")),
              a = null,
              o = Y(e, "crypto/kdfparams/prf");
            "hmac-sha256" === o
              ? (a = "sha256")
              : "hmac-sha512" === o
              ? (a = "sha512")
              : t("prf", o);
            let f = parseInt(Y(e, "crypto/kdfparams/c")),
              c = parseInt(Y(e, "crypto/kdfparams/dklen"));
            return 32 !== c && t("dklen", c), r(i, n, f, c, a);
          }
        }
        return Z.throwArgumentError(
          "unsupported key-derivation function",
          "kdf",
          o
        );
      }
      let ei = new y.Vy(X);
      class eo extends h.VY {
        isCrowdsaleAccount(e) {
          return !!(e && e._isCrowdsaleAccount);
        }
      }
      function ef(e, t) {
        let r = JSON.parse(e);
        t = J(t);
        let a = (0, n.bv)(Y(r, "ethaddr")),
          i = W(Y(r, "encseed"));
        (i && i.length % 16 == 0) ||
          ei.throwArgumentError("invalid encseed", "json", e);
        let s = (0, o.k9)(l(t, t, 2e3, 32, "sha256")).slice(0, 16),
          d = i.slice(0, 16),
          x = i.slice(16),
          u = new (G().ModeOfOperation.cbc)(s, d),
          h = G().padding.pkcs7.strip((0, o.k9)(u.decrypt(x))),
          b = "";
        for (let e = 0; e < h.length; e++) b += String.fromCharCode(h[e]);
        let p = (0, c.YW)(b);
        return new eo({
          _isCrowdsaleAccount: !0,
          address: a,
          privateKey: (0, f.S)(p),
        });
      }
      function ec(e) {
        let t = null;
        try {
          t = JSON.parse(e);
        } catch (e) {
          return !1;
        }
        return t.encseed && t.ethaddr;
      }
      function es(e) {
        let t = null;
        try {
          t = JSON.parse(e);
        } catch (e) {
          return !1;
        }
        return (
          !!t.version &&
          parseInt(t.version) === t.version &&
          3 === parseInt(t.version)
        );
      }
      var ed = function (e, t, r, n) {
        return new (r || (r = Promise))(function (a, i) {
          function o(e) {
            try {
              c(n.next(e));
            } catch (e) {
              i(e);
            }
          }
          function f(e) {
            try {
              c(n.throw(e));
            } catch (e) {
              i(e);
            }
          }
          function c(e) {
            var t;
            e.done
              ? a(e.value)
              : ((t = e.value) instanceof r
                  ? t
                  : new r(function (e) {
                      e(t);
                    })
                ).then(o, f);
          }
          c((n = n.apply(e, t || [])).next());
        });
      };
      let ex = new y.Vy("wallet/5.8.0");
      class eu extends i.l {
        constructor(e, t) {
          if (
            (super(),
            (function (e) {
              return (
                null != e && (0, o.Lo)(e.privateKey, 32) && null != e.address
              );
            })(e))
          ) {
            let t = new b.hR(e.privateKey);
            if (
              ((0, h.yY)(this, "_signingKey", () => t),
              (0, h.yY)(this, "address", (0, g.Kt)(this.publicKey)),
              this.address !== (0, n.bv)(e.address) &&
                ex.throwArgumentError(
                  "privateKey/address mismatch",
                  "privateKey",
                  "[REDACTED]"
                ),
              (function (e) {
                let t = e.mnemonic;
                return t && t.phrase;
              })(e))
            ) {
              let t = e.mnemonic;
              (0, h.yY)(this, "_mnemonic", () => ({
                phrase: t.phrase,
                path: t.path || U,
                locale: t.locale || "en",
              }));
              let r = this.mnemonic,
                n = M.fromMnemonic(r.phrase, null, r.locale).derivePath(r.path);
              (0, g.Kt)(n.privateKey) !== this.address &&
                ex.throwArgumentError(
                  "mnemonic/address mismatch",
                  "privateKey",
                  "[REDACTED]"
                );
            } else (0, h.yY)(this, "_mnemonic", () => null);
          } else {
            if (b.hR.isSigningKey(e))
              "secp256k1" !== e.curve &&
                ex.throwArgumentError(
                  "unsupported curve; must be secp256k1",
                  "privateKey",
                  "[REDACTED]"
                ),
                (0, h.yY)(this, "_signingKey", () => e);
            else {
              "string" == typeof e &&
                e.match(/^[0-9a-f]*$/i) &&
                64 === e.length &&
                (e = "0x" + e);
              let t = new b.hR(e);
              (0, h.yY)(this, "_signingKey", () => t);
            }
            (0, h.yY)(this, "_mnemonic", () => null),
              (0, h.yY)(this, "address", (0, g.Kt)(this.publicKey));
          }
          t &&
            !a.Kq.isProvider(t) &&
            ex.throwArgumentError("invalid provider", "provider", t),
            (0, h.yY)(this, "provider", t || null);
        }
        get mnemonic() {
          return this._mnemonic();
        }
        get privateKey() {
          return this._signingKey().privateKey;
        }
        get publicKey() {
          return this._signingKey().publicKey;
        }
        getAddress() {
          return Promise.resolve(this.address);
        }
        connect(e) {
          return new eu(this, e);
        }
        signTransaction(e) {
          return (0, h.k_)(e).then((t) => {
            null != t.from &&
              ((0, n.bv)(t.from) !== this.address &&
                ex.throwArgumentError(
                  "transaction from address mismatch",
                  "transaction.from",
                  e.from
                ),
              delete t.from);
            let r = this._signingKey().signDigest((0, f.S)((0, g.lK)(t)));
            return (0, g.lK)(t, r);
          });
        }
        signMessage(e) {
          return ed(this, void 0, void 0, function* () {
            var t;
            return (0,
            o.FU)(this._signingKey().signDigest(("string" == typeof (t = e) && (t = (0, c.YW)(t)), (0, f.S)((0, o.xW)([(0, c.YW)("\x19Ethereum Signed Message:\n"), (0, c.YW)(String(t.length)), t])))));
          });
        }
        _signTypedData(e, t, r) {
          return ed(this, void 0, void 0, function* () {
            let n = yield s.z.resolveNames(
              e,
              t,
              r,
              (e) => (
                null == this.provider &&
                  ex.throwError(
                    "cannot resolve ENS names without a provider",
                    y.Vy.errors.UNSUPPORTED_OPERATION,
                    { operation: "resolveName", value: e }
                  ),
                this.provider.resolveName(e)
              )
            );
            return (0,
            o.FU)(this._signingKey().signDigest(s.z.hash(n.domain, t, n.value)));
          });
        }
        encrypt(e, t, r) {
          if (
            ("function" != typeof t || r || ((r = t), (t = {})),
            r && "function" != typeof r)
          )
            throw Error("invalid callback");
          return (
            t || (t = {}),
            (function (e, t, r, a) {
              try {
                if ((0, n.bv)(e.address) !== (0, g.Kt)(e.privateKey))
                  throw Error("address/privateKey mismatch");
                if (Q(e)) {
                  let t = e.mnemonic;
                  if (
                    M.fromMnemonic(t.phrase, null, t.locale).derivePath(
                      t.path || U
                    ).privateKey != e.privateKey
                  )
                    throw Error("mnemonic mismatch");
                }
              } catch (e) {
                return Promise.reject(e);
              }
              "function" != typeof r || a || ((a = r), (r = {})), r || (r = {});
              let i = (0, o.k9)(e.privateKey),
                c = J(t),
                s = null,
                d = null,
                x = null;
              if (Q(e)) {
                let t = e.mnemonic;
                (s = (0, o.k9)(D(t.phrase, t.locale || "en"))),
                  (d = t.path || U),
                  (x = t.locale || "en");
              }
              let u = r.client;
              u || (u = "ethers.js");
              let l = null;
              l = r.salt ? (0, o.k9)(r.salt) : V(32);
              let h = null;
              if (r.iv) {
                if (16 !== (h = (0, o.k9)(r.iv)).length)
                  throw Error("invalid iv");
              } else h = V(16);
              let b = null;
              if (r.uuid) {
                if (16 !== (b = (0, o.k9)(r.uuid)).length)
                  throw Error("invalid uuid");
              } else b = V(16);
              let p = 131072,
                m = 8,
                y = 1;
              return (
                r.scrypt &&
                  (r.scrypt.N && (p = r.scrypt.N),
                  r.scrypt.r && (m = r.scrypt.r),
                  r.scrypt.p && (y = r.scrypt.p)),
                q()
                  .scrypt(c, l, p, m, y, 64, a)
                  .then((t) => {
                    let r = (t = (0, o.k9)(t)).slice(0, 16),
                      n = t.slice(16, 32),
                      a = t.slice(32, 64),
                      c = new (G().Counter)(h),
                      g = new (G().ModeOfOperation.ctr)(r, c),
                      v = (0, o.k9)(g.encrypt(i)),
                      w = (0, f.S)((0, o.xW)([n, v])),
                      E = {
                        address: e.address.substring(2).toLowerCase(),
                        id: (function (e) {
                          let t = (0, o.k9)(e);
                          (t[6] = (15 & t[6]) | 64), (t[8] = (63 & t[8]) | 128);
                          let r = (0, o.c$)(t);
                          return [
                            r.substring(2, 10),
                            r.substring(10, 14),
                            r.substring(14, 18),
                            r.substring(18, 22),
                            r.substring(22, 34),
                          ].join("-");
                        })(b),
                        version: 3,
                        crypto: {
                          cipher: "aes-128-ctr",
                          cipherparams: { iv: (0, o.c$)(h).substring(2) },
                          ciphertext: (0, o.c$)(v).substring(2),
                          kdf: "scrypt",
                          kdfparams: {
                            salt: (0, o.c$)(l).substring(2),
                            n: p,
                            dklen: 32,
                            p: y,
                            r: m,
                          },
                          mac: w.substring(2),
                        },
                      };
                    if (s) {
                      let e = V(16),
                        t = new (G().Counter)(e),
                        r = new (G().ModeOfOperation.ctr)(a, t),
                        n = (0, o.k9)(r.encrypt(s)),
                        i = new Date(),
                        f =
                          i.getUTCFullYear() +
                          "-" +
                          $(i.getUTCMonth() + 1, 2) +
                          "-" +
                          $(i.getUTCDate(), 2) +
                          "T" +
                          $(i.getUTCHours(), 2) +
                          "-" +
                          $(i.getUTCMinutes(), 2) +
                          "-" +
                          $(i.getUTCSeconds(), 2) +
                          ".0Z";
                      E["x-ethers"] = {
                        client: u,
                        gethFilename: "UTC--" + f + "--" + E.address,
                        mnemonicCounter: (0, o.c$)(e).substring(2),
                        mnemonicCiphertext: (0, o.c$)(n).substring(2),
                        path: d,
                        locale: x,
                        version: "0.1",
                      };
                    }
                    return JSON.stringify(E);
                  })
              );
            })(this, e, t, r)
          );
        }
        static createRandom(e) {
          let t = V(16);
          e || (e = {}),
            e.extraEntropy &&
              (t = (0, o.k9)(
                (0, o.Ab)((0, f.S)((0, o.xW)([t, e.extraEntropy])), 0, 16)
              ));
          let r = L(t, e.locale);
          return eu.fromMnemonic(r, e.path, e.locale);
        }
        static fromEncryptedJson(e, t, r) {
          return (function (e, t, r) {
            if (ec(e)) {
              r && r(0);
              let n = ef(e, t);
              return r && r(1), Promise.resolve(n);
            }
            return es(e)
              ? (function (e, t, r) {
                  var n, a, i, o;
                  return (
                    (n = this),
                    (a = void 0),
                    (i = void 0),
                    (o = function* () {
                      let n = JSON.parse(e),
                        a = yield ea(n, t, en, q().scrypt, r);
                      return et(n, a);
                    }),
                    new (i || (i = Promise))(function (e, t) {
                      function r(e) {
                        try {
                          c(o.next(e));
                        } catch (e) {
                          t(e);
                        }
                      }
                      function f(e) {
                        try {
                          c(o.throw(e));
                        } catch (e) {
                          t(e);
                        }
                      }
                      function c(t) {
                        var n;
                        t.done
                          ? e(t.value)
                          : ((n = t.value) instanceof i
                              ? n
                              : new i(function (e) {
                                  e(n);
                                })
                            ).then(r, f);
                      }
                      c((o = o.apply(n, a || [])).next());
                    })
                  );
                })(e, t, r)
              : Promise.reject(Error("invalid JSON wallet"));
          })(e, t, r).then((e) => new eu(e));
        }
        static fromEncryptedJsonSync(e, t) {
          return new eu(
            (function (e, t) {
              if (ec(e)) return ef(e, t);
              if (es(e)) {
                let r = JSON.parse(e),
                  n = ea(r, t, er, q().syncScrypt);
                return et(r, n);
              }
              throw Error("invalid JSON wallet");
            })(e, t)
          );
        }
        static fromMnemonic(e, t, r) {
          return t || (t = U), new eu(M.fromMnemonic(e, null, r).derivePath(t));
        }
      }
    },
    13235: (e, t, r) => {
      "use strict";
      r.d(t, { zn: () => o });
      var n = r(45849),
        a = r(49435);
      class i {
        constructor(e) {
          (0, a.yY)(this, "alphabet", e),
            (0, a.yY)(this, "base", e.length),
            (0, a.yY)(this, "_alphabetMap", {}),
            (0, a.yY)(this, "_leader", e.charAt(0));
          for (let t = 0; t < e.length; t++) this._alphabetMap[e.charAt(t)] = t;
        }
        encode(e) {
          let t = (0, n.k9)(e);
          if (0 === t.length) return "";
          let r = [0];
          for (let e = 0; e < t.length; ++e) {
            let n = t[e];
            for (let e = 0; e < r.length; ++e)
              (n += r[e] << 8),
                (r[e] = n % this.base),
                (n = (n / this.base) | 0);
            for (; n > 0; ) r.push(n % this.base), (n = (n / this.base) | 0);
          }
          let a = "";
          for (let e = 0; 0 === t[e] && e < t.length - 1; ++e)
            a += this._leader;
          for (let e = r.length - 1; e >= 0; --e) a += this.alphabet[r[e]];
          return a;
        }
        decode(e) {
          if ("string" != typeof e) throw TypeError("Expected String");
          let t = [];
          if (0 === e.length) return new Uint8Array(t);
          t.push(0);
          for (let r = 0; r < e.length; r++) {
            let n = this._alphabetMap[e[r]];
            if (void 0 === n)
              throw Error("Non-base" + this.base + " character");
            let a = n;
            for (let e = 0; e < t.length; ++e)
              (a += t[e] * this.base), (t[e] = 255 & a), (a >>= 8);
            for (; a > 0; ) t.push(255 & a), (a >>= 8);
          }
          for (let r = 0; e[r] === this._leader && r < e.length - 1; ++r)
            t.push(0);
          return (0, n.k9)(new Uint8Array(t.reverse()));
        }
      }
      new i("abcdefghijklmnopqrstuvwxyz234567");
      let o = new i(
        "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
      );
    },
    13656: (e, t, r) => {
      "use strict";
      var n = r(42539).rotr32;
      function a(e, t, r) {
        return (e & t) ^ (e & r) ^ (t & r);
      }
      (t.ft_1 = function (e, t, r, n) {
        var i;
        return 0 === e
          ? ((i = t) & r) ^ (~i & n)
          : 1 === e || 3 === e
          ? t ^ r ^ n
          : 2 === e
          ? a(t, r, n)
          : void 0;
      }),
        (t.ch32 = function (e, t, r) {
          return (e & t) ^ (~e & r);
        }),
        (t.maj32 = a),
        (t.p32 = function (e, t, r) {
          return e ^ t ^ r;
        }),
        (t.s0_256 = function (e) {
          return n(e, 2) ^ n(e, 13) ^ n(e, 22);
        }),
        (t.s1_256 = function (e) {
          return n(e, 6) ^ n(e, 11) ^ n(e, 25);
        }),
        (t.g0_256 = function (e) {
          return n(e, 7) ^ n(e, 18) ^ (e >>> 3);
        }),
        (t.g1_256 = function (e) {
          return n(e, 17) ^ n(e, 19) ^ (e >>> 10);
        });
    },
    14606: (e, t, r) => {
      "use strict";
      r.d(t, { L5: () => x, HE: () => s, sc: () => d });
      var n = r(2953),
        a = r.n(n),
        i = r(45849),
        o = r(87105),
        f = r(83928);
      let c = new f.Vy("sha2/5.8.0");
      function s(e) {
        return (
          "0x" +
          a()
            .ripemd160()
            .update((0, i.k9)(e))
            .digest("hex")
        );
      }
      function d(e) {
        return (
          "0x" +
          a()
            .sha256()
            .update((0, i.k9)(e))
            .digest("hex")
        );
      }
      function x(e, t, r) {
        return (
          o.q[e] ||
            c.throwError(
              "unsupported algorithm " + e,
              f.Vy.errors.UNSUPPORTED_OPERATION,
              { operation: "hmac", algorithm: e }
            ),
          "0x" +
            a()
              .hmac(a()[e], (0, i.k9)(t))
              .update((0, i.k9)(r))
              .digest("hex")
        );
      }
    },
    15079: (e, t, r) => {
      "use strict";
      r.d(t, { r: () => n });
      let n = "hash/5.8.0";
    },
    17746: (e, t, r) => {
      "use strict";
      r.d(t, { r: () => n });
      let n = "bignumber/5.8.0";
    },
    19946: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => x });
      var n = r(12115);
      let a = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
        i = (e) =>
          e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) =>
            r ? r.toUpperCase() : t.toLowerCase()
          ),
        o = (e) => {
          let t = i(e);
          return t.charAt(0).toUpperCase() + t.slice(1);
        },
        f = function () {
          for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
            t[r] = arguments[r];
          return t
            .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
            .join(" ")
            .trim();
        },
        c = (e) => {
          for (let t in e)
            if (t.startsWith("aria-") || "role" === t || "title" === t)
              return !0;
        };
      var s = {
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
      let d = (0, n.forwardRef)((e, t) => {
          let {
            color: r = "currentColor",
            size: a = 24,
            strokeWidth: i = 2,
            absoluteStrokeWidth: o,
            className: d = "",
            children: x,
            iconNode: u,
            ...l
          } = e;
          return (0, n.createElement)(
            "svg",
            {
              ref: t,
              ...s,
              width: a,
              height: a,
              stroke: r,
              strokeWidth: o ? (24 * Number(i)) / Number(a) : i,
              className: f("lucide", d),
              ...(!x && !c(l) && { "aria-hidden": "true" }),
              ...l,
            },
            [
              ...u.map((e) => {
                let [t, r] = e;
                return (0, n.createElement)(t, r);
              }),
              ...(Array.isArray(x) ? x : [x]),
            ]
          );
        }),
        x = (e, t) => {
          let r = (0, n.forwardRef)((r, i) => {
            let { className: c, ...s } = r;
            return (0, n.createElement)(d, {
              ref: i,
              iconNode: t,
              className: f("lucide-".concat(a(o(e))), "lucide-".concat(e), c),
              ...s,
            });
          });
          return (r.displayName = o(e)), r;
        };
    },
    21574: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(68711),
        i = r(13656),
        o = r(23124),
        f = n.sum32,
        c = n.sum32_4,
        s = n.sum32_5,
        d = i.ch32,
        x = i.maj32,
        u = i.s0_256,
        l = i.s1_256,
        h = i.g0_256,
        b = i.g1_256,
        p = a.BlockHash,
        g = [
          0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b,
          0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
          0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7,
          0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 0x240ca1cc, 0x2de92c6f,
          0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d,
          0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 0x14292967,
          0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354,
          0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
          0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585,
          0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5,
          0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee,
          0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb,
          0xbef9a3f7, 0xc67178f2,
        ];
      function m() {
        if (!(this instanceof m)) return new m();
        p.call(this),
          (this.h = [
            0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f,
            0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
          ]),
          (this.k = g),
          (this.W = Array(64));
      }
      n.inherits(m, p),
        (e.exports = m),
        (m.blockSize = 512),
        (m.outSize = 256),
        (m.hmacStrength = 192),
        (m.padLength = 64),
        (m.prototype._update = function (e, t) {
          for (var r = this.W, n = 0; n < 16; n++) r[n] = e[t + n];
          for (; n < r.length; n++)
            r[n] = c(b(r[n - 2]), r[n - 7], h(r[n - 15]), r[n - 16]);
          var a = this.h[0],
            i = this.h[1],
            p = this.h[2],
            g = this.h[3],
            m = this.h[4],
            y = this.h[5],
            v = this.h[6],
            w = this.h[7];
          for (o(this.k.length === r.length), n = 0; n < r.length; n++) {
            var E = s(w, l(m), d(m, y, v), this.k[n], r[n]),
              S = f(u(a), x(a, i, p));
            (w = v),
              (v = y),
              (y = m),
              (m = f(g, E)),
              (g = p),
              (p = i),
              (i = a),
              (a = f(E, S));
          }
          (this.h[0] = f(this.h[0], a)),
            (this.h[1] = f(this.h[1], i)),
            (this.h[2] = f(this.h[2], p)),
            (this.h[3] = f(this.h[3], g)),
            (this.h[4] = f(this.h[4], m)),
            (this.h[5] = f(this.h[5], y)),
            (this.h[6] = f(this.h[6], v)),
            (this.h[7] = f(this.h[7], w));
        }),
        (m.prototype._digest = function (e) {
          return "hex" === e
            ? n.toHex32(this.h, "big")
            : n.split32(this.h, "big");
        });
    },
    23124: (e) => {
      function t(e, t) {
        if (!e) throw Error(t || "Assertion failed");
      }
      (e.exports = t),
        (t.equal = function (e, t, r) {
          if (e != t) throw Error(r || "Assertion failed: " + e + " != " + t);
        });
    },
    23464: (e, t, r) => {
      "use strict";
      let n;
      r.d(t, { A: () => ts });
      var a,
        i,
        o,
        f = {};
      function c(e, t) {
        return function () {
          return e.apply(t, arguments);
        };
      }
      r.r(f),
        r.d(f, {
          hasBrowserEnv: () => eu,
          hasStandardBrowserEnv: () => eh,
          hasStandardBrowserWebWorkerEnv: () => eb,
          navigator: () => el,
          origin: () => ep,
        });
      var s = r(49509);
      let { toString: d } = Object.prototype,
        { getPrototypeOf: x } = Object,
        { iterator: u, toStringTag: l } = Symbol,
        h = ((e) => (t) => {
          let r = d.call(t);
          return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
        })(Object.create(null)),
        b = (e) => ((e = e.toLowerCase()), (t) => h(t) === e),
        p = (e) => (t) => typeof t === e,
        { isArray: g } = Array,
        m = p("undefined"),
        y = b("ArrayBuffer"),
        v = p("string"),
        w = p("function"),
        E = p("number"),
        S = (e) => null !== e && "object" == typeof e,
        A = (e) => {
          if ("object" !== h(e)) return !1;
          let t = x(e);
          return (
            (null === t ||
              t === Object.prototype ||
              null === Object.getPrototypeOf(t)) &&
            !(l in e) &&
            !(u in e)
          );
        },
        _ = b("Date"),
        P = b("File"),
        R = b("Blob"),
        C = b("FileList"),
        k = b("URLSearchParams"),
        [N, I, T, O] = ["ReadableStream", "Request", "Response", "Headers"].map(
          b
        );
      function F(e, t, { allOwnKeys: r = !1 } = {}) {
        let n, a;
        if (null != e)
          if (("object" != typeof e && (e = [e]), g(e)))
            for (n = 0, a = e.length; n < a; n++) t.call(null, e[n], n, e);
          else {
            let a,
              i = r ? Object.getOwnPropertyNames(e) : Object.keys(e),
              o = i.length;
            for (n = 0; n < o; n++) (a = i[n]), t.call(null, e[a], a, e);
          }
      }
      function U(e, t) {
        let r;
        t = t.toLowerCase();
        let n = Object.keys(e),
          a = n.length;
        for (; a-- > 0; ) if (t === (r = n[a]).toLowerCase()) return r;
        return null;
      }
      let M =
          "undefined" != typeof globalThis
            ? globalThis
            : "undefined" != typeof self
            ? self
            : "undefined" != typeof window
            ? window
            : global,
        D = (e) => !m(e) && e !== M,
        L = (
          (e) => (t) =>
            e && t instanceof e
        )("undefined" != typeof Uint8Array && x(Uint8Array)),
        B = b("HTMLFormElement"),
        j = (
          ({ hasOwnProperty: e }) =>
          (t, r) =>
            e.call(t, r)
        )(Object.prototype),
        z = b("RegExp"),
        V = (e, t) => {
          let r = Object.getOwnPropertyDescriptors(e),
            n = {};
          F(r, (r, a) => {
            let i;
            !1 !== (i = t(r, a, e)) && (n[a] = i || r);
          }),
            Object.defineProperties(e, n);
        },
        K = b("AsyncFunction"),
        G =
          ((a = "function" == typeof setImmediate),
          (i = w(M.postMessage)),
          a
            ? setImmediate
            : i
            ? ((e, t) => (
                M.addEventListener(
                  "message",
                  ({ source: r, data: n }) => {
                    r === M && n === e && t.length && t.shift()();
                  },
                  !1
                ),
                (r) => {
                  t.push(r), M.postMessage(e, "*");
                }
              ))(`axios@${Math.random()}`, [])
            : (e) => setTimeout(e)),
        H =
          "undefined" != typeof queueMicrotask
            ? queueMicrotask.bind(M)
            : (void 0 !== s && s.nextTick) || G,
        q = {
          isArray: g,
          isArrayBuffer: y,
          isBuffer: function (e) {
            return (
              null !== e &&
              !m(e) &&
              null !== e.constructor &&
              !m(e.constructor) &&
              w(e.constructor.isBuffer) &&
              e.constructor.isBuffer(e)
            );
          },
          isFormData: (e) => {
            let t;
            return (
              e &&
              (("function" == typeof FormData && e instanceof FormData) ||
                (w(e.append) &&
                  ("formdata" === (t = h(e)) ||
                    ("object" === t &&
                      w(e.toString) &&
                      "[object FormData]" === e.toString()))))
            );
          },
          isArrayBufferView: function (e) {
            let t;
            return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView
              ? ArrayBuffer.isView(e)
              : e && e.buffer && y(e.buffer);
          },
          isString: v,
          isNumber: E,
          isBoolean: (e) => !0 === e || !1 === e,
          isObject: S,
          isPlainObject: A,
          isReadableStream: N,
          isRequest: I,
          isResponse: T,
          isHeaders: O,
          isUndefined: m,
          isDate: _,
          isFile: P,
          isBlob: R,
          isRegExp: z,
          isFunction: w,
          isStream: (e) => S(e) && w(e.pipe),
          isURLSearchParams: k,
          isTypedArray: L,
          isFileList: C,
          forEach: F,
          merge: function e() {
            let { caseless: t } = (D(this) && this) || {},
              r = {},
              n = (n, a) => {
                let i = (t && U(r, a)) || a;
                A(r[i]) && A(n)
                  ? (r[i] = e(r[i], n))
                  : A(n)
                  ? (r[i] = e({}, n))
                  : g(n)
                  ? (r[i] = n.slice())
                  : (r[i] = n);
              };
            for (let e = 0, t = arguments.length; e < t; e++)
              arguments[e] && F(arguments[e], n);
            return r;
          },
          extend: (e, t, r, { allOwnKeys: n } = {}) => (
            F(
              t,
              (t, n) => {
                r && w(t) ? (e[n] = c(t, r)) : (e[n] = t);
              },
              { allOwnKeys: n }
            ),
            e
          ),
          trim: (e) =>
            e.trim
              ? e.trim()
              : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
          stripBOM: (e) => (65279 === e.charCodeAt(0) && (e = e.slice(1)), e),
          inherits: (e, t, r, n) => {
            (e.prototype = Object.create(t.prototype, n)),
              (e.prototype.constructor = e),
              Object.defineProperty(e, "super", { value: t.prototype }),
              r && Object.assign(e.prototype, r);
          },
          toFlatObject: (e, t, r, n) => {
            let a,
              i,
              o,
              f = {};
            if (((t = t || {}), null == e)) return t;
            do {
              for (i = (a = Object.getOwnPropertyNames(e)).length; i-- > 0; )
                (o = a[i]),
                  (!n || n(o, e, t)) && !f[o] && ((t[o] = e[o]), (f[o] = !0));
              e = !1 !== r && x(e);
            } while (e && (!r || r(e, t)) && e !== Object.prototype);
            return t;
          },
          kindOf: h,
          kindOfTest: b,
          endsWith: (e, t, r) => {
            (e = String(e)),
              (void 0 === r || r > e.length) && (r = e.length),
              (r -= t.length);
            let n = e.indexOf(t, r);
            return -1 !== n && n === r;
          },
          toArray: (e) => {
            if (!e) return null;
            if (g(e)) return e;
            let t = e.length;
            if (!E(t)) return null;
            let r = Array(t);
            for (; t-- > 0; ) r[t] = e[t];
            return r;
          },
          forEachEntry: (e, t) => {
            let r,
              n = (e && e[u]).call(e);
            for (; (r = n.next()) && !r.done; ) {
              let n = r.value;
              t.call(e, n[0], n[1]);
            }
          },
          matchAll: (e, t) => {
            let r,
              n = [];
            for (; null !== (r = e.exec(t)); ) n.push(r);
            return n;
          },
          isHTMLForm: B,
          hasOwnProperty: j,
          hasOwnProp: j,
          reduceDescriptors: V,
          freezeMethods: (e) => {
            V(e, (t, r) => {
              if (w(e) && -1 !== ["arguments", "caller", "callee"].indexOf(r))
                return !1;
              if (w(e[r])) {
                if (((t.enumerable = !1), "writable" in t)) {
                  t.writable = !1;
                  return;
                }
                t.set ||
                  (t.set = () => {
                    throw Error("Can not rewrite read-only method '" + r + "'");
                  });
              }
            });
          },
          toObjectSet: (e, t) => {
            let r = {};
            return (
              (g(e) ? e : String(e).split(t)).forEach((e) => {
                r[e] = !0;
              }),
              r
            );
          },
          toCamelCase: (e) =>
            e
              .toLowerCase()
              .replace(/[-_\s]([a-z\d])(\w*)/g, function (e, t, r) {
                return t.toUpperCase() + r;
              }),
          noop: () => {},
          toFiniteNumber: (e, t) =>
            null != e && Number.isFinite((e *= 1)) ? e : t,
          findKey: U,
          global: M,
          isContextDefined: D,
          isSpecCompliantForm: function (e) {
            return !!(e && w(e.append) && "FormData" === e[l] && e[u]);
          },
          toJSONObject: (e) => {
            let t = Array(10),
              r = (e, n) => {
                if (S(e)) {
                  if (t.indexOf(e) >= 0) return;
                  if (!("toJSON" in e)) {
                    t[n] = e;
                    let a = g(e) ? [] : {};
                    return (
                      F(e, (e, t) => {
                        let i = r(e, n + 1);
                        m(i) || (a[t] = i);
                      }),
                      (t[n] = void 0),
                      a
                    );
                  }
                }
                return e;
              };
            return r(e, 0);
          },
          isAsyncFn: K,
          isThenable: (e) => e && (S(e) || w(e)) && w(e.then) && w(e.catch),
          setImmediate: G,
          asap: H,
          isIterable: (e) => null != e && w(e[u]),
        };
      function W(e, t, r, n, a) {
        Error.call(this),
          Error.captureStackTrace
            ? Error.captureStackTrace(this, this.constructor)
            : (this.stack = Error().stack),
          (this.message = e),
          (this.name = "AxiosError"),
          t && (this.code = t),
          r && (this.config = r),
          n && (this.request = n),
          a &&
            ((this.response = a), (this.status = a.status ? a.status : null));
      }
      q.inherits(W, Error, {
        toJSON: function () {
          return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: q.toJSONObject(this.config),
            code: this.code,
            status: this.status,
          };
        },
      });
      let $ = W.prototype,
        J = {};
      [
        "ERR_BAD_OPTION_VALUE",
        "ERR_BAD_OPTION",
        "ECONNABORTED",
        "ETIMEDOUT",
        "ERR_NETWORK",
        "ERR_FR_TOO_MANY_REDIRECTS",
        "ERR_DEPRECATED",
        "ERR_BAD_RESPONSE",
        "ERR_BAD_REQUEST",
        "ERR_CANCELED",
        "ERR_NOT_SUPPORT",
        "ERR_INVALID_URL",
      ].forEach((e) => {
        J[e] = { value: e };
      }),
        Object.defineProperties(W, J),
        Object.defineProperty($, "isAxiosError", { value: !0 }),
        (W.from = (e, t, r, n, a, i) => {
          let o = Object.create($);
          return (
            q.toFlatObject(
              e,
              o,
              function (e) {
                return e !== Error.prototype;
              },
              (e) => "isAxiosError" !== e
            ),
            W.call(o, e.message, t, r, n, a),
            (o.cause = e),
            (o.name = e.name),
            i && Object.assign(o, i),
            o
          );
        });
      var Y = r(44134).Buffer;
      function X(e) {
        return q.isPlainObject(e) || q.isArray(e);
      }
      function Z(e) {
        return q.endsWith(e, "[]") ? e.slice(0, -2) : e;
      }
      function Q(e, t, r) {
        return e
          ? e
              .concat(t)
              .map(function (e, t) {
                return (e = Z(e)), !r && t ? "[" + e + "]" : e;
              })
              .join(r ? "." : "")
          : t;
      }
      let ee = q.toFlatObject(q, {}, null, function (e) {
          return /^is[A-Z]/.test(e);
        }),
        et = function (e, t, r) {
          if (!q.isObject(e)) throw TypeError("target must be an object");
          t = t || new FormData();
          let n = (r = q.toFlatObject(
              r,
              { metaTokens: !0, dots: !1, indexes: !1 },
              !1,
              function (e, t) {
                return !q.isUndefined(t[e]);
              }
            )).metaTokens,
            a = r.visitor || s,
            i = r.dots,
            o = r.indexes,
            f =
              (r.Blob || ("undefined" != typeof Blob && Blob)) &&
              q.isSpecCompliantForm(t);
          if (!q.isFunction(a)) throw TypeError("visitor must be a function");
          function c(e) {
            if (null === e) return "";
            if (q.isDate(e)) return e.toISOString();
            if (q.isBoolean(e)) return e.toString();
            if (!f && q.isBlob(e))
              throw new W("Blob is not supported. Use a Buffer instead.");
            return q.isArrayBuffer(e) || q.isTypedArray(e)
              ? f && "function" == typeof Blob
                ? new Blob([e])
                : Y.from(e)
              : e;
          }
          function s(e, r, a) {
            let f = e;
            if (e && !a && "object" == typeof e)
              if (q.endsWith(r, "{}"))
                (r = n ? r : r.slice(0, -2)), (e = JSON.stringify(e));
              else {
                var s;
                if (
                  (q.isArray(e) && ((s = e), q.isArray(s) && !s.some(X))) ||
                  ((q.isFileList(e) || q.endsWith(r, "[]")) &&
                    (f = q.toArray(e)))
                )
                  return (
                    (r = Z(r)),
                    f.forEach(function (e, n) {
                      q.isUndefined(e) ||
                        null === e ||
                        t.append(
                          !0 === o ? Q([r], n, i) : null === o ? r : r + "[]",
                          c(e)
                        );
                    }),
                    !1
                  );
              }
            return !!X(e) || (t.append(Q(a, r, i), c(e)), !1);
          }
          let d = [],
            x = Object.assign(ee, {
              defaultVisitor: s,
              convertValue: c,
              isVisitable: X,
            });
          if (!q.isObject(e)) throw TypeError("data must be an object");
          return (
            !(function e(r, n) {
              if (!q.isUndefined(r)) {
                if (-1 !== d.indexOf(r))
                  throw Error("Circular reference detected in " + n.join("."));
                d.push(r),
                  q.forEach(r, function (r, i) {
                    !0 ===
                      (!(q.isUndefined(r) || null === r) &&
                        a.call(t, r, q.isString(i) ? i.trim() : i, n, x)) &&
                      e(r, n ? n.concat(i) : [i]);
                  }),
                  d.pop();
              }
            })(e),
            t
          );
        };
      function er(e) {
        let t = {
          "!": "%21",
          "'": "%27",
          "(": "%28",
          ")": "%29",
          "~": "%7E",
          "%20": "+",
          "%00": "\0",
        };
        return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function (e) {
          return t[e];
        });
      }
      function en(e, t) {
        (this._pairs = []), e && et(e, this, t);
      }
      let ea = en.prototype;
      function ei(e) {
        return encodeURIComponent(e)
          .replace(/%3A/gi, ":")
          .replace(/%24/g, "$")
          .replace(/%2C/gi, ",")
          .replace(/%20/g, "+")
          .replace(/%5B/gi, "[")
          .replace(/%5D/gi, "]");
      }
      function eo(e, t, r) {
        let n;
        if (!t) return e;
        let a = (r && r.encode) || ei;
        q.isFunction(r) && (r = { serialize: r });
        let i = r && r.serialize;
        if (
          (n = i
            ? i(t, r)
            : q.isURLSearchParams(t)
            ? t.toString()
            : new en(t, r).toString(a))
        ) {
          let t = e.indexOf("#");
          -1 !== t && (e = e.slice(0, t)),
            (e += (-1 === e.indexOf("?") ? "?" : "&") + n);
        }
        return e;
      }
      (ea.append = function (e, t) {
        this._pairs.push([e, t]);
      }),
        (ea.toString = function (e) {
          let t = e
            ? function (t) {
                return e.call(this, t, er);
              }
            : er;
          return this._pairs
            .map(function (e) {
              return t(e[0]) + "=" + t(e[1]);
            }, "")
            .join("&");
        });
      class ef {
        constructor() {
          this.handlers = [];
        }
        use(e, t, r) {
          return (
            this.handlers.push({
              fulfilled: e,
              rejected: t,
              synchronous: !!r && r.synchronous,
              runWhen: r ? r.runWhen : null,
            }),
            this.handlers.length - 1
          );
        }
        eject(e) {
          this.handlers[e] && (this.handlers[e] = null);
        }
        clear() {
          this.handlers && (this.handlers = []);
        }
        forEach(e) {
          q.forEach(this.handlers, function (t) {
            null !== t && e(t);
          });
        }
      }
      let ec = {
          silentJSONParsing: !0,
          forcedJSONParsing: !0,
          clarifyTimeoutError: !1,
        },
        es = "undefined" != typeof URLSearchParams ? URLSearchParams : en,
        ed = "undefined" != typeof FormData ? FormData : null,
        ex = "undefined" != typeof Blob ? Blob : null,
        eu = "undefined" != typeof window && "undefined" != typeof document,
        el = ("object" == typeof navigator && navigator) || void 0,
        eh =
          eu &&
          (!el ||
            0 > ["ReactNative", "NativeScript", "NS"].indexOf(el.product)),
        eb =
          "undefined" != typeof WorkerGlobalScope &&
          self instanceof WorkerGlobalScope &&
          "function" == typeof self.importScripts,
        ep = (eu && window.location.href) || "http://localhost",
        eg = {
          ...f,
          isBrowser: !0,
          classes: { URLSearchParams: es, FormData: ed, Blob: ex },
          protocols: ["http", "https", "file", "blob", "url", "data"],
        },
        em = function (e) {
          if (q.isFormData(e) && q.isFunction(e.entries)) {
            let t = {};
            return (
              q.forEachEntry(e, (e, r) => {
                !(function e(t, r, n, a) {
                  let i = t[a++];
                  if ("__proto__" === i) return !0;
                  let o = Number.isFinite(+i),
                    f = a >= t.length;
                  return (
                    ((i = !i && q.isArray(n) ? n.length : i), f)
                      ? q.hasOwnProp(n, i)
                        ? (n[i] = [n[i], r])
                        : (n[i] = r)
                      : ((n[i] && q.isObject(n[i])) || (n[i] = []),
                        e(t, r, n[i], a) &&
                          q.isArray(n[i]) &&
                          (n[i] = (function (e) {
                            let t,
                              r,
                              n = {},
                              a = Object.keys(e),
                              i = a.length;
                            for (t = 0; t < i; t++) n[(r = a[t])] = e[r];
                            return n;
                          })(n[i]))),
                    !o
                  );
                })(
                  q
                    .matchAll(/\w+|\[(\w*)]/g, e)
                    .map((e) => ("[]" === e[0] ? "" : e[1] || e[0])),
                  r,
                  t,
                  0
                );
              }),
              t
            );
          }
          return null;
        },
        ey = {
          transitional: ec,
          adapter: ["xhr", "http", "fetch"],
          transformRequest: [
            function (e, t) {
              let r,
                n = t.getContentType() || "",
                a = n.indexOf("application/json") > -1,
                i = q.isObject(e);
              if (
                (i && q.isHTMLForm(e) && (e = new FormData(e)), q.isFormData(e))
              )
                return a ? JSON.stringify(em(e)) : e;
              if (
                q.isArrayBuffer(e) ||
                q.isBuffer(e) ||
                q.isStream(e) ||
                q.isFile(e) ||
                q.isBlob(e) ||
                q.isReadableStream(e)
              )
                return e;
              if (q.isArrayBufferView(e)) return e.buffer;
              if (q.isURLSearchParams(e))
                return (
                  t.setContentType(
                    "application/x-www-form-urlencoded;charset=utf-8",
                    !1
                  ),
                  e.toString()
                );
              if (i) {
                if (n.indexOf("application/x-www-form-urlencoded") > -1) {
                  var o, f;
                  return ((o = e),
                  (f = this.formSerializer),
                  et(
                    o,
                    new eg.classes.URLSearchParams(),
                    Object.assign(
                      {
                        visitor: function (e, t, r, n) {
                          return eg.isNode && q.isBuffer(e)
                            ? (this.append(t, e.toString("base64")), !1)
                            : n.defaultVisitor.apply(this, arguments);
                        },
                      },
                      f
                    )
                  )).toString();
                }
                if (
                  (r = q.isFileList(e)) ||
                  n.indexOf("multipart/form-data") > -1
                ) {
                  let t = this.env && this.env.FormData;
                  return et(
                    r ? { "files[]": e } : e,
                    t && new t(),
                    this.formSerializer
                  );
                }
              }
              if (i || a) {
                t.setContentType("application/json", !1);
                var c = e;
                if (q.isString(c))
                  try {
                    return (0, JSON.parse)(c), q.trim(c);
                  } catch (e) {
                    if ("SyntaxError" !== e.name) throw e;
                  }
                return (0, JSON.stringify)(c);
              }
              return e;
            },
          ],
          transformResponse: [
            function (e) {
              let t = this.transitional || ey.transitional,
                r = t && t.forcedJSONParsing,
                n = "json" === this.responseType;
              if (q.isResponse(e) || q.isReadableStream(e)) return e;
              if (e && q.isString(e) && ((r && !this.responseType) || n)) {
                let r = t && t.silentJSONParsing;
                try {
                  return JSON.parse(e);
                } catch (e) {
                  if (!r && n) {
                    if ("SyntaxError" === e.name)
                      throw W.from(
                        e,
                        W.ERR_BAD_RESPONSE,
                        this,
                        null,
                        this.response
                      );
                    throw e;
                  }
                }
              }
              return e;
            },
          ],
          timeout: 0,
          xsrfCookieName: "XSRF-TOKEN",
          xsrfHeaderName: "X-XSRF-TOKEN",
          maxContentLength: -1,
          maxBodyLength: -1,
          env: { FormData: eg.classes.FormData, Blob: eg.classes.Blob },
          validateStatus: function (e) {
            return e >= 200 && e < 300;
          },
          headers: {
            common: {
              Accept: "application/json, text/plain, */*",
              "Content-Type": void 0,
            },
          },
        };
      q.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
        ey.headers[e] = {};
      });
      let ev = q.toObjectSet([
          "age",
          "authorization",
          "content-length",
          "content-type",
          "etag",
          "expires",
          "from",
          "host",
          "if-modified-since",
          "if-unmodified-since",
          "last-modified",
          "location",
          "max-forwards",
          "proxy-authorization",
          "referer",
          "retry-after",
          "user-agent",
        ]),
        ew = (e) => {
          let t,
            r,
            n,
            a = {};
          return (
            e &&
              e.split("\n").forEach(function (e) {
                (n = e.indexOf(":")),
                  (t = e.substring(0, n).trim().toLowerCase()),
                  (r = e.substring(n + 1).trim()),
                  !t ||
                    (a[t] && ev[t]) ||
                    ("set-cookie" === t
                      ? a[t]
                        ? a[t].push(r)
                        : (a[t] = [r])
                      : (a[t] = a[t] ? a[t] + ", " + r : r));
              }),
            a
          );
        },
        eE = Symbol("internals");
      function eS(e) {
        return e && String(e).trim().toLowerCase();
      }
      function eA(e) {
        return !1 === e || null == e ? e : q.isArray(e) ? e.map(eA) : String(e);
      }
      let e_ = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
      function eP(e, t, r, n, a) {
        if (q.isFunction(n)) return n.call(this, t, r);
        if ((a && (t = r), q.isString(t))) {
          if (q.isString(n)) return -1 !== t.indexOf(n);
          if (q.isRegExp(n)) return n.test(t);
        }
      }
      class eR {
        constructor(e) {
          e && this.set(e);
        }
        set(e, t, r) {
          let n = this;
          function a(e, t, r) {
            let a = eS(t);
            if (!a) throw Error("header name must be a non-empty string");
            let i = q.findKey(n, a);
            (i &&
              void 0 !== n[i] &&
              !0 !== r &&
              (void 0 !== r || !1 === n[i])) ||
              (n[i || t] = eA(e));
          }
          let i = (e, t) => q.forEach(e, (e, r) => a(e, r, t));
          if (q.isPlainObject(e) || e instanceof this.constructor) i(e, t);
          else if (q.isString(e) && (e = e.trim()) && !e_(e)) i(ew(e), t);
          else if (q.isObject(e) && q.isIterable(e)) {
            let r = {},
              n,
              a;
            for (let t of e) {
              if (!q.isArray(t))
                throw TypeError("Object iterator must return a key-value pair");
              r[(a = t[0])] = (n = r[a])
                ? q.isArray(n)
                  ? [...n, t[1]]
                  : [n, t[1]]
                : t[1];
            }
            i(r, t);
          } else null != e && a(t, e, r);
          return this;
        }
        get(e, t) {
          if ((e = eS(e))) {
            let r = q.findKey(this, e);
            if (r) {
              let e = this[r];
              if (!t) return e;
              if (!0 === t) {
                let t,
                  r = Object.create(null),
                  n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
                for (; (t = n.exec(e)); ) r[t[1]] = t[2];
                return r;
              }
              if (q.isFunction(t)) return t.call(this, e, r);
              if (q.isRegExp(t)) return t.exec(e);
              throw TypeError("parser must be boolean|regexp|function");
            }
          }
        }
        has(e, t) {
          if ((e = eS(e))) {
            let r = q.findKey(this, e);
            return !!(
              r &&
              void 0 !== this[r] &&
              (!t || eP(this, this[r], r, t))
            );
          }
          return !1;
        }
        delete(e, t) {
          let r = this,
            n = !1;
          function a(e) {
            if ((e = eS(e))) {
              let a = q.findKey(r, e);
              a && (!t || eP(r, r[a], a, t)) && (delete r[a], (n = !0));
            }
          }
          return q.isArray(e) ? e.forEach(a) : a(e), n;
        }
        clear(e) {
          let t = Object.keys(this),
            r = t.length,
            n = !1;
          for (; r--; ) {
            let a = t[r];
            (!e || eP(this, this[a], a, e, !0)) && (delete this[a], (n = !0));
          }
          return n;
        }
        normalize(e) {
          let t = this,
            r = {};
          return (
            q.forEach(this, (n, a) => {
              let i = q.findKey(r, a);
              if (i) {
                (t[i] = eA(n)), delete t[a];
                return;
              }
              let o = e
                ? a
                    .trim()
                    .toLowerCase()
                    .replace(
                      /([a-z\d])(\w*)/g,
                      (e, t, r) => t.toUpperCase() + r
                    )
                : String(a).trim();
              o !== a && delete t[a], (t[o] = eA(n)), (r[o] = !0);
            }),
            this
          );
        }
        concat(...e) {
          return this.constructor.concat(this, ...e);
        }
        toJSON(e) {
          let t = Object.create(null);
          return (
            q.forEach(this, (r, n) => {
              null != r &&
                !1 !== r &&
                (t[n] = e && q.isArray(r) ? r.join(", ") : r);
            }),
            t
          );
        }
        [Symbol.iterator]() {
          return Object.entries(this.toJSON())[Symbol.iterator]();
        }
        toString() {
          return Object.entries(this.toJSON())
            .map(([e, t]) => e + ": " + t)
            .join("\n");
        }
        getSetCookie() {
          return this.get("set-cookie") || [];
        }
        get [Symbol.toStringTag]() {
          return "AxiosHeaders";
        }
        static from(e) {
          return e instanceof this ? e : new this(e);
        }
        static concat(e, ...t) {
          let r = new this(e);
          return t.forEach((e) => r.set(e)), r;
        }
        static accessor(e) {
          let t = (this[eE] = this[eE] = { accessors: {} }).accessors,
            r = this.prototype;
          function n(e) {
            let n = eS(e);
            if (!t[n]) {
              let a = q.toCamelCase(" " + e);
              ["get", "set", "has"].forEach((t) => {
                Object.defineProperty(r, t + a, {
                  value: function (r, n, a) {
                    return this[t].call(this, e, r, n, a);
                  },
                  configurable: !0,
                });
              }),
                (t[n] = !0);
            }
          }
          return q.isArray(e) ? e.forEach(n) : n(e), this;
        }
      }
      function eC(e, t) {
        let r = this || ey,
          n = t || r,
          a = eR.from(n.headers),
          i = n.data;
        return (
          q.forEach(e, function (e) {
            i = e.call(r, i, a.normalize(), t ? t.status : void 0);
          }),
          a.normalize(),
          i
        );
      }
      function ek(e) {
        return !!(e && e.__CANCEL__);
      }
      function eN(e, t, r) {
        W.call(this, null == e ? "canceled" : e, W.ERR_CANCELED, t, r),
          (this.name = "CanceledError");
      }
      function eI(e, t, r) {
        let n = r.config.validateStatus;
        !r.status || !n || n(r.status)
          ? e(r)
          : t(
              new W(
                "Request failed with status code " + r.status,
                [W.ERR_BAD_REQUEST, W.ERR_BAD_RESPONSE][
                  Math.floor(r.status / 100) - 4
                ],
                r.config,
                r.request,
                r
              )
            );
      }
      eR.accessor([
        "Content-Type",
        "Content-Length",
        "Accept",
        "Accept-Encoding",
        "User-Agent",
        "Authorization",
      ]),
        q.reduceDescriptors(eR.prototype, ({ value: e }, t) => {
          let r = t[0].toUpperCase() + t.slice(1);
          return {
            get: () => e,
            set(e) {
              this[r] = e;
            },
          };
        }),
        q.freezeMethods(eR),
        q.inherits(eN, W, { __CANCEL__: !0 });
      let eT = function (e, t) {
          let r,
            n = Array((e = e || 10)),
            a = Array(e),
            i = 0,
            o = 0;
          return (
            (t = void 0 !== t ? t : 1e3),
            function (f) {
              let c = Date.now(),
                s = a[o];
              r || (r = c), (n[i] = f), (a[i] = c);
              let d = o,
                x = 0;
              for (; d !== i; ) (x += n[d++]), (d %= e);
              if (((i = (i + 1) % e) === o && (o = (o + 1) % e), c - r < t))
                return;
              let u = s && c - s;
              return u ? Math.round((1e3 * x) / u) : void 0;
            }
          );
        },
        eO = function (e, t) {
          let r,
            n,
            a = 0,
            i = 1e3 / t,
            o = (t, i = Date.now()) => {
              (a = i),
                (r = null),
                n && (clearTimeout(n), (n = null)),
                e.apply(null, t);
            };
          return [
            (...e) => {
              let t = Date.now(),
                f = t - a;
              f >= i
                ? o(e, t)
                : ((r = e),
                  n ||
                    (n = setTimeout(() => {
                      (n = null), o(r);
                    }, i - f)));
            },
            () => r && o(r),
          ];
        },
        eF = (e, t, r = 3) => {
          let n = 0,
            a = eT(50, 250);
          return eO((r) => {
            let i = r.loaded,
              o = r.lengthComputable ? r.total : void 0,
              f = i - n,
              c = a(f);
            (n = i),
              e({
                loaded: i,
                total: o,
                progress: o ? i / o : void 0,
                bytes: f,
                rate: c || void 0,
                estimated: c && o && i <= o ? (o - i) / c : void 0,
                event: r,
                lengthComputable: null != o,
                [t ? "download" : "upload"]: !0,
              });
          }, r);
        },
        eU = (e, t) => {
          let r = null != e;
          return [
            (n) => t[0]({ lengthComputable: r, total: e, loaded: n }),
            t[1],
          ];
        },
        eM =
          (e) =>
          (...t) =>
            q.asap(() => e(...t)),
        eD = eg.hasStandardBrowserEnv
          ? ((e, t) => (r) => (
              (r = new URL(r, eg.origin)),
              e.protocol === r.protocol &&
                e.host === r.host &&
                (t || e.port === r.port)
            ))(
              new URL(eg.origin),
              eg.navigator && /(msie|trident)/i.test(eg.navigator.userAgent)
            )
          : () => !0,
        eL = eg.hasStandardBrowserEnv
          ? {
              write(e, t, r, n, a, i) {
                let o = [e + "=" + encodeURIComponent(t)];
                q.isNumber(r) && o.push("expires=" + new Date(r).toGMTString()),
                  q.isString(n) && o.push("path=" + n),
                  q.isString(a) && o.push("domain=" + a),
                  !0 === i && o.push("secure"),
                  (document.cookie = o.join("; "));
              },
              read(e) {
                let t = document.cookie.match(
                  RegExp("(^|;\\s*)(" + e + ")=([^;]*)")
                );
                return t ? decodeURIComponent(t[3]) : null;
              },
              remove(e) {
                this.write(e, "", Date.now() - 864e5);
              },
            }
          : { write() {}, read: () => null, remove() {} };
      function eB(e, t, r) {
        let n = !/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t);
        return e && (n || !1 == r)
          ? t
            ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "")
            : e
          : t;
      }
      let ej = (e) => (e instanceof eR ? { ...e } : e);
      function ez(e, t) {
        t = t || {};
        let r = {};
        function n(e, t, r, n) {
          return q.isPlainObject(e) && q.isPlainObject(t)
            ? q.merge.call({ caseless: n }, e, t)
            : q.isPlainObject(t)
            ? q.merge({}, t)
            : q.isArray(t)
            ? t.slice()
            : t;
        }
        function a(e, t, r, a) {
          return q.isUndefined(t)
            ? q.isUndefined(e)
              ? void 0
              : n(void 0, e, r, a)
            : n(e, t, r, a);
        }
        function i(e, t) {
          if (!q.isUndefined(t)) return n(void 0, t);
        }
        function o(e, t) {
          return q.isUndefined(t)
            ? q.isUndefined(e)
              ? void 0
              : n(void 0, e)
            : n(void 0, t);
        }
        function f(r, a, i) {
          return i in t ? n(r, a) : i in e ? n(void 0, r) : void 0;
        }
        let c = {
          url: i,
          method: i,
          data: i,
          baseURL: o,
          transformRequest: o,
          transformResponse: o,
          paramsSerializer: o,
          timeout: o,
          timeoutMessage: o,
          withCredentials: o,
          withXSRFToken: o,
          adapter: o,
          responseType: o,
          xsrfCookieName: o,
          xsrfHeaderName: o,
          onUploadProgress: o,
          onDownloadProgress: o,
          decompress: o,
          maxContentLength: o,
          maxBodyLength: o,
          beforeRedirect: o,
          transport: o,
          httpAgent: o,
          httpsAgent: o,
          cancelToken: o,
          socketPath: o,
          responseEncoding: o,
          validateStatus: f,
          headers: (e, t, r) => a(ej(e), ej(t), r, !0),
        };
        return (
          q.forEach(Object.keys(Object.assign({}, e, t)), function (n) {
            let i = c[n] || a,
              o = i(e[n], t[n], n);
            (q.isUndefined(o) && i !== f) || (r[n] = o);
          }),
          r
        );
      }
      let eV = (e) => {
          let t,
            r = ez({}, e),
            {
              data: n,
              withXSRFToken: a,
              xsrfHeaderName: i,
              xsrfCookieName: o,
              headers: f,
              auth: c,
            } = r;
          if (
            ((r.headers = f = eR.from(f)),
            (r.url = eo(
              eB(r.baseURL, r.url, r.allowAbsoluteUrls),
              e.params,
              e.paramsSerializer
            )),
            c &&
              f.set(
                "Authorization",
                "Basic " +
                  btoa(
                    (c.username || "") +
                      ":" +
                      (c.password
                        ? unescape(encodeURIComponent(c.password))
                        : "")
                  )
              ),
            q.isFormData(n))
          ) {
            if (eg.hasStandardBrowserEnv || eg.hasStandardBrowserWebWorkerEnv)
              f.setContentType(void 0);
            else if (!1 !== (t = f.getContentType())) {
              let [e, ...r] = t
                ? t
                    .split(";")
                    .map((e) => e.trim())
                    .filter(Boolean)
                : [];
              f.setContentType([e || "multipart/form-data", ...r].join("; "));
            }
          }
          if (
            eg.hasStandardBrowserEnv &&
            (a && q.isFunction(a) && (a = a(r)), a || (!1 !== a && eD(r.url)))
          ) {
            let e = i && o && eL.read(o);
            e && f.set(i, e);
          }
          return r;
        },
        eK =
          "undefined" != typeof XMLHttpRequest &&
          function (e) {
            return new Promise(function (t, r) {
              let n,
                a,
                i,
                o,
                f,
                c = eV(e),
                s = c.data,
                d = eR.from(c.headers).normalize(),
                {
                  responseType: x,
                  onUploadProgress: u,
                  onDownloadProgress: l,
                } = c;
              function h() {
                o && o(),
                  f && f(),
                  c.cancelToken && c.cancelToken.unsubscribe(n),
                  c.signal && c.signal.removeEventListener("abort", n);
              }
              let b = new XMLHttpRequest();
              function p() {
                if (!b) return;
                let n = eR.from(
                  "getAllResponseHeaders" in b && b.getAllResponseHeaders()
                );
                eI(
                  function (e) {
                    t(e), h();
                  },
                  function (e) {
                    r(e), h();
                  },
                  {
                    data:
                      x && "text" !== x && "json" !== x
                        ? b.response
                        : b.responseText,
                    status: b.status,
                    statusText: b.statusText,
                    headers: n,
                    config: e,
                    request: b,
                  }
                ),
                  (b = null);
              }
              b.open(c.method.toUpperCase(), c.url, !0),
                (b.timeout = c.timeout),
                "onloadend" in b
                  ? (b.onloadend = p)
                  : (b.onreadystatechange = function () {
                      b &&
                        4 === b.readyState &&
                        (0 !== b.status ||
                          (b.responseURL &&
                            0 === b.responseURL.indexOf("file:"))) &&
                        setTimeout(p);
                    }),
                (b.onabort = function () {
                  b &&
                    (r(new W("Request aborted", W.ECONNABORTED, e, b)),
                    (b = null));
                }),
                (b.onerror = function () {
                  r(new W("Network Error", W.ERR_NETWORK, e, b)), (b = null);
                }),
                (b.ontimeout = function () {
                  let t = c.timeout
                      ? "timeout of " + c.timeout + "ms exceeded"
                      : "timeout exceeded",
                    n = c.transitional || ec;
                  c.timeoutErrorMessage && (t = c.timeoutErrorMessage),
                    r(
                      new W(
                        t,
                        n.clarifyTimeoutError ? W.ETIMEDOUT : W.ECONNABORTED,
                        e,
                        b
                      )
                    ),
                    (b = null);
                }),
                void 0 === s && d.setContentType(null),
                "setRequestHeader" in b &&
                  q.forEach(d.toJSON(), function (e, t) {
                    b.setRequestHeader(t, e);
                  }),
                q.isUndefined(c.withCredentials) ||
                  (b.withCredentials = !!c.withCredentials),
                x && "json" !== x && (b.responseType = c.responseType),
                l && (([i, f] = eF(l, !0)), b.addEventListener("progress", i)),
                u &&
                  b.upload &&
                  (([a, o] = eF(u)),
                  b.upload.addEventListener("progress", a),
                  b.upload.addEventListener("loadend", o)),
                (c.cancelToken || c.signal) &&
                  ((n = (t) => {
                    b &&
                      (r(!t || t.type ? new eN(null, e, b) : t),
                      b.abort(),
                      (b = null));
                  }),
                  c.cancelToken && c.cancelToken.subscribe(n),
                  c.signal &&
                    (c.signal.aborted
                      ? n()
                      : c.signal.addEventListener("abort", n)));
              let g = (function (e) {
                let t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
                return (t && t[1]) || "";
              })(c.url);
              if (g && -1 === eg.protocols.indexOf(g))
                return void r(
                  new W("Unsupported protocol " + g + ":", W.ERR_BAD_REQUEST, e)
                );
              b.send(s || null);
            });
          },
        eG = (e, t) => {
          let { length: r } = (e = e ? e.filter(Boolean) : []);
          if (t || r) {
            let r,
              n = new AbortController(),
              a = function (e) {
                if (!r) {
                  (r = !0), o();
                  let t = e instanceof Error ? e : this.reason;
                  n.abort(
                    t instanceof W
                      ? t
                      : new eN(t instanceof Error ? t.message : t)
                  );
                }
              },
              i =
                t &&
                setTimeout(() => {
                  (i = null),
                    a(new W(`timeout ${t} of ms exceeded`, W.ETIMEDOUT));
                }, t),
              o = () => {
                e &&
                  (i && clearTimeout(i),
                  (i = null),
                  e.forEach((e) => {
                    e.unsubscribe
                      ? e.unsubscribe(a)
                      : e.removeEventListener("abort", a);
                  }),
                  (e = null));
              };
            e.forEach((e) => e.addEventListener("abort", a));
            let { signal: f } = n;
            return (f.unsubscribe = () => q.asap(o)), f;
          }
        },
        eH = function* (e, t) {
          let r,
            n = e.byteLength;
          if (!t || n < t) return void (yield e);
          let a = 0;
          for (; a < n; ) (r = a + t), yield e.slice(a, r), (a = r);
        },
        eq = async function* (e, t) {
          for await (let r of eW(e)) yield* eH(r, t);
        },
        eW = async function* (e) {
          if (e[Symbol.asyncIterator]) return void (yield* e);
          let t = e.getReader();
          try {
            for (;;) {
              let { done: e, value: r } = await t.read();
              if (e) break;
              yield r;
            }
          } finally {
            await t.cancel();
          }
        },
        e$ = (e, t, r, n) => {
          let a,
            i = eq(e, t),
            o = 0,
            f = (e) => {
              !a && ((a = !0), n && n(e));
            };
          return new ReadableStream(
            {
              async pull(e) {
                try {
                  let { done: t, value: n } = await i.next();
                  if (t) {
                    f(), e.close();
                    return;
                  }
                  let a = n.byteLength;
                  if (r) {
                    let e = (o += a);
                    r(e);
                  }
                  e.enqueue(new Uint8Array(n));
                } catch (e) {
                  throw (f(e), e);
                }
              },
              cancel: (e) => (f(e), i.return()),
            },
            { highWaterMark: 2 }
          );
        },
        eJ =
          "function" == typeof fetch &&
          "function" == typeof Request &&
          "function" == typeof Response,
        eY = eJ && "function" == typeof ReadableStream,
        eX =
          eJ &&
          ("function" == typeof TextEncoder
            ? ((n = new TextEncoder()), (e) => n.encode(e))
            : async (e) => new Uint8Array(await new Response(e).arrayBuffer())),
        eZ = (e, ...t) => {
          try {
            return !!e(...t);
          } catch (e) {
            return !1;
          }
        },
        eQ =
          eY &&
          eZ(() => {
            let e = !1,
              t = new Request(eg.origin, {
                body: new ReadableStream(),
                method: "POST",
                get duplex() {
                  return (e = !0), "half";
                },
              }).headers.has("Content-Type");
            return e && !t;
          }),
        e0 = eY && eZ(() => q.isReadableStream(new Response("").body)),
        e1 = { stream: e0 && ((e) => e.body) };
      eJ &&
        ((o = new Response()),
        ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((e) => {
          e1[e] ||
            (e1[e] = q.isFunction(o[e])
              ? (t) => t[e]()
              : (t, r) => {
                  throw new W(
                    `Response type '${e}' is not supported`,
                    W.ERR_NOT_SUPPORT,
                    r
                  );
                });
        }));
      let e2 = async (e) => {
          if (null == e) return 0;
          if (q.isBlob(e)) return e.size;
          if (q.isSpecCompliantForm(e)) {
            let t = new Request(eg.origin, { method: "POST", body: e });
            return (await t.arrayBuffer()).byteLength;
          }
          return q.isArrayBufferView(e) || q.isArrayBuffer(e)
            ? e.byteLength
            : (q.isURLSearchParams(e) && (e += ""), q.isString(e))
            ? (await eX(e)).byteLength
            : void 0;
        },
        e5 = async (e, t) => {
          let r = q.toFiniteNumber(e.getContentLength());
          return null == r ? e2(t) : r;
        },
        e3 = {
          http: null,
          xhr: eK,
          fetch:
            eJ &&
            (async (e) => {
              let t,
                r,
                {
                  url: n,
                  method: a,
                  data: i,
                  signal: o,
                  cancelToken: f,
                  timeout: c,
                  onDownloadProgress: s,
                  onUploadProgress: d,
                  responseType: x,
                  headers: u,
                  withCredentials: l = "same-origin",
                  fetchOptions: h,
                } = eV(e);
              x = x ? (x + "").toLowerCase() : "text";
              let b = eG([o, f && f.toAbortSignal()], c),
                p =
                  b &&
                  b.unsubscribe &&
                  (() => {
                    b.unsubscribe();
                  });
              try {
                if (
                  d &&
                  eQ &&
                  "get" !== a &&
                  "head" !== a &&
                  0 !== (r = await e5(u, i))
                ) {
                  let e,
                    t = new Request(n, {
                      method: "POST",
                      body: i,
                      duplex: "half",
                    });
                  if (
                    (q.isFormData(i) &&
                      (e = t.headers.get("content-type")) &&
                      u.setContentType(e),
                    t.body)
                  ) {
                    let [e, n] = eU(r, eF(eM(d)));
                    i = e$(t.body, 65536, e, n);
                  }
                }
                q.isString(l) || (l = l ? "include" : "omit");
                let o = "credentials" in Request.prototype;
                t = new Request(n, {
                  ...h,
                  signal: b,
                  method: a.toUpperCase(),
                  headers: u.normalize().toJSON(),
                  body: i,
                  duplex: "half",
                  credentials: o ? l : void 0,
                });
                let f = await fetch(t, h),
                  c = e0 && ("stream" === x || "response" === x);
                if (e0 && (s || (c && p))) {
                  let e = {};
                  ["status", "statusText", "headers"].forEach((t) => {
                    e[t] = f[t];
                  });
                  let t = q.toFiniteNumber(f.headers.get("content-length")),
                    [r, n] = (s && eU(t, eF(eM(s), !0))) || [];
                  f = new Response(
                    e$(f.body, 65536, r, () => {
                      n && n(), p && p();
                    }),
                    e
                  );
                }
                x = x || "text";
                let g = await e1[q.findKey(e1, x) || "text"](f, e);
                return (
                  !c && p && p(),
                  await new Promise((r, n) => {
                    eI(r, n, {
                      data: g,
                      headers: eR.from(f.headers),
                      status: f.status,
                      statusText: f.statusText,
                      config: e,
                      request: t,
                    });
                  })
                );
              } catch (r) {
                if (
                  (p && p(),
                  r &&
                    "TypeError" === r.name &&
                    /Load failed|fetch/i.test(r.message))
                )
                  throw Object.assign(
                    new W("Network Error", W.ERR_NETWORK, e, t),
                    { cause: r.cause || r }
                  );
                throw W.from(r, r && r.code, e, t);
              }
            }),
        };
      q.forEach(e3, (e, t) => {
        if (e) {
          try {
            Object.defineProperty(e, "name", { value: t });
          } catch (e) {}
          Object.defineProperty(e, "adapterName", { value: t });
        }
      });
      let e6 = (e) => `- ${e}`,
        e4 = (e) => q.isFunction(e) || null === e || !1 === e,
        e8 = {
          getAdapter: (e) => {
            let t,
              r,
              { length: n } = (e = q.isArray(e) ? e : [e]),
              a = {};
            for (let i = 0; i < n; i++) {
              let n;
              if (
                ((r = t = e[i]),
                !e4(t) && void 0 === (r = e3[(n = String(t)).toLowerCase()]))
              )
                throw new W(`Unknown adapter '${n}'`);
              if (r) break;
              a[n || "#" + i] = r;
            }
            if (!r) {
              let e = Object.entries(a).map(
                ([e, t]) =>
                  `adapter ${e} ` +
                  (!1 === t
                    ? "is not supported by the environment"
                    : "is not available in the build")
              );
              throw new W(
                "There is no suitable adapter to dispatch the request " +
                  (n
                    ? e.length > 1
                      ? "since :\n" + e.map(e6).join("\n")
                      : " " + e6(e[0])
                    : "as no adapter specified"),
                "ERR_NOT_SUPPORT"
              );
            }
            return r;
          },
        };
      function e9(e) {
        if (
          (e.cancelToken && e.cancelToken.throwIfRequested(),
          e.signal && e.signal.aborted)
        )
          throw new eN(null, e);
      }
      function e7(e) {
        return (
          e9(e),
          (e.headers = eR.from(e.headers)),
          (e.data = eC.call(e, e.transformRequest)),
          -1 !== ["post", "put", "patch"].indexOf(e.method) &&
            e.headers.setContentType("application/x-www-form-urlencoded", !1),
          e8
            .getAdapter(e.adapter || ey.adapter)(e)
            .then(
              function (t) {
                return (
                  e9(e),
                  (t.data = eC.call(e, e.transformResponse, t)),
                  (t.headers = eR.from(t.headers)),
                  t
                );
              },
              function (t) {
                return (
                  !ek(t) &&
                    (e9(e),
                    t &&
                      t.response &&
                      ((t.response.data = eC.call(
                        e,
                        e.transformResponse,
                        t.response
                      )),
                      (t.response.headers = eR.from(t.response.headers)))),
                  Promise.reject(t)
                );
              }
            )
        );
      }
      let te = "1.10.0",
        tt = {};
      ["object", "boolean", "number", "function", "string", "symbol"].forEach(
        (e, t) => {
          tt[e] = function (r) {
            return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
          };
        }
      );
      let tr = {};
      (tt.transitional = function (e, t, r) {
        function n(e, t) {
          return (
            "[Axios v" +
            te +
            "] Transitional option '" +
            e +
            "'" +
            t +
            (r ? ". " + r : "")
          );
        }
        return (r, a, i) => {
          if (!1 === e)
            throw new W(
              n(a, " has been removed" + (t ? " in " + t : "")),
              W.ERR_DEPRECATED
            );
          return (
            t &&
              !tr[a] &&
              ((tr[a] = !0),
              console.warn(
                n(
                  a,
                  " has been deprecated since v" +
                    t +
                    " and will be removed in the near future"
                )
              )),
            !e || e(r, a, i)
          );
        };
      }),
        (tt.spelling = function (e) {
          return (t, r) => (
            console.warn(`${r} is likely a misspelling of ${e}`), !0
          );
        });
      let tn = {
          assertOptions: function (e, t, r) {
            if ("object" != typeof e)
              throw new W("options must be an object", W.ERR_BAD_OPTION_VALUE);
            let n = Object.keys(e),
              a = n.length;
            for (; a-- > 0; ) {
              let i = n[a],
                o = t[i];
              if (o) {
                let t = e[i],
                  r = void 0 === t || o(t, i, e);
                if (!0 !== r)
                  throw new W(
                    "option " + i + " must be " + r,
                    W.ERR_BAD_OPTION_VALUE
                  );
                continue;
              }
              if (!0 !== r)
                throw new W("Unknown option " + i, W.ERR_BAD_OPTION);
            }
          },
          validators: tt,
        },
        ta = tn.validators;
      class ti {
        constructor(e) {
          (this.defaults = e || {}),
            (this.interceptors = { request: new ef(), response: new ef() });
        }
        async request(e, t) {
          try {
            return await this._request(e, t);
          } catch (e) {
            if (e instanceof Error) {
              let t = {};
              Error.captureStackTrace
                ? Error.captureStackTrace(t)
                : (t = Error());
              let r = t.stack ? t.stack.replace(/^.+\n/, "") : "";
              try {
                e.stack
                  ? r &&
                    !String(e.stack).endsWith(r.replace(/^.+\n.+\n/, "")) &&
                    (e.stack += "\n" + r)
                  : (e.stack = r);
              } catch (e) {}
            }
            throw e;
          }
        }
        _request(e, t) {
          let r, n;
          "string" == typeof e ? ((t = t || {}).url = e) : (t = e || {});
          let {
            transitional: a,
            paramsSerializer: i,
            headers: o,
          } = (t = ez(this.defaults, t));
          void 0 !== a &&
            tn.assertOptions(
              a,
              {
                silentJSONParsing: ta.transitional(ta.boolean),
                forcedJSONParsing: ta.transitional(ta.boolean),
                clarifyTimeoutError: ta.transitional(ta.boolean),
              },
              !1
            ),
            null != i &&
              (q.isFunction(i)
                ? (t.paramsSerializer = { serialize: i })
                : tn.assertOptions(
                    i,
                    { encode: ta.function, serialize: ta.function },
                    !0
                  )),
            void 0 !== t.allowAbsoluteUrls ||
              (void 0 !== this.defaults.allowAbsoluteUrls
                ? (t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
                : (t.allowAbsoluteUrls = !0)),
            tn.assertOptions(
              t,
              {
                baseUrl: ta.spelling("baseURL"),
                withXsrfToken: ta.spelling("withXSRFToken"),
              },
              !0
            ),
            (t.method = (
              t.method ||
              this.defaults.method ||
              "get"
            ).toLowerCase());
          let f = o && q.merge(o.common, o[t.method]);
          o &&
            q.forEach(
              ["delete", "get", "head", "post", "put", "patch", "common"],
              (e) => {
                delete o[e];
              }
            ),
            (t.headers = eR.concat(f, o));
          let c = [],
            s = !0;
          this.interceptors.request.forEach(function (e) {
            ("function" != typeof e.runWhen || !1 !== e.runWhen(t)) &&
              ((s = s && e.synchronous), c.unshift(e.fulfilled, e.rejected));
          });
          let d = [];
          this.interceptors.response.forEach(function (e) {
            d.push(e.fulfilled, e.rejected);
          });
          let x = 0;
          if (!s) {
            let e = [e7.bind(this), void 0];
            for (
              e.unshift.apply(e, c),
                e.push.apply(e, d),
                n = e.length,
                r = Promise.resolve(t);
              x < n;

            )
              r = r.then(e[x++], e[x++]);
            return r;
          }
          n = c.length;
          let u = t;
          for (x = 0; x < n; ) {
            let e = c[x++],
              t = c[x++];
            try {
              u = e(u);
            } catch (e) {
              t.call(this, e);
              break;
            }
          }
          try {
            r = e7.call(this, u);
          } catch (e) {
            return Promise.reject(e);
          }
          for (x = 0, n = d.length; x < n; ) r = r.then(d[x++], d[x++]);
          return r;
        }
        getUri(e) {
          return eo(
            eB((e = ez(this.defaults, e)).baseURL, e.url, e.allowAbsoluteUrls),
            e.params,
            e.paramsSerializer
          );
        }
      }
      q.forEach(["delete", "get", "head", "options"], function (e) {
        ti.prototype[e] = function (t, r) {
          return this.request(
            ez(r || {}, { method: e, url: t, data: (r || {}).data })
          );
        };
      }),
        q.forEach(["post", "put", "patch"], function (e) {
          function t(t) {
            return function (r, n, a) {
              return this.request(
                ez(a || {}, {
                  method: e,
                  headers: t ? { "Content-Type": "multipart/form-data" } : {},
                  url: r,
                  data: n,
                })
              );
            };
          }
          (ti.prototype[e] = t()), (ti.prototype[e + "Form"] = t(!0));
        });
      class to {
        constructor(e) {
          let t;
          if ("function" != typeof e)
            throw TypeError("executor must be a function.");
          this.promise = new Promise(function (e) {
            t = e;
          });
          let r = this;
          this.promise.then((e) => {
            if (!r._listeners) return;
            let t = r._listeners.length;
            for (; t-- > 0; ) r._listeners[t](e);
            r._listeners = null;
          }),
            (this.promise.then = (e) => {
              let t,
                n = new Promise((e) => {
                  r.subscribe(e), (t = e);
                }).then(e);
              return (
                (n.cancel = function () {
                  r.unsubscribe(t);
                }),
                n
              );
            }),
            e(function (e, n, a) {
              r.reason || ((r.reason = new eN(e, n, a)), t(r.reason));
            });
        }
        throwIfRequested() {
          if (this.reason) throw this.reason;
        }
        subscribe(e) {
          if (this.reason) return void e(this.reason);
          this._listeners ? this._listeners.push(e) : (this._listeners = [e]);
        }
        unsubscribe(e) {
          if (!this._listeners) return;
          let t = this._listeners.indexOf(e);
          -1 !== t && this._listeners.splice(t, 1);
        }
        toAbortSignal() {
          let e = new AbortController(),
            t = (t) => {
              e.abort(t);
            };
          return (
            this.subscribe(t),
            (e.signal.unsubscribe = () => this.unsubscribe(t)),
            e.signal
          );
        }
        static source() {
          let e;
          return {
            token: new to(function (t) {
              e = t;
            }),
            cancel: e,
          };
        }
      }
      let tf = {
        Continue: 100,
        SwitchingProtocols: 101,
        Processing: 102,
        EarlyHints: 103,
        Ok: 200,
        Created: 201,
        Accepted: 202,
        NonAuthoritativeInformation: 203,
        NoContent: 204,
        ResetContent: 205,
        PartialContent: 206,
        MultiStatus: 207,
        AlreadyReported: 208,
        ImUsed: 226,
        MultipleChoices: 300,
        MovedPermanently: 301,
        Found: 302,
        SeeOther: 303,
        NotModified: 304,
        UseProxy: 305,
        Unused: 306,
        TemporaryRedirect: 307,
        PermanentRedirect: 308,
        BadRequest: 400,
        Unauthorized: 401,
        PaymentRequired: 402,
        Forbidden: 403,
        NotFound: 404,
        MethodNotAllowed: 405,
        NotAcceptable: 406,
        ProxyAuthenticationRequired: 407,
        RequestTimeout: 408,
        Conflict: 409,
        Gone: 410,
        LengthRequired: 411,
        PreconditionFailed: 412,
        PayloadTooLarge: 413,
        UriTooLong: 414,
        UnsupportedMediaType: 415,
        RangeNotSatisfiable: 416,
        ExpectationFailed: 417,
        ImATeapot: 418,
        MisdirectedRequest: 421,
        UnprocessableEntity: 422,
        Locked: 423,
        FailedDependency: 424,
        TooEarly: 425,
        UpgradeRequired: 426,
        PreconditionRequired: 428,
        TooManyRequests: 429,
        RequestHeaderFieldsTooLarge: 431,
        UnavailableForLegalReasons: 451,
        InternalServerError: 500,
        NotImplemented: 501,
        BadGateway: 502,
        ServiceUnavailable: 503,
        GatewayTimeout: 504,
        HttpVersionNotSupported: 505,
        VariantAlsoNegotiates: 506,
        InsufficientStorage: 507,
        LoopDetected: 508,
        NotExtended: 510,
        NetworkAuthenticationRequired: 511,
      };
      Object.entries(tf).forEach(([e, t]) => {
        tf[t] = e;
      });
      let tc = (function e(t) {
        let r = new ti(t),
          n = c(ti.prototype.request, r);
        return (
          q.extend(n, ti.prototype, r, { allOwnKeys: !0 }),
          q.extend(n, r, null, { allOwnKeys: !0 }),
          (n.create = function (r) {
            return e(ez(t, r));
          }),
          n
        );
      })(ey);
      (tc.Axios = ti),
        (tc.CanceledError = eN),
        (tc.CancelToken = to),
        (tc.isCancel = ek),
        (tc.VERSION = te),
        (tc.toFormData = et),
        (tc.AxiosError = W),
        (tc.Cancel = tc.CanceledError),
        (tc.all = function (e) {
          return Promise.all(e);
        }),
        (tc.spread = function (e) {
          return function (t) {
            return e.apply(null, t);
          };
        }),
        (tc.isAxiosError = function (e) {
          return q.isObject(e) && !0 === e.isAxiosError;
        }),
        (tc.mergeConfig = ez),
        (tc.AxiosHeaders = eR),
        (tc.formToJSON = (e) => em(q.isHTMLForm(e) ? new FormData(e) : e)),
        (tc.getAdapter = e8.getAdapter),
        (tc.HttpStatusCode = tf),
        (tc.default = tc);
      let ts = tc;
    },
    30299: (e, t, r) => {
      "use strict";
      r.d(t, { z: () => _ });
      var n = r(68652),
        a = r(84784),
        i = r(45849),
        o = r(53099),
        f = r(49435),
        c = r(83928),
        s = r(15079),
        d = r(83777);
      let x = new c.Vy(s.r),
        u = new Uint8Array(32);
      u.fill(0);
      let l = a.gH.from(-1),
        h = a.gH.from(0),
        b = a.gH.from(1),
        p = a.gH.from(
          "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
        ),
        g = (0, i.bj)(b.toHexString(), 32),
        m = (0, i.bj)(h.toHexString(), 32),
        y = {
          name: "string",
          version: "string",
          chainId: "uint256",
          verifyingContract: "address",
          salt: "bytes32",
        },
        v = ["name", "version", "chainId", "verifyingContract", "salt"];
      function w(e) {
        return function (t) {
          return (
            "string" != typeof t &&
              x.throwArgumentError(
                `invalid domain value for ${JSON.stringify(e)}`,
                `domain.${e}`,
                t
              ),
            t
          );
        };
      }
      let E = {
        name: w("name"),
        version: w("version"),
        chainId: function (e) {
          try {
            return a.gH.from(e).toString();
          } catch (e) {}
          return x.throwArgumentError(
            'invalid domain value for "chainId"',
            "domain.chainId",
            e
          );
        },
        verifyingContract: function (e) {
          try {
            return (0, n.bv)(e).toLowerCase();
          } catch (e) {}
          return x.throwArgumentError(
            'invalid domain value "verifyingContract"',
            "domain.verifyingContract",
            e
          );
        },
        salt: function (e) {
          try {
            let t = (0, i.k9)(e);
            if (32 !== t.length) throw Error("bad length");
            return (0, i.c$)(t);
          } catch (e) {}
          return x.throwArgumentError(
            'invalid domain value "salt"',
            "domain.salt",
            e
          );
        },
      };
      function S(e) {
        {
          let t = e.match(/^(u?)int(\d*)$/);
          if (t) {
            let r = "" === t[1],
              n = parseInt(t[2] || "256");
            (n % 8 != 0 || n > 256 || (t[2] && t[2] !== String(n))) &&
              x.throwArgumentError("invalid numeric width", "type", e);
            let o = p.mask(r ? n - 1 : n),
              f = r ? o.add(b).mul(l) : h;
            return function (t) {
              let r = a.gH.from(t);
              return (
                (r.lt(f) || r.gt(o)) &&
                  x.throwArgumentError(
                    `value out-of-bounds for ${e}`,
                    "value",
                    t
                  ),
                (0, i.bj)(r.toTwos(256).toHexString(), 32)
              );
            };
          }
        }
        {
          let t = e.match(/^bytes(\d+)$/);
          if (t) {
            let r = parseInt(t[1]);
            return (
              (0 === r || r > 32 || t[1] !== String(r)) &&
                x.throwArgumentError("invalid bytes width", "type", e),
              function (t) {
                (0, i.k9)(t).length !== r &&
                  x.throwArgumentError(`invalid length for ${e}`, "value", t);
                let n = (0, i.k9)(t),
                  a = n.length % 32;
                return a ? (0, i.qn)([n, u.slice(a)]) : (0, i.c$)(n);
              }
            );
          }
        }
        switch (e) {
          case "address":
            return function (e) {
              return (0, i.bj)((0, n.bv)(e), 32);
            };
          case "bool":
            return function (e) {
              return e ? g : m;
            };
          case "bytes":
            return function (e) {
              return (0, o.S)(e);
            };
          case "string":
            return function (e) {
              return (0, d.id)(e);
            };
        }
        return null;
      }
      function A(e, t) {
        return `${e}(${t
          .map(({ name: e, type: t }) => t + " " + e)
          .join(",")})`;
      }
      class _ {
        constructor(e) {
          (0, f.yY)(this, "types", Object.freeze((0, f.A4)(e))),
            (0, f.yY)(this, "_encoderCache", {}),
            (0, f.yY)(this, "_types", {});
          let t = {},
            r = {},
            n = {};
          for (let a in (Object.keys(e).forEach((e) => {
            (t[e] = {}), (r[e] = []), (n[e] = {});
          }),
          e)) {
            let n = {};
            e[a].forEach((i) => {
              n[i.name] &&
                x.throwArgumentError(
                  `duplicate variable name ${JSON.stringify(
                    i.name
                  )} in ${JSON.stringify(a)}`,
                  "types",
                  e
                ),
                (n[i.name] = !0);
              let o = i.type.match(/^([^\x5b]*)(\x5b|$)/)[1];
              o === a &&
                x.throwArgumentError(
                  `circular type reference to ${JSON.stringify(o)}`,
                  "types",
                  e
                ),
                S(o) ||
                  (r[o] ||
                    x.throwArgumentError(
                      `unknown type ${JSON.stringify(o)}`,
                      "types",
                      e
                    ),
                  r[o].push(a),
                  (t[a][o] = !0));
            });
          }
          let a = Object.keys(r).filter((e) => 0 === r[e].length);
          for (let i in (0 === a.length
            ? x.throwArgumentError("missing primary type", "types", e)
            : a.length > 1 &&
              x.throwArgumentError(
                `ambiguous primary types or unused types: ${a
                  .map((e) => JSON.stringify(e))
                  .join(", ")}`,
                "types",
                e
              ),
          (0, f.yY)(this, "primaryType", a[0]),
          !(function a(i, o) {
            o[i] &&
              x.throwArgumentError(
                `circular type reference to ${JSON.stringify(i)}`,
                "types",
                e
              ),
              (o[i] = !0),
              Object.keys(t[i]).forEach((e) => {
                r[e] &&
                  (a(e, o),
                  Object.keys(o).forEach((t) => {
                    n[t][e] = !0;
                  }));
              }),
              delete o[i];
          })(this.primaryType, {}),
          n)) {
            let t = Object.keys(n[i]);
            t.sort(),
              (this._types[i] = A(i, e[i]) + t.map((t) => A(t, e[t])).join(""));
          }
        }
        getEncoder(e) {
          let t = this._encoderCache[e];
          return t || (t = this._encoderCache[e] = this._getEncoder(e)), t;
        }
        _getEncoder(e) {
          {
            let t = S(e);
            if (t) return t;
          }
          let t = e.match(/^(.*)(\x5b(\d*)\x5d)$/);
          if (t) {
            let e = t[1],
              r = this.getEncoder(e),
              n = parseInt(t[3]);
            return (t) => {
              n >= 0 &&
                t.length !== n &&
                x.throwArgumentError(
                  "array length mismatch; expected length ${ arrayLength }",
                  "value",
                  t
                );
              let a = t.map(r);
              return this._types[e] && (a = a.map(o.S)), (0, o.S)((0, i.qn)(a));
            };
          }
          let r = this.types[e];
          if (r) {
            let t = (0, d.id)(this._types[e]);
            return (e) => {
              let n = r.map(({ name: t, type: r }) => {
                let n = this.getEncoder(r)(e[t]);
                return this._types[r] ? (0, o.S)(n) : n;
              });
              return n.unshift(t), (0, i.qn)(n);
            };
          }
          return x.throwArgumentError(`unknown type: ${e}`, "type", e);
        }
        encodeType(e) {
          let t = this._types[e];
          return (
            t ||
              x.throwArgumentError(
                `unknown type: ${JSON.stringify(e)}`,
                "name",
                e
              ),
            t
          );
        }
        encodeData(e, t) {
          return this.getEncoder(e)(t);
        }
        hashStruct(e, t) {
          return (0, o.S)(this.encodeData(e, t));
        }
        encode(e) {
          return this.encodeData(this.primaryType, e);
        }
        hash(e) {
          return this.hashStruct(this.primaryType, e);
        }
        _visit(e, t, r) {
          if (S(e)) return r(e, t);
          let n = e.match(/^(.*)(\x5b(\d*)\x5d)$/);
          if (n) {
            let e = n[1],
              a = parseInt(n[3]);
            return (
              a >= 0 &&
                t.length !== a &&
                x.throwArgumentError(
                  "array length mismatch; expected length ${ arrayLength }",
                  "value",
                  t
                ),
              t.map((t) => this._visit(e, t, r))
            );
          }
          let a = this.types[e];
          return a
            ? a.reduce(
                (e, { name: n, type: a }) => (
                  (e[n] = this._visit(a, t[n], r)), e
                ),
                {}
              )
            : x.throwArgumentError(`unknown type: ${e}`, "type", e);
        }
        visit(e, t) {
          return this._visit(this.primaryType, e, t);
        }
        static from(e) {
          return new _(e);
        }
        static getPrimaryType(e) {
          return _.from(e).primaryType;
        }
        static hashStruct(e, t, r) {
          return _.from(t).hashStruct(e, r);
        }
        static hashDomain(e) {
          let t = [];
          for (let r in e) {
            let n = y[r];
            n ||
              x.throwArgumentError(
                `invalid typed-data domain key: ${JSON.stringify(r)}`,
                "domain",
                e
              ),
              t.push({ name: r, type: n });
          }
          return (
            t.sort((e, t) => v.indexOf(e.name) - v.indexOf(t.name)),
            _.hashStruct("EIP712Domain", { EIP712Domain: t }, e)
          );
        }
        static encode(e, t, r) {
          return (0, i.qn)(["0x1901", _.hashDomain(e), _.from(t).hash(r)]);
        }
        static hash(e, t, r) {
          return (0, o.S)(_.encode(e, t, r));
        }
        static resolveNames(e, t, r, n) {
          var a, o, c, s;
          return (
            (a = this),
            (o = void 0),
            (c = void 0),
            (s = function* () {
              e = (0, f.Ic)(e);
              let a = {};
              e.verifyingContract &&
                !(0, i.Lo)(e.verifyingContract, 20) &&
                (a[e.verifyingContract] = "0x");
              let o = _.from(t);
              for (let e in (o.visit(
                r,
                (e, t) => (
                  "address" !== e || (0, i.Lo)(t, 20) || (a[t] = "0x"), t
                )
              ),
              a))
                a[e] = yield n(e);
              return (
                e.verifyingContract &&
                  a[e.verifyingContract] &&
                  (e.verifyingContract = a[e.verifyingContract]),
                (r = o.visit(r, (e, t) =>
                  "address" === e && a[t] ? a[t] : t
                )),
                { domain: e, value: r }
              );
            }),
            new (c || (c = Promise))(function (e, t) {
              function r(e) {
                try {
                  i(s.next(e));
                } catch (e) {
                  t(e);
                }
              }
              function n(e) {
                try {
                  i(s.throw(e));
                } catch (e) {
                  t(e);
                }
              }
              function i(t) {
                var a;
                t.done
                  ? e(t.value)
                  : ((a = t.value) instanceof c
                      ? a
                      : new c(function (e) {
                          e(a);
                        })
                    ).then(r, n);
              }
              i((s = s.apply(a, o || [])).next());
            })
          );
        }
        static getPayload(e, t, r) {
          _.hashDomain(e);
          let n = {},
            o = [];
          v.forEach((t) => {
            let r = e[t];
            null != r && ((n[t] = E[t](r)), o.push({ name: t, type: y[t] }));
          });
          let c = _.from(t),
            s = (0, f.Ic)(t);
          return (
            s.EIP712Domain
              ? x.throwArgumentError(
                  "types must not contain EIP712Domain type",
                  "types.EIP712Domain",
                  t
                )
              : (s.EIP712Domain = o),
            c.encode(r),
            {
              types: s,
              domain: n,
              primaryType: c.primaryType,
              message: c.visit(r, (e, t) => {
                if (e.match(/^bytes(\d*)/)) return (0, i.c$)((0, i.k9)(t));
                if (e.match(/^u?int/)) return a.gH.from(t).toString();
                switch (e) {
                  case "address":
                    return t.toLowerCase();
                  case "bool":
                    return !!t;
                  case "string":
                    return (
                      "string" != typeof t &&
                        x.throwArgumentError("invalid string", "value", t),
                      t
                    );
                }
                return x.throwArgumentError("unsupported type", "type", e);
              }),
            }
          );
        }
      }
    },
    33781: function (e) {
      "use strict";
      !(function (t) {
        function r(e) {
          return parseInt(e) === e;
        }
        function n(e) {
          if (!r(e.length)) return !1;
          for (var t = 0; t < e.length; t++)
            if (!r(e[t]) || e[t] < 0 || e[t] > 255) return !1;
          return !0;
        }
        function a(e, t) {
          if (e.buffer && ArrayBuffer.isView(e) && "Uint8Array" === e.name)
            return (
              t && (e = e.slice ? e.slice() : Array.prototype.slice.call(e)), e
            );
          if (Array.isArray(e)) {
            if (!n(e)) throw Error("Array contains invalid value: " + e);
            return new Uint8Array(e);
          }
          if (r(e.length) && n(e)) return new Uint8Array(e);
          throw Error("unsupported array-like object");
        }
        function i(e) {
          return new Uint8Array(e);
        }
        function o(e, t, r, n, a) {
          (null != n || null != a) &&
            (e = e.slice ? e.slice(n, a) : Array.prototype.slice.call(e, n, a)),
            t.set(e, r);
        }
        var f,
          c =
            ((f = "0123456789abcdef"),
            {
              toBytes: function (e) {
                for (var t = [], r = 0; r < e.length; r += 2)
                  t.push(parseInt(e.substr(r, 2), 16));
                return t;
              },
              fromBytes: function (e) {
                for (var t = [], r = 0; r < e.length; r++) {
                  var n = e[r];
                  t.push(f[(240 & n) >> 4] + f[15 & n]);
                }
                return t.join("");
              },
            }),
          s = { 16: 10, 24: 12, 32: 14 },
          d = [
            1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94,
            188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145,
          ],
          x = [
            99, 124, 119, 123, 242, 107, 111, 197, 48, 1, 103, 43, 254, 215,
            171, 118, 202, 130, 201, 125, 250, 89, 71, 240, 173, 212, 162, 175,
            156, 164, 114, 192, 183, 253, 147, 38, 54, 63, 247, 204, 52, 165,
            229, 241, 113, 216, 49, 21, 4, 199, 35, 195, 24, 150, 5, 154, 7, 18,
            128, 226, 235, 39, 178, 117, 9, 131, 44, 26, 27, 110, 90, 160, 82,
            59, 214, 179, 41, 227, 47, 132, 83, 209, 0, 237, 32, 252, 177, 91,
            106, 203, 190, 57, 74, 76, 88, 207, 208, 239, 170, 251, 67, 77, 51,
            133, 69, 249, 2, 127, 80, 60, 159, 168, 81, 163, 64, 143, 146, 157,
            56, 245, 188, 182, 218, 33, 16, 255, 243, 210, 205, 12, 19, 236, 95,
            151, 68, 23, 196, 167, 126, 61, 100, 93, 25, 115, 96, 129, 79, 220,
            34, 42, 144, 136, 70, 238, 184, 20, 222, 94, 11, 219, 224, 50, 58,
            10, 73, 6, 36, 92, 194, 211, 172, 98, 145, 149, 228, 121, 231, 200,
            55, 109, 141, 213, 78, 169, 108, 86, 244, 234, 101, 122, 174, 8,
            186, 120, 37, 46, 28, 166, 180, 198, 232, 221, 116, 31, 75, 189,
            139, 138, 112, 62, 181, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134,
            193, 29, 158, 225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135,
            233, 206, 85, 40, 223, 140, 161, 137, 13, 191, 230, 66, 104, 65,
            153, 45, 15, 176, 84, 187, 22,
          ],
          u = [
            82, 9, 106, 213, 48, 54, 165, 56, 191, 64, 163, 158, 129, 243, 215,
            251, 124, 227, 57, 130, 155, 47, 255, 135, 52, 142, 67, 68, 196,
            222, 233, 203, 84, 123, 148, 50, 166, 194, 35, 61, 238, 76, 149, 11,
            66, 250, 195, 78, 8, 46, 161, 102, 40, 217, 36, 178, 118, 91, 162,
            73, 109, 139, 209, 37, 114, 248, 246, 100, 134, 104, 152, 22, 212,
            164, 92, 204, 93, 101, 182, 146, 108, 112, 72, 80, 253, 237, 185,
            218, 94, 21, 70, 87, 167, 141, 157, 132, 144, 216, 171, 0, 140, 188,
            211, 10, 247, 228, 88, 5, 184, 179, 69, 6, 208, 44, 30, 143, 202,
            63, 15, 2, 193, 175, 189, 3, 1, 19, 138, 107, 58, 145, 17, 65, 79,
            103, 220, 234, 151, 242, 207, 206, 240, 180, 230, 115, 150, 172,
            116, 34, 231, 173, 53, 133, 226, 249, 55, 232, 28, 117, 223, 110,
            71, 241, 26, 113, 29, 41, 197, 137, 111, 183, 98, 14, 170, 24, 190,
            27, 252, 86, 62, 75, 198, 210, 121, 32, 154, 219, 192, 254, 120,
            205, 90, 244, 31, 221, 168, 51, 136, 7, 199, 49, 177, 18, 16, 89,
            39, 128, 236, 95, 96, 81, 127, 169, 25, 181, 74, 13, 45, 229, 122,
            159, 147, 201, 156, 239, 160, 224, 59, 77, 174, 42, 245, 176, 200,
            235, 187, 60, 131, 83, 153, 97, 23, 43, 4, 126, 186, 119, 214, 38,
            225, 105, 20, 99, 85, 33, 12, 125,
          ],
          l = [
            0xc66363a5, 0xf87c7c84, 0xee777799, 0xf67b7b8d, 0xfff2f20d,
            0xd66b6bbd, 0xde6f6fb1, 0x91c5c554, 0x60303050, 0x2010103,
            0xce6767a9, 0x562b2b7d, 0xe7fefe19, 0xb5d7d762, 0x4dababe6,
            0xec76769a, 0x8fcaca45, 0x1f82829d, 0x89c9c940, 0xfa7d7d87,
            0xeffafa15, 0xb25959eb, 0x8e4747c9, 0xfbf0f00b, 0x41adadec,
            0xb3d4d467, 0x5fa2a2fd, 0x45afafea, 0x239c9cbf, 0x53a4a4f7,
            0xe4727296, 0x9bc0c05b, 0x75b7b7c2, 0xe1fdfd1c, 0x3d9393ae,
            0x4c26266a, 0x6c36365a, 0x7e3f3f41, 0xf5f7f702, 0x83cccc4f,
            0x6834345c, 0x51a5a5f4, 0xd1e5e534, 0xf9f1f108, 0xe2717193,
            0xabd8d873, 0x62313153, 0x2a15153f, 0x804040c, 0x95c7c752,
            0x46232365, 0x9dc3c35e, 0x30181828, 0x379696a1, 0xa05050f,
            0x2f9a9ab5, 0xe070709, 0x24121236, 0x1b80809b, 0xdfe2e23d,
            0xcdebeb26, 0x4e272769, 0x7fb2b2cd, 0xea75759f, 0x1209091b,
            0x1d83839e, 0x582c2c74, 0x341a1a2e, 0x361b1b2d, 0xdc6e6eb2,
            0xb45a5aee, 0x5ba0a0fb, 0xa45252f6, 0x763b3b4d, 0xb7d6d661,
            0x7db3b3ce, 0x5229297b, 0xdde3e33e, 0x5e2f2f71, 0x13848497,
            0xa65353f5, 0xb9d1d168, 0, 0xc1eded2c, 0x40202060, 0xe3fcfc1f,
            0x79b1b1c8, 0xb65b5bed, 0xd46a6abe, 0x8dcbcb46, 0x67bebed9,
            0x7239394b, 0x944a4ade, 0x984c4cd4, 0xb05858e8, 0x85cfcf4a,
            0xbbd0d06b, 0xc5efef2a, 0x4faaaae5, 0xedfbfb16, 0x864343c5,
            0x9a4d4dd7, 0x66333355, 0x11858594, 0x8a4545cf, 0xe9f9f910,
            0x4020206, 0xfe7f7f81, 0xa05050f0, 0x783c3c44, 0x259f9fba,
            0x4ba8a8e3, 0xa25151f3, 0x5da3a3fe, 0x804040c0, 0x58f8f8a,
            0x3f9292ad, 0x219d9dbc, 0x70383848, 0xf1f5f504, 0x63bcbcdf,
            0x77b6b6c1, 0xafdada75, 0x42212163, 0x20101030, 0xe5ffff1a,
            0xfdf3f30e, 0xbfd2d26d, 0x81cdcd4c, 0x180c0c14, 0x26131335,
            0xc3ecec2f, 0xbe5f5fe1, 0x359797a2, 0x884444cc, 0x2e171739,
            0x93c4c457, 0x55a7a7f2, 0xfc7e7e82, 0x7a3d3d47, 0xc86464ac,
            0xba5d5de7, 0x3219192b, 0xe6737395, 0xc06060a0, 0x19818198,
            0x9e4f4fd1, 0xa3dcdc7f, 0x44222266, 0x542a2a7e, 0x3b9090ab,
            0xb888883, 0x8c4646ca, 0xc7eeee29, 0x6bb8b8d3, 0x2814143c,
            0xa7dede79, 0xbc5e5ee2, 0x160b0b1d, 0xaddbdb76, 0xdbe0e03b,
            0x64323256, 0x743a3a4e, 0x140a0a1e, 0x924949db, 0xc06060a,
            0x4824246c, 0xb85c5ce4, 0x9fc2c25d, 0xbdd3d36e, 0x43acacef,
            0xc46262a6, 0x399191a8, 0x319595a4, 0xd3e4e437, 0xf279798b,
            0xd5e7e732, 0x8bc8c843, 0x6e373759, 0xda6d6db7, 0x18d8d8c,
            0xb1d5d564, 0x9c4e4ed2, 0x49a9a9e0, 0xd86c6cb4, 0xac5656fa,
            0xf3f4f407, 0xcfeaea25, 0xca6565af, 0xf47a7a8e, 0x47aeaee9,
            0x10080818, 0x6fbabad5, 0xf0787888, 0x4a25256f, 0x5c2e2e72,
            0x381c1c24, 0x57a6a6f1, 0x73b4b4c7, 0x97c6c651, 0xcbe8e823,
            0xa1dddd7c, 0xe874749c, 0x3e1f1f21, 0x964b4bdd, 0x61bdbddc,
            0xd8b8b86, 0xf8a8a85, 0xe0707090, 0x7c3e3e42, 0x71b5b5c4,
            0xcc6666aa, 0x904848d8, 0x6030305, 0xf7f6f601, 0x1c0e0e12,
            0xc26161a3, 0x6a35355f, 0xae5757f9, 0x69b9b9d0, 0x17868691,
            0x99c1c158, 0x3a1d1d27, 0x279e9eb9, 0xd9e1e138, 0xebf8f813,
            0x2b9898b3, 0x22111133, 0xd26969bb, 0xa9d9d970, 0x78e8e89,
            0x339494a7, 0x2d9b9bb6, 0x3c1e1e22, 0x15878792, 0xc9e9e920,
            0x87cece49, 0xaa5555ff, 0x50282878, 0xa5dfdf7a, 0x38c8c8f,
            0x59a1a1f8, 0x9898980, 0x1a0d0d17, 0x65bfbfda, 0xd7e6e631,
            0x844242c6, 0xd06868b8, 0x824141c3, 0x299999b0, 0x5a2d2d77,
            0x1e0f0f11, 0x7bb0b0cb, 0xa85454fc, 0x6dbbbbd6, 0x2c16163a,
          ],
          h = [
            0xa5c66363, 0x84f87c7c, 0x99ee7777, 0x8df67b7b, 0xdfff2f2,
            0xbdd66b6b, 0xb1de6f6f, 0x5491c5c5, 0x50603030, 0x3020101,
            0xa9ce6767, 0x7d562b2b, 0x19e7fefe, 0x62b5d7d7, 0xe64dabab,
            0x9aec7676, 0x458fcaca, 0x9d1f8282, 0x4089c9c9, 0x87fa7d7d,
            0x15effafa, 0xebb25959, 0xc98e4747, 0xbfbf0f0, 0xec41adad,
            0x67b3d4d4, 0xfd5fa2a2, 0xea45afaf, 0xbf239c9c, 0xf753a4a4,
            0x96e47272, 0x5b9bc0c0, 0xc275b7b7, 0x1ce1fdfd, 0xae3d9393,
            0x6a4c2626, 0x5a6c3636, 0x417e3f3f, 0x2f5f7f7, 0x4f83cccc,
            0x5c683434, 0xf451a5a5, 0x34d1e5e5, 0x8f9f1f1, 0x93e27171,
            0x73abd8d8, 0x53623131, 0x3f2a1515, 0xc080404, 0x5295c7c7,
            0x65462323, 0x5e9dc3c3, 0x28301818, 0xa1379696, 0xf0a0505,
            0xb52f9a9a, 0x90e0707, 0x36241212, 0x9b1b8080, 0x3ddfe2e2,
            0x26cdebeb, 0x694e2727, 0xcd7fb2b2, 0x9fea7575, 0x1b120909,
            0x9e1d8383, 0x74582c2c, 0x2e341a1a, 0x2d361b1b, 0xb2dc6e6e,
            0xeeb45a5a, 0xfb5ba0a0, 0xf6a45252, 0x4d763b3b, 0x61b7d6d6,
            0xce7db3b3, 0x7b522929, 0x3edde3e3, 0x715e2f2f, 0x97138484,
            0xf5a65353, 0x68b9d1d1, 0, 0x2cc1eded, 0x60402020, 0x1fe3fcfc,
            0xc879b1b1, 0xedb65b5b, 0xbed46a6a, 0x468dcbcb, 0xd967bebe,
            0x4b723939, 0xde944a4a, 0xd4984c4c, 0xe8b05858, 0x4a85cfcf,
            0x6bbbd0d0, 0x2ac5efef, 0xe54faaaa, 0x16edfbfb, 0xc5864343,
            0xd79a4d4d, 0x55663333, 0x94118585, 0xcf8a4545, 0x10e9f9f9,
            0x6040202, 0x81fe7f7f, 0xf0a05050, 0x44783c3c, 0xba259f9f,
            0xe34ba8a8, 0xf3a25151, 0xfe5da3a3, 0xc0804040, 0x8a058f8f,
            0xad3f9292, 0xbc219d9d, 0x48703838, 0x4f1f5f5, 0xdf63bcbc,
            0xc177b6b6, 0x75afdada, 0x63422121, 0x30201010, 0x1ae5ffff,
            0xefdf3f3, 0x6dbfd2d2, 0x4c81cdcd, 0x14180c0c, 0x35261313,
            0x2fc3ecec, 0xe1be5f5f, 0xa2359797, 0xcc884444, 0x392e1717,
            0x5793c4c4, 0xf255a7a7, 0x82fc7e7e, 0x477a3d3d, 0xacc86464,
            0xe7ba5d5d, 0x2b321919, 0x95e67373, 0xa0c06060, 0x98198181,
            0xd19e4f4f, 0x7fa3dcdc, 0x66442222, 0x7e542a2a, 0xab3b9090,
            0x830b8888, 0xca8c4646, 0x29c7eeee, 0xd36bb8b8, 0x3c281414,
            0x79a7dede, 0xe2bc5e5e, 0x1d160b0b, 0x76addbdb, 0x3bdbe0e0,
            0x56643232, 0x4e743a3a, 0x1e140a0a, 0xdb924949, 0xa0c0606,
            0x6c482424, 0xe4b85c5c, 0x5d9fc2c2, 0x6ebdd3d3, 0xef43acac,
            0xa6c46262, 0xa8399191, 0xa4319595, 0x37d3e4e4, 0x8bf27979,
            0x32d5e7e7, 0x438bc8c8, 0x596e3737, 0xb7da6d6d, 0x8c018d8d,
            0x64b1d5d5, 0xd29c4e4e, 0xe049a9a9, 0xb4d86c6c, 0xfaac5656,
            0x7f3f4f4, 0x25cfeaea, 0xafca6565, 0x8ef47a7a, 0xe947aeae,
            0x18100808, 0xd56fbaba, 0x88f07878, 0x6f4a2525, 0x725c2e2e,
            0x24381c1c, 0xf157a6a6, 0xc773b4b4, 0x5197c6c6, 0x23cbe8e8,
            0x7ca1dddd, 0x9ce87474, 0x213e1f1f, 0xdd964b4b, 0xdc61bdbd,
            0x860d8b8b, 0x850f8a8a, 0x90e07070, 0x427c3e3e, 0xc471b5b5,
            0xaacc6666, 0xd8904848, 0x5060303, 0x1f7f6f6, 0x121c0e0e,
            0xa3c26161, 0x5f6a3535, 0xf9ae5757, 0xd069b9b9, 0x91178686,
            0x5899c1c1, 0x273a1d1d, 0xb9279e9e, 0x38d9e1e1, 0x13ebf8f8,
            0xb32b9898, 0x33221111, 0xbbd26969, 0x70a9d9d9, 0x89078e8e,
            0xa7339494, 0xb62d9b9b, 0x223c1e1e, 0x92158787, 0x20c9e9e9,
            0x4987cece, 0xffaa5555, 0x78502828, 0x7aa5dfdf, 0x8f038c8c,
            0xf859a1a1, 0x80098989, 0x171a0d0d, 0xda65bfbf, 0x31d7e6e6,
            0xc6844242, 0xb8d06868, 0xc3824141, 0xb0299999, 0x775a2d2d,
            0x111e0f0f, 0xcb7bb0b0, 0xfca85454, 0xd66dbbbb, 0x3a2c1616,
          ],
          b = [
            0x63a5c663, 0x7c84f87c, 0x7799ee77, 0x7b8df67b, 0xf20dfff2,
            0x6bbdd66b, 0x6fb1de6f, 0xc55491c5, 0x30506030, 0x1030201,
            0x67a9ce67, 0x2b7d562b, 0xfe19e7fe, 0xd762b5d7, 0xabe64dab,
            0x769aec76, 0xca458fca, 0x829d1f82, 0xc94089c9, 0x7d87fa7d,
            0xfa15effa, 0x59ebb259, 0x47c98e47, 0xf00bfbf0, 0xadec41ad,
            0xd467b3d4, 0xa2fd5fa2, 0xafea45af, 0x9cbf239c, 0xa4f753a4,
            0x7296e472, 0xc05b9bc0, 0xb7c275b7, 0xfd1ce1fd, 0x93ae3d93,
            0x266a4c26, 0x365a6c36, 0x3f417e3f, 0xf702f5f7, 0xcc4f83cc,
            0x345c6834, 0xa5f451a5, 0xe534d1e5, 0xf108f9f1, 0x7193e271,
            0xd873abd8, 0x31536231, 0x153f2a15, 0x40c0804, 0xc75295c7,
            0x23654623, 0xc35e9dc3, 0x18283018, 0x96a13796, 0x50f0a05,
            0x9ab52f9a, 0x7090e07, 0x12362412, 0x809b1b80, 0xe23ddfe2,
            0xeb26cdeb, 0x27694e27, 0xb2cd7fb2, 0x759fea75, 0x91b1209,
            0x839e1d83, 0x2c74582c, 0x1a2e341a, 0x1b2d361b, 0x6eb2dc6e,
            0x5aeeb45a, 0xa0fb5ba0, 0x52f6a452, 0x3b4d763b, 0xd661b7d6,
            0xb3ce7db3, 0x297b5229, 0xe33edde3, 0x2f715e2f, 0x84971384,
            0x53f5a653, 0xd168b9d1, 0, 0xed2cc1ed, 0x20604020, 0xfc1fe3fc,
            0xb1c879b1, 0x5bedb65b, 0x6abed46a, 0xcb468dcb, 0xbed967be,
            0x394b7239, 0x4ade944a, 0x4cd4984c, 0x58e8b058, 0xcf4a85cf,
            0xd06bbbd0, 0xef2ac5ef, 0xaae54faa, 0xfb16edfb, 0x43c58643,
            0x4dd79a4d, 0x33556633, 0x85941185, 0x45cf8a45, 0xf910e9f9,
            0x2060402, 0x7f81fe7f, 0x50f0a050, 0x3c44783c, 0x9fba259f,
            0xa8e34ba8, 0x51f3a251, 0xa3fe5da3, 0x40c08040, 0x8f8a058f,
            0x92ad3f92, 0x9dbc219d, 0x38487038, 0xf504f1f5, 0xbcdf63bc,
            0xb6c177b6, 0xda75afda, 0x21634221, 0x10302010, 0xff1ae5ff,
            0xf30efdf3, 0xd26dbfd2, 0xcd4c81cd, 0xc14180c, 0x13352613,
            0xec2fc3ec, 0x5fe1be5f, 0x97a23597, 0x44cc8844, 0x17392e17,
            0xc45793c4, 0xa7f255a7, 0x7e82fc7e, 0x3d477a3d, 0x64acc864,
            0x5de7ba5d, 0x192b3219, 0x7395e673, 0x60a0c060, 0x81981981,
            0x4fd19e4f, 0xdc7fa3dc, 0x22664422, 0x2a7e542a, 0x90ab3b90,
            0x88830b88, 0x46ca8c46, 0xee29c7ee, 0xb8d36bb8, 0x143c2814,
            0xde79a7de, 0x5ee2bc5e, 0xb1d160b, 0xdb76addb, 0xe03bdbe0,
            0x32566432, 0x3a4e743a, 0xa1e140a, 0x49db9249, 0x60a0c06,
            0x246c4824, 0x5ce4b85c, 0xc25d9fc2, 0xd36ebdd3, 0xacef43ac,
            0x62a6c462, 0x91a83991, 0x95a43195, 0xe437d3e4, 0x798bf279,
            0xe732d5e7, 0xc8438bc8, 0x37596e37, 0x6db7da6d, 0x8d8c018d,
            0xd564b1d5, 0x4ed29c4e, 0xa9e049a9, 0x6cb4d86c, 0x56faac56,
            0xf407f3f4, 0xea25cfea, 0x65afca65, 0x7a8ef47a, 0xaee947ae,
            0x8181008, 0xbad56fba, 0x7888f078, 0x256f4a25, 0x2e725c2e,
            0x1c24381c, 0xa6f157a6, 0xb4c773b4, 0xc65197c6, 0xe823cbe8,
            0xdd7ca1dd, 0x749ce874, 0x1f213e1f, 0x4bdd964b, 0xbddc61bd,
            0x8b860d8b, 0x8a850f8a, 0x7090e070, 0x3e427c3e, 0xb5c471b5,
            0x66aacc66, 0x48d89048, 0x3050603, 0xf601f7f6, 0xe121c0e,
            0x61a3c261, 0x355f6a35, 0x57f9ae57, 0xb9d069b9, 0x86911786,
            0xc15899c1, 0x1d273a1d, 0x9eb9279e, 0xe138d9e1, 0xf813ebf8,
            0x98b32b98, 0x11332211, 0x69bbd269, 0xd970a9d9, 0x8e89078e,
            0x94a73394, 0x9bb62d9b, 0x1e223c1e, 0x87921587, 0xe920c9e9,
            0xce4987ce, 0x55ffaa55, 0x28785028, 0xdf7aa5df, 0x8c8f038c,
            0xa1f859a1, 0x89800989, 0xd171a0d, 0xbfda65bf, 0xe631d7e6,
            0x42c68442, 0x68b8d068, 0x41c38241, 0x99b02999, 0x2d775a2d,
            0xf111e0f, 0xb0cb7bb0, 0x54fca854, 0xbbd66dbb, 0x163a2c16,
          ],
          p = [
            0x6363a5c6, 0x7c7c84f8, 0x777799ee, 0x7b7b8df6, 0xf2f20dff,
            0x6b6bbdd6, 0x6f6fb1de, 0xc5c55491, 0x30305060, 0x1010302,
            0x6767a9ce, 0x2b2b7d56, 0xfefe19e7, 0xd7d762b5, 0xababe64d,
            0x76769aec, 0xcaca458f, 0x82829d1f, 0xc9c94089, 0x7d7d87fa,
            0xfafa15ef, 0x5959ebb2, 0x4747c98e, 0xf0f00bfb, 0xadadec41,
            0xd4d467b3, 0xa2a2fd5f, 0xafafea45, 0x9c9cbf23, 0xa4a4f753,
            0x727296e4, 0xc0c05b9b, 0xb7b7c275, 0xfdfd1ce1, 0x9393ae3d,
            0x26266a4c, 0x36365a6c, 0x3f3f417e, 0xf7f702f5, 0xcccc4f83,
            0x34345c68, 0xa5a5f451, 0xe5e534d1, 0xf1f108f9, 0x717193e2,
            0xd8d873ab, 0x31315362, 0x15153f2a, 0x4040c08, 0xc7c75295,
            0x23236546, 0xc3c35e9d, 0x18182830, 0x9696a137, 0x5050f0a,
            0x9a9ab52f, 0x707090e, 0x12123624, 0x80809b1b, 0xe2e23ddf,
            0xebeb26cd, 0x2727694e, 0xb2b2cd7f, 0x75759fea, 0x9091b12,
            0x83839e1d, 0x2c2c7458, 0x1a1a2e34, 0x1b1b2d36, 0x6e6eb2dc,
            0x5a5aeeb4, 0xa0a0fb5b, 0x5252f6a4, 0x3b3b4d76, 0xd6d661b7,
            0xb3b3ce7d, 0x29297b52, 0xe3e33edd, 0x2f2f715e, 0x84849713,
            0x5353f5a6, 0xd1d168b9, 0, 0xeded2cc1, 0x20206040, 0xfcfc1fe3,
            0xb1b1c879, 0x5b5bedb6, 0x6a6abed4, 0xcbcb468d, 0xbebed967,
            0x39394b72, 0x4a4ade94, 0x4c4cd498, 0x5858e8b0, 0xcfcf4a85,
            0xd0d06bbb, 0xefef2ac5, 0xaaaae54f, 0xfbfb16ed, 0x4343c586,
            0x4d4dd79a, 0x33335566, 0x85859411, 0x4545cf8a, 0xf9f910e9,
            0x2020604, 0x7f7f81fe, 0x5050f0a0, 0x3c3c4478, 0x9f9fba25,
            0xa8a8e34b, 0x5151f3a2, 0xa3a3fe5d, 0x4040c080, 0x8f8f8a05,
            0x9292ad3f, 0x9d9dbc21, 0x38384870, 0xf5f504f1, 0xbcbcdf63,
            0xb6b6c177, 0xdada75af, 0x21216342, 0x10103020, 0xffff1ae5,
            0xf3f30efd, 0xd2d26dbf, 0xcdcd4c81, 0xc0c1418, 0x13133526,
            0xecec2fc3, 0x5f5fe1be, 0x9797a235, 0x4444cc88, 0x1717392e,
            0xc4c45793, 0xa7a7f255, 0x7e7e82fc, 0x3d3d477a, 0x6464acc8,
            0x5d5de7ba, 0x19192b32, 0x737395e6, 0x6060a0c0, 0x81819819,
            0x4f4fd19e, 0xdcdc7fa3, 0x22226644, 0x2a2a7e54, 0x9090ab3b,
            0x8888830b, 0x4646ca8c, 0xeeee29c7, 0xb8b8d36b, 0x14143c28,
            0xdede79a7, 0x5e5ee2bc, 0xb0b1d16, 0xdbdb76ad, 0xe0e03bdb,
            0x32325664, 0x3a3a4e74, 0xa0a1e14, 0x4949db92, 0x6060a0c,
            0x24246c48, 0x5c5ce4b8, 0xc2c25d9f, 0xd3d36ebd, 0xacacef43,
            0x6262a6c4, 0x9191a839, 0x9595a431, 0xe4e437d3, 0x79798bf2,
            0xe7e732d5, 0xc8c8438b, 0x3737596e, 0x6d6db7da, 0x8d8d8c01,
            0xd5d564b1, 0x4e4ed29c, 0xa9a9e049, 0x6c6cb4d8, 0x5656faac,
            0xf4f407f3, 0xeaea25cf, 0x6565afca, 0x7a7a8ef4, 0xaeaee947,
            0x8081810, 0xbabad56f, 0x787888f0, 0x25256f4a, 0x2e2e725c,
            0x1c1c2438, 0xa6a6f157, 0xb4b4c773, 0xc6c65197, 0xe8e823cb,
            0xdddd7ca1, 0x74749ce8, 0x1f1f213e, 0x4b4bdd96, 0xbdbddc61,
            0x8b8b860d, 0x8a8a850f, 0x707090e0, 0x3e3e427c, 0xb5b5c471,
            0x6666aacc, 0x4848d890, 0x3030506, 0xf6f601f7, 0xe0e121c,
            0x6161a3c2, 0x35355f6a, 0x5757f9ae, 0xb9b9d069, 0x86869117,
            0xc1c15899, 0x1d1d273a, 0x9e9eb927, 0xe1e138d9, 0xf8f813eb,
            0x9898b32b, 0x11113322, 0x6969bbd2, 0xd9d970a9, 0x8e8e8907,
            0x9494a733, 0x9b9bb62d, 0x1e1e223c, 0x87879215, 0xe9e920c9,
            0xcece4987, 0x5555ffaa, 0x28287850, 0xdfdf7aa5, 0x8c8c8f03,
            0xa1a1f859, 0x89898009, 0xd0d171a, 0xbfbfda65, 0xe6e631d7,
            0x4242c684, 0x6868b8d0, 0x4141c382, 0x9999b029, 0x2d2d775a,
            0xf0f111e, 0xb0b0cb7b, 0x5454fca8, 0xbbbbd66d, 0x16163a2c,
          ],
          g = [
            0x51f4a750, 0x7e416553, 0x1a17a4c3, 0x3a275e96, 0x3bab6bcb,
            0x1f9d45f1, 0xacfa58ab, 0x4be30393, 0x2030fa55, 0xad766df6,
            0x88cc7691, 0xf5024c25, 0x4fe5d7fc, 0xc52acbd7, 0x26354480,
            0xb562a38f, 0xdeb15a49, 0x25ba1b67, 0x45ea0e98, 0x5dfec0e1,
            0xc32f7502, 0x814cf012, 0x8d4697a3, 0x6bd3f9c6, 0x38f5fe7,
            0x15929c95, 0xbf6d7aeb, 0x955259da, 0xd4be832d, 0x587421d3,
            0x49e06929, 0x8ec9c844, 0x75c2896a, 0xf48e7978, 0x99583e6b,
            0x27b971dd, 0xbee14fb6, 0xf088ad17, 0xc920ac66, 0x7dce3ab4,
            0x63df4a18, 0xe51a3182, 0x97513360, 0x62537f45, 0xb16477e0,
            0xbb6bae84, 0xfe81a01c, 0xf9082b94, 0x70486858, 0x8f45fd19,
            0x94de6c87, 0x527bf8b7, 0xab73d323, 0x724b02e2, 0xe31f8f57,
            0x6655ab2a, 0xb2eb2807, 0x2fb5c203, 0x86c57b9a, 0xd33708a5,
            0x302887f2, 0x23bfa5b2, 0x2036aba, 0xed16825c, 0x8acf1c2b,
            0xa779b492, 0xf307f2f0, 0x4e69e2a1, 0x65daf4cd, 0x605bed5,
            0xd134621f, 0xc4a6fe8a, 0x342e539d, 0xa2f355a0, 0x58ae132,
            0xa4f6eb75, 0xb83ec39, 0x4060efaa, 0x5e719f06, 0xbd6e1051,
            0x3e218af9, 0x96dd063d, 0xdd3e05ae, 0x4de6bd46, 0x91548db5,
            0x71c45d05, 0x406d46f, 0x605015ff, 0x1998fb24, 0xd6bde997,
            0x894043cc, 0x67d99e77, 0xb0e842bd, 0x7898b88, 0xe7195b38,
            0x79c8eedb, 0xa17c0a47, 0x7c420fe9, 0xf8841ec9, 0, 0x9808683,
            0x322bed48, 0x1e1170ac, 0x6c5a724e, 0xfd0efffb, 0xf853856,
            0x3daed51e, 0x362d3927, 0xa0fd964, 0x685ca621, 0x9b5b54d1,
            0x24362e3a, 0xc0a67b1, 0x9357e70f, 0xb4ee96d2, 0x1b9b919e,
            0x80c0c54f, 0x61dc20a2, 0x5a774b69, 0x1c121a16, 0xe293ba0a,
            0xc0a02ae5, 0x3c22e043, 0x121b171d, 0xe090d0b, 0xf28bc7ad,
            0x2db6a8b9, 0x141ea9c8, 0x57f11985, 0xaf75074c, 0xee99ddbb,
            0xa37f60fd, 0xf701269f, 0x5c72f5bc, 0x44663bc5, 0x5bfb7e34,
            0x8b432976, 0xcb23c6dc, 0xb6edfc68, 0xb8e4f163, 0xd731dcca,
            0x42638510, 0x13972240, 0x84c61120, 0x854a247d, 0xd2bb3df8,
            0xaef93211, 0xc729a16d, 0x1d9e2f4b, 0xdcb230f3, 0xd8652ec,
            0x77c1e3d0, 0x2bb3166c, 0xa970b999, 0x119448fa, 0x47e96422,
            0xa8fc8cc4, 0xa0f03f1a, 0x567d2cd8, 0x223390ef, 0x87494ec7,
            0xd938d1c1, 0x8ccaa2fe, 0x98d40b36, 0xa6f581cf, 0xa57ade28,
            0xdab78e26, 0x3fadbfa4, 0x2c3a9de4, 0x5078920d, 0x6a5fcc9b,
            0x547e4662, 0xf68d13c2, 0x90d8b8e8, 0x2e39f75e, 0x82c3aff5,
            0x9f5d80be, 0x69d0937c, 0x6fd52da9, 0xcf2512b3, 0xc8ac993b,
            0x10187da7, 0xe89c636e, 0xdb3bbb7b, 0xcd267809, 0x6e5918f4,
            0xec9ab701, 0x834f9aa8, 0xe6956e65, 0xaaffe67e, 0x21bccf08,
            0xef15e8e6, 0xbae79bd9, 0x4a6f36ce, 0xea9f09d4, 0x29b07cd6,
            0x31a4b2af, 0x2a3f2331, 0xc6a59430, 0x35a266c0, 0x744ebc37,
            0xfc82caa6, 0xe090d0b0, 0x33a7d815, 0xf104984a, 0x41ecdaf7,
            0x7fcd500e, 0x1791f62f, 0x764dd68d, 0x43efb04d, 0xccaa4d54,
            0xe49604df, 0x9ed1b5e3, 0x4c6a881b, 0xc12c1fb8, 0x4665517f,
            0x9d5eea04, 0x18c355d, 0xfa877473, 0xfb0b412e, 0xb3671d5a,
            0x92dbd252, 0xe9105633, 0x6dd64713, 0x9ad7618c, 0x37a10c7a,
            0x59f8148e, 0xeb133c89, 0xcea927ee, 0xb761c935, 0xe11ce5ed,
            0x7a47b13c, 0x9cd2df59, 0x55f2733f, 0x1814ce79, 0x73c737bf,
            0x53f7cdea, 0x5ffdaa5b, 0xdf3d6f14, 0x7844db86, 0xcaaff381,
            0xb968c43e, 0x3824342c, 0xc2a3405f, 0x161dc372, 0xbce2250c,
            0x283c498b, 0xff0d9541, 0x39a80171, 0x80cb3de, 0xd8b4e49c,
            0x6456c190, 0x7bcb8461, 0xd532b670, 0x486c5c74, 0xd0b85742,
          ],
          m = [
            0x5051f4a7, 0x537e4165, 0xc31a17a4, 0x963a275e, 0xcb3bab6b,
            0xf11f9d45, 0xabacfa58, 0x934be303, 0x552030fa, 0xf6ad766d,
            0x9188cc76, 0x25f5024c, 0xfc4fe5d7, 0xd7c52acb, 0x80263544,
            0x8fb562a3, 0x49deb15a, 0x6725ba1b, 0x9845ea0e, 0xe15dfec0,
            0x2c32f75, 0x12814cf0, 0xa38d4697, 0xc66bd3f9, 0xe7038f5f,
            0x9515929c, 0xebbf6d7a, 0xda955259, 0x2dd4be83, 0xd3587421,
            0x2949e069, 0x448ec9c8, 0x6a75c289, 0x78f48e79, 0x6b99583e,
            0xdd27b971, 0xb6bee14f, 0x17f088ad, 0x66c920ac, 0xb47dce3a,
            0x1863df4a, 0x82e51a31, 0x60975133, 0x4562537f, 0xe0b16477,
            0x84bb6bae, 0x1cfe81a0, 0x94f9082b, 0x58704868, 0x198f45fd,
            0x8794de6c, 0xb7527bf8, 0x23ab73d3, 0xe2724b02, 0x57e31f8f,
            0x2a6655ab, 0x7b2eb28, 0x32fb5c2, 0x9a86c57b, 0xa5d33708,
            0xf2302887, 0xb223bfa5, 0xba02036a, 0x5ced1682, 0x2b8acf1c,
            0x92a779b4, 0xf0f307f2, 0xa14e69e2, 0xcd65daf4, 0xd50605be,
            0x1fd13462, 0x8ac4a6fe, 0x9d342e53, 0xa0a2f355, 0x32058ae1,
            0x75a4f6eb, 0x390b83ec, 0xaa4060ef, 0x65e719f, 0x51bd6e10,
            0xf93e218a, 0x3d96dd06, 0xaedd3e05, 0x464de6bd, 0xb591548d,
            0x571c45d, 0x6f0406d4, 0xff605015, 0x241998fb, 0x97d6bde9,
            0xcc894043, 0x7767d99e, 0xbdb0e842, 0x8807898b, 0x38e7195b,
            0xdb79c8ee, 0x47a17c0a, 0xe97c420f, 0xc9f8841e, 0, 0x83098086,
            0x48322bed, 0xac1e1170, 0x4e6c5a72, 0xfbfd0eff, 0x560f8538,
            0x1e3daed5, 0x27362d39, 0x640a0fd9, 0x21685ca6, 0xd19b5b54,
            0x3a24362e, 0xb10c0a67, 0xf9357e7, 0xd2b4ee96, 0x9e1b9b91,
            0x4f80c0c5, 0xa261dc20, 0x695a774b, 0x161c121a, 0xae293ba,
            0xe5c0a02a, 0x433c22e0, 0x1d121b17, 0xb0e090d, 0xadf28bc7,
            0xb92db6a8, 0xc8141ea9, 0x8557f119, 0x4caf7507, 0xbbee99dd,
            0xfda37f60, 0x9ff70126, 0xbc5c72f5, 0xc544663b, 0x345bfb7e,
            0x768b4329, 0xdccb23c6, 0x68b6edfc, 0x63b8e4f1, 0xcad731dc,
            0x10426385, 0x40139722, 0x2084c611, 0x7d854a24, 0xf8d2bb3d,
            0x11aef932, 0x6dc729a1, 0x4b1d9e2f, 0xf3dcb230, 0xec0d8652,
            0xd077c1e3, 0x6c2bb316, 0x99a970b9, 0xfa119448, 0x2247e964,
            0xc4a8fc8c, 0x1aa0f03f, 0xd8567d2c, 0xef223390, 0xc787494e,
            0xc1d938d1, 0xfe8ccaa2, 0x3698d40b, 0xcfa6f581, 0x28a57ade,
            0x26dab78e, 0xa43fadbf, 0xe42c3a9d, 0xd507892, 0x9b6a5fcc,
            0x62547e46, 0xc2f68d13, 0xe890d8b8, 0x5e2e39f7, 0xf582c3af,
            0xbe9f5d80, 0x7c69d093, 0xa96fd52d, 0xb3cf2512, 0x3bc8ac99,
            0xa710187d, 0x6ee89c63, 0x7bdb3bbb, 0x9cd2678, 0xf46e5918,
            0x1ec9ab7, 0xa8834f9a, 0x65e6956e, 0x7eaaffe6, 0x821bccf,
            0xe6ef15e8, 0xd9bae79b, 0xce4a6f36, 0xd4ea9f09, 0xd629b07c,
            0xaf31a4b2, 0x312a3f23, 0x30c6a594, 0xc035a266, 0x37744ebc,
            0xa6fc82ca, 0xb0e090d0, 0x1533a7d8, 0x4af10498, 0xf741ecda,
            0xe7fcd50, 0x2f1791f6, 0x8d764dd6, 0x4d43efb0, 0x54ccaa4d,
            0xdfe49604, 0xe39ed1b5, 0x1b4c6a88, 0xb8c12c1f, 0x7f466551,
            0x49d5eea, 0x5d018c35, 0x73fa8774, 0x2efb0b41, 0x5ab3671d,
            0x5292dbd2, 0x33e91056, 0x136dd647, 0x8c9ad761, 0x7a37a10c,
            0x8e59f814, 0x89eb133c, 0xeecea927, 0x35b761c9, 0xede11ce5,
            0x3c7a47b1, 0x599cd2df, 0x3f55f273, 0x791814ce, 0xbf73c737,
            0xea53f7cd, 0x5b5ffdaa, 0x14df3d6f, 0x867844db, 0x81caaff3,
            0x3eb968c4, 0x2c382434, 0x5fc2a340, 0x72161dc3, 0xcbce225,
            0x8b283c49, 0x41ff0d95, 0x7139a801, 0xde080cb3, 0x9cd8b4e4,
            0x906456c1, 0x617bcb84, 0x70d532b6, 0x74486c5c, 0x42d0b857,
          ],
          y = [
            0xa75051f4, 0x65537e41, 0xa4c31a17, 0x5e963a27, 0x6bcb3bab,
            0x45f11f9d, 0x58abacfa, 0x3934be3, 0xfa552030, 0x6df6ad76,
            0x769188cc, 0x4c25f502, 0xd7fc4fe5, 0xcbd7c52a, 0x44802635,
            0xa38fb562, 0x5a49deb1, 0x1b6725ba, 0xe9845ea, 0xc0e15dfe,
            0x7502c32f, 0xf012814c, 0x97a38d46, 0xf9c66bd3, 0x5fe7038f,
            0x9c951592, 0x7aebbf6d, 0x59da9552, 0x832dd4be, 0x21d35874,
            0x692949e0, 0xc8448ec9, 0x896a75c2, 0x7978f48e, 1047239e3,
            0x71dd27b9, 0x4fb6bee1, 0xad17f088, 0xac66c920, 0x3ab47dce,
            0x4a1863df, 0x3182e51a, 0x33609751, 0x7f456253, 0x77e0b164,
            0xae84bb6b, 0xa01cfe81, 0x2b94f908, 0x68587048, 0xfd198f45,
            0x6c8794de, 0xf8b7527b, 0xd323ab73, 0x2e2724b, 0x8f57e31f,
            0xab2a6655, 0x2807b2eb, 0xc2032fb5, 0x7b9a86c5, 0x8a5d337,
            0x87f23028, 0xa5b223bf, 0x6aba0203, 0x825ced16, 0x1c2b8acf,
            0xb492a779, 0xf2f0f307, 0xe2a14e69, 0xf4cd65da, 0xbed50605,
            0x621fd134, 0xfe8ac4a6, 0x539d342e, 0x55a0a2f3, 0xe132058a,
            0xeb75a4f6, 0xec390b83, 0xefaa4060, 0x9f065e71, 0x1051bd6e,
            0x8af93e21, 0x63d96dd, 0x5aedd3e, 0xbd464de6, 0x8db59154,
            0x5d0571c4, 0xd46f0406, 0x15ff6050, 0xfb241998, 0xe997d6bd,
            0x43cc8940, 0x9e7767d9, 0x42bdb0e8, 0x8b880789, 0x5b38e719,
            0xeedb79c8, 0xa47a17c, 0xfe97c42, 0x1ec9f884, 0, 0x86830980,
            0xed48322b, 0x70ac1e11, 0x724e6c5a, 0xfffbfd0e, 0x38560f85,
            0xd51e3dae, 0x3927362d, 0xd9640a0f, 0xa621685c, 0x54d19b5b,
            0x2e3a2436, 0x67b10c0a, 0xe70f9357, 0x96d2b4ee, 0x919e1b9b,
            0xc54f80c0, 0x20a261dc, 0x4b695a77, 0x1a161c12, 0xba0ae293,
            0x2ae5c0a0, 0xe0433c22, 0x171d121b, 0xd0b0e09, 0xc7adf28b,
            0xa8b92db6, 0xa9c8141e, 0x198557f1, 0x74caf75, 0xddbbee99,
            0x60fda37f, 0x269ff701, 0xf5bc5c72, 0x3bc54466, 0x7e345bfb,
            0x29768b43, 0xc6dccb23, 0xfc68b6ed, 0xf163b8e4, 0xdccad731,
            0x85104263, 0x22401397, 0x112084c6, 0x247d854a, 0x3df8d2bb,
            0x3211aef9, 0xa16dc729, 0x2f4b1d9e, 0x30f3dcb2, 0x52ec0d86,
            0xe3d077c1, 0x166c2bb3, 0xb999a970, 0x48fa1194, 0x642247e9,
            0x8cc4a8fc, 0x3f1aa0f0, 0x2cd8567d, 0x90ef2233, 0x4ec78749,
            0xd1c1d938, 0xa2fe8cca, 0xb3698d4, 0x81cfa6f5, 0xde28a57a,
            0x8e26dab7, 0xbfa43fad, 0x9de42c3a, 0x920d5078, 0xcc9b6a5f,
            0x4662547e, 0x13c2f68d, 0xb8e890d8, 0xf75e2e39, 0xaff582c3,
            0x80be9f5d, 0x937c69d0, 0x2da96fd5, 0x12b3cf25, 0x993bc8ac,
            0x7da71018, 0x636ee89c, 0xbb7bdb3b, 0x7809cd26, 0x18f46e59,
            0xb701ec9a, 0x9aa8834f, 0x6e65e695, 0xe67eaaff, 0xcf0821bc,
            0xe8e6ef15, 0x9bd9bae7, 0x36ce4a6f, 0x9d4ea9f, 0x7cd629b0,
            0xb2af31a4, 0x23312a3f, 0x9430c6a5, 0x66c035a2, 0xbc37744e,
            0xcaa6fc82, 0xd0b0e090, 0xd81533a7, 0x984af104, 0xdaf741ec,
            0x500e7fcd, 0xf62f1791, 0xd68d764d, 0xb04d43ef, 0x4d54ccaa,
            0x4dfe496, 0xb5e39ed1, 0x881b4c6a, 0x1fb8c12c, 0x517f4665,
            0xea049d5e, 0x355d018c, 0x7473fa87, 0x412efb0b, 0x1d5ab367,
            0xd25292db, 0x5633e910, 0x47136dd6, 0x618c9ad7, 0xc7a37a1,
            0x148e59f8, 0x3c89eb13, 0x27eecea9, 0xc935b761, 0xe5ede11c,
            0xb13c7a47, 0xdf599cd2, 0x733f55f2, 0xce791814, 0x37bf73c7,
            0xcdea53f7, 0xaa5b5ffd, 0x6f14df3d, 0xdb867844, 0xf381caaf,
            0xc43eb968, 0x342c3824, 0x405fc2a3, 0xc372161d, 0x250cbce2,
            0x498b283c, 0x9541ff0d, 0x17139a8, 0xb3de080c, 0xe49cd8b4,
            0xc1906456, 0x84617bcb, 0xb670d532, 0x5c74486c, 0x5742d0b8,
          ],
          v = [
            0xf4a75051, 0x4165537e, 0x17a4c31a, 0x275e963a, 0xab6bcb3b,
            0x9d45f11f, 0xfa58abac, 0xe303934b, 0x30fa5520, 0x766df6ad,
            0xcc769188, 0x24c25f5, 0xe5d7fc4f, 0x2acbd7c5, 0x35448026,
            0x62a38fb5, 0xb15a49de, 0xba1b6725, 0xea0e9845, 0xfec0e15d,
            0x2f7502c3, 0x4cf01281, 0x4697a38d, 0xd3f9c66b, 0x8f5fe703,
            0x929c9515, 0x6d7aebbf, 0x5259da95, 0xbe832dd4, 0x7421d358,
            0xe0692949, 0xc9c8448e, 0xc2896a75, 0x8e7978f4, 0x583e6b99,
            0xb971dd27, 0xe14fb6be, 0x88ad17f0, 0x20ac66c9, 0xce3ab47d,
            0xdf4a1863, 0x1a3182e5, 0x51336097, 0x537f4562, 0x6477e0b1,
            0x6bae84bb, 0x81a01cfe, 0x82b94f9, 0x48685870, 0x45fd198f,
            0xde6c8794, 0x7bf8b752, 0x73d323ab, 0x4b02e272, 0x1f8f57e3,
            0x55ab2a66, 0xeb2807b2, 0xb5c2032f, 0xc57b9a86, 0x3708a5d3,
            679998e3, 0xbfa5b223, 0x36aba02, 0x16825ced, 0xcf1c2b8a, 0x79b492a7,
            0x7f2f0f3, 0x69e2a14e, 0xdaf4cd65, 0x5bed506, 0x34621fd1,
            0xa6fe8ac4, 0x2e539d34, 0xf355a0a2, 0x8ae13205, 0xf6eb75a4,
            0x83ec390b, 0x60efaa40, 0x719f065e, 0x6e1051bd, 0x218af93e,
            0xdd063d96, 0x3e05aedd, 0xe6bd464d, 0x548db591, 0xc45d0571,
            0x6d46f04, 0x5015ff60, 0x98fb2419, 0xbde997d6, 0x4043cc89,
            0xd99e7767, 0xe842bdb0, 0x898b8807, 0x195b38e7, 0xc8eedb79,
            0x7c0a47a1, 0x420fe97c, 0x841ec9f8, 0, 0x80868309, 0x2bed4832,
            0x1170ac1e, 0x5a724e6c, 0xefffbfd, 0x8538560f, 0xaed51e3d,
            0x2d392736, 0xfd9640a, 0x5ca62168, 0x5b54d19b, 0x362e3a24,
            0xa67b10c, 0x57e70f93, 0xee96d2b4, 0x9b919e1b, 0xc0c54f80,
            0xdc20a261, 0x774b695a, 0x121a161c, 0x93ba0ae2, 0xa02ae5c0,
            0x22e0433c, 0x1b171d12, 0x90d0b0e, 0x8bc7adf2, 0xb6a8b92d,
            0x1ea9c814, 0xf1198557, 0x75074caf, 0x99ddbbee, 0x7f60fda3,
            0x1269ff7, 0x72f5bc5c, 0x663bc544, 0xfb7e345b, 0x4329768b,
            0x23c6dccb, 0xedfc68b6, 0xe4f163b8, 0x31dccad7, 0x63851042,
            0x97224013, 0xc6112084, 0x4a247d85, 0xbb3df8d2, 0xf93211ae,
            0x29a16dc7, 0x9e2f4b1d, 0xb230f3dc, 0x8652ec0d, 0xc1e3d077,
            0xb3166c2b, 0x70b999a9, 0x9448fa11, 0xe9642247, 0xfc8cc4a8,
            0xf03f1aa0, 0x7d2cd856, 0x3390ef22, 0x494ec787, 0x38d1c1d9,
            0xcaa2fe8c, 0xd40b3698, 0xf581cfa6, 0x7ade28a5, 0xb78e26da,
            0xadbfa43f, 0x3a9de42c, 0x78920d50, 0x5fcc9b6a, 0x7e466254,
            0x8d13c2f6, 0xd8b8e890, 0x39f75e2e, 0xc3aff582, 0x5d80be9f,
            0xd0937c69, 0xd52da96f, 0x2512b3cf, 0xac993bc8, 0x187da710,
            0x9c636ee8, 0x3bbb7bdb, 0x267809cd, 0x5918f46e, 0x9ab701ec,
            0x4f9aa883, 0x956e65e6, 0xffe67eaa, 0xbccf0821, 0x15e8e6ef,
            0xe79bd9ba, 0x6f36ce4a, 0x9f09d4ea, 0xb07cd629, 0xa4b2af31,
            0x3f23312a, 0xa59430c6, 0xa266c035, 0x4ebc3774, 0x82caa6fc,
            0x90d0b0e0, 0xa7d81533, 0x4984af1, 0xecdaf741, 0xcd500e7f,
            0x91f62f17, 0x4dd68d76, 0xefb04d43, 0xaa4d54cc, 0x9604dfe4,
            0xd1b5e39e, 0x6a881b4c, 0x2c1fb8c1, 0x65517f46, 0x5eea049d,
            0x8c355d01, 0x877473fa, 0xb412efb, 0x671d5ab3, 0xdbd25292,
            0x105633e9, 0xd647136d, 0xd7618c9a, 0xa10c7a37, 0xf8148e59,
            0x133c89eb, 0xa927eece, 0x61c935b7, 0x1ce5ede1, 0x47b13c7a,
            0xd2df599c, 0xf2733f55, 0x14ce7918, 0xc737bf73, 0xf7cdea53,
            0xfdaa5b5f, 0x3d6f14df, 0x44db8678, 0xaff381ca, 0x68c43eb9,
            0x24342c38, 0xa3405fc2, 0x1dc37216, 0xe2250cbc, 0x3c498b28,
            0xd9541ff, 0xa8017139, 0xcb3de08, 0xb4e49cd8, 0x56c19064,
            0xcb84617b, 0x32b670d5, 0x6c5c7448, 0xb85742d0,
          ],
          w = [
            0, 0xe090d0b, 0x1c121a16, 0x121b171d, 0x3824342c, 0x362d3927,
            0x24362e3a, 0x2a3f2331, 0x70486858, 0x7e416553, 0x6c5a724e,
            0x62537f45, 0x486c5c74, 0x4665517f, 0x547e4662, 0x5a774b69,
            0xe090d0b0, 0xee99ddbb, 0xfc82caa6, 0xf28bc7ad, 0xd8b4e49c,
            0xd6bde997, 0xc4a6fe8a, 0xcaaff381, 0x90d8b8e8, 0x9ed1b5e3,
            0x8ccaa2fe, 0x82c3aff5, 0xa8fc8cc4, 0xa6f581cf, 0xb4ee96d2,
            0xbae79bd9, 0xdb3bbb7b, 0xd532b670, 0xc729a16d, 0xc920ac66,
            0xe31f8f57, 0xed16825c, 0xff0d9541, 0xf104984a, 0xab73d323,
            0xa57ade28, 0xb761c935, 0xb968c43e, 0x9357e70f, 0x9d5eea04,
            0x8f45fd19, 0x814cf012, 0x3bab6bcb, 0x35a266c0, 0x27b971dd,
            0x29b07cd6, 0x38f5fe7, 0xd8652ec, 0x1f9d45f1, 0x119448fa,
            0x4be30393, 0x45ea0e98, 0x57f11985, 0x59f8148e, 0x73c737bf,
            0x7dce3ab4, 0x6fd52da9, 0x61dc20a2, 0xad766df6, 0xa37f60fd,
            0xb16477e0, 0xbf6d7aeb, 0x955259da, 0x9b5b54d1, 0x894043cc,
            0x87494ec7, 0xdd3e05ae, 0xd33708a5, 0xc12c1fb8, 0xcf2512b3,
            0xe51a3182, 0xeb133c89, 0xf9082b94, 0xf701269f, 0x4de6bd46,
            0x43efb04d, 0x51f4a750, 0x5ffdaa5b, 0x75c2896a, 0x7bcb8461,
            0x69d0937c, 0x67d99e77, 0x3daed51e, 0x33a7d815, 0x21bccf08,
            0x2fb5c203, 0x58ae132, 0xb83ec39, 0x1998fb24, 0x1791f62f,
            0x764dd68d, 0x7844db86, 0x6a5fcc9b, 0x6456c190, 0x4e69e2a1,
            0x4060efaa, 0x527bf8b7, 0x5c72f5bc, 0x605bed5, 0x80cb3de,
            0x1a17a4c3, 0x141ea9c8, 0x3e218af9, 0x302887f2, 0x223390ef,
            0x2c3a9de4, 0x96dd063d, 0x98d40b36, 0x8acf1c2b, 0x84c61120,
            0xaef93211, 0xa0f03f1a, 0xb2eb2807, 0xbce2250c, 0xe6956e65,
            0xe89c636e, 0xfa877473, 0xf48e7978, 0xdeb15a49, 0xd0b85742,
            0xc2a3405f, 0xccaa4d54, 0x41ecdaf7, 0x4fe5d7fc, 0x5dfec0e1,
            0x53f7cdea, 0x79c8eedb, 0x77c1e3d0, 0x65daf4cd, 0x6bd3f9c6,
            0x31a4b2af, 0x3fadbfa4, 0x2db6a8b9, 0x23bfa5b2, 0x9808683,
            0x7898b88, 0x15929c95, 0x1b9b919e, 0xa17c0a47, 0xaf75074c,
            0xbd6e1051, 0xb3671d5a, 0x99583e6b, 0x97513360, 0x854a247d,
            0x8b432976, 0xd134621f, 0xdf3d6f14, 0xcd267809, 0xc32f7502,
            0xe9105633, 0xe7195b38, 0xf5024c25, 0xfb0b412e, 0x9ad7618c,
            0x94de6c87, 0x86c57b9a, 0x88cc7691, 0xa2f355a0, 0xacfa58ab,
            0xbee14fb6, 0xb0e842bd, 0xea9f09d4, 0xe49604df, 0xf68d13c2,
            0xf8841ec9, 0xd2bb3df8, 0xdcb230f3, 0xcea927ee, 0xc0a02ae5,
            0x7a47b13c, 0x744ebc37, 0x6655ab2a, 0x685ca621, 0x42638510,
            0x4c6a881b, 0x5e719f06, 0x5078920d, 0xa0fd964, 0x406d46f,
            0x161dc372, 0x1814ce79, 0x322bed48, 0x3c22e043, 0x2e39f75e,
            0x2030fa55, 0xec9ab701, 0xe293ba0a, 0xf088ad17, 0xfe81a01c,
            0xd4be832d, 0xdab78e26, 0xc8ac993b, 0xc6a59430, 0x9cd2df59,
            0x92dbd252, 0x80c0c54f, 0x8ec9c844, 0xa4f6eb75, 0xaaffe67e,
            0xb8e4f163, 0xb6edfc68, 0xc0a67b1, 0x2036aba, 0x10187da7,
            0x1e1170ac, 0x342e539d, 0x3a275e96, 0x283c498b, 0x26354480,
            0x7c420fe9, 0x724b02e2, 0x605015ff, 0x6e5918f4, 0x44663bc5,
            0x4a6f36ce, 0x587421d3, 0x567d2cd8, 0x37a10c7a, 0x39a80171,
            0x2bb3166c, 0x25ba1b67, 0xf853856, 0x18c355d, 0x13972240,
            0x1d9e2f4b, 0x47e96422, 0x49e06929, 0x5bfb7e34, 0x55f2733f,
            0x7fcd500e, 0x71c45d05, 0x63df4a18, 0x6dd64713, 0xd731dcca,
            0xd938d1c1, 0xcb23c6dc, 0xc52acbd7, 0xef15e8e6, 0xe11ce5ed,
            0xf307f2f0, 0xfd0efffb, 0xa779b492, 0xa970b999, 0xbb6bae84,
            0xb562a38f, 0x9f5d80be, 0x91548db5, 0x834f9aa8, 0x8d4697a3,
          ],
          E = [
            0, 0xb0e090d, 0x161c121a, 0x1d121b17, 0x2c382434, 0x27362d39,
            0x3a24362e, 0x312a3f23, 0x58704868, 0x537e4165, 0x4e6c5a72,
            0x4562537f, 0x74486c5c, 0x7f466551, 0x62547e46, 0x695a774b,
            0xb0e090d0, 0xbbee99dd, 0xa6fc82ca, 0xadf28bc7, 0x9cd8b4e4,
            0x97d6bde9, 0x8ac4a6fe, 0x81caaff3, 0xe890d8b8, 0xe39ed1b5,
            0xfe8ccaa2, 0xf582c3af, 0xc4a8fc8c, 0xcfa6f581, 0xd2b4ee96,
            0xd9bae79b, 0x7bdb3bbb, 0x70d532b6, 0x6dc729a1, 0x66c920ac,
            0x57e31f8f, 0x5ced1682, 0x41ff0d95, 0x4af10498, 0x23ab73d3,
            0x28a57ade, 0x35b761c9, 0x3eb968c4, 0xf9357e7, 0x49d5eea,
            0x198f45fd, 0x12814cf0, 0xcb3bab6b, 0xc035a266, 0xdd27b971,
            0xd629b07c, 0xe7038f5f, 0xec0d8652, 0xf11f9d45, 0xfa119448,
            0x934be303, 0x9845ea0e, 0x8557f119, 0x8e59f814, 0xbf73c737,
            0xb47dce3a, 0xa96fd52d, 0xa261dc20, 0xf6ad766d, 0xfda37f60,
            0xe0b16477, 0xebbf6d7a, 0xda955259, 0xd19b5b54, 0xcc894043,
            0xc787494e, 0xaedd3e05, 0xa5d33708, 0xb8c12c1f, 0xb3cf2512,
            0x82e51a31, 0x89eb133c, 0x94f9082b, 0x9ff70126, 0x464de6bd,
            0x4d43efb0, 0x5051f4a7, 0x5b5ffdaa, 0x6a75c289, 0x617bcb84,
            0x7c69d093, 0x7767d99e, 0x1e3daed5, 0x1533a7d8, 0x821bccf,
            0x32fb5c2, 0x32058ae1, 0x390b83ec, 0x241998fb, 0x2f1791f6,
            0x8d764dd6, 0x867844db, 0x9b6a5fcc, 0x906456c1, 0xa14e69e2,
            0xaa4060ef, 0xb7527bf8, 0xbc5c72f5, 0xd50605be, 0xde080cb3,
            0xc31a17a4, 0xc8141ea9, 0xf93e218a, 0xf2302887, 0xef223390,
            0xe42c3a9d, 0x3d96dd06, 0x3698d40b, 0x2b8acf1c, 0x2084c611,
            0x11aef932, 0x1aa0f03f, 0x7b2eb28, 0xcbce225, 0x65e6956e,
            0x6ee89c63, 0x73fa8774, 0x78f48e79, 0x49deb15a, 0x42d0b857,
            0x5fc2a340, 0x54ccaa4d, 0xf741ecda, 0xfc4fe5d7, 0xe15dfec0,
            0xea53f7cd, 0xdb79c8ee, 0xd077c1e3, 0xcd65daf4, 0xc66bd3f9,
            0xaf31a4b2, 0xa43fadbf, 0xb92db6a8, 0xb223bfa5, 0x83098086,
            0x8807898b, 0x9515929c, 0x9e1b9b91, 0x47a17c0a, 0x4caf7507,
            0x51bd6e10, 0x5ab3671d, 0x6b99583e, 0x60975133, 0x7d854a24,
            0x768b4329, 0x1fd13462, 0x14df3d6f, 0x9cd2678, 0x2c32f75,
            0x33e91056, 0x38e7195b, 0x25f5024c, 0x2efb0b41, 0x8c9ad761,
            0x8794de6c, 0x9a86c57b, 0x9188cc76, 0xa0a2f355, 0xabacfa58,
            0xb6bee14f, 0xbdb0e842, 0xd4ea9f09, 0xdfe49604, 0xc2f68d13,
            0xc9f8841e, 0xf8d2bb3d, 0xf3dcb230, 0xeecea927, 0xe5c0a02a,
            0x3c7a47b1, 0x37744ebc, 0x2a6655ab, 0x21685ca6, 0x10426385,
            0x1b4c6a88, 0x65e719f, 0xd507892, 0x640a0fd9, 0x6f0406d4,
            0x72161dc3, 0x791814ce, 0x48322bed, 0x433c22e0, 0x5e2e39f7,
            0x552030fa, 0x1ec9ab7, 0xae293ba, 0x17f088ad, 0x1cfe81a0,
            0x2dd4be83, 0x26dab78e, 0x3bc8ac99, 0x30c6a594, 0x599cd2df,
            0x5292dbd2, 0x4f80c0c5, 0x448ec9c8, 0x75a4f6eb, 0x7eaaffe6,
            0x63b8e4f1, 0x68b6edfc, 0xb10c0a67, 0xba02036a, 0xa710187d,
            0xac1e1170, 0x9d342e53, 0x963a275e, 0x8b283c49, 0x80263544,
            0xe97c420f, 0xe2724b02, 0xff605015, 0xf46e5918, 0xc544663b,
            0xce4a6f36, 0xd3587421, 0xd8567d2c, 0x7a37a10c, 0x7139a801,
            0x6c2bb316, 0x6725ba1b, 0x560f8538, 0x5d018c35, 0x40139722,
            0x4b1d9e2f, 0x2247e964, 0x2949e069, 0x345bfb7e, 0x3f55f273,
            0xe7fcd50, 0x571c45d, 0x1863df4a, 0x136dd647, 0xcad731dc,
            0xc1d938d1, 0xdccb23c6, 0xd7c52acb, 0xe6ef15e8, 0xede11ce5,
            0xf0f307f2, 0xfbfd0eff, 0x92a779b4, 0x99a970b9, 0x84bb6bae,
            0x8fb562a3, 0xbe9f5d80, 0xb591548d, 0xa8834f9a, 0xa38d4697,
          ],
          S = [
            0, 0xd0b0e09, 0x1a161c12, 0x171d121b, 0x342c3824, 0x3927362d,
            0x2e3a2436, 0x23312a3f, 0x68587048, 0x65537e41, 0x724e6c5a,
            0x7f456253, 0x5c74486c, 0x517f4665, 0x4662547e, 0x4b695a77,
            0xd0b0e090, 0xddbbee99, 0xcaa6fc82, 0xc7adf28b, 0xe49cd8b4,
            0xe997d6bd, 0xfe8ac4a6, 0xf381caaf, 0xb8e890d8, 0xb5e39ed1,
            0xa2fe8cca, 0xaff582c3, 0x8cc4a8fc, 0x81cfa6f5, 0x96d2b4ee,
            0x9bd9bae7, 0xbb7bdb3b, 0xb670d532, 0xa16dc729, 0xac66c920,
            0x8f57e31f, 0x825ced16, 0x9541ff0d, 0x984af104, 0xd323ab73,
            0xde28a57a, 0xc935b761, 0xc43eb968, 0xe70f9357, 0xea049d5e,
            0xfd198f45, 0xf012814c, 0x6bcb3bab, 0x66c035a2, 0x71dd27b9,
            0x7cd629b0, 0x5fe7038f, 0x52ec0d86, 0x45f11f9d, 0x48fa1194,
            0x3934be3, 0xe9845ea, 0x198557f1, 0x148e59f8, 0x37bf73c7,
            0x3ab47dce, 0x2da96fd5, 0x20a261dc, 0x6df6ad76, 0x60fda37f,
            0x77e0b164, 0x7aebbf6d, 0x59da9552, 0x54d19b5b, 0x43cc8940,
            0x4ec78749, 0x5aedd3e, 0x8a5d337, 0x1fb8c12c, 0x12b3cf25,
            0x3182e51a, 0x3c89eb13, 0x2b94f908, 0x269ff701, 0xbd464de6,
            0xb04d43ef, 0xa75051f4, 0xaa5b5ffd, 0x896a75c2, 0x84617bcb,
            0x937c69d0, 0x9e7767d9, 0xd51e3dae, 0xd81533a7, 0xcf0821bc,
            0xc2032fb5, 0xe132058a, 0xec390b83, 0xfb241998, 0xf62f1791,
            0xd68d764d, 0xdb867844, 0xcc9b6a5f, 0xc1906456, 0xe2a14e69,
            0xefaa4060, 0xf8b7527b, 0xf5bc5c72, 0xbed50605, 0xb3de080c,
            0xa4c31a17, 0xa9c8141e, 0x8af93e21, 0x87f23028, 0x90ef2233,
            0x9de42c3a, 0x63d96dd, 0xb3698d4, 0x1c2b8acf, 0x112084c6,
            0x3211aef9, 0x3f1aa0f0, 0x2807b2eb, 0x250cbce2, 0x6e65e695,
            0x636ee89c, 0x7473fa87, 0x7978f48e, 0x5a49deb1, 0x5742d0b8,
            0x405fc2a3, 0x4d54ccaa, 0xdaf741ec, 0xd7fc4fe5, 0xc0e15dfe,
            0xcdea53f7, 0xeedb79c8, 0xe3d077c1, 0xf4cd65da, 0xf9c66bd3,
            0xb2af31a4, 0xbfa43fad, 0xa8b92db6, 0xa5b223bf, 0x86830980,
            0x8b880789, 0x9c951592, 0x919e1b9b, 0xa47a17c, 0x74caf75,
            0x1051bd6e, 0x1d5ab367, 1047239e3, 0x33609751, 0x247d854a,
            0x29768b43, 0x621fd134, 0x6f14df3d, 0x7809cd26, 0x7502c32f,
            0x5633e910, 0x5b38e719, 0x4c25f502, 0x412efb0b, 0x618c9ad7,
            0x6c8794de, 0x7b9a86c5, 0x769188cc, 0x55a0a2f3, 0x58abacfa,
            0x4fb6bee1, 0x42bdb0e8, 0x9d4ea9f, 0x4dfe496, 0x13c2f68d,
            0x1ec9f884, 0x3df8d2bb, 0x30f3dcb2, 0x27eecea9, 0x2ae5c0a0,
            0xb13c7a47, 0xbc37744e, 0xab2a6655, 0xa621685c, 0x85104263,
            0x881b4c6a, 0x9f065e71, 0x920d5078, 0xd9640a0f, 0xd46f0406,
            0xc372161d, 0xce791814, 0xed48322b, 0xe0433c22, 0xf75e2e39,
            0xfa552030, 0xb701ec9a, 0xba0ae293, 0xad17f088, 0xa01cfe81,
            0x832dd4be, 0x8e26dab7, 0x993bc8ac, 0x9430c6a5, 0xdf599cd2,
            0xd25292db, 0xc54f80c0, 0xc8448ec9, 0xeb75a4f6, 0xe67eaaff,
            0xf163b8e4, 0xfc68b6ed, 0x67b10c0a, 0x6aba0203, 0x7da71018,
            0x70ac1e11, 0x539d342e, 0x5e963a27, 0x498b283c, 0x44802635,
            0xfe97c42, 0x2e2724b, 0x15ff6050, 0x18f46e59, 0x3bc54466,
            0x36ce4a6f, 0x21d35874, 0x2cd8567d, 0xc7a37a1, 0x17139a8,
            0x166c2bb3, 0x1b6725ba, 0x38560f85, 0x355d018c, 0x22401397,
            0x2f4b1d9e, 0x642247e9, 0x692949e0, 0x7e345bfb, 0x733f55f2,
            0x500e7fcd, 0x5d0571c4, 0x4a1863df, 0x47136dd6, 0xdccad731,
            0xd1c1d938, 0xc6dccb23, 0xcbd7c52a, 0xe8e6ef15, 0xe5ede11c,
            0xf2f0f307, 0xfffbfd0e, 0xb492a779, 0xb999a970, 0xae84bb6b,
            0xa38fb562, 0x80be9f5d, 0x8db59154, 0x9aa8834f, 0x97a38d46,
          ],
          A = [
            0, 0x90d0b0e, 0x121a161c, 0x1b171d12, 0x24342c38, 0x2d392736,
            0x362e3a24, 0x3f23312a, 0x48685870, 0x4165537e, 0x5a724e6c,
            0x537f4562, 0x6c5c7448, 0x65517f46, 0x7e466254, 0x774b695a,
            0x90d0b0e0, 0x99ddbbee, 0x82caa6fc, 0x8bc7adf2, 0xb4e49cd8,
            0xbde997d6, 0xa6fe8ac4, 0xaff381ca, 0xd8b8e890, 0xd1b5e39e,
            0xcaa2fe8c, 0xc3aff582, 0xfc8cc4a8, 0xf581cfa6, 0xee96d2b4,
            0xe79bd9ba, 0x3bbb7bdb, 0x32b670d5, 0x29a16dc7, 0x20ac66c9,
            0x1f8f57e3, 0x16825ced, 0xd9541ff, 0x4984af1, 0x73d323ab,
            0x7ade28a5, 0x61c935b7, 0x68c43eb9, 0x57e70f93, 0x5eea049d,
            0x45fd198f, 0x4cf01281, 0xab6bcb3b, 0xa266c035, 0xb971dd27,
            0xb07cd629, 0x8f5fe703, 0x8652ec0d, 0x9d45f11f, 0x9448fa11,
            0xe303934b, 0xea0e9845, 0xf1198557, 0xf8148e59, 0xc737bf73,
            0xce3ab47d, 0xd52da96f, 0xdc20a261, 0x766df6ad, 0x7f60fda3,
            0x6477e0b1, 0x6d7aebbf, 0x5259da95, 0x5b54d19b, 0x4043cc89,
            0x494ec787, 0x3e05aedd, 0x3708a5d3, 0x2c1fb8c1, 0x2512b3cf,
            0x1a3182e5, 0x133c89eb, 0x82b94f9, 0x1269ff7, 0xe6bd464d,
            0xefb04d43, 0xf4a75051, 0xfdaa5b5f, 0xc2896a75, 0xcb84617b,
            0xd0937c69, 0xd99e7767, 0xaed51e3d, 0xa7d81533, 0xbccf0821,
            0xb5c2032f, 0x8ae13205, 0x83ec390b, 0x98fb2419, 0x91f62f17,
            0x4dd68d76, 0x44db8678, 0x5fcc9b6a, 0x56c19064, 0x69e2a14e,
            0x60efaa40, 0x7bf8b752, 0x72f5bc5c, 0x5bed506, 0xcb3de08,
            0x17a4c31a, 0x1ea9c814, 0x218af93e, 679998e3, 0x3390ef22,
            0x3a9de42c, 0xdd063d96, 0xd40b3698, 0xcf1c2b8a, 0xc6112084,
            0xf93211ae, 0xf03f1aa0, 0xeb2807b2, 0xe2250cbc, 0x956e65e6,
            0x9c636ee8, 0x877473fa, 0x8e7978f4, 0xb15a49de, 0xb85742d0,
            0xa3405fc2, 0xaa4d54cc, 0xecdaf741, 0xe5d7fc4f, 0xfec0e15d,
            0xf7cdea53, 0xc8eedb79, 0xc1e3d077, 0xdaf4cd65, 0xd3f9c66b,
            0xa4b2af31, 0xadbfa43f, 0xb6a8b92d, 0xbfa5b223, 0x80868309,
            0x898b8807, 0x929c9515, 0x9b919e1b, 0x7c0a47a1, 0x75074caf,
            0x6e1051bd, 0x671d5ab3, 0x583e6b99, 0x51336097, 0x4a247d85,
            0x4329768b, 0x34621fd1, 0x3d6f14df, 0x267809cd, 0x2f7502c3,
            0x105633e9, 0x195b38e7, 0x24c25f5, 0xb412efb, 0xd7618c9a,
            0xde6c8794, 0xc57b9a86, 0xcc769188, 0xf355a0a2, 0xfa58abac,
            0xe14fb6be, 0xe842bdb0, 0x9f09d4ea, 0x9604dfe4, 0x8d13c2f6,
            0x841ec9f8, 0xbb3df8d2, 0xb230f3dc, 0xa927eece, 0xa02ae5c0,
            0x47b13c7a, 0x4ebc3774, 0x55ab2a66, 0x5ca62168, 0x63851042,
            0x6a881b4c, 0x719f065e, 0x78920d50, 0xfd9640a, 0x6d46f04,
            0x1dc37216, 0x14ce7918, 0x2bed4832, 0x22e0433c, 0x39f75e2e,
            0x30fa5520, 0x9ab701ec, 0x93ba0ae2, 0x88ad17f0, 0x81a01cfe,
            0xbe832dd4, 0xb78e26da, 0xac993bc8, 0xa59430c6, 0xd2df599c,
            0xdbd25292, 0xc0c54f80, 0xc9c8448e, 0xf6eb75a4, 0xffe67eaa,
            0xe4f163b8, 0xedfc68b6, 0xa67b10c, 0x36aba02, 0x187da710,
            0x1170ac1e, 0x2e539d34, 0x275e963a, 0x3c498b28, 0x35448026,
            0x420fe97c, 0x4b02e272, 0x5015ff60, 0x5918f46e, 0x663bc544,
            0x6f36ce4a, 0x7421d358, 0x7d2cd856, 0xa10c7a37, 0xa8017139,
            0xb3166c2b, 0xba1b6725, 0x8538560f, 0x8c355d01, 0x97224013,
            0x9e2f4b1d, 0xe9642247, 0xe0692949, 0xfb7e345b, 0xf2733f55,
            0xcd500e7f, 0xc45d0571, 0xdf4a1863, 0xd647136d, 0x31dccad7,
            0x38d1c1d9, 0x23c6dccb, 0x2acbd7c5, 0x15e8e6ef, 0x1ce5ede1,
            0x7f2f0f3, 0xefffbfd, 0x79b492a7, 0x70b999a9, 0x6bae84bb,
            0x62a38fb5, 0x5d80be9f, 0x548db591, 0x4f9aa883, 0x4697a38d,
          ];
        function _(e) {
          for (var t = [], r = 0; r < e.length; r += 4)
            t.push(
              (e[r] << 24) | (e[r + 1] << 16) | (e[r + 2] << 8) | e[r + 3]
            );
          return t;
        }
        var P = function (e) {
          if (!(this instanceof P))
            throw Error("AES must be instanitated with `new`");
          Object.defineProperty(this, "key", { value: a(e, !0) }),
            this._prepare();
        };
        (P.prototype._prepare = function () {
          var e = s[this.key.length];
          if (null == e)
            throw Error("invalid key size (must be 16, 24 or 32 bytes)");
          (this._Ke = []), (this._Kd = []);
          for (var t = 0; t <= e; t++)
            this._Ke.push([0, 0, 0, 0]), this._Kd.push([0, 0, 0, 0]);
          for (
            var r = (e + 1) * 4,
              n = this.key.length / 4,
              a = _(this.key),
              t = 0;
            t < n;
            t++
          )
            (i = t >> 2),
              (this._Ke[i][t % 4] = a[t]),
              (this._Kd[e - i][t % 4] = a[t]);
          for (var i, o, f = 0, c = n; c < r; ) {
            if (
              ((o = a[n - 1]),
              (a[0] ^=
                (x[(o >> 16) & 255] << 24) ^
                (x[(o >> 8) & 255] << 16) ^
                (x[255 & o] << 8) ^
                x[(o >> 24) & 255] ^
                (d[f] << 24)),
              (f += 1),
              8 != n)
            )
              for (var t = 1; t < n; t++) a[t] ^= a[t - 1];
            else {
              for (var t = 1; t < n / 2; t++) a[t] ^= a[t - 1];
              (o = a[n / 2 - 1]),
                (a[n / 2] ^=
                  x[255 & o] ^
                  (x[(o >> 8) & 255] << 8) ^
                  (x[(o >> 16) & 255] << 16) ^
                  (x[(o >> 24) & 255] << 24));
              for (var t = n / 2 + 1; t < n; t++) a[t] ^= a[t - 1];
            }
            for (var u, l, t = 0; t < n && c < r; )
              (u = c >> 2),
                (l = c % 4),
                (this._Ke[u][l] = a[t]),
                (this._Kd[e - u][l] = a[t++]),
                c++;
          }
          for (var u = 1; u < e; u++)
            for (var l = 0; l < 4; l++)
              (o = this._Kd[u][l]),
                (this._Kd[u][l] =
                  w[(o >> 24) & 255] ^
                  E[(o >> 16) & 255] ^
                  S[(o >> 8) & 255] ^
                  A[255 & o]);
        }),
          (P.prototype.encrypt = function (e) {
            if (16 != e.length)
              throw Error("invalid plaintext size (must be 16 bytes)");
            for (
              var t = this._Ke.length - 1, r = [0, 0, 0, 0], n = _(e), a = 0;
              a < 4;
              a++
            )
              n[a] ^= this._Ke[0][a];
            for (var o = 1; o < t; o++) {
              for (var a = 0; a < 4; a++)
                r[a] =
                  l[(n[a] >> 24) & 255] ^
                  h[(n[(a + 1) % 4] >> 16) & 255] ^
                  b[(n[(a + 2) % 4] >> 8) & 255] ^
                  p[255 & n[(a + 3) % 4]] ^
                  this._Ke[o][a];
              n = r.slice();
            }
            for (var f, c = i(16), a = 0; a < 4; a++)
              (f = this._Ke[t][a]),
                (c[4 * a] = (x[(n[a] >> 24) & 255] ^ (f >> 24)) & 255),
                (c[4 * a + 1] =
                  (x[(n[(a + 1) % 4] >> 16) & 255] ^ (f >> 16)) & 255),
                (c[4 * a + 2] =
                  (x[(n[(a + 2) % 4] >> 8) & 255] ^ (f >> 8)) & 255),
                (c[4 * a + 3] = (x[255 & n[(a + 3) % 4]] ^ f) & 255);
            return c;
          }),
          (P.prototype.decrypt = function (e) {
            if (16 != e.length)
              throw Error("invalid ciphertext size (must be 16 bytes)");
            for (
              var t = this._Kd.length - 1, r = [0, 0, 0, 0], n = _(e), a = 0;
              a < 4;
              a++
            )
              n[a] ^= this._Kd[0][a];
            for (var o = 1; o < t; o++) {
              for (var a = 0; a < 4; a++)
                r[a] =
                  g[(n[a] >> 24) & 255] ^
                  m[(n[(a + 3) % 4] >> 16) & 255] ^
                  y[(n[(a + 2) % 4] >> 8) & 255] ^
                  v[255 & n[(a + 1) % 4]] ^
                  this._Kd[o][a];
              n = r.slice();
            }
            for (var f, c = i(16), a = 0; a < 4; a++)
              (f = this._Kd[t][a]),
                (c[4 * a] = (u[(n[a] >> 24) & 255] ^ (f >> 24)) & 255),
                (c[4 * a + 1] =
                  (u[(n[(a + 3) % 4] >> 16) & 255] ^ (f >> 16)) & 255),
                (c[4 * a + 2] =
                  (u[(n[(a + 2) % 4] >> 8) & 255] ^ (f >> 8)) & 255),
                (c[4 * a + 3] = (u[255 & n[(a + 1) % 4]] ^ f) & 255);
            return c;
          });
        var R = function (e) {
          if (!(this instanceof R))
            throw Error("AES must be instanitated with `new`");
          (this.description = "Electronic Code Block"),
            (this.name = "ecb"),
            (this._aes = new P(e));
        };
        (R.prototype.encrypt = function (e) {
          if ((e = a(e)).length % 16 != 0)
            throw Error(
              "invalid plaintext size (must be multiple of 16 bytes)"
            );
          for (var t = i(e.length), r = i(16), n = 0; n < e.length; n += 16)
            o(e, r, 0, n, n + 16), o((r = this._aes.encrypt(r)), t, n);
          return t;
        }),
          (R.prototype.decrypt = function (e) {
            if ((e = a(e)).length % 16 != 0)
              throw Error(
                "invalid ciphertext size (must be multiple of 16 bytes)"
              );
            for (var t = i(e.length), r = i(16), n = 0; n < e.length; n += 16)
              o(e, r, 0, n, n + 16), o((r = this._aes.decrypt(r)), t, n);
            return t;
          });
        var C = function (e, t) {
          if (!(this instanceof C))
            throw Error("AES must be instanitated with `new`");
          if (
            ((this.description = "Cipher Block Chaining"),
            (this.name = "cbc"),
            t)
          ) {
            if (16 != t.length)
              throw Error(
                "invalid initialation vector size (must be 16 bytes)"
              );
          } else t = i(16);
          (this._lastCipherblock = a(t, !0)), (this._aes = new P(e));
        };
        (C.prototype.encrypt = function (e) {
          if ((e = a(e)).length % 16 != 0)
            throw Error(
              "invalid plaintext size (must be multiple of 16 bytes)"
            );
          for (var t = i(e.length), r = i(16), n = 0; n < e.length; n += 16) {
            o(e, r, 0, n, n + 16);
            for (var f = 0; f < 16; f++) r[f] ^= this._lastCipherblock[f];
            (this._lastCipherblock = this._aes.encrypt(r)),
              o(this._lastCipherblock, t, n);
          }
          return t;
        }),
          (C.prototype.decrypt = function (e) {
            if ((e = a(e)).length % 16 != 0)
              throw Error(
                "invalid ciphertext size (must be multiple of 16 bytes)"
              );
            for (var t = i(e.length), r = i(16), n = 0; n < e.length; n += 16) {
              o(e, r, 0, n, n + 16), (r = this._aes.decrypt(r));
              for (var f = 0; f < 16; f++)
                t[n + f] = r[f] ^ this._lastCipherblock[f];
              o(e, this._lastCipherblock, 0, n, n + 16);
            }
            return t;
          });
        var k = function (e, t, r) {
          if (!(this instanceof k))
            throw Error("AES must be instanitated with `new`");
          if (
            ((this.description = "Cipher Feedback"), (this.name = "cfb"), t)
          ) {
            if (16 != t.length)
              throw Error("invalid initialation vector size (must be 16 size)");
          } else t = i(16);
          r || (r = 1),
            (this.segmentSize = r),
            (this._shiftRegister = a(t, !0)),
            (this._aes = new P(e));
        };
        (k.prototype.encrypt = function (e) {
          if (e.length % this.segmentSize != 0)
            throw Error("invalid plaintext size (must be segmentSize bytes)");
          for (
            var t, r = a(e, !0), n = 0;
            n < r.length;
            n += this.segmentSize
          ) {
            t = this._aes.encrypt(this._shiftRegister);
            for (var i = 0; i < this.segmentSize; i++) r[n + i] ^= t[i];
            o(this._shiftRegister, this._shiftRegister, 0, this.segmentSize),
              o(
                r,
                this._shiftRegister,
                16 - this.segmentSize,
                n,
                n + this.segmentSize
              );
          }
          return r;
        }),
          (k.prototype.decrypt = function (e) {
            if (e.length % this.segmentSize != 0)
              throw Error(
                "invalid ciphertext size (must be segmentSize bytes)"
              );
            for (
              var t, r = a(e, !0), n = 0;
              n < r.length;
              n += this.segmentSize
            ) {
              t = this._aes.encrypt(this._shiftRegister);
              for (var i = 0; i < this.segmentSize; i++) r[n + i] ^= t[i];
              o(this._shiftRegister, this._shiftRegister, 0, this.segmentSize),
                o(
                  e,
                  this._shiftRegister,
                  16 - this.segmentSize,
                  n,
                  n + this.segmentSize
                );
            }
            return r;
          });
        var N = function (e, t) {
          if (!(this instanceof N))
            throw Error("AES must be instanitated with `new`");
          if (
            ((this.description = "Output Feedback"), (this.name = "ofb"), t)
          ) {
            if (16 != t.length)
              throw Error(
                "invalid initialation vector size (must be 16 bytes)"
              );
          } else t = i(16);
          (this._lastPrecipher = a(t, !0)),
            (this._lastPrecipherIndex = 16),
            (this._aes = new P(e));
        };
        (N.prototype.encrypt = function (e) {
          for (var t = a(e, !0), r = 0; r < t.length; r++)
            16 === this._lastPrecipherIndex &&
              ((this._lastPrecipher = this._aes.encrypt(this._lastPrecipher)),
              (this._lastPrecipherIndex = 0)),
              (t[r] ^= this._lastPrecipher[this._lastPrecipherIndex++]);
          return t;
        }),
          (N.prototype.decrypt = N.prototype.encrypt);
        var I = function (e) {
          if (!(this instanceof I))
            throw Error("Counter must be instanitated with `new`");
          0 === e || e || (e = 1),
            "number" == typeof e
              ? ((this._counter = i(16)), this.setValue(e))
              : this.setBytes(e);
        };
        (I.prototype.setValue = function (e) {
          if ("number" != typeof e || parseInt(e) != e)
            throw Error("invalid counter value (must be an integer)");
          for (var t = 15; t >= 0; --t) (this._counter[t] = e % 256), (e >>= 8);
        }),
          (I.prototype.setBytes = function (e) {
            if (16 != (e = a(e, !0)).length)
              throw Error("invalid counter bytes size (must be 16 bytes)");
            this._counter = e;
          }),
          (I.prototype.increment = function () {
            for (var e = 15; e >= 0; e--)
              if (255 === this._counter[e]) this._counter[e] = 0;
              else {
                this._counter[e]++;
                break;
              }
          });
        var T = function (e, t) {
          if (!(this instanceof T))
            throw Error("AES must be instanitated with `new`");
          (this.description = "Counter"),
            (this.name = "ctr"),
            t instanceof I || (t = new I(t)),
            (this._counter = t),
            (this._remainingCounter = null),
            (this._remainingCounterIndex = 16),
            (this._aes = new P(e));
        };
        (T.prototype.encrypt = function (e) {
          for (var t = a(e, !0), r = 0; r < t.length; r++)
            16 === this._remainingCounterIndex &&
              ((this._remainingCounter = this._aes.encrypt(
                this._counter._counter
              )),
              (this._remainingCounterIndex = 0),
              this._counter.increment()),
              (t[r] ^= this._remainingCounter[this._remainingCounterIndex++]);
          return t;
        }),
          (T.prototype.decrypt = T.prototype.encrypt),
          (e.exports = {
            AES: P,
            Counter: I,
            ModeOfOperation: { ecb: R, cbc: C, cfb: k, ofb: N, ctr: T },
            utils: {
              hex: c,
              utf8: {
                toBytes: function (e) {
                  var t = [],
                    r = 0;
                  for (e = encodeURI(e); r < e.length; ) {
                    var n = e.charCodeAt(r++);
                    37 === n
                      ? (t.push(parseInt(e.substr(r, 2), 16)), (r += 2))
                      : t.push(n);
                  }
                  return a(t);
                },
                fromBytes: function (e) {
                  for (var t = [], r = 0; r < e.length; ) {
                    var n = e[r];
                    n < 128
                      ? (t.push(String.fromCharCode(n)), r++)
                      : n > 191 && n < 224
                      ? (t.push(
                          String.fromCharCode(((31 & n) << 6) | (63 & e[r + 1]))
                        ),
                        (r += 2))
                      : (t.push(
                          String.fromCharCode(
                            ((15 & n) << 12) |
                              ((63 & e[r + 1]) << 6) |
                              (63 & e[r + 2])
                          )
                        ),
                        (r += 3));
                  }
                  return t.join("");
                },
              },
            },
            padding: {
              pkcs7: {
                pad: function (e) {
                  var t = 16 - ((e = a(e, !0)).length % 16),
                    r = i(e.length + t);
                  o(e, r);
                  for (var n = e.length; n < r.length; n++) r[n] = t;
                  return r;
                },
                strip: function (e) {
                  if ((e = a(e, !0)).length < 16)
                    throw Error("PKCS#7 invalid length");
                  var t = e[e.length - 1];
                  if (t > 16) throw Error("PKCS#7 padding byte out of range");
                  for (var r = e.length - t, n = 0; n < t; n++)
                    if (e[r + n] !== t)
                      throw Error("PKCS#7 invalid padding byte");
                  var f = i(r);
                  return o(e, f, 0, 0, r), f;
                },
              },
            },
            _arrayTest: { coerceArray: a, createArray: i, copyArray: o },
          });
      })(0);
    },
    39881: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => n });
      let n = (0, r(19946).A)("arrow-up", [
        ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
        ["path", { d: "M12 19V5", key: "x0mq9r" }],
      ]);
    },
    42539: (e, t, r) => {
      "use strict";
      var n = r(23124);
      function a(e) {
        return (
          ((e >>> 24) |
            ((e >>> 8) & 65280) |
            ((e << 8) & 0xff0000) |
            ((255 & e) << 24)) >>>
          0
        );
      }
      function i(e) {
        return 1 === e.length ? "0" + e : e;
      }
      function o(e) {
        if (7 === e.length) return "0" + e;
        if (6 === e.length) return "00" + e;
        if (5 === e.length) return "000" + e;
        if (4 === e.length) return "0000" + e;
        if (3 === e.length) return "00000" + e;
        else if (2 === e.length) return "000000" + e;
        else if (1 === e.length) return "0000000" + e;
        else return e;
      }
      (t.inherits = r(84115)),
        (t.toArray = function (e, t) {
          if (Array.isArray(e)) return e.slice();
          if (!e) return [];
          var r = [];
          if ("string" == typeof e)
            if (t) {
              if ("hex" === t)
                for (
                  (e = e.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0 &&
                    (e = "0" + e),
                    a = 0;
                  a < e.length;
                  a += 2
                )
                  r.push(parseInt(e[a] + e[a + 1], 16));
            } else
              for (var n = 0, a = 0; a < e.length; a++) {
                var i,
                  o,
                  f = e.charCodeAt(a);
                f < 128
                  ? (r[n++] = f)
                  : (f < 2048
                      ? (r[n++] = (f >> 6) | 192)
                      : (((i = e),
                        (o = a),
                        (64512 & i.charCodeAt(o)) != 55296 ||
                        o < 0 ||
                        o + 1 >= i.length
                          ? 1
                          : (64512 & i.charCodeAt(o + 1)) != 56320)
                          ? (r[n++] = (f >> 12) | 224)
                          : ((f =
                              65536 +
                              ((1023 & f) << 10) +
                              (1023 & e.charCodeAt(++a))),
                            (r[n++] = (f >> 18) | 240),
                            (r[n++] = ((f >> 12) & 63) | 128)),
                        (r[n++] = ((f >> 6) & 63) | 128)),
                    (r[n++] = (63 & f) | 128));
              }
          else for (a = 0; a < e.length; a++) r[a] = 0 | e[a];
          return r;
        }),
        (t.toHex = function (e) {
          for (var t = "", r = 0; r < e.length; r++) t += i(e[r].toString(16));
          return t;
        }),
        (t.htonl = a),
        (t.toHex32 = function (e, t) {
          for (var r = "", n = 0; n < e.length; n++) {
            var i = e[n];
            "little" === t && (i = a(i)), (r += o(i.toString(16)));
          }
          return r;
        }),
        (t.zero2 = i),
        (t.zero8 = o),
        (t.join32 = function (e, t, r, a) {
          var i,
            o = r - t;
          n(o % 4 == 0);
          for (var f = Array(o / 4), c = 0, s = t; c < f.length; c++, s += 4)
            (i =
              "big" === a
                ? (e[s] << 24) | (e[s + 1] << 16) | (e[s + 2] << 8) | e[s + 3]
                : (e[s + 3] << 24) | (e[s + 2] << 16) | (e[s + 1] << 8) | e[s]),
              (f[c] = i >>> 0);
          return f;
        }),
        (t.split32 = function (e, t) {
          for (
            var r = Array(4 * e.length), n = 0, a = 0;
            n < e.length;
            n++, a += 4
          ) {
            var i = e[n];
            "big" === t
              ? ((r[a] = i >>> 24),
                (r[a + 1] = (i >>> 16) & 255),
                (r[a + 2] = (i >>> 8) & 255),
                (r[a + 3] = 255 & i))
              : ((r[a + 3] = i >>> 24),
                (r[a + 2] = (i >>> 16) & 255),
                (r[a + 1] = (i >>> 8) & 255),
                (r[a] = 255 & i));
          }
          return r;
        }),
        (t.rotr32 = function (e, t) {
          return (e >>> t) | (e << (32 - t));
        }),
        (t.rotl32 = function (e, t) {
          return (e << t) | (e >>> (32 - t));
        }),
        (t.sum32 = function (e, t) {
          return (e + t) >>> 0;
        }),
        (t.sum32_3 = function (e, t, r) {
          return (e + t + r) >>> 0;
        }),
        (t.sum32_4 = function (e, t, r, n) {
          return (e + t + r + n) >>> 0;
        }),
        (t.sum32_5 = function (e, t, r, n, a) {
          return (e + t + r + n + a) >>> 0;
        }),
        (t.sum64 = function (e, t, r, n) {
          var a = e[t],
            i = (n + e[t + 1]) >>> 0;
          (e[t] = (+(i < n) + r + a) >>> 0), (e[t + 1] = i);
        }),
        (t.sum64_hi = function (e, t, r, n) {
          return (+((t + n) >>> 0 < t) + e + r) >>> 0;
        }),
        (t.sum64_lo = function (e, t, r, n) {
          return (t + n) >>> 0;
        }),
        (t.sum64_4_hi = function (e, t, r, n, a, i, o, f) {
          var c,
            s = t;
          return (
            (e +
              r +
              a +
              o +
              (c =
                0 +
                +((s = (s + n) >>> 0) < t) +
                +((s = (s + i) >>> 0) < i) +
                +((s = (s + f) >>> 0) < f))) >>>
            0
          );
        }),
        (t.sum64_4_lo = function (e, t, r, n, a, i, o, f) {
          return (t + n + i + f) >>> 0;
        }),
        (t.sum64_5_hi = function (e, t, r, n, a, i, o, f, c, s) {
          var d,
            x = t;
          return (
            (e +
              r +
              a +
              o +
              c +
              (d =
                0 +
                +((x = (x + n) >>> 0) < t) +
                +((x = (x + i) >>> 0) < i) +
                +((x = (x + f) >>> 0) < f) +
                +((x = (x + s) >>> 0) < s))) >>>
            0
          );
        }),
        (t.sum64_5_lo = function (e, t, r, n, a, i, o, f, c, s) {
          return (t + n + i + f + s) >>> 0;
        }),
        (t.rotr64_hi = function (e, t, r) {
          return ((t << (32 - r)) | (e >>> r)) >>> 0;
        }),
        (t.rotr64_lo = function (e, t, r) {
          return ((e << (32 - r)) | (t >>> r)) >>> 0;
        }),
        (t.shr64_hi = function (e, t, r) {
          return e >>> r;
        }),
        (t.shr64_lo = function (e, t, r) {
          return ((e << (32 - r)) | (t >>> r)) >>> 0;
        });
    },
    45849: (e, t, r) => {
      "use strict";
      r.d(t, {
        k9: () => s,
        xW: () => d,
        qn: () => g,
        cm: () => b,
        Ab: () => p,
        hP: () => y,
        Fh: () => m,
        bj: () => v,
        c$: () => h,
        aY: () => c,
        f: () => o,
        Lo: () => u,
        FU: () => E,
        Pc: () => w,
        gr: () => x,
      });
      let n = new (r(83928).Vy)("bytes/5.8.0");
      function a(e) {
        return !!e.toHexString;
      }
      function i(e) {
        return (
          e.slice ||
            (e.slice = function () {
              let t = Array.prototype.slice.call(arguments);
              return i(new Uint8Array(Array.prototype.slice.apply(e, t)));
            }),
          e
        );
      }
      function o(e) {
        return (u(e) && !(e.length % 2)) || c(e);
      }
      function f(e) {
        return "number" == typeof e && e == e && e % 1 == 0;
      }
      function c(e) {
        if (null == e) return !1;
        if (e.constructor === Uint8Array) return !0;
        if ("string" == typeof e || !f(e.length) || e.length < 0) return !1;
        for (let t = 0; t < e.length; t++) {
          let r = e[t];
          if (!f(r) || r < 0 || r >= 256) return !1;
        }
        return !0;
      }
      function s(e, t) {
        if ((t || (t = {}), "number" == typeof e)) {
          n.checkSafeUint53(e, "invalid arrayify value");
          let t = [];
          for (; e; ) t.unshift(255 & e), (e = parseInt(String(e / 256)));
          return 0 === t.length && t.push(0), i(new Uint8Array(t));
        }
        if (
          (t.allowMissingPrefix &&
            "string" == typeof e &&
            "0x" !== e.substring(0, 2) &&
            (e = "0x" + e),
          a(e) && (e = e.toHexString()),
          u(e))
        ) {
          let r = e.substring(2);
          r.length % 2 &&
            ("left" === t.hexPad
              ? (r = "0" + r)
              : "right" === t.hexPad
              ? (r += "0")
              : n.throwArgumentError("hex data is odd-length", "value", e));
          let a = [];
          for (let e = 0; e < r.length; e += 2)
            a.push(parseInt(r.substring(e, e + 2), 16));
          return i(new Uint8Array(a));
        }
        return c(e)
          ? i(new Uint8Array(e))
          : n.throwArgumentError("invalid arrayify value", "value", e);
      }
      function d(e) {
        let t = e.map((e) => s(e)),
          r = new Uint8Array(t.reduce((e, t) => e + t.length, 0));
        return t.reduce((e, t) => (r.set(t, e), e + t.length), 0), i(r);
      }
      function x(e) {
        let t = s(e);
        if (0 === t.length) return t;
        let r = 0;
        for (; r < t.length && 0 === t[r]; ) r++;
        return r && (t = t.slice(r)), t;
      }
      function u(e, t) {
        return (
          "string" == typeof e &&
          !!e.match(/^0x[0-9A-Fa-f]*$/) &&
          (!t || e.length === 2 + 2 * t)
        );
      }
      let l = "0123456789abcdef";
      function h(e, t) {
        if ((t || (t = {}), "number" == typeof e)) {
          n.checkSafeUint53(e, "invalid hexlify value");
          let t = "";
          for (; e; ) (t = l[15 & e] + t), (e = Math.floor(e / 16));
          return t.length ? (t.length % 2 && (t = "0" + t), "0x" + t) : "0x00";
        }
        if ("bigint" == typeof e)
          return (e = e.toString(16)).length % 2 ? "0x0" + e : "0x" + e;
        if (
          (t.allowMissingPrefix &&
            "string" == typeof e &&
            "0x" !== e.substring(0, 2) &&
            (e = "0x" + e),
          a(e))
        )
          return e.toHexString();
        if (u(e))
          return (
            e.length % 2 &&
              ("left" === t.hexPad
                ? (e = "0x0" + e.substring(2))
                : "right" === t.hexPad
                ? (e += "0")
                : n.throwArgumentError("hex data is odd-length", "value", e)),
            e.toLowerCase()
          );
        if (c(e)) {
          let t = "0x";
          for (let r = 0; r < e.length; r++) {
            let n = e[r];
            t += l[(240 & n) >> 4] + l[15 & n];
          }
          return t;
        }
        return n.throwArgumentError("invalid hexlify value", "value", e);
      }
      function b(e) {
        if ("string" != typeof e) e = h(e);
        else if (!u(e) || e.length % 2) return null;
        return (e.length - 2) / 2;
      }
      function p(e, t, r) {
        return ("string" != typeof e
          ? (e = h(e))
          : (!u(e) || e.length % 2) &&
            n.throwArgumentError("invalid hexData", "value", e),
        (t = 2 + 2 * t),
        null != r)
          ? "0x" + e.substring(t, 2 + 2 * r)
          : "0x" + e.substring(t);
      }
      function g(e) {
        let t = "0x";
        return (
          e.forEach((e) => {
            t += h(e).substring(2);
          }),
          t
        );
      }
      function m(e) {
        let t = y(h(e, { hexPad: "left" }));
        return "0x" === t ? "0x0" : t;
      }
      function y(e) {
        "string" != typeof e && (e = h(e)),
          u(e) || n.throwArgumentError("invalid hex string", "value", e),
          (e = e.substring(2));
        let t = 0;
        for (; t < e.length && "0" === e[t]; ) t++;
        return "0x" + e.substring(t);
      }
      function v(e, t) {
        for (
          "string" != typeof e
            ? (e = h(e))
            : u(e) || n.throwArgumentError("invalid hex string", "value", e),
            e.length > 2 * t + 2 &&
              n.throwArgumentError("value out of range", "value", arguments[1]);
          e.length < 2 * t + 2;

        )
          e = "0x0" + e.substring(2);
        return e;
      }
      function w(e) {
        let t = {
          r: "0x",
          s: "0x",
          _vs: "0x",
          recoveryParam: 0,
          v: 0,
          yParityAndS: "0x",
          compact: "0x",
        };
        if (o(e)) {
          let r = s(e);
          64 === r.length
            ? ((t.v = 27 + (r[32] >> 7)),
              (r[32] &= 127),
              (t.r = h(r.slice(0, 32))),
              (t.s = h(r.slice(32, 64))))
            : 65 === r.length
            ? ((t.r = h(r.slice(0, 32))),
              (t.s = h(r.slice(32, 64))),
              (t.v = r[64]))
            : n.throwArgumentError("invalid signature string", "signature", e),
            t.v < 27 &&
              (0 === t.v || 1 === t.v
                ? (t.v += 27)
                : n.throwArgumentError(
                    "signature invalid v byte",
                    "signature",
                    e
                  )),
            (t.recoveryParam = 1 - (t.v % 2)),
            t.recoveryParam && (r[32] |= 128),
            (t._vs = h(r.slice(32, 64)));
        } else {
          if (
            ((t.r = e.r),
            (t.s = e.s),
            (t.v = e.v),
            (t.recoveryParam = e.recoveryParam),
            (t._vs = e._vs),
            null != t._vs)
          ) {
            let r = (function (e, t) {
              (e = s(e)).length > t &&
                n.throwArgumentError(
                  "value out of range",
                  "value",
                  arguments[0]
                );
              let r = new Uint8Array(t);
              return r.set(e, t - e.length), i(r);
            })(s(t._vs), 32);
            t._vs = h(r);
            let a = +(r[0] >= 128);
            null == t.recoveryParam
              ? (t.recoveryParam = a)
              : t.recoveryParam !== a &&
                n.throwArgumentError(
                  "signature recoveryParam mismatch _vs",
                  "signature",
                  e
                ),
              (r[0] &= 127);
            let o = h(r);
            null == t.s
              ? (t.s = o)
              : t.s !== o &&
                n.throwArgumentError(
                  "signature v mismatch _vs",
                  "signature",
                  e
                );
          }
          if (null == t.recoveryParam)
            null == t.v
              ? n.throwArgumentError(
                  "signature missing v and recoveryParam",
                  "signature",
                  e
                )
              : 0 === t.v || 1 === t.v
              ? (t.recoveryParam = t.v)
              : (t.recoveryParam = 1 - (t.v % 2));
          else if (null == t.v) t.v = 27 + t.recoveryParam;
          else {
            let r = 0 === t.v || 1 === t.v ? t.v : 1 - (t.v % 2);
            t.recoveryParam !== r &&
              n.throwArgumentError(
                "signature recoveryParam mismatch v",
                "signature",
                e
              );
          }
          null != t.r && u(t.r)
            ? (t.r = v(t.r, 32))
            : n.throwArgumentError(
                "signature missing or invalid r",
                "signature",
                e
              ),
            null != t.s && u(t.s)
              ? (t.s = v(t.s, 32))
              : n.throwArgumentError(
                  "signature missing or invalid s",
                  "signature",
                  e
                );
          let r = s(t.s);
          r[0] >= 128 &&
            n.throwArgumentError("signature s out of range", "signature", e),
            t.recoveryParam && (r[0] |= 128);
          let a = h(r);
          t._vs &&
            (u(t._vs) ||
              n.throwArgumentError("signature invalid _vs", "signature", e),
            (t._vs = v(t._vs, 32))),
            null == t._vs
              ? (t._vs = a)
              : t._vs !== a &&
                n.throwArgumentError(
                  "signature _vs mismatch v and s",
                  "signature",
                  e
                );
        }
        return (
          (t.yParityAndS = t._vs),
          (t.compact = t.r + t.yParityAndS.substring(2)),
          t
        );
      }
      function E(e) {
        return h(d([(e = w(e)).r, e.s, e.recoveryParam ? "0x1c" : "0x1b"]));
      }
    },
    49435: (e, t, r) => {
      "use strict";
      r.d(t, {
        VY: () => x,
        qN: () => f,
        A4: () => d,
        yY: () => a,
        $J: () => i,
        k_: () => o,
        Ic: () => c,
      });
      let n = new (r(83928).Vy)("properties/5.8.0");
      function a(e, t, r) {
        Object.defineProperty(e, t, { enumerable: !0, value: r, writable: !1 });
      }
      function i(e, t) {
        for (let r = 0; r < 32; r++) {
          if (e[t]) return e[t];
          if (!e.prototype || "object" != typeof e.prototype) break;
          e = Object.getPrototypeOf(e.prototype).constructor;
        }
        return null;
      }
      function o(e) {
        var t, r, n, a;
        return (
          (t = this),
          (r = void 0),
          (n = void 0),
          (a = function* () {
            let t = Object.keys(e).map((t) =>
              Promise.resolve(e[t]).then((e) => ({ key: t, value: e }))
            );
            return (yield Promise.all(t)).reduce(
              (e, t) => ((e[t.key] = t.value), e),
              {}
            );
          }),
          new (n || (n = Promise))(function (e, i) {
            function o(e) {
              try {
                c(a.next(e));
              } catch (e) {
                i(e);
              }
            }
            function f(e) {
              try {
                c(a.throw(e));
              } catch (e) {
                i(e);
              }
            }
            function c(t) {
              var r;
              t.done
                ? e(t.value)
                : ((r = t.value) instanceof n
                    ? r
                    : new n(function (e) {
                        e(r);
                      })
                  ).then(o, f);
            }
            c((a = a.apply(t, r || [])).next());
          })
        );
      }
      function f(e, t) {
        (e && "object" == typeof e) ||
          n.throwArgumentError("invalid object", "object", e),
          Object.keys(e).forEach((r) => {
            t[r] ||
              n.throwArgumentError(
                "invalid object key - " + r,
                "transaction:" + r,
                e
              );
          });
      }
      function c(e) {
        let t = {};
        for (let r in e) t[r] = e[r];
        return t;
      }
      let s = { bigint: !0, boolean: !0, function: !0, number: !0, string: !0 };
      function d(e) {
        if (
          (function e(t) {
            if (null == t || s[typeof t]) return !0;
            if (Array.isArray(t) || "object" == typeof t) {
              if (!Object.isFrozen(t)) return !1;
              let r = Object.keys(t);
              for (let n = 0; n < r.length; n++) {
                let a = null;
                try {
                  a = t[r[n]];
                } catch (e) {
                  continue;
                }
                if (!e(a)) return !1;
              }
              return !0;
            }
            return n.throwArgumentError(
              `Cannot deepCopy ${typeof t}`,
              "object",
              t
            );
          })(e)
        )
          return e;
        if (Array.isArray(e)) return Object.freeze(e.map((e) => d(e)));
        if ("object" == typeof e) {
          let t = {};
          for (let r in e) {
            let n = e[r];
            void 0 !== n && a(t, r, d(n));
          }
          return t;
        }
        return n.throwArgumentError(`Cannot deepCopy ${typeof e}`, "object", e);
      }
      class x {
        constructor(e) {
          for (let t in e) this[t] = d(e[t]);
        }
      }
    },
    52598: (e, t, r) => {
      "use strict";
      r.d(t, { D: () => x, l: () => c });
      var n = r(45849),
        a = r(83928);
      let i = new a.Vy("rlp/5.8.0");
      function o(e) {
        let t = [];
        for (; e; ) t.unshift(255 & e), (e >>= 8);
        return t;
      }
      function f(e, t, r) {
        let n = 0;
        for (let a = 0; a < r; a++) n = 256 * n + e[t + a];
        return n;
      }
      function c(e) {
        return (0, n.c$)(
          (function e(t) {
            if (Array.isArray(t)) {
              let r = [];
              if (
                (t.forEach(function (t) {
                  r = r.concat(e(t));
                }),
                r.length <= 55)
              )
                return r.unshift(192 + r.length), r;
              let n = o(r.length);
              return n.unshift(247 + n.length), n.concat(r);
            }
            (0, n.f)(t) ||
              i.throwArgumentError("RLP object must be BytesLike", "object", t);
            let r = Array.prototype.slice.call((0, n.k9)(t));
            if (1 === r.length && r[0] <= 127) return r;
            if (r.length <= 55) return r.unshift(128 + r.length), r;
            let a = o(r.length);
            return a.unshift(183 + a.length), a.concat(r);
          })(e)
        );
      }
      function s(e, t, r, n) {
        let o = [];
        for (; r < t + 1 + n; ) {
          let f = d(e, r);
          o.push(f.result),
            (r += f.consumed) > t + 1 + n &&
              i.throwError(
                "child data too short",
                a.Vy.errors.BUFFER_OVERRUN,
                {}
              );
        }
        return { consumed: 1 + n, result: o };
      }
      function d(e, t) {
        if (
          (0 === e.length &&
            i.throwError("data too short", a.Vy.errors.BUFFER_OVERRUN, {}),
          e[t] >= 248)
        ) {
          let r = e[t] - 247;
          t + 1 + r > e.length &&
            i.throwError(
              "data short segment too short",
              a.Vy.errors.BUFFER_OVERRUN,
              {}
            );
          let n = f(e, t + 1, r);
          return (
            t + 1 + r + n > e.length &&
              i.throwError(
                "data long segment too short",
                a.Vy.errors.BUFFER_OVERRUN,
                {}
              ),
            s(e, t, t + 1 + r, r + n)
          );
        }
        if (e[t] >= 192) {
          let r = e[t] - 192;
          return (
            t + 1 + r > e.length &&
              i.throwError(
                "data array too short",
                a.Vy.errors.BUFFER_OVERRUN,
                {}
              ),
            s(e, t, t + 1, r)
          );
        }
        if (e[t] >= 184) {
          let r = e[t] - 183;
          t + 1 + r > e.length &&
            i.throwError(
              "data array too short",
              a.Vy.errors.BUFFER_OVERRUN,
              {}
            );
          let o = f(e, t + 1, r);
          t + 1 + r + o > e.length &&
            i.throwError(
              "data array too short",
              a.Vy.errors.BUFFER_OVERRUN,
              {}
            );
          let c = (0, n.c$)(e.slice(t + 1 + r, t + 1 + r + o));
          return { consumed: 1 + r + o, result: c };
        }
        if (e[t] >= 128) {
          let r = e[t] - 128;
          t + 1 + r > e.length &&
            i.throwError("data too short", a.Vy.errors.BUFFER_OVERRUN, {});
          let o = (0, n.c$)(e.slice(t + 1, t + 1 + r));
          return { consumed: 1 + r, result: o };
        }
        return { consumed: 1, result: (0, n.c$)(e[t]) };
      }
      function x(e) {
        let t = (0, n.k9)(e),
          r = d(t, 0);
        return (
          r.consumed !== t.length &&
            i.throwArgumentError("invalid rlp data", "data", e),
          r.result
        );
      }
    },
    53099: (e, t, r) => {
      "use strict";
      r.d(t, { S: () => o });
      var n = r(56937),
        a = r.n(n),
        i = r(45849);
      function o(e) {
        return "0x" + a().keccak_256((0, i.k9)(e));
      }
    },
    56937: (e, t, r) => {
      var n,
        a = r(49509);
      !(function () {
        "use strict";
        var i = "input is invalid type",
          o = "object" == typeof window,
          f = o ? window : {};
        f.JS_SHA3_NO_WINDOW && (o = !1);
        var c = !o && "object" == typeof self;
        !f.JS_SHA3_NO_NODE_JS &&
        "object" == typeof a &&
        a.versions &&
        a.versions.node
          ? (f = r.g)
          : c && (f = self);
        var s = !f.JS_SHA3_NO_COMMON_JS && e.exports,
          d = r.amdO,
          x = !f.JS_SHA3_NO_ARRAY_BUFFER && "undefined" != typeof ArrayBuffer,
          u = "0123456789abcdef".split(""),
          l = [4, 1024, 262144, 0x4000000],
          h = [0, 8, 16, 24],
          b = [
            1, 0, 32898, 0, 32906, 0x80000000, 0x80008000, 0x80000000, 32907, 0,
            0x80000001, 0, 0x80008081, 0x80000000, 32777, 0x80000000, 138, 0,
            136, 0, 0x80008009, 0, 0x8000000a, 0, 0x8000808b, 0, 139,
            0x80000000, 32905, 0x80000000, 32771, 0x80000000, 32770, 0x80000000,
            128, 0x80000000, 32778, 0, 0x8000000a, 0x80000000, 0x80008081,
            0x80000000, 32896, 0x80000000, 0x80000001, 0, 0x80008008,
            0x80000000,
          ],
          p = [224, 256, 384, 512],
          g = [128, 256],
          m = ["hex", "buffer", "arrayBuffer", "array", "digest"],
          y = { 128: 168, 256: 136 };
        (f.JS_SHA3_NO_NODE_JS || !Array.isArray) &&
          (Array.isArray = function (e) {
            return "[object Array]" === Object.prototype.toString.call(e);
          }),
          x &&
            (f.JS_SHA3_NO_ARRAY_BUFFER_IS_VIEW || !ArrayBuffer.isView) &&
            (ArrayBuffer.isView = function (e) {
              return (
                "object" == typeof e &&
                e.buffer &&
                e.buffer.constructor === ArrayBuffer
              );
            });
        for (
          var v = function (e, t, r) {
              return function (n) {
                return new U(e, t, e).update(n)[r]();
              };
            },
            w = function (e, t, r) {
              return function (n, a) {
                return new U(e, t, a).update(n)[r]();
              };
            },
            E = function (e, t, r) {
              return function (t, n, a, i) {
                return R["cshake" + e].update(t, n, a, i)[r]();
              };
            },
            S = function (e, t, r) {
              return function (t, n, a, i) {
                return R["kmac" + e].update(t, n, a, i)[r]();
              };
            },
            A = function (e, t, r, n) {
              for (var a = 0; a < m.length; ++a) {
                var i = m[a];
                e[i] = t(r, n, i);
              }
              return e;
            },
            _ = function (e, t) {
              var r = v(e, t, "hex");
              return (
                (r.create = function () {
                  return new U(e, t, e);
                }),
                (r.update = function (e) {
                  return r.create().update(e);
                }),
                A(r, v, e, t)
              );
            },
            P = [
              {
                name: "keccak",
                padding: [1, 256, 65536, 0x1000000],
                bits: p,
                createMethod: _,
              },
              {
                name: "sha3",
                padding: [6, 1536, 393216, 0x6000000],
                bits: p,
                createMethod: _,
              },
              {
                name: "shake",
                padding: [31, 7936, 2031616, 0x1f000000],
                bits: g,
                createMethod: function (e, t) {
                  var r = w(e, t, "hex");
                  return (
                    (r.create = function (r) {
                      return new U(e, t, r);
                    }),
                    (r.update = function (e, t) {
                      return r.create(t).update(e);
                    }),
                    A(r, w, e, t)
                  );
                },
              },
              {
                name: "cshake",
                padding: l,
                bits: g,
                createMethod: function (e, t) {
                  var r = y[e],
                    n = E(e, t, "hex");
                  return (
                    (n.create = function (n, a, i) {
                      return a || i
                        ? new U(e, t, n).bytepad([a, i], r)
                        : R["shake" + e].create(n);
                    }),
                    (n.update = function (e, t, r, a) {
                      return n.create(t, r, a).update(e);
                    }),
                    A(n, E, e, t)
                  );
                },
              },
              {
                name: "kmac",
                padding: l,
                bits: g,
                createMethod: function (e, t) {
                  var r = y[e],
                    n = S(e, t, "hex");
                  return (
                    (n.create = function (n, a, i) {
                      return new M(e, t, a)
                        .bytepad(["KMAC", i], r)
                        .bytepad([n], r);
                    }),
                    (n.update = function (e, t, r, a) {
                      return n.create(e, r, a).update(t);
                    }),
                    A(n, S, e, t)
                  );
                },
              },
            ],
            R = {},
            C = [],
            k = 0;
          k < P.length;
          ++k
        )
          for (var N = P[k], I = N.bits, T = 0; T < I.length; ++T) {
            var O = N.name + "_" + I[T];
            if (
              (C.push(O),
              (R[O] = N.createMethod(I[T], N.padding)),
              "sha3" !== N.name)
            ) {
              var F = N.name + I[T];
              C.push(F), (R[F] = R[O]);
            }
          }
        function U(e, t, r) {
          (this.blocks = []),
            (this.s = []),
            (this.padding = t),
            (this.outputBits = r),
            (this.reset = !0),
            (this.finalized = !1),
            (this.block = 0),
            (this.start = 0),
            (this.blockCount = (1600 - (e << 1)) >> 5),
            (this.byteCount = this.blockCount << 2),
            (this.outputBlocks = r >> 5),
            (this.extraBytes = (31 & r) >> 3);
          for (var n = 0; n < 50; ++n) this.s[n] = 0;
        }
        function M(e, t, r) {
          U.call(this, e, t, r);
        }
        (U.prototype.update = function (e) {
          if (this.finalized) throw Error("finalize already called");
          var t,
            r = typeof e;
          if ("string" !== r) {
            if ("object" === r) {
              if (null === e) throw Error(i);
              else if (x && e.constructor === ArrayBuffer)
                e = new Uint8Array(e);
              else if (!Array.isArray(e) && (!x || !ArrayBuffer.isView(e)))
                throw Error(i);
            } else throw Error(i);
            t = !0;
          }
          for (
            var n,
              a,
              o = this.blocks,
              f = this.byteCount,
              c = e.length,
              s = this.blockCount,
              d = 0,
              u = this.s;
            d < c;

          ) {
            if (this.reset)
              for (n = 1, this.reset = !1, o[0] = this.block; n < s + 1; ++n)
                o[n] = 0;
            if (t)
              for (n = this.start; d < c && n < f; ++d)
                o[n >> 2] |= e[d] << h[3 & n++];
            else
              for (n = this.start; d < c && n < f; ++d)
                (a = e.charCodeAt(d)) < 128
                  ? (o[n >> 2] |= a << h[3 & n++])
                  : (a < 2048
                      ? (o[n >> 2] |= (192 | (a >> 6)) << h[3 & n++])
                      : (a < 55296 || a >= 57344
                          ? (o[n >> 2] |= (224 | (a >> 12)) << h[3 & n++])
                          : ((a =
                              65536 +
                              (((1023 & a) << 10) |
                                (1023 & e.charCodeAt(++d)))),
                            (o[n >> 2] |= (240 | (a >> 18)) << h[3 & n++]),
                            (o[n >> 2] |=
                              (128 | ((a >> 12) & 63)) << h[3 & n++])),
                        (o[n >> 2] |= (128 | ((a >> 6) & 63)) << h[3 & n++])),
                    (o[n >> 2] |= (128 | (63 & a)) << h[3 & n++]));
            if (((this.lastByteIndex = n), n >= f)) {
              for (this.start = n - f, this.block = o[s], n = 0; n < s; ++n)
                u[n] ^= o[n];
              D(u), (this.reset = !0);
            } else this.start = n;
          }
          return this;
        }),
          (U.prototype.encode = function (e, t) {
            var r = 255 & e,
              n = 1,
              a = [r];
            for (e >>= 8, r = 255 & e; r > 0; )
              a.unshift(r), (e >>= 8), (r = 255 & e), ++n;
            return t ? a.push(n) : a.unshift(n), this.update(a), a.length;
          }),
          (U.prototype.encodeString = function (e) {
            var t,
              r = typeof e;
            if ("string" !== r) {
              if ("object" === r) {
                if (null === e) throw Error(i);
                else if (x && e.constructor === ArrayBuffer)
                  e = new Uint8Array(e);
                else if (!Array.isArray(e) && (!x || !ArrayBuffer.isView(e)))
                  throw Error(i);
              } else throw Error(i);
              t = !0;
            }
            var n = 0,
              a = e.length;
            if (t) n = a;
            else
              for (var o = 0; o < e.length; ++o) {
                var f = e.charCodeAt(o);
                f < 128
                  ? (n += 1)
                  : f < 2048
                  ? (n += 2)
                  : f < 55296 || f >= 57344
                  ? (n += 3)
                  : ((f =
                      65536 +
                      (((1023 & f) << 10) | (1023 & e.charCodeAt(++o)))),
                    (n += 4));
              }
            return (n += this.encode(8 * n)), this.update(e), n;
          }),
          (U.prototype.bytepad = function (e, t) {
            for (var r = this.encode(t), n = 0; n < e.length; ++n)
              r += this.encodeString(e[n]);
            var a = [];
            return (a.length = t - (r % t)), this.update(a), this;
          }),
          (U.prototype.finalize = function () {
            if (!this.finalized) {
              this.finalized = !0;
              var e = this.blocks,
                t = this.lastByteIndex,
                r = this.blockCount,
                n = this.s;
              if (
                ((e[t >> 2] |= this.padding[3 & t]),
                this.lastByteIndex === this.byteCount)
              )
                for (t = 1, e[0] = e[r]; t < r + 1; ++t) e[t] = 0;
              for (e[r - 1] |= 0x80000000, t = 0; t < r; ++t) n[t] ^= e[t];
              D(n);
            }
          }),
          (U.prototype.toString = U.prototype.hex =
            function () {
              this.finalize();
              for (
                var e,
                  t = this.blockCount,
                  r = this.s,
                  n = this.outputBlocks,
                  a = this.extraBytes,
                  i = 0,
                  o = 0,
                  f = "";
                o < n;

              ) {
                for (i = 0; i < t && o < n; ++i, ++o)
                  f +=
                    u[((e = r[i]) >> 4) & 15] +
                    u[15 & e] +
                    u[(e >> 12) & 15] +
                    u[(e >> 8) & 15] +
                    u[(e >> 20) & 15] +
                    u[(e >> 16) & 15] +
                    u[(e >> 28) & 15] +
                    u[(e >> 24) & 15];
                o % t == 0 && (D(r), (i = 0));
              }
              return (
                a &&
                  ((f += u[((e = r[i]) >> 4) & 15] + u[15 & e]),
                  a > 1 && (f += u[(e >> 12) & 15] + u[(e >> 8) & 15]),
                  a > 2 && (f += u[(e >> 20) & 15] + u[(e >> 16) & 15])),
                f
              );
            }),
          (U.prototype.arrayBuffer = function () {
            this.finalize();
            for (
              var e,
                t = this.blockCount,
                r = this.s,
                n = this.outputBlocks,
                a = this.extraBytes,
                i = 0,
                o = 0,
                f = this.outputBits >> 3,
                c = new Uint32Array(
                  (e = new ArrayBuffer(a ? (n + 1) << 2 : f))
                );
              o < n;

            ) {
              for (i = 0; i < t && o < n; ++i, ++o) c[o] = r[i];
              o % t == 0 && D(r);
            }
            return a && ((c[i] = r[i]), (e = e.slice(0, f))), e;
          }),
          (U.prototype.buffer = U.prototype.arrayBuffer),
          (U.prototype.digest = U.prototype.array =
            function () {
              this.finalize();
              for (
                var e,
                  t,
                  r = this.blockCount,
                  n = this.s,
                  a = this.outputBlocks,
                  i = this.extraBytes,
                  o = 0,
                  f = 0,
                  c = [];
                f < a;

              ) {
                for (o = 0; o < r && f < a; ++o, ++f)
                  (e = f << 2),
                    (t = n[o]),
                    (c[e] = 255 & t),
                    (c[e + 1] = (t >> 8) & 255),
                    (c[e + 2] = (t >> 16) & 255),
                    (c[e + 3] = (t >> 24) & 255);
                f % r == 0 && D(n);
              }
              return (
                i &&
                  ((e = f << 2),
                  (t = n[o]),
                  (c[e] = 255 & t),
                  i > 1 && (c[e + 1] = (t >> 8) & 255),
                  i > 2 && (c[e + 2] = (t >> 16) & 255)),
                c
              );
            }),
          (M.prototype = new U()),
          (M.prototype.finalize = function () {
            return (
              this.encode(this.outputBits, !0), U.prototype.finalize.call(this)
            );
          });
        var D = function (e) {
          var t,
            r,
            n,
            a,
            i,
            o,
            f,
            c,
            s,
            d,
            x,
            u,
            l,
            h,
            p,
            g,
            m,
            y,
            v,
            w,
            E,
            S,
            A,
            _,
            P,
            R,
            C,
            k,
            N,
            I,
            T,
            O,
            F,
            U,
            M,
            D,
            L,
            B,
            j,
            z,
            V,
            K,
            G,
            H,
            q,
            W,
            $,
            J,
            Y,
            X,
            Z,
            Q,
            ee,
            et,
            er,
            en,
            ea,
            ei,
            eo,
            ef,
            ec,
            es,
            ed;
          for (n = 0; n < 48; n += 2)
            (a = e[0] ^ e[10] ^ e[20] ^ e[30] ^ e[40]),
              (i = e[1] ^ e[11] ^ e[21] ^ e[31] ^ e[41]),
              (o = e[2] ^ e[12] ^ e[22] ^ e[32] ^ e[42]),
              (f = e[3] ^ e[13] ^ e[23] ^ e[33] ^ e[43]),
              (c = e[4] ^ e[14] ^ e[24] ^ e[34] ^ e[44]),
              (s = e[5] ^ e[15] ^ e[25] ^ e[35] ^ e[45]),
              (d = e[6] ^ e[16] ^ e[26] ^ e[36] ^ e[46]),
              (x = e[7] ^ e[17] ^ e[27] ^ e[37] ^ e[47]),
              (u = e[8] ^ e[18] ^ e[28] ^ e[38] ^ e[48]),
              (l = e[9] ^ e[19] ^ e[29] ^ e[39] ^ e[49]),
              (t = u ^ ((o << 1) | (f >>> 31))),
              (r = l ^ ((f << 1) | (o >>> 31))),
              (e[0] ^= t),
              (e[1] ^= r),
              (e[10] ^= t),
              (e[11] ^= r),
              (e[20] ^= t),
              (e[21] ^= r),
              (e[30] ^= t),
              (e[31] ^= r),
              (e[40] ^= t),
              (e[41] ^= r),
              (t = a ^ ((c << 1) | (s >>> 31))),
              (r = i ^ ((s << 1) | (c >>> 31))),
              (e[2] ^= t),
              (e[3] ^= r),
              (e[12] ^= t),
              (e[13] ^= r),
              (e[22] ^= t),
              (e[23] ^= r),
              (e[32] ^= t),
              (e[33] ^= r),
              (e[42] ^= t),
              (e[43] ^= r),
              (t = o ^ ((d << 1) | (x >>> 31))),
              (r = f ^ ((x << 1) | (d >>> 31))),
              (e[4] ^= t),
              (e[5] ^= r),
              (e[14] ^= t),
              (e[15] ^= r),
              (e[24] ^= t),
              (e[25] ^= r),
              (e[34] ^= t),
              (e[35] ^= r),
              (e[44] ^= t),
              (e[45] ^= r),
              (t = c ^ ((u << 1) | (l >>> 31))),
              (r = s ^ ((l << 1) | (u >>> 31))),
              (e[6] ^= t),
              (e[7] ^= r),
              (e[16] ^= t),
              (e[17] ^= r),
              (e[26] ^= t),
              (e[27] ^= r),
              (e[36] ^= t),
              (e[37] ^= r),
              (e[46] ^= t),
              (e[47] ^= r),
              (t = d ^ ((a << 1) | (i >>> 31))),
              (r = x ^ ((i << 1) | (a >>> 31))),
              (e[8] ^= t),
              (e[9] ^= r),
              (e[18] ^= t),
              (e[19] ^= r),
              (e[28] ^= t),
              (e[29] ^= r),
              (e[38] ^= t),
              (e[39] ^= r),
              (e[48] ^= t),
              (e[49] ^= r),
              (h = e[0]),
              (p = e[1]),
              (W = (e[11] << 4) | (e[10] >>> 28)),
              ($ = (e[10] << 4) | (e[11] >>> 28)),
              (k = (e[20] << 3) | (e[21] >>> 29)),
              (N = (e[21] << 3) | (e[20] >>> 29)),
              (ef = (e[31] << 9) | (e[30] >>> 23)),
              (ec = (e[30] << 9) | (e[31] >>> 23)),
              (K = (e[40] << 18) | (e[41] >>> 14)),
              (G = (e[41] << 18) | (e[40] >>> 14)),
              (U = (e[2] << 1) | (e[3] >>> 31)),
              (M = (e[3] << 1) | (e[2] >>> 31)),
              (g = (e[13] << 12) | (e[12] >>> 20)),
              (m = (e[12] << 12) | (e[13] >>> 20)),
              (J = (e[22] << 10) | (e[23] >>> 22)),
              (Y = (e[23] << 10) | (e[22] >>> 22)),
              (I = (e[33] << 13) | (e[32] >>> 19)),
              (T = (e[32] << 13) | (e[33] >>> 19)),
              (es = (e[42] << 2) | (e[43] >>> 30)),
              (ed = (e[43] << 2) | (e[42] >>> 30)),
              (et = (e[5] << 30) | (e[4] >>> 2)),
              (er = (e[4] << 30) | (e[5] >>> 2)),
              (D = (e[14] << 6) | (e[15] >>> 26)),
              (L = (e[15] << 6) | (e[14] >>> 26)),
              (y = (e[25] << 11) | (e[24] >>> 21)),
              (v = (e[24] << 11) | (e[25] >>> 21)),
              (X = (e[34] << 15) | (e[35] >>> 17)),
              (Z = (e[35] << 15) | (e[34] >>> 17)),
              (O = (e[45] << 29) | (e[44] >>> 3)),
              (F = (e[44] << 29) | (e[45] >>> 3)),
              (_ = (e[6] << 28) | (e[7] >>> 4)),
              (P = (e[7] << 28) | (e[6] >>> 4)),
              (en = (e[17] << 23) | (e[16] >>> 9)),
              (ea = (e[16] << 23) | (e[17] >>> 9)),
              (B = (e[26] << 25) | (e[27] >>> 7)),
              (j = (e[27] << 25) | (e[26] >>> 7)),
              (w = (e[36] << 21) | (e[37] >>> 11)),
              (E = (e[37] << 21) | (e[36] >>> 11)),
              (Q = (e[47] << 24) | (e[46] >>> 8)),
              (ee = (e[46] << 24) | (e[47] >>> 8)),
              (H = (e[8] << 27) | (e[9] >>> 5)),
              (q = (e[9] << 27) | (e[8] >>> 5)),
              (R = (e[18] << 20) | (e[19] >>> 12)),
              (C = (e[19] << 20) | (e[18] >>> 12)),
              (ei = (e[29] << 7) | (e[28] >>> 25)),
              (eo = (e[28] << 7) | (e[29] >>> 25)),
              (z = (e[38] << 8) | (e[39] >>> 24)),
              (V = (e[39] << 8) | (e[38] >>> 24)),
              (S = (e[48] << 14) | (e[49] >>> 18)),
              (A = (e[49] << 14) | (e[48] >>> 18)),
              (e[0] = h ^ (~g & y)),
              (e[1] = p ^ (~m & v)),
              (e[10] = _ ^ (~R & k)),
              (e[11] = P ^ (~C & N)),
              (e[20] = U ^ (~D & B)),
              (e[21] = M ^ (~L & j)),
              (e[30] = H ^ (~W & J)),
              (e[31] = q ^ (~$ & Y)),
              (e[40] = et ^ (~en & ei)),
              (e[41] = er ^ (~ea & eo)),
              (e[2] = g ^ (~y & w)),
              (e[3] = m ^ (~v & E)),
              (e[12] = R ^ (~k & I)),
              (e[13] = C ^ (~N & T)),
              (e[22] = D ^ (~B & z)),
              (e[23] = L ^ (~j & V)),
              (e[32] = W ^ (~J & X)),
              (e[33] = $ ^ (~Y & Z)),
              (e[42] = en ^ (~ei & ef)),
              (e[43] = ea ^ (~eo & ec)),
              (e[4] = y ^ (~w & S)),
              (e[5] = v ^ (~E & A)),
              (e[14] = k ^ (~I & O)),
              (e[15] = N ^ (~T & F)),
              (e[24] = B ^ (~z & K)),
              (e[25] = j ^ (~V & G)),
              (e[34] = J ^ (~X & Q)),
              (e[35] = Y ^ (~Z & ee)),
              (e[44] = ei ^ (~ef & es)),
              (e[45] = eo ^ (~ec & ed)),
              (e[6] = w ^ (~S & h)),
              (e[7] = E ^ (~A & p)),
              (e[16] = I ^ (~O & _)),
              (e[17] = T ^ (~F & P)),
              (e[26] = z ^ (~K & U)),
              (e[27] = V ^ (~G & M)),
              (e[36] = X ^ (~Q & H)),
              (e[37] = Z ^ (~ee & q)),
              (e[46] = ef ^ (~es & et)),
              (e[47] = ec ^ (~ed & er)),
              (e[8] = S ^ (~h & g)),
              (e[9] = A ^ (~p & m)),
              (e[18] = O ^ (~_ & R)),
              (e[19] = F ^ (~P & C)),
              (e[28] = K ^ (~U & D)),
              (e[29] = G ^ (~M & L)),
              (e[38] = Q ^ (~H & W)),
              (e[39] = ee ^ (~q & $)),
              (e[48] = es ^ (~et & en)),
              (e[49] = ed ^ (~er & ea)),
              (e[0] ^= b[n]),
              (e[1] ^= b[n + 1]);
        };
        if (s) e.exports = R;
        else {
          for (k = 0; k < C.length; ++k) f[C[k]] = R[C[k]];
          d &&
            (void 0 ===
              (n = function () {
                return R;
              }.call(t, r, t, e)) ||
              (e.exports = n));
        }
      })();
    },
    61157: (e, t, r) => {
      "use strict";
      r.d(t, { l: () => s });
      var n = r(49435),
        a = r(83928),
        i = function (e, t, r, n) {
          return new (r || (r = Promise))(function (a, i) {
            function o(e) {
              try {
                c(n.next(e));
              } catch (e) {
                i(e);
              }
            }
            function f(e) {
              try {
                c(n.throw(e));
              } catch (e) {
                i(e);
              }
            }
            function c(e) {
              var t;
              e.done
                ? a(e.value)
                : ((t = e.value) instanceof r
                    ? t
                    : new r(function (e) {
                        e(t);
                      })
                  ).then(o, f);
            }
            c((n = n.apply(e, t || [])).next());
          });
        };
      let o = new a.Vy("abstract-signer/5.8.0"),
        f = [
          "accessList",
          "ccipReadEnabled",
          "chainId",
          "customData",
          "data",
          "from",
          "gasLimit",
          "gasPrice",
          "maxFeePerGas",
          "maxPriorityFeePerGas",
          "nonce",
          "to",
          "type",
          "value",
        ],
        c = [
          a.Vy.errors.INSUFFICIENT_FUNDS,
          a.Vy.errors.NONCE_EXPIRED,
          a.Vy.errors.REPLACEMENT_UNDERPRICED,
        ];
      class s {
        constructor() {
          o.checkAbstract(new.target, s), (0, n.yY)(this, "_isSigner", !0);
        }
        getBalance(e) {
          return i(this, void 0, void 0, function* () {
            return (
              this._checkProvider("getBalance"),
              yield this.provider.getBalance(this.getAddress(), e)
            );
          });
        }
        getTransactionCount(e) {
          return i(this, void 0, void 0, function* () {
            return (
              this._checkProvider("getTransactionCount"),
              yield this.provider.getTransactionCount(this.getAddress(), e)
            );
          });
        }
        estimateGas(e) {
          return i(this, void 0, void 0, function* () {
            this._checkProvider("estimateGas");
            let t = yield (0, n.k_)(this.checkTransaction(e));
            return yield this.provider.estimateGas(t);
          });
        }
        call(e, t) {
          return i(this, void 0, void 0, function* () {
            this._checkProvider("call");
            let r = yield (0, n.k_)(this.checkTransaction(e));
            return yield this.provider.call(r, t);
          });
        }
        sendTransaction(e) {
          return i(this, void 0, void 0, function* () {
            this._checkProvider("sendTransaction");
            let t = yield this.populateTransaction(e),
              r = yield this.signTransaction(t);
            return yield this.provider.sendTransaction(r);
          });
        }
        getChainId() {
          return i(this, void 0, void 0, function* () {
            return (
              this._checkProvider("getChainId"),
              (yield this.provider.getNetwork()).chainId
            );
          });
        }
        getGasPrice() {
          return i(this, void 0, void 0, function* () {
            return (
              this._checkProvider("getGasPrice"),
              yield this.provider.getGasPrice()
            );
          });
        }
        getFeeData() {
          return i(this, void 0, void 0, function* () {
            return (
              this._checkProvider("getFeeData"),
              yield this.provider.getFeeData()
            );
          });
        }
        resolveName(e) {
          return i(this, void 0, void 0, function* () {
            return (
              this._checkProvider("resolveName"),
              yield this.provider.resolveName(e)
            );
          });
        }
        checkTransaction(e) {
          for (let t in e)
            -1 === f.indexOf(t) &&
              o.throwArgumentError(
                "invalid transaction key: " + t,
                "transaction",
                e
              );
          let t = (0, n.Ic)(e);
          return (
            null == t.from
              ? (t.from = this.getAddress())
              : (t.from = Promise.all([
                  Promise.resolve(t.from),
                  this.getAddress(),
                ]).then(
                  (t) => (
                    t[0].toLowerCase() !== t[1].toLowerCase() &&
                      o.throwArgumentError(
                        "from address mismatch",
                        "transaction",
                        e
                      ),
                    t[0]
                  )
                )),
            t
          );
        }
        populateTransaction(e) {
          return i(this, void 0, void 0, function* () {
            let t = yield (0, n.k_)(this.checkTransaction(e));
            null != t.to &&
              ((t.to = Promise.resolve(t.to).then((e) =>
                i(this, void 0, void 0, function* () {
                  if (null == e) return null;
                  let t = yield this.resolveName(e);
                  return (
                    null == t &&
                      o.throwArgumentError(
                        "provided ENS name resolves to null",
                        "tx.to",
                        e
                      ),
                    t
                  );
                })
              )),
              t.to.catch((e) => {}));
            let r = null != t.maxFeePerGas || null != t.maxPriorityFeePerGas;
            if (
              (null != t.gasPrice && (2 === t.type || r)
                ? o.throwArgumentError(
                    "eip-1559 transaction do not support gasPrice",
                    "transaction",
                    e
                  )
                : (0 === t.type || 1 === t.type) &&
                  r &&
                  o.throwArgumentError(
                    "pre-eip-1559 transaction do not support maxFeePerGas/maxPriorityFeePerGas",
                    "transaction",
                    e
                  ),
              (2 === t.type || null == t.type) &&
                null != t.maxFeePerGas &&
                null != t.maxPriorityFeePerGas)
            )
              t.type = 2;
            else if (0 === t.type || 1 === t.type)
              null == t.gasPrice && (t.gasPrice = this.getGasPrice());
            else {
              let e = yield this.getFeeData();
              if (null == t.type)
                if (null != e.maxFeePerGas && null != e.maxPriorityFeePerGas)
                  if (((t.type = 2), null != t.gasPrice)) {
                    let e = t.gasPrice;
                    delete t.gasPrice,
                      (t.maxFeePerGas = e),
                      (t.maxPriorityFeePerGas = e);
                  } else
                    null == t.maxFeePerGas && (t.maxFeePerGas = e.maxFeePerGas),
                      null == t.maxPriorityFeePerGas &&
                        (t.maxPriorityFeePerGas = e.maxPriorityFeePerGas);
                else
                  null != e.gasPrice
                    ? (r &&
                        o.throwError(
                          "network does not support EIP-1559",
                          a.Vy.errors.UNSUPPORTED_OPERATION,
                          { operation: "populateTransaction" }
                        ),
                      null == t.gasPrice && (t.gasPrice = e.gasPrice),
                      (t.type = 0))
                    : o.throwError(
                        "failed to get consistent fee data",
                        a.Vy.errors.UNSUPPORTED_OPERATION,
                        { operation: "signer.getFeeData" }
                      );
              else
                2 === t.type &&
                  (null == t.maxFeePerGas && (t.maxFeePerGas = e.maxFeePerGas),
                  null == t.maxPriorityFeePerGas &&
                    (t.maxPriorityFeePerGas = e.maxPriorityFeePerGas));
            }
            return (
              null == t.nonce &&
                (t.nonce = this.getTransactionCount("pending")),
              null == t.gasLimit &&
                (t.gasLimit = this.estimateGas(t).catch((e) => {
                  if (c.indexOf(e.code) >= 0) throw e;
                  return o.throwError(
                    "cannot estimate gas; transaction may fail or may require manual gas limit",
                    a.Vy.errors.UNPREDICTABLE_GAS_LIMIT,
                    { error: e, tx: t }
                  );
                })),
              null == t.chainId
                ? (t.chainId = this.getChainId())
                : (t.chainId = Promise.all([
                    Promise.resolve(t.chainId),
                    this.getChainId(),
                  ]).then(
                    (t) => (
                      0 !== t[1] &&
                        t[0] !== t[1] &&
                        o.throwArgumentError(
                          "chainId address mismatch",
                          "transaction",
                          e
                        ),
                      t[0]
                    )
                  )),
              yield (0, n.k_)(t)
            );
          });
        }
        _checkProvider(e) {
          this.provider ||
            o.throwError(
              "missing provider",
              a.Vy.errors.UNSUPPORTED_OPERATION,
              { operation: e || "_checkProvider" }
            );
        }
        static isSigner(e) {
          return !!(e && e._isSigner);
        }
      }
    },
    64180: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(68711),
        i = r(13656),
        o = n.rotl32,
        f = n.sum32,
        c = n.sum32_5,
        s = i.ft_1,
        d = a.BlockHash,
        x = [0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xca62c1d6];
      function u() {
        if (!(this instanceof u)) return new u();
        d.call(this),
          (this.h = [
            0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0,
          ]),
          (this.W = Array(80));
      }
      n.inherits(u, d),
        (e.exports = u),
        (u.blockSize = 512),
        (u.outSize = 160),
        (u.hmacStrength = 80),
        (u.padLength = 64),
        (u.prototype._update = function (e, t) {
          for (var r = this.W, n = 0; n < 16; n++) r[n] = e[t + n];
          for (; n < r.length; n++)
            r[n] = o(r[n - 3] ^ r[n - 8] ^ r[n - 14] ^ r[n - 16], 1);
          var a = this.h[0],
            i = this.h[1],
            d = this.h[2],
            u = this.h[3],
            l = this.h[4];
          for (n = 0; n < r.length; n++) {
            var h = ~~(n / 20),
              b = c(o(a, 5), s(h, i, d, u), l, r[n], x[h]);
            (l = u), (u = d), (d = o(i, 30)), (i = a), (a = b);
          }
          (this.h[0] = f(this.h[0], a)),
            (this.h[1] = f(this.h[1], i)),
            (this.h[2] = f(this.h[2], d)),
            (this.h[3] = f(this.h[3], u)),
            (this.h[4] = f(this.h[4], l));
        }),
        (u.prototype._digest = function (e) {
          return "hex" === e
            ? n.toHex32(this.h, "big")
            : n.split32(this.h, "big");
        });
    },
    66054: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(8839);
      function i() {
        if (!(this instanceof i)) return new i();
        a.call(this),
          (this.h = [
            0xcbbb9d5d, 0xc1059ed8, 0x629a292a, 0x367cd507, 0x9159015a,
            0x3070dd17, 0x152fecd8, 0xf70e5939, 0x67332667, 0xffc00b31,
            0x8eb44a87, 0x68581511, 0xdb0c2e0d, 0x64f98fa7, 0x47b5481d,
            0xbefa4fa4,
          ]);
      }
      n.inherits(i, a),
        (e.exports = i),
        (i.blockSize = 1024),
        (i.outSize = 384),
        (i.hmacStrength = 192),
        (i.padLength = 128),
        (i.prototype._digest = function (e) {
          return "hex" === e
            ? n.toHex32(this.h.slice(0, 12), "big")
            : n.split32(this.h.slice(0, 12), "big");
        });
    },
    68652: (e, t, r) => {
      "use strict";
      r.d(t, { bv: () => x, RZ: () => u });
      var n = r(45849),
        a = r(84784),
        i = r(53099),
        o = r(52598);
      let f = new (r(83928).Vy)("address/5.8.0");
      function c(e) {
        (0, n.Lo)(e, 20) ||
          f.throwArgumentError("invalid address", "address", e);
        let t = (e = e.toLowerCase()).substring(2).split(""),
          r = new Uint8Array(40);
        for (let e = 0; e < 40; e++) r[e] = t[e].charCodeAt(0);
        let a = (0, n.k9)((0, i.S)(r));
        for (let e = 0; e < 40; e += 2)
          a[e >> 1] >> 4 >= 8 && (t[e] = t[e].toUpperCase()),
            (15 & a[e >> 1]) >= 8 && (t[e + 1] = t[e + 1].toUpperCase());
        return "0x" + t.join("");
      }
      let s = {};
      for (let e = 0; e < 10; e++) s[String(e)] = String(e);
      for (let e = 0; e < 26; e++)
        s[String.fromCharCode(65 + e)] = String(10 + e);
      let d = Math.floor(
        Math.log10
          ? Math.log10(0x1fffffffffffff)
          : Math.log(0x1fffffffffffff) / Math.LN10
      );
      function x(e) {
        let t = null;
        if (
          ("string" != typeof e &&
            f.throwArgumentError("invalid address", "address", e),
          e.match(/^(0x)?[0-9a-fA-F]{40}$/))
        )
          "0x" !== e.substring(0, 2) && (e = "0x" + e),
            (t = c(e)),
            e.match(/([A-F].*[a-f])|([a-f].*[A-F])/) &&
              t !== e &&
              f.throwArgumentError("bad address checksum", "address", e);
        else if (e.match(/^XE[0-9]{2}[0-9A-Za-z]{30,31}$/)) {
          for (
            e.substring(2, 4) !==
              (function (e) {
                let t = (e =
                  (e = e.toUpperCase()).substring(4) + e.substring(0, 2) + "00")
                  .split("")
                  .map((e) => s[e])
                  .join("");
                for (; t.length >= d; ) {
                  let e = t.substring(0, d);
                  t = (parseInt(e, 10) % 97) + t.substring(e.length);
                }
                let r = String(98 - (parseInt(t, 10) % 97));
                for (; r.length < 2; ) r = "0" + r;
                return r;
              })(e) && f.throwArgumentError("bad icap checksum", "address", e),
              t = (0, a.Os)(e.substring(4));
            t.length < 40;

          )
            t = "0" + t;
          t = c("0x" + t);
        } else f.throwArgumentError("invalid address", "address", e);
        return t;
      }
      function u(e) {
        let t = null;
        try {
          t = x(e.from);
        } catch (t) {
          f.throwArgumentError("missing from address", "transaction", e);
        }
        let r = (0, n.gr)((0, n.k9)(a.gH.from(e.nonce).toHexString()));
        return x((0, n.Ab)((0, i.S)((0, o.l)([t, r])), 12));
      }
    },
    68711: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(23124);
      function i() {
        (this.pending = null),
          (this.pendingTotal = 0),
          (this.blockSize = this.constructor.blockSize),
          (this.outSize = this.constructor.outSize),
          (this.hmacStrength = this.constructor.hmacStrength),
          (this.padLength = this.constructor.padLength / 8),
          (this.endian = "big"),
          (this._delta8 = this.blockSize / 8),
          (this._delta32 = this.blockSize / 32);
      }
      (t.BlockHash = i),
        (i.prototype.update = function (e, t) {
          if (
            ((e = n.toArray(e, t)),
            this.pending
              ? (this.pending = this.pending.concat(e))
              : (this.pending = e),
            (this.pendingTotal += e.length),
            this.pending.length >= this._delta8)
          ) {
            var r = (e = this.pending).length % this._delta8;
            (this.pending = e.slice(e.length - r, e.length)),
              0 === this.pending.length && (this.pending = null),
              (e = n.join32(e, 0, e.length - r, this.endian));
            for (var a = 0; a < e.length; a += this._delta32)
              this._update(e, a, a + this._delta32);
          }
          return this;
        }),
        (i.prototype.digest = function (e) {
          return (
            this.update(this._pad()), a(null === this.pending), this._digest(e)
          );
        }),
        (i.prototype._pad = function () {
          var e = this.pendingTotal,
            t = this._delta8,
            r = t - ((e + this.padLength) % t),
            n = Array(r + this.padLength);
          n[0] = 128;
          for (var a = 1; a < r; a++) n[a] = 0;
          if (((e <<= 3), "big" === this.endian)) {
            for (var i = 8; i < this.padLength; i++) n[a++] = 0;
            (n[a++] = 0),
              (n[a++] = 0),
              (n[a++] = 0),
              (n[a++] = 0),
              (n[a++] = (e >>> 24) & 255),
              (n[a++] = (e >>> 16) & 255),
              (n[a++] = (e >>> 8) & 255),
              (n[a++] = 255 & e);
          } else
            for (
              i = 8,
                n[a++] = 255 & e,
                n[a++] = (e >>> 8) & 255,
                n[a++] = (e >>> 16) & 255,
                n[a++] = (e >>> 24) & 255,
                n[a++] = 0,
                n[a++] = 0,
                n[a++] = 0,
                n[a++] = 0;
              i < this.padLength;
              i++
            )
              n[a++] = 0;
          return n;
        });
    },
    71379: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(21574);
      function i() {
        if (!(this instanceof i)) return new i();
        a.call(this),
          (this.h = [
            0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31,
            0x68581511, 0x64f98fa7, 0xbefa4fa4,
          ]);
      }
      n.inherits(i, a),
        (e.exports = i),
        (i.blockSize = 512),
        (i.outSize = 224),
        (i.hmacStrength = 192),
        (i.padLength = 64),
        (i.prototype._digest = function (e) {
          return "hex" === e
            ? n.toHex32(this.h.slice(0, 7), "big")
            : n.split32(this.h.slice(0, 7), "big");
        });
    },
    71861: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(23124);
      function i(e, t, r) {
        if (!(this instanceof i)) return new i(e, t, r);
        (this.Hash = e),
          (this.blockSize = e.blockSize / 8),
          (this.outSize = e.outSize / 8),
          (this.inner = null),
          (this.outer = null),
          this._init(n.toArray(t, r));
      }
      (e.exports = i),
        (i.prototype._init = function (e) {
          e.length > this.blockSize && (e = new this.Hash().update(e).digest()),
            a(e.length <= this.blockSize);
          for (var t = e.length; t < this.blockSize; t++) e.push(0);
          for (t = 0; t < e.length; t++) e[t] ^= 54;
          for (t = 0, this.inner = new this.Hash().update(e); t < e.length; t++)
            e[t] ^= 106;
          this.outer = new this.Hash().update(e);
        }),
        (i.prototype.update = function (e, t) {
          return this.inner.update(e, t), this;
        }),
        (i.prototype.digest = function (e) {
          return this.outer.update(this.inner.digest()), this.outer.digest(e);
        });
    },
    80977: (e, t, r) => {
      "use strict";
      r.d(t, { $2: () => E, Kt: () => m, qg: () => C, lK: () => P });
      var n,
        a = r(68652),
        i = r(84784),
        o = r(45849);
      let f = i.gH.from(0);
      var c = r(53099),
        s = r(49435),
        d = r(52598),
        x = r(6861),
        u = r(83928);
      let l = new u.Vy("transactions/5.8.0");
      function h(e) {
        return "0x" === e ? null : (0, a.bv)(e);
      }
      function b(e) {
        return "0x" === e ? f : i.gH.from(e);
      }
      !(function (e) {
        (e[(e.legacy = 0)] = "legacy"),
          (e[(e.eip2930 = 1)] = "eip2930"),
          (e[(e.eip1559 = 2)] = "eip1559");
      })(n || (n = {}));
      let p = [
          { name: "nonce", maxLength: 32, numeric: !0 },
          { name: "gasPrice", maxLength: 32, numeric: !0 },
          { name: "gasLimit", maxLength: 32, numeric: !0 },
          { name: "to", length: 20 },
          { name: "value", maxLength: 32, numeric: !0 },
          { name: "data" },
        ],
        g = {
          chainId: !0,
          data: !0,
          gasLimit: !0,
          gasPrice: !0,
          nonce: !0,
          to: !0,
          type: !0,
          value: !0,
        };
      function m(e) {
        let t = (0, x.uN)(e);
        return (0, a.bv)((0, o.Ab)((0, c.S)((0, o.Ab)(t, 1)), 12));
      }
      function y(e, t) {
        return m((0, x.jL)((0, o.k9)(e), t));
      }
      function v(e, t) {
        let r = (0, o.gr)(i.gH.from(e).toHexString());
        return (
          r.length > 32 &&
            l.throwArgumentError(
              "invalid length for " + t,
              "transaction:" + t,
              e
            ),
          r
        );
      }
      function w(e, t) {
        return {
          address: (0, a.bv)(e),
          storageKeys: (t || []).map(
            (t, r) => (
              32 !== (0, o.cm)(t) &&
                l.throwArgumentError(
                  "invalid access list storageKey",
                  `accessList[${e}:${r}]`,
                  t
                ),
              t.toLowerCase()
            )
          ),
        };
      }
      function E(e) {
        if (Array.isArray(e))
          return e.map((e, t) =>
            Array.isArray(e)
              ? (e.length > 2 &&
                  l.throwArgumentError(
                    "access list expected to be [ address, storageKeys[] ]",
                    `value[${t}]`,
                    e
                  ),
                w(e[0], e[1]))
              : w(e.address, e.storageKeys)
          );
        let t = Object.keys(e).map((t) => {
          let r = e[t].reduce((e, t) => ((e[t] = !0), e), {});
          return w(t, Object.keys(r).sort());
        });
        return t.sort((e, t) => e.address.localeCompare(t.address)), t;
      }
      function S(e) {
        return E(e).map((e) => [e.address, e.storageKeys]);
      }
      function A(e, t) {
        if (null != e.gasPrice) {
          let t = i.gH.from(e.gasPrice),
            r = i.gH.from(e.maxFeePerGas || 0);
          t.eq(r) ||
            l.throwArgumentError(
              "mismatch EIP-1559 gasPrice != maxFeePerGas",
              "tx",
              { gasPrice: t, maxFeePerGas: r }
            );
        }
        let r = [
          v(e.chainId || 0, "chainId"),
          v(e.nonce || 0, "nonce"),
          v(e.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
          v(e.maxFeePerGas || 0, "maxFeePerGas"),
          v(e.gasLimit || 0, "gasLimit"),
          null != e.to ? (0, a.bv)(e.to) : "0x",
          v(e.value || 0, "value"),
          e.data || "0x",
          S(e.accessList || []),
        ];
        if (t) {
          let e = (0, o.Pc)(t);
          r.push(v(e.recoveryParam, "recoveryParam")),
            r.push((0, o.gr)(e.r)),
            r.push((0, o.gr)(e.s));
        }
        return (0, o.qn)(["0x02", d.l(r)]);
      }
      function _(e, t) {
        let r = [
          v(e.chainId || 0, "chainId"),
          v(e.nonce || 0, "nonce"),
          v(e.gasPrice || 0, "gasPrice"),
          v(e.gasLimit || 0, "gasLimit"),
          null != e.to ? (0, a.bv)(e.to) : "0x",
          v(e.value || 0, "value"),
          e.data || "0x",
          S(e.accessList || []),
        ];
        if (t) {
          let e = (0, o.Pc)(t);
          r.push(v(e.recoveryParam, "recoveryParam")),
            r.push((0, o.gr)(e.r)),
            r.push((0, o.gr)(e.s));
        }
        return (0, o.qn)(["0x01", d.l(r)]);
      }
      function P(e, t) {
        if (null == e.type || 0 === e.type) {
          null != e.accessList &&
            l.throwArgumentError(
              "untyped transactions do not support accessList; include type: 1",
              "transaction",
              e
            );
          (0, s.qN)(e, g);
          let r = [];
          p.forEach(function (t) {
            let n = e[t.name] || [],
              a = {};
            t.numeric && (a.hexPad = "left"),
              (n = (0, o.k9)((0, o.c$)(n, a))),
              t.length &&
                n.length !== t.length &&
                n.length > 0 &&
                l.throwArgumentError(
                  "invalid length for " + t.name,
                  "transaction:" + t.name,
                  n
                ),
              t.maxLength &&
                (n = (0, o.gr)(n)).length > t.maxLength &&
                l.throwArgumentError(
                  "invalid length for " + t.name,
                  "transaction:" + t.name,
                  n
                ),
              r.push((0, o.c$)(n));
          });
          let n = 0;
          if (
            (null != e.chainId
              ? "number" != typeof (n = e.chainId) &&
                l.throwArgumentError(
                  "invalid transaction.chainId",
                  "transaction",
                  e
                )
              : t &&
                !(0, o.f)(t) &&
                t.v > 28 &&
                (n = Math.floor((t.v - 35) / 2)),
            0 !== n && (r.push((0, o.c$)(n)), r.push("0x"), r.push("0x")),
            !t)
          )
            return d.l(r);
          let a = (0, o.Pc)(t),
            i = 27 + a.recoveryParam;
          return (
            0 !== n
              ? (r.pop(),
                r.pop(),
                r.pop(),
                (i += 2 * n + 8),
                a.v > 28 &&
                  a.v !== i &&
                  l.throwArgumentError(
                    "transaction.chainId/signature.v mismatch",
                    "signature",
                    t
                  ))
              : a.v !== i &&
                l.throwArgumentError(
                  "transaction.chainId/signature.v mismatch",
                  "signature",
                  t
                ),
            r.push((0, o.c$)(i)),
            r.push((0, o.gr)((0, o.k9)(a.r))),
            r.push((0, o.gr)((0, o.k9)(a.s))),
            d.l(r)
          );
        }
        switch (e.type) {
          case 1:
            return _(e, t);
          case 2:
            return A(e, t);
        }
        return l.throwError(
          `unsupported transaction type: ${e.type}`,
          u.Vy.errors.UNSUPPORTED_OPERATION,
          { operation: "serializeTransaction", transactionType: e.type }
        );
      }
      function R(e, t, r) {
        try {
          let r = b(t[0]).toNumber();
          if (0 !== r && 1 !== r) throw Error("bad recid");
          e.v = r;
        } catch (e) {
          l.throwArgumentError("invalid v for transaction type: 1", "v", t[0]);
        }
        (e.r = (0, o.bj)(t[1], 32)), (e.s = (0, o.bj)(t[2], 32));
        try {
          let t = (0, c.S)(r(e));
          e.from = y(t, { r: e.r, s: e.s, recoveryParam: e.v });
        } catch (e) {}
      }
      function C(e) {
        let t = (0, o.k9)(e);
        if (t[0] > 127)
          return (function (e) {
            let t = d.D(e);
            9 !== t.length &&
              6 !== t.length &&
              l.throwArgumentError(
                "invalid raw transaction",
                "rawTransaction",
                e
              );
            let r = {
              nonce: b(t[0]).toNumber(),
              gasPrice: b(t[1]),
              gasLimit: b(t[2]),
              to: h(t[3]),
              value: b(t[4]),
              data: t[5],
              chainId: 0,
            };
            if (6 === t.length) return r;
            try {
              r.v = i.gH.from(t[6]).toNumber();
            } catch (e) {
              return r;
            }
            if (
              ((r.r = (0, o.bj)(t[7], 32)),
              (r.s = (0, o.bj)(t[8], 32)),
              i.gH.from(r.r).isZero() && i.gH.from(r.s).isZero())
            )
              (r.chainId = r.v), (r.v = 0);
            else {
              (r.chainId = Math.floor((r.v - 35) / 2)),
                r.chainId < 0 && (r.chainId = 0);
              let n = r.v - 27,
                a = t.slice(0, 6);
              0 !== r.chainId &&
                (a.push((0, o.c$)(r.chainId)),
                a.push("0x"),
                a.push("0x"),
                (n -= 2 * r.chainId + 8));
              let i = (0, c.S)(d.l(a));
              try {
                r.from = y(i, {
                  r: (0, o.c$)(r.r),
                  s: (0, o.c$)(r.s),
                  recoveryParam: n,
                });
              } catch (e) {}
              r.hash = (0, c.S)(e);
            }
            return (r.type = null), r;
          })(t);
        switch (t[0]) {
          case 1:
            let r = d.D(t.slice(1));
            8 !== r.length &&
              11 !== r.length &&
              l.throwArgumentError(
                "invalid component count for transaction type: 1",
                "payload",
                (0, o.c$)(t)
              );
            let n = {
              type: 1,
              chainId: b(r[0]).toNumber(),
              nonce: b(r[1]).toNumber(),
              gasPrice: b(r[2]),
              gasLimit: b(r[3]),
              to: h(r[4]),
              value: b(r[5]),
              data: r[6],
              accessList: E(r[7]),
            };
            return (
              8 === r.length || ((n.hash = (0, c.S)(t)), R(n, r.slice(8), _)), n
            );
          case 2:
            let a = d.D(t.slice(1));
            9 !== a.length &&
              12 !== a.length &&
              l.throwArgumentError(
                "invalid component count for transaction type: 2",
                "payload",
                (0, o.c$)(t)
              );
            let f = b(a[2]),
              s = b(a[3]),
              x = {
                type: 2,
                chainId: b(a[0]).toNumber(),
                nonce: b(a[1]).toNumber(),
                maxPriorityFeePerGas: f,
                maxFeePerGas: s,
                gasPrice: null,
                gasLimit: b(a[4]),
                to: h(a[5]),
                value: b(a[6]),
                data: a[7],
                accessList: E(a[8]),
              };
            return (
              9 === a.length || ((x.hash = (0, c.S)(t)), R(x, a.slice(9), A)), x
            );
        }
        return l.throwError(
          `unsupported transaction type: ${t[0]}`,
          u.Vy.errors.UNSUPPORTED_OPERATION,
          { operation: "parseTransaction", transactionType: t[0] }
        );
      }
    },
    83777: (e, t, r) => {
      "use strict";
      r.d(t, { id: () => i });
      var n = r(53099),
        a = r(193);
      function i(e) {
        return (0, n.S)((0, a.YW)(e));
      }
    },
    83928: (e, t, r) => {
      "use strict";
      var n, a;
      r.d(t, { Vy: () => u });
      let i = !1,
        o = !1,
        f = { debug: 1, default: 2, info: 2, warning: 3, error: 4, off: 5 },
        c = f.default,
        s = null,
        d = (function () {
          try {
            let e = [];
            if (
              (["NFD", "NFC", "NFKD", "NFKC"].forEach((t) => {
                try {
                  if ("test" !== "test".normalize(t))
                    throw Error("bad normalize");
                } catch (r) {
                  e.push(t);
                }
              }),
              e.length)
            )
              throw Error("missing " + e.join(", "));
            if (
              String.fromCharCode(233).normalize("NFD") !==
              String.fromCharCode(101, 769)
            )
              throw Error("broken implementation");
          } catch (e) {
            return e.message;
          }
          return null;
        })();
      !(function (e) {
        (e.DEBUG = "DEBUG"),
          (e.INFO = "INFO"),
          (e.WARNING = "WARNING"),
          (e.ERROR = "ERROR"),
          (e.OFF = "OFF");
      })(n || (n = {})),
        (function (e) {
          (e.UNKNOWN_ERROR = "UNKNOWN_ERROR"),
            (e.NOT_IMPLEMENTED = "NOT_IMPLEMENTED"),
            (e.UNSUPPORTED_OPERATION = "UNSUPPORTED_OPERATION"),
            (e.NETWORK_ERROR = "NETWORK_ERROR"),
            (e.SERVER_ERROR = "SERVER_ERROR"),
            (e.TIMEOUT = "TIMEOUT"),
            (e.BUFFER_OVERRUN = "BUFFER_OVERRUN"),
            (e.NUMERIC_FAULT = "NUMERIC_FAULT"),
            (e.MISSING_NEW = "MISSING_NEW"),
            (e.INVALID_ARGUMENT = "INVALID_ARGUMENT"),
            (e.MISSING_ARGUMENT = "MISSING_ARGUMENT"),
            (e.UNEXPECTED_ARGUMENT = "UNEXPECTED_ARGUMENT"),
            (e.CALL_EXCEPTION = "CALL_EXCEPTION"),
            (e.INSUFFICIENT_FUNDS = "INSUFFICIENT_FUNDS"),
            (e.NONCE_EXPIRED = "NONCE_EXPIRED"),
            (e.REPLACEMENT_UNDERPRICED = "REPLACEMENT_UNDERPRICED"),
            (e.UNPREDICTABLE_GAS_LIMIT = "UNPREDICTABLE_GAS_LIMIT"),
            (e.TRANSACTION_REPLACED = "TRANSACTION_REPLACED"),
            (e.ACTION_REJECTED = "ACTION_REJECTED");
        })(a || (a = {}));
      let x = "0123456789abcdef";
      class u {
        constructor(e) {
          Object.defineProperty(this, "version", {
            enumerable: !0,
            value: e,
            writable: !1,
          });
        }
        _log(e, t) {
          let r = e.toLowerCase();
          null == f[r] &&
            this.throwArgumentError("invalid log level name", "logLevel", e),
            c > f[r] || console.log.apply(console, t);
        }
        debug(...e) {
          this._log(u.levels.DEBUG, e);
        }
        info(...e) {
          this._log(u.levels.INFO, e);
        }
        warn(...e) {
          this._log(u.levels.WARNING, e);
        }
        makeError(e, t, r) {
          if (o) return this.makeError("censored error", t, {});
          t || (t = u.errors.UNKNOWN_ERROR), r || (r = {});
          let n = [];
          Object.keys(r).forEach((e) => {
            let t = r[e];
            try {
              if (t instanceof Uint8Array) {
                let r = "";
                for (let e = 0; e < t.length; e++)
                  (r += x[t[e] >> 4]), (r += x[15 & t[e]]);
                n.push(e + "=Uint8Array(0x" + r + ")");
              } else n.push(e + "=" + JSON.stringify(t));
            } catch (t) {
              n.push(e + "=" + JSON.stringify(r[e].toString()));
            }
          }),
            n.push(`code=${t}`),
            n.push(`version=${this.version}`);
          let i = e,
            f = "";
          switch (t) {
            case a.NUMERIC_FAULT: {
              f = "NUMERIC_FAULT";
              let t = e;
              switch (t) {
                case "overflow":
                case "underflow":
                case "division-by-zero":
                  f += "-" + t;
                  break;
                case "negative-power":
                case "negative-width":
                  f += "-unsupported";
                  break;
                case "unbound-bitwise-result":
                  f += "-unbound-result";
              }
              break;
            }
            case a.CALL_EXCEPTION:
            case a.INSUFFICIENT_FUNDS:
            case a.MISSING_NEW:
            case a.NONCE_EXPIRED:
            case a.REPLACEMENT_UNDERPRICED:
            case a.TRANSACTION_REPLACED:
            case a.UNPREDICTABLE_GAS_LIMIT:
              f = t;
          }
          f && (e += " [ See: https://links.ethers.org/v5-errors-" + f + " ]"),
            n.length && (e += " (" + n.join(", ") + ")");
          let c = Error(e);
          return (
            (c.reason = i),
            (c.code = t),
            Object.keys(r).forEach(function (e) {
              c[e] = r[e];
            }),
            c
          );
        }
        throwError(e, t, r) {
          throw this.makeError(e, t, r);
        }
        throwArgumentError(e, t, r) {
          return this.throwError(e, u.errors.INVALID_ARGUMENT, {
            argument: t,
            value: r,
          });
        }
        assert(e, t, r, n) {
          e || this.throwError(t, r, n);
        }
        assertArgument(e, t, r, n) {
          e || this.throwArgumentError(t, r, n);
        }
        checkNormalize(e) {
          null == e && (e = "platform missing String.prototype.normalize"),
            d &&
              this.throwError(
                "platform missing String.prototype.normalize",
                u.errors.UNSUPPORTED_OPERATION,
                { operation: "String.prototype.normalize", form: d }
              );
        }
        checkSafeUint53(e, t) {
          "number" == typeof e &&
            (null == t && (t = "value not safe"),
            (e < 0 || e >= 0x1fffffffffffff) &&
              this.throwError(t, u.errors.NUMERIC_FAULT, {
                operation: "checkSafeInteger",
                fault: "out-of-safe-range",
                value: e,
              }),
            e % 1 &&
              this.throwError(t, u.errors.NUMERIC_FAULT, {
                operation: "checkSafeInteger",
                fault: "non-integer",
                value: e,
              }));
        }
        checkArgumentCount(e, t, r) {
          (r = r ? ": " + r : ""),
            e < t &&
              this.throwError(
                "missing argument" + r,
                u.errors.MISSING_ARGUMENT,
                { count: e, expectedCount: t }
              ),
            e > t &&
              this.throwError(
                "too many arguments" + r,
                u.errors.UNEXPECTED_ARGUMENT,
                { count: e, expectedCount: t }
              );
        }
        checkNew(e, t) {
          (e === Object || null == e) &&
            this.throwError("missing new", u.errors.MISSING_NEW, {
              name: t.name,
            });
        }
        checkAbstract(e, t) {
          e === t
            ? this.throwError(
                "cannot instantiate abstract class " +
                  JSON.stringify(t.name) +
                  " directly; use a sub-class",
                u.errors.UNSUPPORTED_OPERATION,
                { name: e.name, operation: "new" }
              )
            : (e === Object || null == e) &&
              this.throwError("missing new", u.errors.MISSING_NEW, {
                name: t.name,
              });
        }
        static globalLogger() {
          return s || (s = new u("logger/5.8.0")), s;
        }
        static setCensorship(e, t) {
          if (
            (!e &&
              t &&
              this.globalLogger().throwError(
                "cannot permanently disable censorship",
                u.errors.UNSUPPORTED_OPERATION,
                { operation: "setCensorship" }
              ),
            i)
          ) {
            if (!e) return;
            this.globalLogger().throwError(
              "error censorship permanent",
              u.errors.UNSUPPORTED_OPERATION,
              { operation: "setCensorship" }
            );
          }
          (o = !!e), (i = !!t);
        }
        static setLogLevel(e) {
          let t = f[e.toLowerCase()];
          if (null == t)
            return void u.globalLogger().warn("invalid log level - " + e);
          c = t;
        }
        static from(e) {
          return new u(e);
        }
      }
      (u.errors = a), (u.levels = n);
    },
    84784: (e, t, r) => {
      "use strict";
      r.d(t, { Os: () => m, YR: () => x, gH: () => l });
      var n = r(92437),
        a = r.n(n),
        i = r(45849),
        o = r(83928),
        f = r(17746),
        c = a().BN;
      let s = new o.Vy(f.r),
        d = {};
      function x(e) {
        return (
          null != e &&
          (l.isBigNumber(e) ||
            ("number" == typeof e && e % 1 == 0) ||
            ("string" == typeof e && !!e.match(/^-?[0-9]+$/)) ||
            (0, i.Lo)(e) ||
            "bigint" == typeof e ||
            (0, i.aY)(e))
        );
      }
      let u = !1;
      class l {
        constructor(e, t) {
          e !== d &&
            s.throwError(
              "cannot call constructor directly; use BigNumber.from",
              o.Vy.errors.UNSUPPORTED_OPERATION,
              { operation: "new (BigNumber)" }
            ),
            (this._hex = t),
            (this._isBigNumber = !0),
            Object.freeze(this);
        }
        fromTwos(e) {
          return b(p(this).fromTwos(e));
        }
        toTwos(e) {
          return b(p(this).toTwos(e));
        }
        abs() {
          return "-" === this._hex[0] ? l.from(this._hex.substring(1)) : this;
        }
        add(e) {
          return b(p(this).add(p(e)));
        }
        sub(e) {
          return b(p(this).sub(p(e)));
        }
        div(e) {
          return (
            l.from(e).isZero() && g("division-by-zero", "div"),
            b(p(this).div(p(e)))
          );
        }
        mul(e) {
          return b(p(this).mul(p(e)));
        }
        mod(e) {
          let t = p(e);
          return t.isNeg() && g("division-by-zero", "mod"), b(p(this).umod(t));
        }
        pow(e) {
          let t = p(e);
          return t.isNeg() && g("negative-power", "pow"), b(p(this).pow(t));
        }
        and(e) {
          let t = p(e);
          return (
            (this.isNegative() || t.isNeg()) &&
              g("unbound-bitwise-result", "and"),
            b(p(this).and(t))
          );
        }
        or(e) {
          let t = p(e);
          return (
            (this.isNegative() || t.isNeg()) &&
              g("unbound-bitwise-result", "or"),
            b(p(this).or(t))
          );
        }
        xor(e) {
          let t = p(e);
          return (
            (this.isNegative() || t.isNeg()) &&
              g("unbound-bitwise-result", "xor"),
            b(p(this).xor(t))
          );
        }
        mask(e) {
          return (
            (this.isNegative() || e < 0) && g("negative-width", "mask"),
            b(p(this).maskn(e))
          );
        }
        shl(e) {
          return (
            (this.isNegative() || e < 0) && g("negative-width", "shl"),
            b(p(this).shln(e))
          );
        }
        shr(e) {
          return (
            (this.isNegative() || e < 0) && g("negative-width", "shr"),
            b(p(this).shrn(e))
          );
        }
        eq(e) {
          return p(this).eq(p(e));
        }
        lt(e) {
          return p(this).lt(p(e));
        }
        lte(e) {
          return p(this).lte(p(e));
        }
        gt(e) {
          return p(this).gt(p(e));
        }
        gte(e) {
          return p(this).gte(p(e));
        }
        isNegative() {
          return "-" === this._hex[0];
        }
        isZero() {
          return p(this).isZero();
        }
        toNumber() {
          try {
            return p(this).toNumber();
          } catch (e) {
            g("overflow", "toNumber", this.toString());
          }
          return null;
        }
        toBigInt() {
          try {
            return BigInt(this.toString());
          } catch (e) {}
          return s.throwError(
            "this platform does not support BigInt",
            o.Vy.errors.UNSUPPORTED_OPERATION,
            { value: this.toString() }
          );
        }
        toString() {
          return (
            arguments.length > 0 &&
              (10 === arguments[0]
                ? u ||
                  ((u = !0),
                  s.warn(
                    "BigNumber.toString does not accept any parameters; base-10 is assumed"
                  ))
                : 16 === arguments[0]
                ? s.throwError(
                    "BigNumber.toString does not accept any parameters; use bigNumber.toHexString()",
                    o.Vy.errors.UNEXPECTED_ARGUMENT,
                    {}
                  )
                : s.throwError(
                    "BigNumber.toString does not accept parameters",
                    o.Vy.errors.UNEXPECTED_ARGUMENT,
                    {}
                  )),
            p(this).toString(10)
          );
        }
        toHexString() {
          return this._hex;
        }
        toJSON(e) {
          return { type: "BigNumber", hex: this.toHexString() };
        }
        static from(e) {
          if (e instanceof l) return e;
          if ("string" == typeof e)
            return e.match(/^-?0x[0-9a-f]+$/i)
              ? new l(d, h(e))
              : e.match(/^-?[0-9]+$/)
              ? new l(d, h(new c(e)))
              : s.throwArgumentError("invalid BigNumber string", "value", e);
          if ("number" == typeof e)
            return (
              e % 1 && g("underflow", "BigNumber.from", e),
              (e >= 0x1fffffffffffff || e <= -0x1fffffffffffff) &&
                g("overflow", "BigNumber.from", e),
              l.from(String(e))
            );
          if ("bigint" == typeof e) return l.from(e.toString());
          if ((0, i.aY)(e)) return l.from((0, i.c$)(e));
          if (e)
            if (e.toHexString) {
              let t = e.toHexString();
              if ("string" == typeof t) return l.from(t);
            } else {
              let t = e._hex;
              if (
                (null == t && "BigNumber" === e.type && (t = e.hex),
                "string" == typeof t &&
                  ((0, i.Lo)(t) || ("-" === t[0] && (0, i.Lo)(t.substring(1)))))
              )
                return l.from(t);
            }
          return s.throwArgumentError("invalid BigNumber value", "value", e);
        }
        static isBigNumber(e) {
          return !!(e && e._isBigNumber);
        }
      }
      function h(e) {
        if ("string" != typeof e) return h(e.toString(16));
        if ("-" === e[0])
          return ("-" === (e = e.substring(1))[0] &&
            s.throwArgumentError("invalid hex", "value", e),
          "0x00" === (e = h(e)))
            ? e
            : "-" + e;
        if (("0x" !== e.substring(0, 2) && (e = "0x" + e), "0x" === e))
          return "0x00";
        for (
          e.length % 2 && (e = "0x0" + e.substring(2));
          e.length > 4 && "0x00" === e.substring(0, 4);

        )
          e = "0x" + e.substring(4);
        return e;
      }
      function b(e) {
        return l.from(h(e));
      }
      function p(e) {
        let t = l.from(e).toHexString();
        return "-" === t[0]
          ? new c("-" + t.substring(3), 16)
          : new c(t.substring(2), 16);
      }
      function g(e, t, r) {
        let n = { fault: e, operation: t };
        return (
          null != r && (n.value = r),
          s.throwError(e, o.Vy.errors.NUMERIC_FAULT, n)
        );
      }
      function m(e) {
        return new c(e, 36).toString(16);
      }
    },
    85700: (e, t, r) => {
      "use strict";
      r.d(t, { Rj: () => o, Kq: () => f });
      var n = r(84784);
      r(45849);
      var a = r(49435);
      let i = new (r(83928).Vy)("abstract-provider/5.8.0");
      class o extends a.VY {
        static isForkEvent(e) {
          return !!(e && e._isForkEvent);
        }
      }
      class f {
        constructor() {
          i.checkAbstract(new.target, f), (0, a.yY)(this, "_isProvider", !0);
        }
        getFeeData() {
          var e, t, r, i;
          return (
            (e = this),
            (t = void 0),
            (r = void 0),
            (i = function* () {
              let { block: e, gasPrice: t } = yield (0, a.k_)({
                  block: this.getBlock("latest"),
                  gasPrice: this.getGasPrice().catch((e) => null),
                }),
                r = null,
                i = null,
                o = null;
              return (
                e &&
                  e.baseFeePerGas &&
                  ((r = e.baseFeePerGas),
                  (o = n.gH.from("1500000000")),
                  (i = e.baseFeePerGas.mul(2).add(o))),
                {
                  lastBaseFeePerGas: r,
                  maxFeePerGas: i,
                  maxPriorityFeePerGas: o,
                  gasPrice: t,
                }
              );
            }),
            new (r || (r = Promise))(function (n, a) {
              function o(e) {
                try {
                  c(i.next(e));
                } catch (e) {
                  a(e);
                }
              }
              function f(e) {
                try {
                  c(i.throw(e));
                } catch (e) {
                  a(e);
                }
              }
              function c(e) {
                var t;
                e.done
                  ? n(e.value)
                  : ((t = e.value) instanceof r
                      ? t
                      : new r(function (e) {
                          e(t);
                        })
                    ).then(o, f);
              }
              c((i = i.apply(e, t || [])).next());
            })
          );
        }
        addListener(e, t) {
          return this.on(e, t);
        }
        removeListener(e, t) {
          return this.off(e, t);
        }
        static isProvider(e) {
          return !!(e && e._isProvider);
        }
      }
    },
    87105: (e, t, r) => {
      "use strict";
      var n;
      r.d(t, { q: () => n }),
        (function (e) {
          (e.sha256 = "sha256"), (e.sha512 = "sha512");
        })(n || (n = {}));
    },
    90340: (e, t, r) => {
      "use strict";
      (t.sha1 = r(64180)),
        (t.sha224 = r(71379)),
        (t.sha256 = r(21574)),
        (t.sha384 = r(66054)),
        (t.sha512 = r(8839));
    },
    98625: (e, t, r) => {
      "use strict";
      var n = r(42539),
        a = r(68711),
        i = n.rotl32,
        o = n.sum32,
        f = n.sum32_3,
        c = n.sum32_4,
        s = a.BlockHash;
      function d() {
        if (!(this instanceof d)) return new d();
        s.call(this),
          (this.h = [
            0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0,
          ]),
          (this.endian = "little");
      }
      function x(e, t, r, n) {
        return e <= 15
          ? t ^ r ^ n
          : e <= 31
          ? (t & r) | (~t & n)
          : e <= 47
          ? (t | ~r) ^ n
          : e <= 63
          ? (t & n) | (r & ~n)
          : t ^ (r | ~n);
      }
      n.inherits(d, s),
        (t.ripemd160 = d),
        (d.blockSize = 512),
        (d.outSize = 160),
        (d.hmacStrength = 192),
        (d.padLength = 64),
        (d.prototype._update = function (e, t) {
          for (
            var r = this.h[0],
              n = this.h[1],
              a = this.h[2],
              s = this.h[3],
              d = this.h[4],
              p = r,
              g = n,
              m = a,
              y = s,
              v = d,
              w = 0;
            w < 80;
            w++
          ) {
            var E,
              S,
              A = o(
                i(
                  c(
                    r,
                    x(w, n, a, s),
                    e[u[w] + t],
                    (E = w) <= 15
                      ? 0
                      : E <= 31
                      ? 0x5a827999
                      : E <= 47
                      ? 0x6ed9eba1
                      : E <= 63
                      ? 0x8f1bbcdc
                      : 0xa953fd4e
                  ),
                  h[w]
                ),
                d
              );
            (r = d),
              (d = s),
              (s = i(a, 10)),
              (a = n),
              (n = A),
              (A = o(
                i(
                  c(
                    p,
                    x(79 - w, g, m, y),
                    e[l[w] + t],
                    (S = w) <= 15
                      ? 0x50a28be6
                      : S <= 31
                      ? 0x5c4dd124
                      : S <= 47
                      ? 0x6d703ef3
                      : 0x7a6d76e9 * !!(S <= 63)
                  ),
                  b[w]
                ),
                v
              )),
              (p = v),
              (v = y),
              (y = i(m, 10)),
              (m = g),
              (g = A);
          }
          (A = f(this.h[1], a, y)),
            (this.h[1] = f(this.h[2], s, v)),
            (this.h[2] = f(this.h[3], d, p)),
            (this.h[3] = f(this.h[4], r, g)),
            (this.h[4] = f(this.h[0], n, m)),
            (this.h[0] = A);
        }),
        (d.prototype._digest = function (e) {
          return "hex" === e
            ? n.toHex32(this.h, "little")
            : n.split32(this.h, "little");
        });
      var u = [
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10,
          6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7,
          0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5,
          6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
        ],
        l = [
          5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0,
          13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8,
          12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10,
          14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
        ],
        h = [
          11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13,
          11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13,
          15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5,
          6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5,
          6,
        ],
        b = [
          8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7,
          12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14,
          12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9,
          12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
        ];
    },
  },
]);
