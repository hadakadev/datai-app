"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2342],
  {
    49961: (e, t, n) => {
      n.d(t, { T: () => f });
      var a = n(12115),
        i = n(2145),
        s = n(66748),
        r = n(29266),
        u = n(13244),
        o = n(44494),
        p = n(94524);
      let d = [
          {
            inputs: [
              {
                internalType: "contract IERC20",
                name: "_nrx",
                type: "address",
              },
            ],
            stateMutability: "nonpayable",
            type: "constructor",
          },
          {
            anonymous: !1,
            inputs: [
              {
                indexed: !0,
                internalType: "address",
                name: "user",
                type: "address",
              },
              {
                indexed: !1,
                internalType: "uint256",
                name: "reward",
                type: "uint256",
              },
            ],
            name: "Claimed",
            type: "event",
          },
          {
            anonymous: !1,
            inputs: [
              {
                indexed: !0,
                internalType: "address",
                name: "user",
                type: "address",
              },
              {
                indexed: !1,
                internalType: "uint256",
                name: "amount",
                type: "uint256",
              },
            ],
            name: "Staked",
            type: "event",
          },
          {
            anonymous: !1,
            inputs: [
              {
                indexed: !0,
                internalType: "address",
                name: "user",
                type: "address",
              },
              {
                indexed: !1,
                internalType: "uint256",
                name: "amount",
                type: "uint256",
              },
            ],
            name: "Unstaked",
            type: "event",
          },
          {
            inputs: [],
            name: "PRECISION",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "UNSTAKE_DELAY",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "accRewardPerShare",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "claim",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
          },
          {
            inputs: [
              { internalType: "uint256", name: "amount", type: "uint256" },
            ],
            name: "emergencyWithdraw",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
          },
          {
            inputs: [],
            name: "getDynamicAPY",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "lastUpdate",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "nrx",
            outputs: [
              { internalType: "contract IERC20", name: "", type: "address" },
            ],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "owner",
            outputs: [{ internalType: "address", name: "", type: "address" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [
              { internalType: "address", name: "userAddr", type: "address" },
            ],
            name: "pendingReward",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [
              { internalType: "uint256", name: "amount", type: "uint256" },
            ],
            name: "stake",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
          },
          {
            inputs: [{ internalType: "address", name: "", type: "address" }],
            name: "stakes",
            outputs: [
              { internalType: "uint256", name: "amount", type: "uint256" },
              { internalType: "uint256", name: "rewardDebt", type: "uint256" },
              { internalType: "uint256", name: "depositTime", type: "uint256" },
              {
                internalType: "uint256",
                name: "lastClaimTime",
                type: "uint256",
              },
              {
                internalType: "uint256",
                name: "lastUnstakeTime",
                type: "uint256",
              },
            ],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "totalStaked",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [
              { internalType: "address", name: "newOwner", type: "address" },
            ],
            name: "transferOwnership",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
          },
          {
            inputs: [
              { internalType: "uint256", name: "amount", type: "uint256" },
            ],
            name: "unstake",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
          },
          {
            inputs: [],
            name: "updatePool",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
          },
        ],
        l = [
          {
            inputs: [
              { internalType: "address", name: "owner", type: "address" },
            ],
            name: "balanceOf",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [
              { internalType: "address", name: "spender", type: "address" },
              { internalType: "uint256", name: "amount", type: "uint256" },
            ],
            name: "approve",
            outputs: [{ internalType: "bool", name: "", type: "bool" }],
            stateMutability: "nonpayable",
            type: "function",
          },
          {
            inputs: [
              { internalType: "address", name: "owner", type: "address" },
              { internalType: "address", name: "spender", type: "address" },
            ],
            name: "allowance",
            outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "decimals",
            outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
            stateMutability: "view",
            type: "function",
          },
          {
            inputs: [],
            name: "symbol",
            outputs: [{ internalType: "string", name: "", type: "string" }],
            stateMutability: "view",
            type: "function",
          },
        ],
        y = "0x588634Ae334Bb11A4E1A6e6f3b689a11b48D8605",
        c = "0xdE860ac02D0F22363da499577CA7894afD8C98b4";
      var m = n(56671);
      function f() {
        let { address: e, isConnected: t } = (0, i.F)(),
          [n, f] = (0, a.useState)(!1),
          [b, g] = (0, a.useState)(!1),
          [w, T] = (0, a.useState)(!1),
          [v, k] = (0, a.useState)(!1),
          { writeContract: M, data: N, isPending: h, error: R } = (0, s.x)(),
          { isLoading: x, isSuccess: A } = (0, r.g)({ hash: N }),
          { data: S, refetch: C } = (0, u.Q)({
            address: y,
            abi: d,
            functionName: "totalStaked",
          }),
          { data: E, refetch: P } = (0, u.Q)({
            address: y,
            abi: d,
            functionName: "getDynamicAPY",
          }),
          { data: U, refetch: D } = (0, u.Q)({
            address: y,
            abi: d,
            functionName: "stakes",
            args: e ? [e] : void 0,
            query: { enabled: !!e },
          }),
          { data: X, refetch: F } = (0, u.Q)({
            address: y,
            abi: d,
            functionName: "pendingReward",
            args: e ? [e] : void 0,
            query: { enabled: !!e },
          }),
          { data: Q, refetch: _ } = (0, u.Q)({
            address: c,
            abi: l,
            functionName: "balanceOf",
            args: e ? [e] : void 0,
            query: { enabled: !!e && !!c },
          }),
          { data: O, refetch: W } = (0, u.Q)({
            address: c,
            abi: l,
            functionName: "allowance",
            args: e ? [e, y] : void 0,
            query: { enabled: !!e && !!c },
          }),
          { data: q } = (0, u.Q)({ address: y, abi: d, functionName: "nrx" }),
          I = () => {
            if (!U || !U) return !0;
            let e = Number(U[4]);
            return Math.floor(Date.now() / 1e3) >= e + 86400;
          },
          Y = () => {
            if (!U || I() || !U) return "";
            let e = Number(U[4]),
              t = Math.ceil((e + 86400 - Math.floor(Date.now() / 1e3)) / 3600);
            return "".concat(t, "h");
          },
          B = async (t) => {
            if (!e || !c) return void m.o.error("Please connect your wallet");
            f(!0);
            try {
              let e = (0, p.g)(t);
              m.o.loading("Approving DATAI...", { id: "approve" }),
                await M({
                  address: c,
                  abi: l,
                  functionName: "approve",
                  args: [y, e],
                }),
                m.o.loading("Waiting for confirmation...", { id: "approve" });
            } catch (e) {
              console.error("Approval error:", e),
                m.o.error(e.shortMessage || "Failed to approve DATAI", {
                  id: "approve",
                });
            } finally {
              f(!1);
            }
          },
          L = async (t) => {
            if (!e) return void m.o.error("Please connect your wallet");
            g(!0);
            try {
              let e = (0, p.g)(t);
              m.o.loading("Staking DATAI...", { id: "stake" }),
                await M({
                  address: y,
                  abi: d,
                  functionName: "stake",
                  args: [e],
                }),
                m.o.loading("Waiting for confirmation...", { id: "stake" });
            } catch (e) {
              console.error("Stake error:", e),
                m.o.error(e.shortMessage || "Failed to stake DATAI", {
                  id: "stake",
                });
            } finally {
              g(!1);
            }
          },
          K = async (t) => {
            if (!e) return void m.o.error("Please connect your wallet");
            if (!I())
              return void m.o.error(
                "Please wait ".concat(Y(), " before unstaking again")
              );
            T(!0);
            try {
              let e = (0, p.g)(t);
              m.o.loading("Unstaking DATAI...", { id: "unstake" }),
                await M({
                  address: y,
                  abi: d,
                  functionName: "unstake",
                  args: [e],
                }),
                m.o.loading("Waiting for confirmation...", { id: "unstake" });
            } catch (e) {
              console.error("Unstake error:", e),
                m.o.error(e.shortMessage || "Failed to unstake DATAI", {
                  id: "unstake",
                });
            } finally {
              T(!1);
            }
          },
          j = async () => {
            if (!e) return void m.o.error("Please connect your wallet");
            k(!0);
            let t = m.o.loading("Claiming rewards...");
            try {
              await M({ address: y, abi: d, functionName: "claim" }),
                m.o.loading("Waiting for confirmation...", { id: t });
            } catch (e) {
              console.error("Claim error:", e),
                m.o.error(e.shortMessage || "Failed to claim rewards", {
                  id: t,
                }),
                k(!1);
            }
          },
          z = (0, a.useCallback)(() => {
            C(), P(), D(), F(), _(), W();
          }, [C, P, D, F, _, W]);
        return (
          (0, a.useEffect)(() => {
            R && m.o.dismiss();
          }, [R]),
          (0, a.useEffect)(() => {
            A &&
              (setTimeout(z, 2e3),
              m.o.dismiss(),
              n
                ? (m.o.success("DATAI approved successfully!", { duration: 4e3 }),
                  f(!1))
                : b
                ? (m.o.success("DATAI staked successfully!", { duration: 4e3 }),
                  g(!1))
                : w
                ? (m.o.success("DATAI unstaked successfully!", { duration: 4e3 }),
                  T(!1))
                : v &&
                  (m.o.success("Rewards claimed successfully!", {
                    duration: 4e3,
                  }),
                  k(!1)));
          }, [A, n, b, w, v, z]),
          {
            ...{
              totalStaked: void 0 !== S ? (0, o.c)(S) : "0",
              dynamicAPY: void 0 !== E ? (Number(E) / 1e16).toFixed(1) : "0",
              userStaked: U && void 0 !== U[0] ? (0, o.c)(U[0]) : "0",
              pendingRewards: void 0 !== X ? (0, o.c)(X) : "0",
              nrxBalance: void 0 !== Q ? (0, o.c)(Q) : "0",
              canUnstake: I(),
              timeUntilUnstake: Y(),
              hasAllowance: (e) => {
                if (!O) return !1;
                try {
                  let t = (0, p.g)(e);
                  return O >= t;
                } catch (e) {
                  return !1;
                }
              },
            },
            nrxTokenAddress: q || c,
            isApproving: n || h,
            isStaking: b || h,
            isUnstaking: w || h,
            isClaiming: v || h,
            isConfirming: x,
            approveNRX: B,
            stake: L,
            unstake: K,
            claim: j,
            refetchAll: z,
            isConnected: t,
            address: e,
          }
        );
      }
    },
  },
]);
