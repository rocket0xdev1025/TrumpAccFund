(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    1591: (e, t, n) => {
      "use strict";
      n.d(t, {
        B$: () => p,
        B4: () => d,
        DM: () => c,
        VolumeCalculator: () => b,
      });
      var a = n(5155),
        i = n(2115),
        r = n(2870);
      let s = r.tv[Math.floor(r.tv.length / 2)],
        l = ["0%", "-33.3333%", "-66.6667%"],
        o = "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
      function c(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : r.Sf,
          n = e * t.feeRate,
          a = n * t.creatorShare * t.contributionShare,
          i = Math.floor(a / t.averagePerChild);
        return { feesGenerated: n, contributed: a, childrenFunded: i };
      }
      function d(e) {
        let t = Math.round(e);
        return "".concat(t < 0 ? "-" : "").concat(
          Math.abs(t)
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        );
      }
      function x(e) {
        return Number(e.toFixed(1)).toString();
      }
      function p(e) {
        return e >= 1e9
          ? "$".concat(x(e / 1e9), "B")
          : e >= 1e6
          ? "$".concat(x(e / 1e6), "M")
          : "$".concat(d(e));
      }
      function u(e) {
        return "".concat(Number((100 * e).toFixed(2)), "%");
      }
      let m = r.tv.map((e) => "".concat(p(e), " volume"));
      function h(e) {
        let { char: t, index: n, animate: r } = e,
          [s, l] = (0, i.useState)(!r);
        return (
          (0, i.useEffect)(() => {
            if (s) return;
            let e = 0,
              t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => l(!0));
              });
            return () => {
              cancelAnimationFrame(t), cancelAnimationFrame(e);
            };
          }, [s]),
          (0, a.jsx)("span", {
            className: "inline-block",
            style: {
              opacity: +!!s,
              transform: s ? "none" : "translateY(100%)",
              transition: "opacity 0.35s ease-out "
                .concat(
                  40 * n,
                  "ms, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1) "
                )
                .concat(40 * n, "ms"),
            },
            children: t,
          })
        );
      }
      function f(e) {
        let { value: t, label: n } = e,
          [r, s] = (0, i.useState)(!1);
        return (
          (0, i.useEffect)(() => {
            s(!0);
          }, []),
          (0, a.jsxs)("div", {
            role: "group",
            "aria-label": "".concat(n, ": ").concat(t),
            className:
              "motion-fade-in bg-brand-cream flex flex-col gap-4 items-center justify-center p-8 lg:p-12 rounded-[40px] w-full lg:w-[316px] transition-opacity duration-700 opacity-100",
            children: [
              (0, a.jsx)("div", {
                "aria-live": "polite",
                "aria-atomic": "true",
                className:
                  "relative overflow-hidden h-[102px] lg:h-[92px] flex items-center justify-center",
                children: (0, a.jsx)("p", {
                  className:
                    "font-serif text-brand-navy text-[102px] lg:text-[92px] leading-none tracking-[-2.16px] lg:tracking-[-2.76px] whitespace-nowrap tabular-nums flex",
                  children: t
                    .split("")
                    .map((e, n) =>
                      (0, a.jsx)(
                        h,
                        { char: e, index: n, animate: r },
                        "".concat(t, "-").concat(n)
                      )
                    ),
                }),
              }),
              (0, a.jsx)("p", {
                className:
                  "text-[16px] text-brand-body leading-[150%] text-center",
                children: (0, a.jsx)("span", {
                  className: "font-semibold",
                  children: n,
                }),
              }),
            ],
          })
        );
      }
      function b() {
        let [e, t] = (0, i.useState)(s),
          n = (0, i.useRef)([]),
          x = r.tv.indexOf(e),
          h = c(e),
          b = [
            { label: "Fees Contributed", value: p(h.contributed) },
            { label: "Children funded", value: d(h.childrenFunded) },
          ];
        function g(e) {
          var a;
          let i =
            arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          t(r.tv[e]), i && (null == (a = n.current[e]) || a.focus());
        }
        return (0, a.jsx)("section", {
          className: "relative z-10 overflow-x-clip bg-brand-tan",
          children: (0, a.jsx)("div", {
            className:
              "max-w-[1440px] mx-auto px-8 py-[100px] lg:py-[180px] flex flex-col gap-[80px] lg:gap-[120px]",
            children: (0, a.jsxs)("div", {
              className:
                "flex flex-col gap-[40px] lg:gap-[48px] items-center max-w-[1376px] mx-auto w-full",
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "flex flex-col gap-[26px] max-w-[604px] mx-auto items-center text-center",
                  children: [
                    (0, a.jsx)("img", {
                      alt: "Glass piggy bank filled with gold coins",
                      loading: "lazy",
                      width: "100",
                      height: "100",
                      decoding: "async",
                      className: "size-[100px] object-contain",
                      style: { color: "transparent" },
                      src: "/images/piggy-icon.webp",
                    }),
                    (0, a.jsx)("h2", {
                      className:
                        "font-serif text-pretty font-normal text-brand-navy text-[54px] lg:text-[92px] leading-none tracking-[-1.44px] lg:tracking-[-2.76px]",
                      children: "See what volume turns into.",
                    }),
                    (0, a.jsx)("p", {
                      className:
                        "text-[16px] text-pretty text-brand-body leading-[150%]",
                      children:
                        "Move the selector to a trading volume and the cards show the arithmetic behind it: what the fund would contribute to Trump Accounts, and how many children that could fund. None of this has happened yet — it is a worked example, not a forecast.",
                    }),
                  ],
                }),
                (0, a.jsx)("div", {
                  className: "mt-[24px] lg:mt-[40px]",
                  children: (0, a.jsxs)("div", {
                    role: "radiogroup",
                    "aria-label": "Trading volume",
                    className:
                      "relative flex items-center rounded-[100px] bg-brand-cream p-[4px]",
                    children: [
                      r.tv.map((t, i) =>
                        (0, a.jsx)(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": t === e,
                            tabIndex: t === e ? 0 : -1,
                            ref: (e) => {
                              n.current[i] = e;
                            },
                            onClick: () => g(i),
                            onKeyDown: (e) =>
                              (function (e, t) {
                                let n = null;
                                switch (e.key) {
                                  case "ArrowRight":
                                  case "ArrowDown":
                                    n = (t + 1) % r.tv.length;
                                    break;
                                  case "ArrowLeft":
                                  case "ArrowUp":
                                    n = (t - 1 + r.tv.length) % r.tv.length;
                                    break;
                                  case "Home":
                                    n = 0;
                                    break;
                                  case "End":
                                    n = r.tv.length - 1;
                                    break;
                                  case " ":
                                  case "Enter":
                                    n = t;
                                    break;
                                  default:
                                    return;
                                }
                                e.preventDefault(), g(n, !0);
                              })(e, i),
                            className:
                              "relative z-10 flex flex-1 basis-0 min-w-0 cursor-pointer items-center justify-center whitespace-nowrap px-4 py-3 text-[16px] leading-[1.5] text-[#465660] rounded-[100px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue",
                            children: m[i],
                          },
                          t
                        )
                      ),
                      (0, a.jsx)("div", {
                        "aria-hidden": "true",
                        className:
                          "pointer-events-none absolute inset-y-[4px] left-[4px] z-20 overflow-hidden rounded-[100px] bg-brand-blue shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08),0px_4px_2px_rgba(0,0,0,0.06)]",
                        style: {
                          width: "calc(33.3333% - 2.66667px)",
                          transform: "translateX(".concat(100 * x, "%)"),
                          transition: o,
                        },
                        children: (0, a.jsx)("div", {
                          className: "absolute inset-y-0 left-0 flex",
                          style: {
                            width: "300%",
                            transform: "translateX(".concat(l[x], ")"),
                            transition: o,
                          },
                          children: r.tv.map((e, t) =>
                            (0, a.jsx)(
                              "span",
                              {
                                className:
                                  "flex flex-1 basis-0 min-w-0 items-center justify-center whitespace-nowrap px-4 py-3 text-[16px] leading-[1.5] text-[#f9f6f0]",
                                children: m[t],
                              },
                              e
                            )
                          ),
                        }),
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)("div", {
                  className:
                    "flex flex-col lg:flex-row gap-4 items-center w-full lg:w-auto",
                  children: b.map((e) =>
                    (0, a.jsx)(f, { value: e.value, label: e.label }, e.label)
                  ),
                }),
                (0, a.jsxs)("p", {
                  className:
                    "mt-[40px] lg:mt-[72px] text-pretty text-[12px] text-brand-muted text-center max-w-[432px] leading-[130%] tracking-[0.12px]",
                  children: [
                    "These figures are illustrations, not projections or promises. Every trade pays a ",
                    u(r.Sf.feeRate),
                    " pool fee, of which the creator receives",
                    " ",
                    u(r.Sf.creatorShare),
                    " and the launchpad keeps the rest. They assume",
                    " ",
                    u(r.Sf.contributionShare),
                    " of the creator's share is contributed onward, and an average contribution of ",
                    p(r.Sf.averagePerChild),
                    " per child. Actual figures depend on real trading volume and will be published as donations are made.",
                  ],
                }),
              ],
            }),
          }),
        });
      }
    },
    1893: (e, t, n) => {
      "use strict";
      n.d(t, { SubmitLink: () => p });
      var a = n(5155),
        i = n(2115),
        r = n(2870);
      let s = /^[A-Za-z0-9_]{1,15}$/,
        l = "block text-[16px] font-semibold leading-[150%] text-brand-navy",
        o = "mt-1.5 text-[14px] leading-[150%] text-brand-body/70",
        c = "mt-2 text-[14px] leading-[150%] text-brand-error";
      function d(e) {
        return ""
          .concat(
            "w-full rounded-2xl border bg-brand-cream px-5 py-4 text-[16px] leading-[150%] text-brand-navy placeholder:text-brand-body/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue",
            " "
          )
          .concat(e ? "border-brand-error" : "border-brand-navy/15");
      }
      function x() {
        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
          t[n] = arguments[n];
        let a = t.filter(Boolean).join(" ");
        return a.length > 0 ? a : void 0;
      }
      function p() {
        let e = (0, i.useId)(),
          t = "".concat(e, "-link"),
          n = "".concat(e, "-link-hint"),
          p = "".concat(e, "-link-error"),
          u = "".concat(e, "-handle"),
          m = "".concat(e, "-handle-hint"),
          h = "".concat(e, "-handle-error"),
          f = "".concat(e, "-consent"),
          b = "".concat(e, "-consent-error"),
          [g, v] = (0, i.useState)(""),
          [y, j] = (0, i.useState)(""),
          [w, N] = (0, i.useState)(!1),
          [k, C] = (0, i.useState)({}),
          [S, _] = (0, i.useState)({ kind: "idle" }),
          [A, L] = (0, i.useState)(!1);
        async function z(e) {
          e.preventDefault();
          let t = (function () {
            let e = {},
              t = g.trim();
            if (0 === t.length)
              e.link = "Enter the contribution link for your child's account.";
            else {
              let n = null;
              try {
                n = new URL(t);
              } catch (e) {
                n = null;
              }
              n
                ? "https:" !== n.protocol &&
                  (e.link =
                    "Contribution links have to start with https:// — anything else can't be verified.")
                : (e.link =
                    "That isn't a complete link. Paste the whole address, starting with https://");
            }
            let n = y.trim().replace(/^@/, "");
            return (
              n.length > 0 &&
                !s.test(n) &&
                (e.handle =
                  "X handles are 1–15 characters, using only letters, numbers, and underscores."),
              w ||
                (e.consent =
                  "Please confirm you have the right to share this link before submitting."),
              e
            );
          })();
          if ((C(t), Object.keys(t).length > 0))
            return void _({
              kind: "error",
              message:
                "Nothing was sent. Check the highlighted fields above and try again.",
            });
          L(!0);
          try {
            let e = await fetch("/api/submit", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                  contributionUrl: g.trim(),
                  xHandle: y.trim(),
                }),
              }),
              t = await e.json().catch(() => ({}));
            if (!e.ok) {
              var n;
              _({
                kind: "error",
                message:
                  null != (n = t.error)
                    ? n
                    : "Could not save that. Please try again.",
              });
              return;
            }
            _({
              kind: "captured",
              message: "Thank you — the link is on the list. ".concat(
                r.CV.name,
                " reviews every submission and contributes as fees allow, so this is not a guarantee. Any contribution made to it will appear on this page with its confirmation link."
              ),
            }),
              v(""),
              j(""),
              N(!1);
          } catch (e) {
            _({ kind: "error", message: "Network error — please try again." });
          } finally {
            L(!1);
          }
        }
        return (0, a.jsx)("section", {
          id: "submit",
          "aria-labelledby": "submit-link-heading",
          className:
            "relative z-10 w-full bg-brand-tan pt-[80px] pb-[64px] lg:pt-[140px] lg:pb-[88px] scroll-mt-[81px]",
          children: (0, a.jsxs)("div", {
            className: "mx-auto max-w-[1142px] px-6",
            children: [
              (0, a.jsxs)("div", {
                className: "flex flex-col items-center",
                children: [
                  (0, a.jsx)("img", {
                    alt: "",
                    "aria-hidden": "true",
                    loading: "lazy",
                    width: "100",
                    height: "100",
                    decoding: "async",
                    className: "size-[72px] lg:size-[100px] object-contain",
                    style: { color: "transparent" },
                    src: "/images/icons/gold-box.webp",
                  }),
                  (0, a.jsx)("h2", {
                    id: "submit-link-heading",
                    className:
                      "display-heading mt-6 max-w-[900px] text-balance text-center",
                    children: "Submit your child's account.",
                  }),
                  (0, a.jsxs)("p", {
                    className:
                      "mt-4 max-w-[750px] text-pretty text-center text-[18px] max-[389px]:text-[16px] md:text-[20px] font-normal leading-[150%] text-brand-body",
                    children: [
                      "If you have a Trump Account for your child, send us its contribution link. The fund donates to links posted publicly on X and to links submitted here. Submitting does not guarantee a contribution — the fund can only give what ",
                      r.CV.ticker,
                      " fees have actually generated.",
                    ],
                  }),
                ],
              }),
              (0, a.jsxs)("form", {
                noValidate: !0,
                onSubmit: z,
                className:
                  "mx-auto mt-[48px] w-full max-w-[720px] lg:mt-[72px]",
                children: [
                  (0, a.jsxs)("div", {
                    className: "flex flex-col gap-6",
                    children: [
                      (0, a.jsxs)("div", {
                        children: [
                          (0, a.jsx)("label", {
                            htmlFor: t,
                            className: l,
                            children: "Contribution link",
                          }),
                          (0, a.jsx)("p", {
                            id: n,
                            className: o,
                            children:
                              "The full https:// address of your child's contribution page.",
                          }),
                          (0, a.jsx)("input", {
                            id: t,
                            name: "contributionLink",
                            type: "url",
                            inputMode: "url",
                            required: !0,
                            autoComplete: "off",
                            spellCheck: !1,
                            value: g,
                            onChange: (e) => v(e.target.value),
                            placeholder:
                              "https://contribute.trumpaccount.com/name-abc123/confirmation/?gift_id=...",
                            "aria-invalid": !!k.link,
                            "aria-describedby": x(n, k.link && p),
                            className: "mt-3 ".concat(d(!!k.link)),
                          }),
                          k.link
                            ? (0, a.jsx)("p", {
                                id: p,
                                className: c,
                                children: k.link,
                              })
                            : null,
                        ],
                      }),
                      (0, a.jsx)("div", {
                        className: "grid grid-cols-1 gap-6",
                        children: (0, a.jsxs)("div", {
                          children: [
                            (0, a.jsxs)("label", {
                              htmlFor: u,
                              className: l,
                              children: [
                                "Your X handle",
                                " ",
                                (0, a.jsx)("span", {
                                  className: "font-normal text-brand-body/70",
                                  children: "(optional)",
                                }),
                              ],
                            }),
                            (0, a.jsx)("p", {
                              id: m,
                              className: o,
                              children:
                                "So we can reach you if the link needs checking.",
                            }),
                            (0, a.jsx)("input", {
                              id: u,
                              name: "xHandle",
                              type: "text",
                              maxLength: 16,
                              autoComplete: "off",
                              spellCheck: !1,
                              value: y,
                              onChange: (e) => j(e.target.value),
                              placeholder: "@yourhandle",
                              "aria-invalid": !!k.handle,
                              "aria-describedby": x(m, k.handle && h),
                              className: "mt-3 ".concat(d(!!k.handle)),
                            }),
                            k.handle
                              ? (0, a.jsx)("p", {
                                  id: h,
                                  className: c,
                                  children: k.handle,
                                })
                              : null,
                          ],
                        }),
                      }),
                      (0, a.jsxs)("div", {
                        children: [
                          (0, a.jsxs)("div", {
                            className:
                              "flex items-start gap-3 rounded-[20px] border border-brand-navy/15 bg-brand-tan px-5 py-4",
                            children: [
                              (0, a.jsx)("input", {
                                id: f,
                                name: "consent",
                                type: "checkbox",
                                required: !0,
                                checked: w,
                                onChange: (e) => N(e.target.checked),
                                "aria-invalid": !!k.consent,
                                "aria-describedby": x(k.consent && b),
                                className:
                                  "mt-[3px] size-5 shrink-0 cursor-pointer rounded-[6px] border border-brand-navy/15 accent-brand-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue",
                              }),
                              (0, a.jsx)("label", {
                                htmlFor: f,
                                className:
                                  "cursor-pointer text-[16px] leading-[150%] text-brand-body",
                                children:
                                  "I have the right to share this link, and I agree that any contribution made to it can be listed publicly on this site with its confirmation link.",
                              }),
                            ],
                          }),
                          k.consent
                            ? (0, a.jsx)("p", {
                                id: b,
                                className: c,
                                children: k.consent,
                              })
                            : null,
                        ],
                      }),
                    ],
                  }),
                  (0, a.jsx)("div", {
                    className: "mt-8 flex justify-center",
                    children: (0, a.jsx)("button", {
                      type: "submit",
                      disabled: A,
                      className:
                        "inline-flex items-center justify-center h-[52px] px-8 rounded-full cursor-pointer text-lg font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2D3A50] bg-[#2D3A50] hover:bg-brand-navy text-white disabled:cursor-not-allowed disabled:opacity-60",
                      children: A ? "Sending…" : "Submit link",
                    }),
                  }),
                  (0, a.jsx)("div", {
                    "aria-live": "polite",
                    children:
                      "idle" !== S.kind
                        ? (0, a.jsx)("p", {
                            className:
                              "mx-auto mt-5 max-w-[620px] text-pretty text-center text-[16px] leading-[150%] ".concat(
                                "captured" === S.kind
                                  ? "text-brand-navy"
                                  : "text-brand-error"
                              ),
                            children: S.message,
                          })
                        : null,
                  }),
                ],
              }),
              (0, a.jsx)("p", {
                className:
                  "mx-auto mt-6 max-w-[620px] text-pretty text-center text-[14px] leading-[150%] text-brand-body/70",
                children:
                  "Only submit a link you're comfortable being public. Trump Account Fund is an independent project and is not affiliated with, endorsed by, or operated by the U.S. government or the Department of the Treasury.",
              }),
            ],
          }),
        });
      }
    },
    2799: (e, t, n) => {
      Promise.resolve().then(n.bind(n, 3389)),
        Promise.resolve().then(n.bind(n, 3400)),
        Promise.resolve().then(n.bind(n, 7592)),
        Promise.resolve().then(n.bind(n, 7505)),
        Promise.resolve().then(n.bind(n, 6586)),
        Promise.resolve().then(n.bind(n, 1893)),
        Promise.resolve().then(n.bind(n, 1591)),
        Promise.resolve().then(n.bind(n, 6913));
    },
    2870: (e, t, n) => {
      "use strict";
      n.d(t, {
        C1: () => x,
        CV: () => i,
        Rc: () => c,
        Sf: () => s,
        _l: () => r,
        fS: () => o,
        tv: () => l,
        xz: () => d,
      });
      var a = n(5704);
      let i = {
          name: "Trump Account Fund",
          ticker: "$TA",
          chain: "Robinhood Chain",
          contractAddress: "0x9E89C8c314034ae13142C19789D465321410F96f",
          launchpadUrl:
            "https://www.ponsfamily.com/launchpad/0x9E89C8c314034ae13142C19789D465321410F96f",
        },
        r = { xHandle: "@TrumpAccFund", xUrl: "https://x.com/TrumpAccFundRH" },
        s = {
          feeRate: 0.01,
          creatorShare: 0.7,
          contributionShare: 1,
          averagePerChild: 1e3,
        },
        l = [1e6, 1e7, 1e8],
        o = [
          { label: "Claim 1", value: 420 },
          { label: "Claim 2", value: 980 },
          { label: "Claim 3", value: 1640 },
          { label: "Claim 4", value: 2510 },
          { label: "Claim 5", value: 3720 },
          { label: "Claim 6", value: 5180 },
          { label: "Claim 7", value: 6940 },
          { label: "Claim 8", value: 9050 },
          { label: "Claim 9", value: 11600 },
          { label: "Claim 10", value: 14380 },
          { label: "Claim 11", value: 17540 },
          { label: "Claim 12", value: 20910 },
          { label: "Claim 13", value: 24600 },
          { label: "Claim 14", value: 28450 },
          { label: "Claim 15", value: 32700 },
          { label: "Claim 16", value: 37120 },
          { label: "Claim 17", value: 41800 },
          { label: "Claim 18", value: 46240 },
        ],
        c = { X: "Submitted from X", Submitted: "Submitted by a parent" };
      a.env.PREVIEW_DONATIONS;
      let d = [
          {
            id: "sample-1",
            recipient: "Lane C.",
            amount: "$250",
            date: "2026-07-22",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/lanec-de00a5c3/confirmation/?gift_id=66124015-3c7e-4be1-9edf-b3fdf41feb5e",
          },
          {
            id: "sample-2",
            recipient: "Emma W.",
            amount: "$100",
            date: "2026-07-21",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/emmaw-4f81b2a7/confirmation/?gift_id=1d9c7e42-58ab-4c10-9f33-2ea6b0d71c58",
          },
          {
            id: "sample-3",
            recipient: "Noah R.",
            amount: "$500",
            date: "2026-07-19",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/noahr-9c02de15/confirmation/?gift_id=7b3f0a91-6d24-4e88-bc57-40915ad2ef36",
          },
          {
            id: "sample-4",
            recipient: "Ava T.",
            amount: "$1,000",
            date: "2026-07-16",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/avat-2b77c4e9/confirmation/?gift_id=e4a81205-93cf-4d76-8a1e-5c60f2b93d47",
          },
          {
            id: "sample-5",
            recipient: "Mia H.",
            amount: "$75",
            date: "2026-07-14",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/miah-6ad3f018/confirmation/?gift_id=3f92c6b7-21de-4a05-9b48-7c1e05da84f2",
          },
          {
            id: "sample-6",
            recipient: "Owen B.",
            amount: "$150",
            date: "2026-07-11",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/owenb-c518e73d/confirmation/?gift_id=95d0e138-7ab4-42c9-b60f-1e37c98a5b04",
          },
          {
            id: "sample-7",
            recipient: "Sofia M.",
            amount: "$300",
            date: "2026-07-09",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/sofiam-71bc0a94/confirmation/?gift_id=c2810f45-6e93-4b27-a05d-8fd413e79b62",
          },
          {
            id: "sample-8",
            recipient: "Ethan K.",
            amount: "$50",
            date: "2026-07-08",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/ethank-3d69f251/confirmation/?gift_id=48b7d2e0-15ca-4f36-9b7e-1b05e6a2c934",
          },
          {
            id: "sample-9",
            recipient: "Isla P.",
            amount: "$425",
            date: "2026-07-06",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/islap-8e14c07b/confirmation/?gift_id=6ca3b019-4f82-4d55-8e71-30bc9a4f2e18",
          },
          {
            id: "sample-10",
            recipient: "Caleb D.",
            amount: "$200",
            date: "2026-07-03",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/calebd-5f92a10c/confirmation/?gift_id=b70e5c31-92da-4f18-a643-7e0c15b8d94f",
          },
          {
            id: "sample-11",
            recipient: "Nora S.",
            amount: "$1,500",
            date: "2026-07-01",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/noras-04ab7e63/confirmation/?gift_id=2e9418d7-63bc-4a09-b158-9d4f7c30e6a5",
          },
          {
            id: "sample-12",
            recipient: "Jonah F.",
            amount: "$85",
            date: "2026-06-28",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/jonahf-b6d03f47/confirmation/?gift_id=51fc7a26-08e4-4b93-9c07-a2d6ef15803b",
          },
          {
            id: "sample-13",
            recipient: "Ruby A.",
            amount: "$650",
            date: "2026-06-25",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/rubya-2c7e91f0/confirmation/?gift_id=9a04e872-5db3-41f6-8027-c3e19b5d740a",
          },
          {
            id: "sample-14",
            recipient: "Micah L.",
            amount: "$120",
            date: "2026-06-22",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/micahl-7f38b0d5/confirmation/?gift_id=de6a1b74-4c18-4a72-b590-06f28e4a3c71",
          },
          {
            id: "sample-15",
            recipient: "Elena V.",
            amount: "$275",
            date: "2026-06-19",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/elenav-93c5e2a8/confirmation/?gift_id=0b47f8c2-a139-4e26-8c53-71fd9e082b46",
          },
          {
            id: "sample-16",
            recipient: "Silas W.",
            amount: "$95",
            date: "2026-06-16",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/silasw-1e60d4b9/confirmation/?gift_id=7c25a903-8f41-4b6d-90e7-24b8f0c6d153",
          },
          {
            id: "sample-17",
            recipient: "Harper J.",
            amount: "$800",
            date: "2026-06-12",
            source: "X",
            confirmationUrl:
              "https://contribute.trumpaccount.com/harperj-a48f2c07/confirmation/?gift_id=3e91c50b-27ad-4f83-b6c1-5209da7e4f38",
          },
          {
            id: "sample-18",
            recipient: "Levi G.",
            amount: "$60",
            date: "2026-06-09",
            source: "Submitted",
            confirmationUrl:
              "https://contribute.trumpaccount.com/levig-6b0af35e/confirmation/?gift_id=84d1e5f7-9c63-4207-a5f8-1de40b93c72a",
          },
        ],
        x = 6;
    },
    3389: (e, t, n) => {
      "use strict";
      n.d(t, { ContractAddress: () => s });
      var a = n(5155),
        i = n(2115),
        r = n(2870);
      function s() {
        let [e, t] = (0, i.useState)(!1),
          n = r.CV.contractAddress;
        if (!n) return null;
        async function s() {
          try {
            await navigator.clipboard.writeText(n),
              t(!0),
              window.setTimeout(() => t(!1), 1600);
          } catch (e) {}
        }
        let l = "".concat(n.slice(0, 6), "…").concat(n.slice(-4));
        return (0, a.jsxs)("button", {
          type: "button",
          onClick: s,
          title: "Copy ".concat(n),
          "aria-label": "Copy contract address ".concat(n),
          className:
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-navy/15 px-2.5 py-[3px] font-mono text-[11px] text-brand-muted/80 transition-colors hover:border-brand-navy/30 hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1",
          children: [
            (0, a.jsx)("span", {
              className: "font-sans font-semibold",
              children: r.CV.ticker,
            }),
            (0, a.jsx)("span", { className: "hidden sm:inline", children: n }),
            (0, a.jsx)("span", { className: "sm:hidden", children: l }),
            (0, a.jsx)("span", {
              "aria-hidden": "true",
              className: "font-sans font-semibold ".concat(
                e ? "text-brand-success" : "text-brand-muted/50"
              ),
              children: e ? "copied" : "copy",
            }),
          ],
        });
      }
    },
    3400: (e, t, n) => {
      "use strict";
      n.d(t, { FaqSection: () => x });
      var a = n(5155),
        i = n(2115),
        r = n(2870);
      let s = [
          {
            title: "For Supporters",
            panelId: "faq-panel-for-supporters",
            idPrefix: "faq-supporters",
            items: [
              {
                q: "What is ".concat(r.CV.name, "?"),
                a: ""
                  .concat(r.CV.name, " is a token launching on ")
                  .concat(
                    r.CV.chain,
                    ". Trading the token generates fees, and the intent of this project is to periodically claim those fees and donate them into real children's Trump Accounts — the U.S. government program that gives eligible American kids a tax-advantaged investment account. It is an independent project, not a government one."
                  ),
              },
              {
                q: "How do trading fees turn into donations?",
                a: "Every trade carries a 1% pool fee, which the launchpad splits between the token's creator and the platform — the fund receives the creator's 70% share, so roughly 0.7% of trading volume. That share accumulates and is claimed on-chain on a recurring basis, then contributed to children's Trump Accounts through publicly posted contribution links. Each contribution is published here with a link to its confirmation page.",
              },
              {
                q: "What are the risks of buying the token?",
                a: "The token can lose value, including all of its value. Buying it is not a donation, it is not tax-deductible, and it gives you no claim on anything the project donates. No one should buy it expecting a return, a payout, or a higher price later. Nothing on this site is financial advice or an offer of an investment. If you buy, treat the money as money you are willing to lose entirely.",
              },
              {
                q: "Do holders receive anything in return?",
                a: "No. Holding the token does not entitle you to dividends, revenue share, a portion of the fees, redemption rights, or any say in how the project is run. The point of the fees is to fund children's accounts, not to pay holders.",
              },
              {
                q: "What is the contract address?",
                a: ""
                  .concat(
                    r.CV.ticker,
                    " is 0x9E89C8c314034ae13142C19789D465321410F96f on "
                  )
                  .concat(
                    r.CV.chain,
                    ', launched through pons. Verify it before you trade: the contract should read Trump Account Fund (TA), 1,000,000,000 supply, with a 1% pool fee. There is one contract and it is this one — treat any other address, presale, or "official" listing as fake.'
                  ),
              },
              {
                q: "Which chain is it on?",
                a: "".concat(
                  r.CV.chain,
                  ", launched through the pons launchpad. Trading is live, and every trade pays the 1% pool fee the fund draws from."
                ),
              },
            ],
          },
        ],
        l =
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DADADA] transition-transform duration-200";
      function o() {
        return (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "24",
          height: "24",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: "lucide lucide-plus h-4 w-4 text-dark",
          "aria-hidden": "true",
          children: [
            (0, a.jsx)("path", { d: "M5 12h14" }),
            (0, a.jsx)("path", { d: "M12 5v14" }),
          ],
        });
      }
      function c(e) {
        let {
            entry: t,
            triggerId: n,
            contentId: r,
            isOpen: s,
            isLast: c,
            onToggle: d,
          } = e,
          x = (0, i.useRef)(null),
          [p, u] = (0, i.useState)(s),
          m = s ? "open" : "closed",
          h = !s && !p;
        return (
          (0, i.useLayoutEffect)(() => {
            s && u(!0);
          }, [s]),
          (0, i.useLayoutEffect)(() => {
            let e = x.current;
            if (!e || !p) return;
            let t = e.style.animationName;
            e.style.animationName = "none";
            let { height: n } = e.getBoundingClientRect();
            e.style.setProperty(
              "--radix-accordion-content-height",
              "".concat(n, "px")
            ),
              (e.style.animationName = t);
          }, [s, p]),
          (0, a.jsxs)("div", {
            "data-state": m,
            "data-orientation": "vertical",
            className: c
              ? "border-stroke/15 border-b-0"
              : "border-b border-stroke/15",
            children: [
              (0, a.jsx)("h3", {
                "data-orientation": "vertical",
                "data-state": m,
                className: "flex",
                children: (0, a.jsxs)("button", {
                  type: "button",
                  "aria-controls": r,
                  "aria-expanded": s,
                  "data-state": m,
                  "data-orientation": "vertical",
                  id: n,
                  onClick: d,
                  className:
                    "flex flex-1 cursor-pointer items-center justify-between gap-6 py-6 text-left transition-all text-pretty text-[18px] font-medium text-brand-muted tracking-[0.16px] leading-none",
                  children: [
                    t.q,
                    (0, a.jsx)("div", {
                      className: "".concat(
                        l,
                        " [[data-state=open]>&]:rotate-45"
                      ),
                      children: (0, a.jsx)(o, {}),
                    }),
                  ],
                }),
              }),
              (0, a.jsx)("div", {
                ref: x,
                "data-state": m,
                id: r,
                hidden: h,
                role: "region",
                "aria-labelledby": n,
                "data-orientation": "vertical",
                onAnimationEnd: (e) => {
                  e.target === e.currentTarget && (s || u(!1));
                },
                className:
                  "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
                children: (0, a.jsx)("div", {
                  className:
                    "pb-4 pt-0 text-pretty text-[16px] leading-[1.35] text-[#020202]/50 max-w-[440px]",
                  children: t.a,
                }),
              }),
            ],
          })
        );
      }
      function d(e) {
        let { group: t, isOpen: n, onToggle: r } = e,
          [s, d] = (0, i.useState)(null);
        return (0, a.jsxs)("div", {
          className: "bg-brand-cream rounded-[40px] px-6 lg:px-[48px]".concat(
            n ? " pb-[48px]" : ""
          ),
          children: [
            (0, a.jsxs)("button", {
              type: "button",
              "aria-expanded": n,
              "aria-controls": t.panelId,
              onClick: r,
              className:
                "w-full flex items-center justify-between py-6 lg:py-[48px] cursor-pointer rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue".concat(
                  n ? " border-b border-[#020202]/15" : ""
                ),
              children: [
                (0, a.jsx)("h3", {
                  className:
                    "text-left text-brand-navy text-[24px] lg:text-[40px] font-medium leading-none tracking-[-0.6px] lg:tracking-[-1px]",
                  children: t.title,
                }),
                (0, a.jsx)("div", {
                  className: "".concat(l).concat(n ? " rotate-45" : ""),
                  children: (0, a.jsx)(o, {}),
                }),
              ],
            }),
            (0, a.jsx)("section", {
              id: t.panelId,
              "aria-label": t.title,
              className:
                "grid transition-[grid-template-rows] duration-300 ease-in-out ".concat(
                  n ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                ),
              children: (0, a.jsx)("div", {
                className: "overflow-hidden",
                children: (0, a.jsx)("div", {
                  className: "w-full",
                  "data-orientation": "vertical",
                  children: t.items.map((e, n) =>
                    (0, a.jsx)(
                      c,
                      {
                        entry: e,
                        triggerId: "".concat(t.idPrefix, "-").concat(n),
                        contentId: ""
                          .concat(t.idPrefix, "-")
                          .concat(n, "-content"),
                        isOpen: s === n,
                        isLast: n === t.items.length - 1,
                        onToggle: () => d((e) => (e === n ? null : n)),
                      },
                      e.q
                    )
                  ),
                }),
              }),
            }),
          ],
        });
      }
      function x() {
        let [e, t] = (0, i.useState)(s[0].panelId);
        return (0, a.jsx)("section", {
          id: "faqs",
          className:
            "relative z-10 bg-brand-cream pt-[80px] pb-[80px] lg:pt-[100px] lg:pb-[140px] px-6 lg:px-[149px]",
          children: (0, a.jsxs)("div", {
            className: "flex flex-col gap-[72px] max-w-[1142px] mx-auto",
            children: [
              (0, a.jsx)("h2", {
                className: "display-heading",
                children: "Answers",
              }),
              (0, a.jsxs)("div", {
                className: "flex flex-col gap-[10px]",
                children: [
                  s.map((n) =>
                    (0, a.jsx)(
                      d,
                      {
                        group: n,
                        isOpen: e === n.panelId,
                        onToggle: () =>
                          t((e) => (e === n.panelId ? null : n.panelId)),
                      },
                      n.panelId
                    )
                  ),
                  (0, a.jsxs)("p", {
                    className:
                      "mt-6 px-6 text-center text-[16px] leading-[1.5] text-[#333334]/60 lg:px-[48px]",
                    children: [
                      "These answers cover this project only. Questions about the government Trump Accounts program itself — eligibility, opening an account, or managing one — should go to the",
                      " ",
                      (0, a.jsx)("a", {
                        href: "https://trumpaccounts.gov/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "font-medium text-[#212C33] underline underline-offset-2 transition-colors hover:text-[#055AC0]",
                        children:
                          "official U.S. government program at TrumpAccounts.gov",
                      }),
                      " ",
                      "(external site, not operated by us).",
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }
    },
    6586: (e, t, n) => {
      "use strict";
      n.d(t, { SiteNav: () => c });
      var a = n(5155);
      function i(e) {
        let { className: t } = e;
        return (0, a.jsx)("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": "true",
          className: t,
          children: (0, a.jsx)("path", {
            d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
          }),
        });
      }
      var r = n(2870),
        s = n(2115);
      let l = {
          borderBottom: "0.5px solid transparent",
          background: "transparent",
          boxShadow: "rgba(0, 53, 89, 0) 0px 4px 20px 0px",
          backdropFilter: "blur(0px)",
        },
        o = {
          borderBottom: "0.5px solid rgba(1, 23, 63, 0.2)",
          background: "rgba(242, 238, 230, 0.8)",
          boxShadow: "rgba(0, 53, 89, 0.05) 0px 4px 20px 0px",
          backdropFilter: "blur(12px)",
        };
      function c() {
        let [e, t] = (0, s.useState)(!1),
          [n, c] = (0, s.useState)(!1);
        (0, s.useEffect)(() => {
          let e = document.getElementById("hero-cta");
          if (!e) return;
          let n = new IntersectionObserver(
            (e) => {
              let [n] = e;
              n && t(!n.isIntersecting && n.boundingClientRect.bottom <= 81);
            },
            { rootMargin: "-".concat(81, "px 0px 0px 0px"), threshold: 0 }
          );
          return n.observe(e), () => n.disconnect();
        }, []),
          (0, s.useEffect)(() => {
            let e = Math.max(0, window.scrollY),
              t = 0,
              n = () => {
                t = 0;
                let n = Math.max(0, window.scrollY);
                n <= 0 ? c(!1) : n > e ? c(!0) : n < e && c(!1), (e = n);
              },
              a = () => {
                t || (t = window.requestAnimationFrame(n));
              };
            return (
              window.addEventListener("scroll", a, { passive: !0 }),
              () => {
                window.removeEventListener("scroll", a),
                  t && window.cancelAnimationFrame(t);
              }
            );
          }, []);
        let d = e
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0";
        return (0, a.jsx)("nav", {
          className:
            "sticky top-0 z-100 w-full transition-all duration-300 ".concat(
              n ? "-translate-y-full md:translate-y-0" : "translate-y-0"
            ),
          style: e ? o : l,
          children: (0, a.jsxs)("div", {
            className:
              "mx-auto flex h-20 w-full max-w-[1728px] items-center justify-between px-6",
            children: [
              (0, a.jsxs)("a", {
                "aria-hidden": e ? "false" : "true",
                className:
                  "flex items-center gap-2.5 transition-opacity duration-300 ".concat(
                    e ? "opacity-100" : "pointer-events-none opacity-0"
                  ),
                href: "/",
                children: [
                  (0, a.jsx)("img", {
                    alt: "",
                    loading: "eager",
                    width: "32",
                    height: "32",
                    decoding: "async",
                    className: "size-[32px] rounded-[7px] object-contain",
                    style: {
                      color: "transparent",
                      border: "0.233px solid rgba(126, 101, 61, 0.30)",
                    },
                    src: "/images/logo-taf.png",
                  }),
                  (0, a.jsx)("span", {
                    className:
                      "font-serif text-[28px] font-normal leading-none tracking-[-0.84px] text-brand-navy",
                    children: "Trump Account Fund",
                  }),
                ],
              }),
              (0, a.jsxs)("div", {
                className: "ml-auto flex items-center gap-3",
                children: [
                  (0, a.jsxs)("a", {
                    href: "#submit",
                    className:
                      "inline-flex h-[45px] items-center justify-center whitespace-nowrap rounded-full text-[15px] font-semibold tracking-[-0.15px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue bg-brand-blue text-[#f9f7f1] hover:bg-brand-navy px-6 transition-all duration-300 ".concat(
                        d
                      ),
                    "aria-hidden": e ? "false" : "true",
                    tabIndex: e ? void 0 : -1,
                    children: [
                      "Submit",
                      (0, a.jsxs)("span", {
                        className: "hidden min-[368px]:inline",
                        children: ["\xa0", "a link"],
                      }),
                    ],
                  }),
                  (0, a.jsx)("a", {
                    href: r._l.xUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "Trump Account Fund on X (".concat(
                      r._l.xHandle,
                      ")"
                    ),
                    "aria-hidden": e ? "false" : "true",
                    tabIndex: e ? void 0 : -1,
                    className:
                      "inline-flex size-[45px] shrink-0 items-center justify-center rounded-full border border-brand-navy/15 text-brand-navy transition-all duration-300 hover:border-brand-navy/30 hover:bg-brand-navy hover:text-[#f9f7f1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue ".concat(
                        d
                      ),
                    children: (0, a.jsx)(i, { className: "size-[17px]" }),
                  }),
                ],
              }),
            ],
          }),
        });
      }
    },
    6913: (e, t, n) => {
      "use strict";
      n.d(t, { WhereItLands: () => s });
      var a = n(5155),
        i = n(2115),
        r = n(2870);
      function s() {
        let e = (0, i.useRef)(null),
          [t, n] = (0, i.useState)(!1),
          [s, l] = (0, i.useState)(!0),
          o = (0, i.useCallback)(() => {
            let t = e.current;
            t &&
              (n(t.scrollLeft > 0),
              l(t.scrollLeft < t.scrollWidth - t.clientWidth - 1));
          }, []);
        (0, i.useEffect)(() => {
          let t = e.current;
          if (t)
            return (
              o(),
              t.addEventListener("scroll", o, { passive: !0 }),
              window.addEventListener("resize", o),
              () => {
                t.removeEventListener("scroll", o),
                  window.removeEventListener("resize", o);
              }
            );
        }, [o]),
          (0, i.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            let n = requestAnimationFrame(() => {
              let e = t.querySelectorAll('[data-manage-slide="true"]');
              if (e.length < 2 || t.scrollLeft > 0) return;
              let n = e[0],
                a = e[e.length - 1];
              a.offsetLeft + a.offsetWidth - n.offsetLeft > t.clientWidth ||
                (t.scrollLeft = Math.min(
                  e[1].offsetLeft - n.offsetLeft,
                  t.scrollWidth - t.clientWidth
                ));
            });
            return () => cancelAnimationFrame(n);
          }, []);
        let c = (0, i.useCallback)((t) => {
          let n = e.current;
          if (!n) return;
          let a = n.querySelectorAll('[data-manage-slide="true"]'),
            i = n.clientWidth;
          a.length >= 2
            ? (i = a[1].offsetLeft - a[0].offsetLeft)
            : 1 === a.length && (i = a[0].offsetWidth),
            n.scrollBy({ left: t * i, behavior: "smooth" });
        }, []);
        return (0, a.jsx)("section", {
          className:
            "relative z-10 w-full bg-brand-cream py-[80px] lg:py-[140px]",
          children: (0, a.jsxs)("div", {
            className:
              "mx-auto flex max-w-[1232px] flex-col gap-[48px] px-6 lg:gap-[64px]",
            children: [
              (0, a.jsx)("h2", {
                className:
                  "max-w-[560px] text-pretty font-serif text-[40px] sm:text-[54px] lg:text-[80px] font-normal leading-[0.95] tracking-[-1.2px] lg:tracking-[-2.4px] text-brand-navy",
                children: "Where every donation lands.",
              }),
              (0, a.jsx)("div", {
                className: "relative left-1/2 w-screen -translate-x-1/2",
                children: (0, a.jsxs)("div", {
                  ref: e,
                  style: {
                    paddingLeft:
                      "max(1.5rem, calc((100vw - 1232px) / 2 + 1.5rem))",
                    paddingRight:
                      "max(1.5rem, calc((100vw - 1232px) / 2 + 1.5rem))",
                    scrollPaddingLeft:
                      "max(1.5rem, calc((100vw - 1232px) / 2 + 1.5rem))",
                    scrollPaddingRight:
                      "max(1.5rem, calc((100vw - 1232px) / 2 + 1.5rem))",
                  },
                  className:
                    "flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:gap-8 [&::-webkit-scrollbar]:hidden",
                  children: [
                    (0, a.jsx)("div", {
                      "data-manage-slide": "true",
                      className:
                        "w-[calc(min(100vw,1232px)-3rem)] shrink-0 snap-start sm:w-[calc((min(100vw,1232px)-3rem-2rem)/2)]",
                      children: (0, a.jsxs)("div", {
                        className: "flex w-full shrink-0 flex-col gap-6",
                        children: [
                          (0, a.jsx)("div", {
                            className:
                              "flex h-[360px] justify-center overflow-hidden rounded-[40px] sm:h-[457px] items-end bg-[#e5cfa0]",
                            children: (0, a.jsx)("div", {
                              className:
                                "scale-[0.82] sm:scale-100 origin-bottom",
                              children: (0, a.jsx)("div", {
                                className:
                                  "w-[286px] overflow-hidden rounded-t-[40px] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.18)]",
                                children: (0, a.jsx)("img", {
                                  alt: "Trump Accounts app showing a child's balance of $1,524.50, up 2.4% all time",
                                  loading: "lazy",
                                  width: "572",
                                  height: "814",
                                  decoding: "async",
                                  className: "block h-auto w-full",
                                  style: { color: "transparent" },
                                  src: "/images/app-mockups/balance-screen.webp",
                                }),
                              }),
                            }),
                          }),
                          (0, a.jsxs)("p", {
                            className:
                              "max-w-[560px] text-pretty text-[16px] leading-[1.4] text-[#465660]",
                            children: [
                              (0, a.jsx)("span", {
                                className: "font-semibold text-brand-navy",
                                children: "It lands in a real account.",
                              }),
                              " ",
                              "A contribution arrives in a government Trump Account opened in one child's name, where their parent can see the balance and what it has earned.",
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, a.jsx)("div", {
                      "data-manage-slide": "true",
                      className:
                        "w-[calc(min(100vw,1232px)-3rem)] shrink-0 snap-start sm:w-[calc((min(100vw,1232px)-3rem-2rem)/2)]",
                      children: (0, a.jsxs)("div", {
                        className: "flex w-full shrink-0 flex-col gap-6",
                        children: [
                          (0, a.jsx)("div", {
                            className:
                              "flex h-[360px] justify-center overflow-hidden rounded-[40px] sm:h-[457px] items-end bg-brand-navy",
                            children: (0, a.jsx)("div", {
                              className:
                                "scale-[0.82] sm:scale-100 origin-bottom",
                              children: (0, a.jsx)("div", {
                                className:
                                  "w-[286px] overflow-hidden rounded-t-[40px] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.18)]",
                                children: (0, a.jsx)("img", {
                                  alt: "Trump Accounts app showing an estimated value of $25,048 at age 18",
                                  loading: "lazy",
                                  width: "573",
                                  height: "814",
                                  decoding: "async",
                                  className: "block h-auto w-full",
                                  style: { color: "transparent" },
                                  src: "/images/app-mockups/projection-screen.webp",
                                }),
                              }),
                            }),
                          }),
                          (0, a.jsxs)("p", {
                            className:
                              "max-w-[560px] text-pretty text-[16px] leading-[1.4] text-[#465660]",
                            children: [
                              (0, a.jsx)("span", {
                                className: "font-semibold text-brand-navy",
                                children:
                                  "It keeps compounding after we're gone.",
                              }),
                              " ",
                              "The account stays invested for years past the day it was funded. This is what a single contribution can grow into by the time they turn 18.",
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, a.jsx)("div", {
                      "data-manage-slide": "true",
                      className:
                        "w-[calc(min(100vw,1232px)-3rem)] shrink-0 snap-start sm:w-[calc((min(100vw,1232px)-3rem-2rem)/2)]",
                      children: (0, a.jsxs)("div", {
                        className: "flex w-full shrink-0 flex-col gap-6",
                        children: [
                          (0, a.jsx)("div", {
                            className:
                              "flex h-[360px] justify-center overflow-hidden rounded-[40px] sm:h-[457px] items-center bg-[#e5cfa0]",
                            children: (0, a.jsx)("div", {
                              className:
                                "scale-[0.82] sm:scale-100 origin-center",
                              children: (0, a.jsxs)("div", {
                                className:
                                  "flex w-[308px] flex-col items-center justify-center gap-3.5 rounded-[46px] bg-[#f1ede2] px-7 py-6 shadow-[0_5px_35px_0_rgba(0,0,0,0.15)]",
                                children: [
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex w-full items-center gap-3.5",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "flex size-[37px] shrink-0 items-center justify-center",
                                      }),
                                      (0, a.jsx)("span", {
                                        className:
                                          "font-serif text-[33px] leading-none tracking-[-0.12px] text-[#857f6d]",
                                        children: "Amy",
                                      }),
                                    ],
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex w-full items-center gap-3.5",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "flex size-[37px] shrink-0 items-center justify-center",
                                        children: (0, a.jsx)("svg", {
                                          xmlns: "http://www.w3.org/2000/svg",
                                          width: "24",
                                          height: "24",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2.5",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          className:
                                            "lucide lucide-check size-5 text-[#0d1018]",
                                          "aria-hidden": "true",
                                          children: (0, a.jsx)("path", {
                                            d: "M20 6 9 17l-5-5",
                                          }),
                                        }),
                                      }),
                                      (0, a.jsx)("span", {
                                        className:
                                          "font-serif text-[33px] leading-none tracking-[-0.12px] text-[#0d1018]",
                                        children: "Nathaniel",
                                      }),
                                    ],
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex w-full items-center gap-3.5",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "flex size-[37px] shrink-0 items-center justify-center",
                                      }),
                                      (0, a.jsx)("span", {
                                        className:
                                          "font-serif text-[33px] leading-none tracking-[-0.12px] text-[#857f6d]",
                                        children: "John",
                                      }),
                                    ],
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "flex w-full items-center gap-3.5",
                                    children: [
                                      (0, a.jsx)("span", {
                                        className:
                                          "flex size-[37px] shrink-0 items-center justify-center",
                                        children: (0, a.jsxs)("svg", {
                                          xmlns: "http://www.w3.org/2000/svg",
                                          width: "24",
                                          height: "24",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2.5",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          className:
                                            "lucide lucide-plus size-[19px] text-[#857f6d]",
                                          "aria-hidden": "true",
                                          children: [
                                            (0, a.jsx)("path", {
                                              d: "M5 12h14",
                                            }),
                                            (0, a.jsx)("path", {
                                              d: "M12 5v14",
                                            }),
                                          ],
                                        }),
                                      }),
                                      (0, a.jsx)("span", {
                                        className:
                                          "font-serif text-[33px] leading-none tracking-[-0.12px] text-[#857f6d]",
                                        children: "Add child",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          }),
                          (0, a.jsxs)("p", {
                            className:
                              "max-w-[560px] text-pretty text-[16px] leading-[1.4] text-[#465660]",
                            children: [
                              (0, a.jsx)("span", {
                                className: "font-semibold text-brand-navy",
                                children: "Every donation names a child.",
                              }),
                              " ",
                              "Contributions go to one named account at a time, never a shared pool, and each one gets published here with its confirmation link.",
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, a.jsx)("div", {
                      "data-manage-slide": "true",
                      className:
                        "w-[calc(min(100vw,1232px)-3rem)] shrink-0 snap-start sm:w-[calc((min(100vw,1232px)-3rem-2rem)/2)]",
                      children: (0, a.jsxs)("div", {
                        className: "flex w-full shrink-0 flex-col gap-6",
                        children: [
                          (0, a.jsx)("div", {
                            className:
                              "flex h-[360px] justify-center overflow-hidden rounded-[40px] sm:h-[457px] items-center bg-[#f9f4ea] border border-[#c0baad]/50",
                            children: (0, a.jsx)("div", {
                              className:
                                "scale-[0.82] sm:scale-100 origin-center",
                              children: (0, a.jsxs)("div", {
                                "aria-hidden": "true",
                                className: "relative h-[360px] w-[440px]",
                                children: [
                                  (0, a.jsx)("p", {
                                    className:
                                      "absolute left-[12px] top-[8px] bg-gradient-to-l from-[#d8b579] to-[#9f8451] bg-clip-text font-serif text-[166px] leading-none tracking-[-0.16px] text-transparent",
                                    children: "$20",
                                  }),
                                  (0, a.jsx)("img", {
                                    alt: "",
                                    loading: "lazy",
                                    width: "270",
                                    height: "199",
                                    decoding: "async",
                                    className:
                                      "absolute left-[60px] top-[128px] w-[270px]",
                                    style: { color: "transparent" },
                                    src: "/images/footer-piggy.webp",
                                  }),
                                  (0, a.jsxs)("div", {
                                    className:
                                      "absolute right-0 top-[76px] flex w-[210px] flex-col gap-3 rounded-[26px] bg-white px-4 py-4 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.2)]",
                                    children: [
                                      (0, a.jsxs)("div", {
                                        className: "flex flex-col",
                                        children: [
                                          (0, a.jsxs)("div", {
                                            className:
                                              "flex items-center justify-between py-2.5 text-[12px] border-b border-[#f2eee6]",
                                            children: [
                                              (0, a.jsx)("span", {
                                                className: "text-[#0c1216]",
                                                children: "Pay with",
                                              }),
                                              (0, a.jsxs)("span", {
                                                className:
                                                  "flex items-center gap-1 font-medium text-[#0c1216]",
                                                children: [
                                                  (0, a.jsx)("span", {
                                                    className:
                                                      "flex size-[13px] items-center justify-center rounded-[2px] bg-[#117aca]",
                                                    "aria-hidden": "true",
                                                    children: (0, a.jsxs)(
                                                      "svg",
                                                      {
                                                        viewBox:
                                                          "0 0 7.74886 7.74768",
                                                        className: "size-[9px]",
                                                        fill: "#fff",
                                                        xmlns:
                                                          "http://www.w3.org/2000/svg",
                                                        children: [
                                                          (0, a.jsx)("title", {
                                                            children: "Chase",
                                                          }),
                                                          (0, a.jsx)("path", {
                                                            d: "M2.76963 0C2.61851 0 2.49609 0.12245 2.49609 0.27344V2.19122H7.56056L5.25422 0.000176896L2.76963 0Z",
                                                          }),
                                                          (0, a.jsx)("path", {
                                                            d: "M7.74886 2.77229C7.74886 2.62094 7.62732 2.49902 7.47532 2.49902H5.55859V7.56507L7.74798 5.25704L7.74886 2.77229Z",
                                                          }),
                                                          (0, a.jsx)("path", {
                                                            d: "M4.97505 7.74768C5.12583 7.74768 5.24824 7.62506 5.24824 7.47372V5.55664H0.183594L2.49029 7.74733L4.97505 7.74768Z",
                                                          }),
                                                          (0, a.jsx)("path", {
                                                            d: "M0 4.97762C0 5.12879 0.122416 5.25195 0.273894 5.25195H2.19026V0.185547L0.000352618 2.49288L0 4.97762Z",
                                                          }),
                                                        ],
                                                      }
                                                    ),
                                                  }),
                                                  "***1234",
                                                  (0, a.jsx)("span", {
                                                    className:
                                                      "text-[9px] text-[#6b7280]",
                                                    children: "⌄",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, a.jsxs)("div", {
                                            className:
                                              "flex items-center justify-between py-2.5 text-[12px] border-b border-[#f2eee6]",
                                            children: [
                                              (0, a.jsx)("span", {
                                                className: "text-[#0c1216]",
                                                children: "Account",
                                              }),
                                              (0, a.jsxs)("span", {
                                                className:
                                                  "flex items-center gap-1 font-medium text-[#0c1216]",
                                                children: [
                                                  "Amy Doe",
                                                  (0, a.jsx)("span", {
                                                    className:
                                                      "text-[9px] text-[#6b7280]",
                                                    children: "⌄",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, a.jsxs)("div", {
                                            className:
                                              "flex items-center justify-between py-2.5 text-[12px]",
                                            children: [
                                              (0, a.jsx)("span", {
                                                className: "text-[#0c1216]",
                                                children: "Recurring",
                                              }),
                                              (0, a.jsxs)("span", {
                                                className:
                                                  "flex items-center gap-1 font-medium text-[#0c1216]",
                                                children: [
                                                  "Monthly",
                                                  (0, a.jsx)("span", {
                                                    className:
                                                      "text-[9px] text-[#6b7280]",
                                                    children: "⌄",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, a.jsx)("div", {
                                        className:
                                          "mt-1 w-full rounded-full bg-brand-blue py-2.5 text-center text-[12px] font-medium text-[#f1ede2]",
                                        children: "Contribute $20",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          }),
                          (0, a.jsxs)("p", {
                            className:
                              "max-w-[560px] text-pretty text-[16px] leading-[1.4] text-[#465660]",
                            children: [
                              (0, a.jsx)("span", {
                                className: "font-semibold text-brand-navy",
                                children: "The same checkout, every claim.",
                              }),
                              " ",
                              "Each time ",
                              r.CV.name,
                              " claims its trading fees on ",
                              r.CV.chain,
                              ", this is the flow it runs: choose the account, confirm the amount, done.",
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              (0, a.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [
                  (0, a.jsx)("button", {
                    type: "button",
                    disabled: !t,
                    "aria-label": "Previous",
                    onClick: () => c(-1),
                    className:
                      "flex size-[42px] items-center justify-center rounded-full bg-brand-blue text-white transition-colors hover:bg-brand-navy disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue",
                    children: (0, a.jsx)("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      width: "24",
                      height: "24",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      className: "lucide lucide-chevron-left size-[18px]",
                      "aria-hidden": "true",
                      children: (0, a.jsx)("path", { d: "m15 18-6-6 6-6" }),
                    }),
                  }),
                  (0, a.jsx)("button", {
                    type: "button",
                    disabled: !s,
                    "aria-label": "Next",
                    onClick: () => c(1),
                    className:
                      "flex size-[42px] items-center justify-center rounded-full bg-brand-blue text-white transition-colors hover:bg-brand-navy disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue",
                    children: (0, a.jsx)("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      width: "24",
                      height: "24",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      className: "lucide lucide-chevron-right size-[18px]",
                      "aria-hidden": "true",
                      children: (0, a.jsx)("path", { d: "m9 18 6-6-6-6" }),
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }
    },
    7505: (e, t, n) => {
      "use strict";
      n.d(t, { RecentDonations: () => x });
      var a = n(5155),
        i = n(2115),
        r = n(2870);
      let s = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
      function l() {
        return (0, a.jsx)("svg", {
          width: "12",
          height: "12",
          viewBox: "0 0 12 12",
          fill: "none",
          "aria-hidden": "true",
          className: "text-brand-muted/75 group-hover:text-brand-muted",
          children: (0, a.jsx)("path", {
            d: "M1 6H11M11 6L6.5 1.5M11 6L6.5 10.5",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
        });
      }
      function o(e) {
        let { direction: t } = e;
        return (0, a.jsx)("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          children:
            "left" === t
              ? (0, a.jsx)("path", { d: "M15 18l-6-6 6-6" })
              : (0, a.jsx)("path", { d: "M9 18l6-6-6-6" }),
        });
      }
      function c(e) {
        var t;
        let { donation: n } = e;
        return (0, a.jsxs)("a", {
          href: n.confirmationUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          className:
            "group relative flex flex-col overflow-hidden rounded-[32px] bg-brand-tan shadow-[8px_10px_28px_-10px_rgba(33,44,51,0.28)] transition-shadow duration-300 hover:shadow-[12px_16px_36px_-10px_rgba(33,44,51,0.34)]",
          children: [
            (0, a.jsx)("img", {
              src: "/images/icons/green-tree.png",
              alt: "",
              "aria-hidden": "true",
              width: "400",
              height: "400",
              loading: "lazy",
              decoding: "async",
              className:
                "pointer-events-none absolute right-0 top-1/2 z-0 w-[210px] -translate-y-1/2 translate-x-[34%] select-none transition-transform duration-300 group-hover:translate-x-[30%] sm:w-[240px]",
              style: { color: "transparent" },
            }),
            (0, a.jsxs)("div", {
              className:
                "relative z-10 flex flex-1 flex-col justify-between p-6",
              children: [
                (0, a.jsxs)("div", {
                  className: "flex flex-col gap-[18px]",
                  children: [
                    (0, a.jsx)("p", {
                      className:
                        "font-serif text-[54px] leading-none tracking-[-1.62px] tabular-nums text-brand-navy",
                      children: n.amount,
                    }),
                    (0, a.jsx)("h3", {
                      className:
                        "line-clamp-2 text-[24px] font-medium leading-[28px] tracking-[0px] text-[#141414]",
                      children: n.recipient,
                    }),
                    (0, a.jsxs)("p", {
                      className:
                        "flex flex-wrap items-center gap-x-2 gap-y-[6px] text-sm leading-5 tracking-[0.07px] text-[#6b6b6b]",
                      children: [
                        (0, a.jsx)("span", {
                          children: (0, a.jsx)("time", {
                            dateTime: n.date,
                            children: ((t = n.date), s.format(new Date(t))),
                          }),
                        }),
                        (0, a.jsx)("span", {
                          "aria-hidden": "true",
                          className:
                            "inline-block size-[3px] rounded-full bg-[#6b6b6b]/50",
                        }),
                        (0, a.jsx)("span", {
                          className:
                            "rounded-full border border-stroke/15 px-[10px] py-[2px] text-[12px] leading-[18px] tracking-[0.5px] text-brand-muted/75",
                          children: r.Rc[n.source],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "flex items-center gap-[6px] py-3",
                  children: [
                    (0, a.jsx)("span", {
                      className:
                        "text-sm font-medium tracking-[0.5px] text-brand-muted/75 group-hover:text-brand-muted",
                      children: "View confirmation",
                    }),
                    (0, a.jsx)(l, {}),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function d() {
        return (0, a.jsxs)("div", {
          className:
            "flex flex-col items-center gap-3 rounded-[32px] bg-brand-tan p-10 text-center md:p-12",
          children: [
            (0, a.jsx)("p", {
              className:
                "text-balance text-[20px] font-medium leading-[28px] tracking-[0px] text-[#141414]",
              children: "No contributions have been made yet.",
            }),
            (0, a.jsx)("p", {
              className:
                "max-w-[560px] text-pretty text-[16px] leading-[150%] text-brand-body/70",
              children:
                "Once fee claims begin, every contribution the fund makes will be listed here with a link to its confirmation page.",
            }),
          ],
        });
      }
      function x(e) {
        let { donations: t } = e,
          [n, s] = (0, i.useState)(0),
          [l, x] = (0, i.useState)("right"),
          p = t.length,
          u = Math.max(1, Math.ceil(p / r.C1)),
          m = Math.min(n, u - 1),
          h = m * r.C1,
          f = t.slice(h, h + r.C1);
        function b(e) {
          e < 0 || e > u - 1 || e === m || (x(e > m ? "right" : "left"), s(e));
        }
        return (0, a.jsx)("section", {
          "aria-labelledby": "recent-donations-heading",
          className:
            "relative z-10 overflow-hidden bg-brand-cream py-16 md:py-24",
          children: (0, a.jsxs)("div", {
            className: "relative z-10 mx-auto max-w-[1296px] px-4",
            children: [
              (0, a.jsxs)("div", {
                className: "mx-auto mb-6 max-w-[1146px] sm:mb-12",
                children: [
                  (0, a.jsx)("h2", {
                    id: "recent-donations-heading",
                    className: "display-heading",
                    children: "Recent donations",
                  }),
                  (0, a.jsx)("p", {
                    className:
                      "mt-4 max-w-[750px] text-pretty text-[18px] font-normal leading-[150%] text-brand-body max-[389px]:text-[16px] md:text-[20px]",
                    children:
                      "Every contribution the fund makes is listed here with a link to its confirmation page.",
                  }),
                ],
              }),
              0 === p
                ? (0, a.jsx)(d, {})
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(
                        "div",
                        {
                          className:
                            "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 ".concat(
                              "right" === l ? "page-in-right" : "page-in-left"
                            ),
                          children: f.map((e) =>
                            (0, a.jsx)(c, { donation: e }, e.id)
                          ),
                        },
                        m
                      ),
                      u > 1
                        ? (0, a.jsxs)("nav", {
                            "aria-label": "Donation pages",
                            className:
                              "mt-12 flex items-center justify-center gap-3",
                            children: [
                              (0, a.jsx)("button", {
                                type: "button",
                                onClick: () => b(m - 1),
                                disabled: 0 === m,
                                "aria-label": "Previous page of donations",
                                className:
                                  "flex size-[42px] items-center justify-center rounded-full bg-brand-blue text-white transition-colors hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:opacity-30",
                                children: (0, a.jsx)(o, { direction: "left" }),
                              }),
                              (0, a.jsx)("div", {
                                className: "flex items-center gap-2",
                                children: Array.from({ length: u }, (e, t) =>
                                  (0, a.jsx)(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => b(t),
                                      "aria-label": "Page "
                                        .concat(t + 1, " of ")
                                        .concat(u),
                                      "aria-current": t === m ? "true" : void 0,
                                      className:
                                        "h-[10px] rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 ".concat(
                                          t === m
                                            ? "w-[26px] bg-brand-navy"
                                            : "w-[10px] bg-brand-navy/25 hover:bg-brand-navy/40"
                                        ),
                                    },
                                    t
                                  )
                                ),
                              }),
                              (0, a.jsx)("button", {
                                type: "button",
                                onClick: () => b(m + 1),
                                disabled: m === u - 1,
                                "aria-label": "Next page of donations",
                                className:
                                  "flex size-[42px] items-center justify-center rounded-full bg-brand-blue text-white transition-colors hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:opacity-30",
                                children: (0, a.jsx)(o, { direction: "right" }),
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
            ],
          }),
        });
      }
    },
    7592: (e, t, n) => {
      "use strict";
      n.d(t, { PhoneShowcase: () => c });
      var a = n(5155),
        i = n(2115),
        r = n(1591),
        s = n(2870);
      let l = new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        }),
        o = s.tv.map((e) => (0, r.B$)(e));
      function c(e) {
        var t, n;
        let { donations: c, feeHistory: d } = e,
          x = (0, i.useRef)(null),
          [p, u] = (0, i.useState)(1),
          [m, h] = (0, i.useState)(0),
          [f, b] = (0, i.useState)(!1),
          [g, v] = (0, i.useState)(0),
          y = 0 === c.length,
          j = 0 === d.length,
          w = y ? s.xz : c,
          N = j ? s.fS : d,
          k = w.length > 0,
          C = N.length ? Math.max(...N.map((e) => e.value)) : 0,
          S = (0, i.useMemo)(
            () => [
              { screen: "vol", sel: 0, ms: 1500 },
              { screen: "vol", sel: 1, ms: 1500 },
              { screen: "vol", sel: 2, ms: 1900 },
              ...(k ? [{ screen: "don", ms: 3800 }] : []),
              ...(C > 0 ? [{ screen: "chart", ms: 3900 }] : []),
            ],
            [k, C]
          ),
          _ = S[m % S.length],
          A = "vol" === _.screen ? _.sel : s.tv.length - 1,
          L = (0, r.DM)(s.tv[A]),
          z = C > 0 && (f || "chart" === _.screen),
          T = C ? Array.from({ length: 5 }, (e, t) => C - (C / 5) * t) : [0];
        (0, i.useEffect)(() => {
          b(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        }, []),
          (0, i.useEffect)(() => {
            let e = x.current;
            if (!e) return;
            let t = new ResizeObserver(() => u(e.clientWidth / 281));
            return t.observe(e), () => t.disconnect();
          }, []),
          (0, i.useEffect)(() => {
            if (f) return;
            let e = setTimeout(
              () => h((e) => (e + 1) % S.length),
              S[m % S.length].ms
            );
            return () => clearTimeout(e);
          }, [m, f, S]),
          (0, i.useEffect)(() => {
            if (!z) return void v(0);
            if (f) return void v(C);
            let e = 0,
              t = performance.now(),
              n = (a) => {
                let i = Math.min(1, (a - t) / 2400);
                v(C * (1 - Math.pow(1 - i, 3))),
                  i < 1 && (e = requestAnimationFrame(n));
              };
            return (
              (e = requestAnimationFrame(n)), () => cancelAnimationFrame(e)
            );
          }, [z, f, C]);
        let M = (e) =>
            "absolute inset-0 bg-brand-cream transition-opacity duration-500 ".concat(
              e ? "opacity-100" : "opacity-0"
            ),
          E = "vol" === _.screen || (f && 0 === C);
        return (0, a.jsx)("div", {
          ref: x,
          role: "img",
          "aria-label":
            "Preview of the fund in motion: the volume calculator cycling through scenarios, recent donations scrolling past, and total distributed counting up.",
          className: "absolute inset-0 overflow-hidden bg-brand-cream",
          children: (0, a.jsxs)("div", {
            "aria-hidden": "true",
            style: {
              width: 281,
              height: 608,
              transform: "scale(".concat(p, ")"),
              transformOrigin: "top left",
            },
            className: "relative",
            children: [
              (0, a.jsx)("div", {
                className: M(E),
                children: (0, a.jsxs)("div", {
                  className:
                    "flex h-full flex-col items-center px-[18px] pt-[66px] text-center",
                  children: [
                    (0, a.jsx)("img", {
                      src: "/images/piggy-icon.webp",
                      alt: "",
                      className: "size-[42px] object-contain",
                    }),
                    (0, a.jsx)("p", {
                      className:
                        "mt-[10px] max-w-[210px] font-serif text-[22px] leading-[1.05] tracking-[-0.5px] text-brand-navy",
                      children: "See what volume turns into.",
                    }),
                    (0, a.jsxs)("div", {
                      className:
                        "relative mt-[12px] flex w-full rounded-full bg-brand-tan p-[3px]",
                      children: [
                        o.map((e) =>
                          (0, a.jsxs)(
                            "span",
                            {
                              className:
                                "flex-1 py-[7px] text-center text-[10px] text-[#465660]",
                              children: [e, " volume"],
                            },
                            e
                          )
                        ),
                        (0, a.jsx)("div", {
                          className:
                            "absolute bottom-[3px] top-[3px] left-[3px] w-[calc(33.3333%-2px)] overflow-hidden rounded-full bg-brand-blue transition-transform duration-300",
                          style: {
                            transform: "translateX(".concat(100 * A, "%)"),
                          },
                          children: (0, a.jsx)("div", {
                            className:
                              "absolute inset-y-0 left-0 flex w-[300%] transition-transform duration-300",
                            style: {
                              transform: "translateX(".concat(
                                -((100 / 3) * A),
                                "%)"
                              ),
                            },
                            children: o.map((e) =>
                              (0, a.jsxs)(
                                "span",
                                {
                                  className:
                                    "flex flex-1 items-center justify-center text-[10px] text-brand-cream",
                                  children: [e, " volume"],
                                },
                                e
                              )
                            ),
                          }),
                        }),
                      ],
                    }),
                    [
                      {
                        label: "Fees generated",
                        value: (0, r.B$)(L.feesGenerated),
                      },
                      {
                        label: "Contributed to accounts",
                        value: (0, r.B$)(L.contributed),
                      },
                      {
                        label: "Children funded",
                        value: (0, r.B4)(L.childrenFunded),
                      },
                    ].map((e) =>
                      (0, a.jsxs)(
                        "div",
                        {
                          className:
                            "mt-[8px] flex w-full flex-col items-center rounded-[14px] bg-brand-tan py-[12px]",
                          children: [
                            (0, a.jsx)("div", {
                              className:
                                "relative h-[28px] w-full overflow-hidden",
                              children: (0, a.jsx)(
                                "p",
                                {
                                  className:
                                    "phone-roll-in absolute inset-0 flex items-center justify-center font-serif text-[26px] leading-none tracking-[-0.7px] tabular-nums text-brand-navy",
                                  children: e.value,
                                },
                                e.value
                              ),
                            }),
                            (0, a.jsx)("p", {
                              className:
                                "mt-[4px] text-[9.5px] font-semibold text-brand-navy",
                              children: e.label,
                            }),
                          ],
                        },
                        e.label
                      )
                    ),
                    (0, a.jsx)("p", {
                      className: "mt-[10px] text-[7.5px] text-brand-body/50",
                      children: "A worked example, not a forecast.",
                    }),
                  ],
                }),
              }),
              k
                ? (0, a.jsx)("div", {
                    className: M(!f && "don" === _.screen),
                    children: (0, a.jsxs)("div", {
                      className: "flex h-full flex-col px-[16px] pt-[64px]",
                      children: [
                        (0, a.jsx)("p", {
                          className:
                            "font-serif text-[22px] leading-none tracking-[-0.5px] text-brand-navy",
                          children: "Recent donations",
                        }),
                        (0, a.jsx)("p", {
                          className:
                            "mt-[4px] max-w-[220px] text-[9.5px] leading-[1.4] text-brand-body/70",
                          children:
                            "Every contribution published with a link to its confirmation page.",
                        }),
                        y
                          ? (0, a.jsx)("span", {
                              className:
                                "mt-[6px] self-start rounded-full border border-dashed border-brand-navy/30 px-[8px] py-[2px] text-[7.5px] text-brand-body/60",
                              children: "Sample data",
                            })
                          : null,
                        (0, a.jsx)("div", {
                          className: "mt-[10px] flex-1 overflow-hidden",
                          children: (0, a.jsx)("div", {
                            className: "flex flex-col gap-[10px]",
                            style:
                              "don" === _.screen
                                ? {
                                    transform: "translateY(-".concat(
                                      370,
                                      "px)"
                                    ),
                                    transition:
                                      "transform 3000ms cubic-bezier(0.4, 0, 0.2, 1) 400ms",
                                  }
                                : { transform: "none", transition: "none" },
                            children: w
                              .slice(0, 8)
                              .map((e) =>
                                (0, a.jsxs)(
                                  "div",
                                  {
                                    className:
                                      "relative shrink-0 overflow-hidden rounded-[14px] bg-brand-tan p-[12px] pr-[64px] shadow-[3px_4px_12px_-5px_rgba(33,44,51,0.22)]",
                                    children: [
                                      (0, a.jsx)("img", {
                                        src: "/images/icons/green-tree.png",
                                        alt: "",
                                        className:
                                          "pointer-events-none absolute right-[-30px] top-1/2 w-[84px] -translate-y-1/2",
                                      }),
                                      (0, a.jsx)("p", {
                                        className:
                                          "font-serif text-[22px] leading-none tracking-[-0.6px] tabular-nums text-brand-navy",
                                        children: e.amount,
                                      }),
                                      (0, a.jsx)("p", {
                                        className:
                                          "mt-[5px] text-[11px] font-medium text-[#141414]",
                                        children: e.recipient,
                                      }),
                                      (0, a.jsxs)("p", {
                                        className:
                                          "mt-[4px] flex items-center gap-[5px] text-[8px] text-[#6b6b6b]",
                                        children: [
                                          (0, a.jsx)("span", {
                                            children: l.format(
                                              new Date(e.date)
                                            ),
                                          }),
                                          (0, a.jsx)("span", {
                                            className:
                                              "inline-block size-[2px] rounded-full bg-[#6b6b6b]/50",
                                          }),
                                          (0, a.jsx)("span", {
                                            className:
                                              "rounded-full border border-stroke/15 px-[6px] py-[1px] text-[7.5px] text-brand-muted/75",
                                            children: s.Rc[e.source],
                                          }),
                                        ],
                                      }),
                                      (0, a.jsx)("p", {
                                        className:
                                          "mt-[6px] text-[8px] font-medium tracking-[0.3px] text-brand-muted/75",
                                        children: "View confirmation →",
                                      }),
                                    ],
                                  },
                                  e.id
                                )
                              ),
                          }),
                        }),
                      ],
                    }),
                  })
                : null,
              C > 0
                ? (0, a.jsx)("div", {
                    className: M(z),
                    children: (0, a.jsxs)("div", {
                      className:
                        "flex h-full flex-col px-[18px] pt-[66px] text-left",
                      children: [
                        (0, a.jsxs)("p", {
                          className:
                            "font-serif text-[30px] leading-none tracking-[-0.9px] tabular-nums text-brand-navy",
                          children: ["$", (0, r.B4)(g)],
                        }),
                        (0, a.jsx)("p", {
                          className:
                            "mt-[5px] text-[10.5px] font-semibold text-brand-navy",
                          children: "Total distributed",
                        }),
                        (0, a.jsxs)("div", {
                          className: "mt-[14px] flex gap-[6px]",
                          children: [
                            (0, a.jsx)("div", {
                              className:
                                "flex w-[26px] flex-col justify-between py-[1px] text-right text-[7.5px] tabular-nums text-brand-body/60",
                              children: T.map((e) =>
                                (0, a.jsx)(
                                  "span",
                                  {
                                    children:
                                      e >= 1e3
                                        ? "$".concat(Math.round(e / 1e3), "K")
                                        : "$".concat(Math.round(e)),
                                  },
                                  e
                                )
                              ),
                            }),
                            (0, a.jsxs)("div", {
                              className: "relative h-[300px] flex-1",
                              children: [
                                (0, a.jsx)("div", {
                                  className:
                                    "absolute inset-0 flex flex-col justify-between",
                                  children: T.map((e) =>
                                    (0, a.jsx)(
                                      "div",
                                      {
                                        className:
                                          "border-t border-dotted border-brand-navy/15",
                                      },
                                      e
                                    )
                                  ),
                                }),
                                (0, a.jsx)("div", {
                                  className:
                                    "absolute inset-0 flex items-end gap-[2px]",
                                  children: N.map((e, t) => {
                                    let n = t === N.length - 1,
                                      i = Math.max((e.value / C) * 100, 2);
                                    return (0, a.jsx)(
                                      "div",
                                      {
                                        className:
                                          "flex-1 rounded-t-[2px] ".concat(
                                            n
                                              ? "bg-gradient-to-t from-[#5f8258] to-[#a9c69c]"
                                              : "bg-gradient-to-t from-[#93b287] to-[#d3e2c8]"
                                          ),
                                        style: {
                                          height: z ? "".concat(i, "%") : "2%",
                                          transition:
                                            "height 900ms cubic-bezier(0.22, 1, 0.36, 1)",
                                          transitionDelay: z
                                            ? "".concat(45 * t, "ms")
                                            : "0ms",
                                        },
                                      },
                                      e.label
                                    );
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "mt-[5px] flex justify-between pl-[32px] text-[7.5px] text-brand-body/60",
                          children: [
                            (0, a.jsx)("span", {
                              children: null == (t = N[0]) ? void 0 : t.label,
                            }),
                            (0, a.jsx)("span", {
                              children:
                                null == (n = N[N.length - 1])
                                  ? void 0
                                  : n.label,
                            }),
                          ],
                        }),
                        (0, a.jsx)("p", {
                          className:
                            "mt-[12px] text-center text-[7.5px] text-brand-body/50",
                          children: j
                            ? "Sample data — updates as fees are distributed."
                            : "Updates as fees are distributed.",
                        }),
                      ],
                    }),
                  })
                : null,
            ],
          }),
        });
      }
    },
  },
  (e) => {
    e.O(0, [441, 255, 358], () => e((e.s = 2799))), (_N_E = e.O());
  },
]);
