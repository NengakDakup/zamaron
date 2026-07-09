import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, J as e$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Z as aa, mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import { t as B } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import { O as gt, Z as I$1, _ as W, a as H, b as j, bn as l$1, dn as k, i as C, l as M, mn as r$1, o as I, t as $, u as O, ut as z, v as _, w as z$1, x as k$1, zt as w } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { i as Y, r as H$1, t as D } from "./ConnectWalletView-DdLbYDM1-CkBhLk7G.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as Mail } from "./mail-0f8-YhU4.js";
import { t as Smartphone } from "./smartphone-BaD54loI.js";
import { d as ForwardRef, l as u, o as h, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as ForwardRef$1 } from "./esm-Bql265Uy.js";
import { t as ForwardRef$2 } from "./FingerPrintIcon-BpIhFzOh.js";
import { t as n$2 } from "./Link-DJ5gq9Di-CpdbTwzZ.js";
import { t as n$3 } from "./Chip-D2-wZOHJ-jen2KaJn.js";
import { t as j$1 } from "./ConnectEmailForm-C2Fn17gX-1f3fy3B-.js";
import { t as l$2 } from "./farcaster-DPlSjvF5-NmXDxHb6.js";
import { t as w$1 } from "./ConnectPhoneForm-DOpPLfRT-BIfuTDLJ.js";
import { a as h$1, c as n$4, d as s$1, i as e$2, l as o$1, n as C$1, o as i$1, r as d, s as l$3, t as B$1, u as r$2 } from "./twitch-5IOe4sIQ-WasH5DA6.js";
import { t as c } from "./telegram-B-JqnkqZ-BI5ITaL3.js";
import { t as l$4 } from "./WalletOverflowButton-BBkzIwGN-D9yp28ls.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleUser = createLucideIcon("circle-user", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "10",
		r: "3",
		key: "ilqhr7"
	}],
	["path", {
		d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662",
		key: "154egf"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/CustomLandingScreenView-BHL7UtGl.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var ce = () => {
	let t = le(), i = t?.appearance?.logo, a = `${t?.name} logo`, r = {
		maxHeight: "90px",
		maxWidth: "180px"
	};
	return i ? "string" == typeof i ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("img", {
		src: i,
		alt: a,
		style: r
	}) : "svg" === i.type || "img" === i.type ? /*#__PURE__*/ import_react.cloneElement(i, {
		alt: a,
		style: r
	}) : (console.warn("`config.appearance.logo` must be a string, or an SVG / IMG element. Nothing will be rendered."), null) : null;
}, de = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0;
  flex-grow: 1;
  justify-content: center;
`, pe = ({ name: t, logoUrl: i, size: a = "38px" }) => "string" == typeof i ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("img", {
	src: i,
	alt: `${t ?? "Provider app"} logo`,
	style: {
		width: a,
		height: a,
		maxHeight: "90px",
		maxWidth: "180px",
		borderRadius: "8px"
	}
}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {}), ue = ({ appId: a }) => {
	let [l, o] = (0, import_react.useState)(void 0), { startCrossAppAuthFlow: s } = B(), { authenticated: c } = k(), { data: d } = g(), { client: p } = l$1();
	return (0, import_react.useEffect)((() => {
		(async () => {
			p && o(await p.getCrossAppProviderDetails(a));
		})();
	}), [p]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(j, {
		onClick: () => s({
			appId: a,
			action: c ? "link" : "login",
			disableSignup: d?.login?.disableSignup
		}),
		disabled: !l,
		children: l ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
			$fullSize: !0,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(pe, {
				name: l.name,
				logoUrl: l.icon_url || void 0,
				size: "32px"
			})
		}), l.name] }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(_, {})
	});
}, he = ({ isEditable: a, setIsEditable: l, defaultValue: r }) => {
	let n = (0, import_react.useRef)(null);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, {
		$if: !a,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(j$1, {
			ref: n,
			defaultValue: r
		})
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, {
		$if: a,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
			onClick: () => {
				l(), setTimeout((() => {
					n.current?.focus();
				}), 0);
			},
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Mail, {}) }), "Continue with Email"]
		})
	})] });
}, me = () => {
	let [i, a] = (0, import_react.useState)(!1), { currentScreen: l, navigate: n, setModalData: o, data: s } = g(), { enabled: c, token: d } = jr(), { initLoginWithFarcaster: p } = l$1(), { accountType: u } = H();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(j, {
		onClick: async () => {
			a(!0);
			try {
				c && !d ? (o({ captchaModalData: {
					callback: (e) => p(e, s?.login?.disableSignup),
					userIntentRequired: !0,
					onSuccessNavigateTo: "FarcasterConnectStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				} }), n("CaptchaScreen")) : (await p(d, s?.login?.disableSignup), n("FarcasterConnectStatusScreen"));
			} catch (e) {
				o({ errorModalData: {
					error: e,
					previousScreen: l || "LandingScreen"
				} }), n("ErrorScreen");
			} finally {
				a(!1);
			}
		},
		disabled: !1,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$2, {
				width: 32,
				height: 32
			}),
			" Farcaster",
			i && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(_, {}),
			"farcaster" === u && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ge, {
				color: "gray",
				children: "Recent"
			})
		]
	});
};
var ge = gt(n$3)`
  margin-left: auto;
`;
var fe = ({ ...i }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "25",
	height: "25",
	viewBox: "0 0 25 25",
	fill: "none",
	...i,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("g", {
		clipPath: "url(#clip0_2856_1743)",
		children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M22.1673 8.24075V16.3642C22.1673 17.3256 21.3421 18.105 20.3241 18.105H17.0028M22.1673 8.24075C22.1673 7.27936 21.3421 6.5 20.3241 6.5H11.5302M22.1673 8.24075V8.42852C22.1673 9.03302 21.8352 9.59423 21.2901 9.91105L15.1463 13.4818C14.5539 13.8261 13.8067 13.8261 13.2143 13.4818L10.1621 11.5401",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M3.12913 6.64816C0.508085 12.9507 3.49251 20.1847 9.79504 22.8057L11.5068 23.5176C12.4522 23.9108 13.7783 23.2222 14.1714 22.2768L14.6054 21.2333C14.7687 20.8406 14.6438 20.3871 14.3024 20.1334L11.2872 17.8927C10.9878 17.6702 10.5843 17.6488 10.2632 17.8384L9.11575 18.5156C8.78274 18.7121 8.3597 18.6844 8.07552 18.4221C5.94293 16.4542 4.77629 13.6264 4.90096 10.7273C4.91757 10.3409 5.19796 10.023 5.57269 9.92753L6.86381 9.59869C7.22522 9.50664 7.49627 9.20696 7.55169 8.83815L8.10986 5.12321C8.17306 4.70259 7.94188 4.29293 7.54915 4.1296L6.50564 3.69564C5.56026 3.30248 4.23416 3.99103 3.84101 4.9364L3.12913 6.64816Z",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("defs", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("clipPath", {
		id: "clip0_2856_1743",
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("rect", {
			x: "0.5",
			y: "0.5",
			width: "24",
			height: "24",
			rx: "6",
			fill: "white"
		})
	}) })]
}), ye = ({ chainType: i, withPadding: a }) => {
	let l = "";
	return l = "ethereum-only" === i || "ethereum-and-solana" === i ? "Rainbow, Phantom, or Coinbase Wallet" : "Phantom or Solflare", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, {
		$withPadding: a,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(M, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, { style: {
				color: "var(--privy-color-warn)",
				height: 48,
				width: 48
			} }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h3", { children: "No wallets available" }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Please download an external wallet provider, like ",
				l,
				"."
			] })
		] })
	}, "empty-wallet-state");
}, we = () => {
	let { enabled: i, token: a } = jr(), { navigate: l, setModalData: r, data: n } = g(), o = le(), { initLoginWithPasskey: c } = l$1(), d = () => {
		o.loginConfig.passkeysForSignupEnabled ? l("PasskeySelectSignupOrLogin") : (async () => {
			i && !a ? (r({
				passkeyAuthModalData: { passkeySignupFlow: !1 },
				captchaModalData: {
					callback: (e) => c({
						captchaToken: e,
						withPrivyUi: !0
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "PasskeyStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				}
			}), l("CaptchaScreen")) : (await c({
				withPrivyUi: !0,
				captchaToken: a
			}), r({ passkeyAuthModalData: { passkeySignupFlow: !1 } }), l("PasskeyStatusScreen"));
		})();
	};
	return 0 === (0, import_react.useMemo)((() => {
		let e = n?.login?.loginMethods;
		return e ? e.filter(((e) => "passkey" !== e)).length : Object.entries(o.loginMethods).filter((([e, t]) => t)).filter((([e]) => "passkey" !== e)).length;
	}), [o.loginMethods, n?.login]) ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
		onClick: d,
		children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$2, {}), " Continue with passkey"]
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
		as: "button",
		onClick: d,
		size: "sm",
		variant: "navigation",
		style: {
			width: "100%",
			justifyContent: "center"
		},
		children: "I have a passkey"
	});
}, ve = ({ isEditable: a, setIsEditable: l, defaultValue: r }) => {
	let n = (0, import_react.useRef)(null), { authenticated: s } = k(), { navigate: c, setModalData: d, currentScreen: p, data: u } = g(), { initLoginWithSms: m } = l$1(), { enabled: g$1, token: v } = jr(), { whatsAppEnabled: b } = le();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, {
		$if: !a,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w$1, {
			ref: n,
			onSubmit: async function({ qualifiedPhoneNumber: e }) {
				if (!g$1 || v || s) try {
					await m({
						phoneNumber: e,
						captchaToken: v,
						withPrivyUi: !0,
						disableSignup: u?.login?.disableSignup
					}), c("AwaitingPasswordlessCodeScreen");
				} catch (e) {
					d({ errorModalData: {
						error: e,
						previousScreen: p || "LandingScreen"
					} }), c("ErrorScreen");
				}
				else d({ captchaModalData: {
					callback: (t) => m({
						phoneNumber: e,
						captchaToken: t,
						withPrivyUi: !0,
						disableSignup: u?.login?.disableSignup
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "AwaitingPasswordlessCodeScreen",
					onErrorNavigateTo: "ErrorScreen"
				} }), c("CaptchaScreen");
			},
			defaultValue: r
		})
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, {
		$if: a,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
			onClick: () => {
				l(), setTimeout((() => {
					n.current?.focus();
				}), 0);
			},
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Smartphone, {}) }),
				"Continue with ",
				b ? "WhatsApp" : "SMS"
			]
		})
	})] });
};
var be = {
	apple: {
		logo: i$1,
		displayName: "Apple"
	},
	discord: {
		logo: e$2,
		displayName: "Discord"
	},
	github: {
		logo: l$3,
		displayName: "GitHub"
	},
	google: {
		logo: r$2,
		displayName: "Google"
	},
	linkedin: {
		logo: n$4,
		displayName: "LinkedIn"
	},
	spotify: {
		logo: s$1,
		displayName: "Spotify"
	},
	instagram: {
		logo: h$1,
		displayName: "Instagram"
	},
	twitter: {
		logo: d,
		displayName: "Twitter"
	},
	tiktok: {
		logo: o$1,
		displayName: "TikTok"
	},
	line: {
		logo: C$1,
		displayName: "LINE"
	},
	twitch: {
		logo: B$1,
		displayName: "Twitch"
	}
};
var Ce = ({ provider: i }) => {
	let { enabled: a, token: l } = jr(), { navigate: n, setModalData: o, data: c } = g(), [d, p] = (0, import_react.useState)(!1), u = le(), { initLoginWithOAuth: m } = l$1(), { accountType: g$2 } = H(), b = (0, import_react.useMemo)((() => g$2 && "guest" !== g$2 && "authorization_key" !== g$2 && "cross_app" !== g$2 ? aa(g$2) : null), [g$2]), { displayName: C, logo: k } = (0, import_react.useMemo)((() => {
		if (r$1(i)) {
			let t = u.customOAuthProviders.find(((e) => e.provider === i)), a = t.provider_icon_url, l = t.provider_display_name;
			return {
				displayName: l,
				logo: ({ style: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("img", {
					alt: `${l} logo`,
					src: a,
					style: t
				})
			};
		}
		return be[i];
	}), [i, u.customOAuthProviders]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(j, {
		onClick: () => {
			p(!0), setTimeout((() => {
				p(!1);
			}), 2e3), a && !l ? (o({ captchaModalData: {
				callback: (e) => m(i, e, c?.login?.disableSignup),
				userIntentRequired: !0,
				onSuccessNavigateTo: null,
				onErrorNavigateTo: "ErrorScreen"
			} }), n("CaptchaScreen")) : m(i, void 0, c?.login?.disableSignup);
		},
		disabled: d,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
				$fullSize: !0,
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { style: {
					width: "32px",
					height: "32px"
				} })
			}),
			C,
			b?.loginMethod === i && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ke, {
				color: "gray",
				children: "Recent"
			})
		]
	});
};
var ke = gt(n$3)`
  margin-left: auto;
`;
var Se = () => {
	let { enabled: i, token: a } = jr(), { navigate: l, setModalData: n, data: o } = g(), [s, c$1] = (0, import_react.useState)(!1), { initLoginWithTelegram: d } = l$1(), { accountType: p } = H();
	async function u(e) {
		try {
			await d(e, o?.login?.disableSignup), n({ telegramAuthModalData: { seamlessAuth: !1 } }), l("TelegramAuthScreen");
		} catch (e) {
			console.error(e), c$1(!1);
		}
	}
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(j, {
		onClick: async function() {
			if (c$1(!0), i && !a) return n({ captchaModalData: {
				callback: u,
				userIntentRequired: !0,
				onSuccessNavigateTo: null,
				onErrorNavigateTo: "ErrorScreen"
			} }), void l("CaptchaScreen");
			await u(a);
		},
		disabled: s,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, {
				width: 32,
				height: 32
			}),
			"Telegram",
			"telegram" === p && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Te, {
				color: "gray",
				children: "Recent"
			})
		]
	});
};
var Te = gt(n$3)`
  margin-left: auto;
`;
var Me = ({ onClick: i, text: a, icon: l }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
	onClick: i,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: l }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k$1, { children: a })]
}), xe = ({ connectOnly: a }) => {
	let { closePrivyModal: l } = l$1(), { data: o, setModalData: c, onUserCloseViaDialogOrKeybindRef: p, navigate: u } = g(), g$3 = le(), w = o?.login, S = g$3.appearance.walletList, T = w?.walletChainType ?? g$3.appearance.walletChainType, { accountType: M, walletClientType: x, chainType: L } = H(), W = (0, import_react.useMemo)((() => M && "guest" !== M && "authorization_key" !== M && "cross_app" !== M ? aa(M) : null), [M]), { email: E, sms: I, google: N, twitter: j, discord: D$1, github: R, spotify: V, instagram: _, tiktok: U, line: F, twitch: $, linkedin: z, apple: G, wallet: q, farcaster: B, telegram: K } = (0, import_react.useMemo)((() => w?.loginMethods ? e$1(w.loginMethods, !0) : null), [w]) ?? g$3.loginMethods, { wallets: Q } = H$1({
		enabled: I$1(q ? S : []),
		walletList: S,
		walletChainType: T
	}), X = g$3.customOAuthProviders, Z = g$3.crossAppProviders, { passkey: J } = g$3.loginMethods, Y$1 = [
		E && "email",
		I && "sms",
		N && "google",
		j && "twitter",
		D$1 && "discord",
		R && "github",
		V && "spotify",
		_ && "instagram",
		U && "tiktok",
		F && "line",
		$ && "twitch",
		z && "linkedin",
		G && "apple",
		B && "farcaster",
		K && "telegram",
		...X.map(((e) => e.provider)),
		...Z
	].filter(((e) => !!e)), ee = Y$1.length > 0, te = (0, import_react.useMemo)((() => q && !ee ? "web3-first" : q && g$3?.appearance.loginGroupPriority || "web2-first"), [
		q,
		ee,
		g$3?.appearance.loginGroupPriority
	]), ie = g$3?.appearance.hideDirectWeb2Inputs, [ae, le$1] = (0, import_react.useState)("default"), [re, ne] = (0, import_react.useState)(Ie({
		mostRecentlyUsedAccountType: M,
		smsAvailable: I,
		emailAvailable: E,
		prefilledType: w?.prefill?.type
	}));
	(0, import_react.useEffect)((() => {
		ne(Ie({
			mostRecentlyUsedAccountType: M,
			smsAvailable: I,
			emailAvailable: E,
			prefilledType: w?.prefill?.type
		}));
	}), [
		E,
		I,
		M
	]);
	let de = () => {
		l({ shouldCallAuthOnSuccess: !0 }), setTimeout((() => {
			le$1("default");
		}), 150);
	};
	p.current = de;
	let pe = [];
	x && q ? pe.push(x) : W?.loginMethod && Y$1.includes(W.loginMethod) && pe.push(W.loginMethod);
	let ge = (t) => {
		if ("email" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(he, {
			isEditable: "email" === re,
			setIsEditable: () => {
				ne("email");
			},
			defaultValue: "email" === w?.prefill?.type ? w.prefill.value : void 0
		}, t);
		if ("sms" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ve, {
			isEditable: "sms" === re,
			setIsEditable: () => {
				ne("sms");
			},
			defaultValue: "phone" === w?.prefill?.type ? w.prefill.value : void 0
		}, t);
		if ("apple" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "apple" }, t);
		if ("discord" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "discord" }, t);
		if ("farcaster" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(me, {}, t);
		if ("github" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "github" }, t);
		if ("google" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "google" }, t);
		if ("linkedin" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "linkedin" }, t);
		if ("tiktok" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "tiktok" }, t);
		if ("line" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "line" }, t);
		if ("twitch" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "twitch" }, t);
		if ("spotify" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "spotify" }, t);
		if ("instagram" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "instagram" }, t);
		if ("twitter" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "twitter" }, t);
		if ("telegram" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Se, {}, t);
		if (r$1(t)) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: t }, t);
		if (t.startsWith("privy:")) {
			let i = t.split(":")[1];
			if (!i) throw Error("Invalid cross-app provider format. App ID missing.");
			/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ue, { appId: i }, t);
		}
		let i = Q.findIndex((({ id: e }) => e === D.normalize(t))), l = "solana" === L ? "solana-only" : "ethereum-only";
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Y, {
			recent: !0,
			index: i,
			data: {
				wallets: Q,
				walletChainType: l,
				handleWalletClick(e) {
					c(((t) => ({
						...t,
						externalConnectWallet: {
							walletList: S,
							walletChainType: l,
							preSelectedWalletId: e.id
						}
					}))), u(a ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
				}
			}
		});
	}, fe = Q.filter(((e) => e.id !== D.normalize(x || ""))), be = fe.map(((t, i) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Y, {
		index: i,
		data: {
			walletChainType: T,
			wallets: fe,
			handleWalletClick(e) {
				c(((t) => ({
					...t,
					externalConnectWallet: {
						walletList: S,
						walletChainType: T,
						preSelectedWalletId: e.id
					}
				}))), u(a ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
			}
		}
	}, t.id))), ke = Y$1.filter(((e) => e !== W?.loginMethod)).flatMap(ge), Te = pe.flatMap(ge);
	"web3-first" === te && "default" === ae ? be.unshift(...Te) : "web2-first" === te && ke.unshift(...Te);
	let xe = "web2-overflow" === ae ? () => le$1("default") : void 0, Ne = Y$1.filter(((e) => "email" !== e && "sms" !== e)), je = We({
		priority: te,
		email: E,
		sms: I,
		social: Ne
	}), De = Ee({
		priority: te,
		email: E,
		sms: I,
		social: Ne
	}), Oe = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$4, {
		text: Pe({ priority: te }),
		onClick: () => {
			c({
				...o,
				externalConnectWallet: { walletChainType: w?.walletChainType ?? g$3.appearance.walletChainType }
			}), u(a ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
		}
	}), Re = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Me, {
		text: je,
		icon: De,
		onClick: () => le$1("web2-overflow")
	}), Ve = ie ? 0 : 1, _e = q && be.length > 0, Ue = 0 === ke.length && q && 0 === be.length, Fe = 5 - (_e ? 1 : 0), $e = "default" === ae && g$3?.appearance.logo, ze = "default" === ae && g$3.appearance.loginMessage;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(n$1, {
		title: g$3.appearance.landingHeader,
		icon: $e ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ce, {}) : void 0,
		iconVariant: $e ? "logo" : void 0,
		onClose: de,
		showClose: !0,
		onBack: xe,
		showBack: !!xe,
		helpText: g$3 || J && "default" === ae ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [J && "default" === ae && !g$3.globalDisablePasskeys && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(we, {}), g$3 && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, { app: g$3 })] }) : void 0,
		watermark: !0,
		children: [ze && ("string" == typeof g$3.appearance.loginMessage ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ae, { children: g$3.appearance.loginMessage }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Le, { children: g$3.appearance.loginMessage })), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
			$colorScheme: g$3.appearance.palette.colorScheme,
			children: "default" === ae && "web2-first" === te ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				ke.length > Fe ? ke.slice(0, Fe - 1) : ke,
				ke.length > Fe && Re,
				_e && Oe,
				Ue && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ye, { chainType: g$3.appearance.walletChainType })
			] }) : "default" === ae && "web3-first" === te ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				q && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [be.length > Fe ? be.slice(0, Fe - 1) : be, be.length > Fe && Oe] }),
				ke.length > Ve && Re,
				ke.length === Ve && ke[0],
				Ue && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ye, { chainType: g$3.appearance.walletChainType })
			] }) : "web2-overflow" === ae ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "web3-first" === te ? ke : ke.slice(3) }) : null
		})]
	});
};
var Ae = gt.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`, Le = gt.div`
  margin-bottom: 24px;
`, We = ({ priority: e, email: t, sms: i, social: a }) => "web2-first" === e ? "Other socials" : t && i && a.length > 0 || t && a.length > 0 ? "Log in with email or socials" : i && a.length > 0 ? "Log in with sms or socials" : t && i ? "Continue with email or sms" : t ? "Continue with email" : i ? "Continue with sms" : "Log in with a social account", Ee = ({ priority: t, email: i, sms: a, social: l }) => "web2-first" === t || l.length > 0 ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CircleUser, {}) : i && a ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(fe, {}) : i ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Mail, {}) : a ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Smartphone, {}) : null, Pe = ({ priority: e }) => "web2-first" === e ? "Continue with a wallet" : "Other wallets";
var Ie = ({ mostRecentlyUsedAccountType: e, smsAvailable: t, emailAvailable: i, prefilledType: a }) => i && ("email" === e && "phone" !== a || "email" === a) || !t || "phone" !== e && "phone" !== a ? "email" : "sms", Ne = ({ connectOnly: l }) => {
	let { closePrivyModal: o, connectors: c } = l$1(), { data: m, setModalData: w$2, onUserCloseViaDialogOrKeybindRef: b, navigate: S } = g(), T$1 = le(), M = T$1.appearance.palette.colorScheme, { accountType: x, walletClientType: L } = H(), W = (0, import_react.useMemo)((() => x && "guest" !== x && "authorization_key" !== x && "cross_app" !== x ? aa(x) : null), [x]), E = T$1.loginMethodsAndOrder?.primary ?? [], D$2 = T$1.loginMethodsAndOrder?.overflow ?? [], O = (0, import_react.useMemo)((() => [...E, ...D$2]), [E, D$2]), R = T$1.loginMethods.passkey, V = m?.login, _ = [];
	L && O.includes(L) ? _.push(L) : x && O.includes(W?.loginMethod) && _.push(W?.loginMethod);
	let [U, F] = (0, import_react.useState)("default"), [$$1, z$2] = (0, import_react.useState)(Ie({
		mostRecentlyUsedAccountType: x,
		smsAvailable: O.includes("sms"),
		emailAvailable: O.includes("email"),
		prefilledType: V?.prefill?.type
	}));
	(0, import_react.useEffect)((() => {
		z$2(Ie({
			mostRecentlyUsedAccountType: x,
			smsAvailable: O.includes("sms"),
			emailAvailable: O.includes("email"),
			prefilledType: V?.prefill?.type
		}));
	}), [O, x]), (0, import_react.useEffect)((() => {
		"phone" === x && z$2("sms");
		let e = O.indexOf("sms"), t = O.indexOf("email");
		e > -1 && e < t && z$2("sms");
	}), [
		x,
		E,
		D$2
	]);
	let H$2 = () => {
		o({ shouldCallAuthOnSuccess: !0 }), setTimeout((() => {
			F("default");
		}), 150);
	};
	b.current = H$2;
	let { listings: G } = z(), q = (t) => {
		if ("email" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(he, {
			isEditable: "email" === $$1,
			setIsEditable: () => {
				z$2("email");
			},
			defaultValue: "email" === V?.prefill?.type ? V.prefill.value : void 0
		}, t);
		if ("sms" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ve, {
			isEditable: "sms" === $$1,
			setIsEditable: () => {
				z$2("sms");
			},
			defaultValue: "phone" === V?.prefill?.type ? V.prefill.value : void 0
		}, t);
		if ("apple" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "apple" }, t);
		if ("discord" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "discord" }, t);
		if ("farcaster" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(me, {}, t);
		if ("github" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "github" }, t);
		if ("google" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "google" }, t);
		if ("linkedin" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "linkedin" }, t);
		if ("spotify" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "spotify" }, t);
		if ("instagram" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "instagram" }, t);
		if ("tiktok" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "tiktok" }, t);
		if ("line" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "line" }, t);
		if ("twitch" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "twitch" }, t);
		if ("twitter" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ce, { provider: "twitter" }, t);
		if ("telegram" === t) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Se, {}, t);
		if (t.startsWith("privy:")) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ue, { appId: t.replace("privy:", "") }, t);
		let i = T$1.appearance.walletChainType, a = new D(i, [t]).getWallets(c, G);
		return a.wallets.map(((t, r) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Y, {
			index: r,
			data: {
				wallets: a.wallets,
				walletChainType: i,
				handleWalletClick(e) {
					w$2(((t) => ({
						...t,
						externalConnectWallet: {
							walletList: O,
							walletChainType: i,
							preSelectedWalletId: e.id
						}
					}))), S(l ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
				}
			}
		}, t.id + r)));
	}, B = _.flatMap(q), K = E.filter(((e) => e !== L && e !== W?.loginMethod)).flatMap(q), Q = D$2.filter(((e) => e !== L && e !== W?.loginMethod)).flatMap(q), [X, Z] = w([
		...B,
		...K,
		...Q
	], je({
		primary: K.length + B.length,
		overflow: Q.length
	}));
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			title: T$1.appearance.landingHeader,
			onClose: H$2,
			backFn: "default" === U ? void 0 : () => {
				F("default");
			}
		}),
		"default" === U && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(De, {}),
		"default" === U && ("string" == typeof T$1.appearance.loginMessage ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z$1, { children: T$1.appearance.loginMessage }) : T$1.appearance.loginMessage),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
			style: { overflow: "hidden" },
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(C, {
				$colorScheme: M,
				children: [
					"default" === U && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [X, Z.length > 0 && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Me, {
						text: "More options",
						icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, {}),
						onClick: () => F("overflow")
					})] }),
					"overflow" === U && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: Z }),
					R && "default" === U && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(we, {})
				]
			})
		}),
		T$1 && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, { app: T$1 }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
};
var je = ({ primary: e, overflow: t }) => e < 5 ? e : 5 === e && 0 === t ? 5 : 4, De = gt(((t) => {
	return le()?.appearance.logo ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(de, {
		...t,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ce, {})
	}) : null;
}))`
  margin-bottom: 16px;
`;
//#endregion
export { xe as n, Ne as t };

//# sourceMappingURL=CustomLandingScreenView-BHL7UtGl-Cse_uOoS.js.map