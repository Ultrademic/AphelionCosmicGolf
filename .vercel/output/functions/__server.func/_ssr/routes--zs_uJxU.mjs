import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, n as VolumeX, o as Pause, r as Volume2, s as Minus, t as X } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes--zs_uJxU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[transform,background-color,color,box-shadow,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40 active:not-disabled:scale-[0.96] [&_svg]:pointer-events-none [&_svg]:shrink-0", {
	variants: {
		variant: {
			primary: "bg-accent text-accent-fg shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-fg",
			ghost: "bg-transparent text-fg shadow-[0_0_0_1px_rgba(243,236,224,0.14)] hover:bg-fg/6",
			icon: "bg-surface/80 text-fg shadow-[0_0_0_1px_rgba(243,236,224,0.12)] hover:bg-surface-2"
		},
		size: {
			lg: "h-12 rounded-[12px] px-7 text-sm tracking-wide",
			md: "h-11 rounded-[10px] px-5 text-sm",
			icon: "size-11 rounded-[12px]"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "lg"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		"data-slot": "button",
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
var W = 1200;
var H = 720;
function body(x, y, r, kind, name) {
	return {
		x,
		y,
		r,
		mass: (kind === "star" ? 2.4 : kind === "void" ? 3.1 : kind === "gas" ? .42 : kind === "ice" ? .72 : kind === "rock" ? .08 : 1.15) * r * r,
		kind,
		name
	};
}
var LEVELS = [
	{
		id: 1,
		name: "First Light",
		par: 2,
		width: W,
		height: H,
		tee: {
			x: 150,
			y: 250
		},
		hole: {
			x: 980,
			y: 230,
			r: 30
		},
		hint: "Drag back from the ball, then release. Gravity will droop the shot.",
		bodies: [body(560, 520, 92, "rocky", "Dusk")]
	},
	{
		id: 2,
		name: "The Bend",
		par: 3,
		width: W,
		height: H,
		tee: {
			x: 130,
			y: 360
		},
		hole: {
			x: 1040,
			y: 360,
			r: 28
		},
		hint: "Aim wide. Let the well finish the turn.",
		bodies: [body(600, 360, 110, "rocky", "Keel")]
	},
	{
		id: 3,
		name: "Twin Wake",
		par: 3,
		width: W,
		height: H,
		tee: {
			x: 110,
			y: 200
		},
		hole: {
			x: 1060,
			y: 540,
			r: 28
		},
		bodies: [body(420, 280, 78, "ice", "Pale"), body(760, 470, 86, "rocky", "Umber")]
	},
	{
		id: 4,
		name: "Jovian",
		par: 3,
		width: W,
		height: H,
		tee: {
			x: 90,
			y: 120
		},
		hole: {
			x: 1080,
			y: 600,
			r: 26
		},
		hint: "The giant will steal a straight shot. Skirt the limb.",
		bodies: [body(580, 360, 150, "gas", "Jovian")]
	},
	{
		id: 5,
		name: "The Belt",
		par: 4,
		width: W,
		height: H,
		tee: {
			x: 80,
			y: 360
		},
		hole: {
			x: 1100,
			y: 360,
			r: 26
		},
		bodies: [
			body(320, 220, 22, "rock"),
			body(360, 500, 26, "rock"),
			body(520, 340, 30, "rock"),
			body(560, 180, 20, "rock"),
			body(600, 560, 24, "rock"),
			body(740, 300, 28, "rock"),
			body(780, 470, 22, "rock"),
			body(900, 210, 26, "rock"),
			body(940, 520, 24, "rock"),
			body(640, 360, 70, "ice", "Cinder")
		]
	},
	{
		id: 6,
		name: "Eventide",
		par: 3,
		width: W,
		height: H,
		tee: {
			x: 120,
			y: 560
		},
		hole: {
			x: 1040,
			y: 160,
			r: 28
		},
		hint: "The well swallows. Give it a wide berth.",
		bodies: [body(560, 340, 70, "void", "Eventide"), body(280, 220, 48, "rocky")]
	},
	{
		id: 7,
		name: "Helios",
		par: 3,
		width: W,
		height: H,
		tee: {
			x: 80,
			y: 360
		},
		hole: {
			x: 1120,
			y: 360,
			r: 26
		},
		hint: "Stars burn on contact. Thread the corona, do not kiss it.",
		bodies: [
			body(600, 360, 88, "star", "Helios"),
			body(240, 140, 36, "rocky"),
			body(240, 580, 36, "rocky")
		]
	},
	{
		id: 8,
		name: "The Pocket",
		par: 4,
		width: W,
		height: H,
		tee: {
			x: 100,
			y: 360
		},
		hole: {
			x: 980,
			y: 360,
			r: 24
		},
		bodies: [
			body(420, 180, 72, "rocky"),
			body(420, 540, 72, "rocky"),
			body(760, 180, 64, "ice"),
			body(760, 540, 64, "ice")
		]
	},
	{
		id: 9,
		name: "Aphelion",
		par: 3,
		width: W,
		height: H,
		tee: {
			x: 90,
			y: 520
		},
		hole: {
			x: 1090,
			y: 160,
			r: 26
		},
		hint: "Far from the sun. Soft hands. Commit to the line.",
		bodies: [body(220, 140, 54, "star", "The far sun"), body(640, 400, 80, "rocky", "Last keel")]
	}
];
var ATTRACT = {
	id: 0,
	name: "Attract",
	par: 0,
	width: W,
	height: H,
	tee: {
		x: 200,
		y: 360
	},
	hole: {
		x: 980,
		y: 280,
		r: 26
	},
	bodies: [
		body(640, 400, 130, "gas", "Quiet"),
		body(980, 280, 42, "ice"),
		body(240, 200, 48, "rocky"),
		body(320, 560, 36, "ice")
	]
};
var HOLE_COUNT = LEVELS.length;
function Overlay({ ui, onPlay, onHelp, onCloseHelp, onPause, onResume, onRestart, onMute, onNext, onQuit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-10 text-fg",
		children: [
			ui.screen === "title" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title, {
				ui,
				onPlay,
				onHelp
			}),
			ui.screen === "help" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Help, { onBack: onCloseHelp }),
			ui.screen === "play" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hud, {
				ui,
				onPause,
				onMute
			}),
			ui.screen === "pause" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PauseMenu, {
				ui,
				onResume,
				onRestart,
				onMute,
				onQuit
			}),
			ui.screen === "holed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Holed, {
				ui,
				onNext
			}),
			ui.screen === "card" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scorecard, {
				ui,
				onPlay,
				onQuit
			})
		]
	});
}
function Title({ ui, onPlay, onHelp }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-auto flex h-full flex-col items-center justify-end px-6 pb-[max(3rem,env(safe-area-inset-bottom))] pt-16 sm:justify-center sm:pb-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overlay-enter flex w-full max-w-md flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.32em] text-muted",
					children: "Nine holes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-3 text-[clamp(3.4rem,14vw,6.5rem)] leading-[0.9] tracking-[-0.03em] text-balance italic",
					children: "Aphelion"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted",
					children: "Sink the ball before the dark does. Planets pull. Stars burn."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex w-full max-w-xs flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: onPlay,
						className: "w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "size-4",
							strokeWidth: 1.75
						}), "Play"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: onHelp,
						className: "w-full",
						children: "How to play"
					})]
				}),
				ui.bestRound !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-8 font-mono text-xs tabular-nums text-subtle",
					children: ["Best round · ", ui.bestRound]
				})
			]
		})
	});
}
function Help({ onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-auto flex h-full items-center justify-center bg-bg/55 px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overlay-enter w-full max-w-md rounded-xl bg-surface p-6 shadow-[0_0_0_1px_rgba(243,236,224,0.1)] sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.28em] text-muted",
					children: "Briefing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-2 text-3xl italic",
					children: "How it lies"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-5 space-y-3 text-pretty text-sm leading-relaxed text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Drag away from the ball and release to shoot. A faint line shows the curve." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Massive bodies bend the shot. Bounce off the crust — do not linger in a star or well." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The cup takes a gentle arrival. Play it as it lies, nine holes, lowest strokes." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onBack,
					className: "mt-8 w-full",
					children: "Back"
				})
			]
		})
	});
}
function Hud({ ui, onPause, onMute }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto absolute top-0 right-0 left-0 flex items-start justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] font-medium uppercase tracking-[0.22em] text-muted",
				children: [
					"Hole ",
					ui.holeIndex + 1,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-subtle",
						children: [" / ", ui.holeCount]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display mt-0.5 truncate text-xl italic leading-tight",
				children: ui.holeName
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[16px] bg-surface/75 px-3 py-2 shadow-[0_0_0_1px_rgba(243,236,224,0.1)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-center text-lg leading-none tabular-nums",
						children: [ui.strokes, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-subtle",
							children: [" / ", ui.holePar]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-center text-[10px] uppercase tracking-[0.18em] text-muted",
						children: "Stroke / par"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "icon",
					size: "icon",
					"aria-label": ui.muted ? "Unmute" : "Mute",
					onClick: onMute,
					children: ui.muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
						className: "size-4",
						strokeWidth: 1.75
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
						className: "size-4",
						strokeWidth: 1.75
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "icon",
					size: "icon",
					"aria-label": "Pause",
					onClick: onPause,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
						className: "size-4",
						strokeWidth: 1.75
					})
				})
			]
		})]
	}), !ui.flying && !ui.aiming && ui.hint && ui.strokes === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "pointer-events-none absolute bottom-6 left-1/2 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 text-center text-xs leading-relaxed text-muted",
		children: ui.hint
	})] });
}
function PauseMenu({ ui, onResume, onRestart, onMute, onQuit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-auto flex h-full items-center justify-center px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overlay-enter w-full max-w-sm rounded-xl bg-surface p-6 shadow-[0_0_0_1px_rgba(243,236,224,0.1)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.28em] text-muted",
					children: "Paused"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-1 text-3xl italic",
					children: ui.holeName
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "icon",
					size: "icon",
					"aria-label": "Resume",
					onClick: onResume,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-4",
						strokeWidth: 1.75
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: onResume,
						className: "w-full",
						children: "Resume"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: onRestart,
						className: "w-full",
						children: "Restart hole"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: onMute,
						className: "w-full",
						children: ui.muted ? "Unmute" : "Mute"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: onQuit,
						className: "w-full",
						children: "Quit to title"
					})
				]
			})]
		})
	});
}
function Holed({ ui, onNext }) {
	const last = ui.holeIndex >= ui.holeCount - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-auto flex h-full items-end justify-center px-5 pb-10 sm:items-center sm:pb-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overlay-enter w-full max-w-sm rounded-xl bg-surface p-6 text-center shadow-[0_0_0_1px_rgba(243,236,224,0.1)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.28em] text-muted",
					children: ui.resultDelta
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-2 text-4xl italic",
					children: ui.resultLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 font-mono text-sm tabular-nums text-muted",
					children: [
						ui.strokes,
						" stroke",
						ui.strokes === 1 ? "" : "s",
						" · par ",
						ui.holePar
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onNext,
					className: "mt-6 w-full",
					children: last ? "Scorecard" : "Next hole"
				})
			]
		})
	});
}
function Scorecard({ ui, onPlay, onQuit }) {
	const parTotal = LEVELS.reduce((a, l) => a + l.par, 0);
	const vs = ui.totalStrokes - parTotal;
	const vsLabel = vs === 0 ? "Even" : vs > 0 ? `+${vs}` : `${vs}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-auto flex h-full items-center justify-center px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overlay-enter w-full max-w-md rounded-xl bg-surface p-6 shadow-[0_0_0_1px_rgba(243,236,224,0.1)] sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.28em] text-muted",
					children: "Round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-1 text-4xl italic",
					children: "Scorecard"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 font-mono text-sm tabular-nums text-muted",
					children: [
						ui.totalStrokes,
						" · ",
						vsLabel,
						" to par",
						ui.bestRound !== null ? ` · best ${ui.bestRound}` : ""
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-5 divide-y divide-border",
					children: LEVELS.map((level, i) => {
						const s = ui.scorecard[i];
						const d = s - level.par;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-baseline justify-between gap-3 py-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 truncate text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono mr-2 tabular-nums text-subtle",
									children: i + 1
								}), level.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono flex items-center gap-3 tabular-nums",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-subtle",
										children: level.par
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "inline size-3" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("w-8 text-right", d > 0 ? "text-danger" : d < 0 ? "text-good" : "text-muted"),
										children: s == null ? "" : d === 0 ? "E" : d > 0 ? `+${d}` : `${d}`
									})
								]
							})]
						}, level.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: onPlay,
						className: "w-full",
						children: "Play again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: onQuit,
						className: "w-full",
						children: "Title"
					})]
				})
			]
		})
	});
}
var GameAudio = class {
	ctx = null;
	master = null;
	sfx = null;
	noise = null;
	muted = false;
	unlock() {
		if (!this.ctx) {
			const Ctx = window.AudioContext || window.webkitAudioContext;
			this.ctx = new Ctx({ latencyHint: "interactive" });
			this.master = this.ctx.createGain();
			this.sfx = this.ctx.createGain();
			this.sfx.connect(this.master);
			this.master.connect(this.ctx.destination);
			this.master.gain.value = .7;
			this.noise = this.makeNoise();
		}
		if (this.ctx.state === "suspended") this.ctx.resume();
	}
	setMuted(m) {
		this.muted = m;
		if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : .7, this.ctx.currentTime, .03);
	}
	makeNoise() {
		if (!this.ctx) return null;
		const len = this.ctx.sampleRate * .6;
		const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
		const d = buf.getChannelData(0);
		for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
		return buf;
	}
	env(duration, peak = .2) {
		if (!this.ctx || !this.sfx) return null;
		const g = this.ctx.createGain();
		g.connect(this.sfx);
		const t = this.ctx.currentTime;
		g.gain.setValueAtTime(1e-4, t);
		g.gain.exponentialRampToValueAtTime(peak, t + .012);
		g.gain.exponentialRampToValueAtTime(1e-4, t + duration);
		return g;
	}
	shot(power) {
		if (!this.ctx || this.muted) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const g = this.env(.28, .08 + power * .1);
		if (!g) return;
		osc.type = "sine";
		osc.frequency.setValueAtTime(220 - power * 80, t);
		osc.frequency.exponentialRampToValueAtTime(70, t + .22);
		osc.connect(g);
		osc.start(t);
		osc.stop(t + .3);
		if (this.noise) {
			const src = this.ctx.createBufferSource();
			src.buffer = this.noise;
			const bp = this.ctx.createBiquadFilter();
			bp.type = "bandpass";
			bp.frequency.value = 900 + power * 700;
			src.connect(bp);
			const ng = this.env(.16, .05 + power * .06);
			if (ng) bp.connect(ng);
			src.start(t);
			src.stop(t + .18);
		}
	}
	bounce(impulse) {
		if (!this.ctx || this.muted) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const g = this.env(.12, Math.min(.16, .04 + impulse / 900));
		if (!g) return;
		osc.type = "triangle";
		const f = 180 + Math.random() * 40;
		osc.frequency.setValueAtTime(f, t);
		osc.frequency.exponentialRampToValueAtTime(70, t + .1);
		osc.connect(g);
		osc.start(t);
		osc.stop(t + .14);
	}
	hole() {
		if (!this.ctx || this.muted) return;
		const t = this.ctx.currentTime;
		[
			523.25,
			659.25,
			783.99
		].forEach((f, i) => {
			const osc = this.ctx.createOscillator();
			const g = this.ctx.createGain();
			g.connect(this.sfx);
			const start = t + i * .09;
			g.gain.setValueAtTime(1e-4, start);
			g.gain.exponentialRampToValueAtTime(.09, start + .02);
			g.gain.exponentialRampToValueAtTime(1e-4, start + .55);
			osc.type = "sine";
			osc.frequency.value = f;
			osc.connect(g);
			osc.start(start);
			osc.stop(start + .6);
		});
	}
	hazard() {
		if (!this.ctx || this.muted) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const g = this.env(.45, .1);
		if (!g) return;
		osc.type = "sawtooth";
		osc.frequency.setValueAtTime(90, t);
		osc.frequency.exponentialRampToValueAtTime(36, t + .4);
		const f = this.ctx.createBiquadFilter();
		f.type = "lowpass";
		f.frequency.value = 280;
		osc.connect(f);
		f.connect(g);
		osc.start(t);
		osc.stop(t + .5);
	}
	ui() {
		if (!this.ctx || this.muted) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const g = this.env(.08, .04);
		if (!g) return;
		osc.type = "sine";
		osc.frequency.value = 660;
		osc.connect(g);
		osc.start(t);
		osc.stop(t + .1);
	}
};
var PHYS_DT = 1 / 60;
var SAVE_KEY = "aphelion-v1";
var SOFT = 784;
function gravityAt(x, y, bodies, hole) {
	let ax = 0;
	let ay = 0;
	for (const b of bodies) {
		const dx = b.x - x;
		const dy = b.y - y;
		const d2 = dx * dx + dy * dy + SOFT;
		const inv = 1 / Math.sqrt(d2);
		const a = 540 * b.mass / d2;
		ax += a * dx * inv;
		ay += a * dy * inv;
	}
	if (hole) {
		const dx = hole.x - x;
		const dy = hole.y - y;
		const d = Math.hypot(dx, dy);
		if (d < hole.r * 3.4 && d > .001) {
			const pull = 420 * (1 - d / (hole.r * 3.4));
			ax += dx / d * pull;
			ay += dy / d * pull;
		}
	}
	return {
		ax,
		ay
	};
}
function resolveBounce(ball, b) {
	const dx = ball.x - b.x;
	const dy = ball.y - b.y;
	const dist = Math.hypot(dx, dy) || 1e-4;
	const nx = dx / dist;
	const ny = dy / dist;
	const min = b.r + ball.r + .5;
	if (dist < min) {
		ball.x = b.x + nx * min;
		ball.y = b.y + ny * min;
	}
	const vn = ball.vx * nx + ball.vy * ny;
	if (vn >= 0) return 0;
	const rest = b.kind === "gas" ? .48 : b.kind === "ice" ? .7 : .58;
	ball.vx -= (1 + rest) * vn * nx;
	ball.vy -= (1 + rest) * vn * ny;
	const tx = -ny;
	const ty = nx;
	const vt = ball.vx * tx + ball.vy * ty;
	ball.vx -= vt * tx * .12;
	ball.vy -= vt * ty * .12;
	return Math.abs(vn);
}
function stepBall(ball, bodies, hole, dt, worldW, worldH) {
	const { ax, ay } = gravityAt(ball.x, ball.y, bodies, hole);
	ball.vx += ax * dt;
	ball.vy += ay * dt;
	const sp = Math.hypot(ball.vx, ball.vy);
	const cap = 980;
	if (sp > cap) {
		ball.vx = ball.vx / sp * cap;
		ball.vy = ball.vy / sp * cap;
	}
	ball.x += ball.vx * dt;
	ball.y += ball.vy * dt;
	const hd = Math.hypot(ball.x - hole.x, ball.y - hole.y);
	const speed = Math.hypot(ball.vx, ball.vy);
	if (hd < hole.r * .42 || hd < hole.r * .82 && speed < 96) return {
		fate: "sink",
		impulse: speed,
		nx: 0,
		ny: 0
	};
	for (const b of bodies) {
		const dx = ball.x - b.x;
		const dy = ball.y - b.y;
		const dist = Math.hypot(dx, dy);
		if (b.kind === "void" && dist < b.r * .48) return {
			fate: "swallow",
			impulse: speed,
			nx: dx,
			ny: dy
		};
		if (b.kind === "star" && dist < b.r + ball.r * .4) return {
			fate: "burn",
			impulse: speed,
			nx: dx,
			ny: dy
		};
		if (dist < b.r + ball.r) return {
			fate: "bounce",
			impulse: resolveBounce(ball, b),
			nx: dist > 0 ? dx / dist : 1,
			ny: dist > 0 ? dy / dist : 0
		};
	}
	const pad = 160;
	if (ball.x < -160 || ball.y < -160 || ball.x > worldW + pad || ball.y > worldH + pad) return {
		fate: "oob",
		impulse: speed,
		nx: 0,
		ny: 0
	};
	return {
		fate: "none",
		impulse: 0,
		nx: 0,
		ny: 0
	};
}
function predict(origin, vx, vy, bodies, hole, worldW, worldH, steps = 90) {
	const ghost = {
		x: origin.x,
		y: origin.y,
		vx,
		vy,
		r: 7
	};
	const pts = [];
	const dt = 1 / 50;
	for (let i = 0; i < steps; i++) {
		const r = stepBall(ghost, bodies, hole, dt, worldW, worldH);
		pts.push({
			x: ghost.x,
			y: ghost.y
		});
		if (r.fate !== "none") break;
	}
	return pts;
}
function shotFromPull(dx, dy, maxPull, maxShot) {
	const len = Math.hypot(dx, dy);
	if (len < 6) return {
		vx: 0,
		vy: 0,
		power: 0
	};
	const p = Math.min(1, len / maxPull);
	const speed = (p * .62 + p * p * .38) * maxShot;
	const inv = 1 / len;
	return {
		vx: -dx * inv * speed,
		vy: -dy * inv * speed,
		power: p
	};
}
function fitView(canvasW, canvasH, worldW, worldH, shakeX, shakeY) {
	const scale = Math.min(canvasW / worldW, canvasH / worldH) * .9;
	return {
		scale,
		ox: (canvasW - worldW * scale) / 2,
		oy: (canvasH - worldH * scale) / 2,
		shakeX,
		shakeY
	};
}
function screenToWorld(sx, sy, view) {
	return {
		x: (sx - view.ox - view.shakeX) / view.scale,
		y: (sy - view.oy - view.shakeY) / view.scale
	};
}
function mulberry32(seed) {
	let a = seed | 0;
	return () => {
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var starCache = /* @__PURE__ */ new Map();
function starsFor(level) {
	const key = level.id;
	let list = starCache.get(key);
	if (list) return list;
	const rnd = mulberry32(level.id * 997 + 13);
	list = [];
	for (let i = 0; i < 140; i++) list.push({
		x: rnd() * level.width,
		y: rnd() * level.height,
		s: .4 + rnd() * 1.6,
		a: .18 + rnd() * .55
	});
	starCache.set(key, list);
	return list;
}
function planetFill(kind) {
	switch (kind) {
		case "star": return [
			"#3a2210",
			"#e8c99a",
			"#fff6e4"
		];
		case "gas": return [
			"#1c242c",
			"#6a8a92",
			"#c9d3d0"
		];
		case "ice": return [
			"#1a2830",
			"#8aa4aa",
			"#e7eef0"
		];
		case "void": return [
			"#05040a",
			"#1a1428",
			"#6a6573"
		];
		case "rock": return [
			"#1a1816",
			"#4a463f",
			"#8e8796"
		];
		default: return [
			"#241c18",
			"#6a5a4e",
			"#c4b4a4"
		];
	}
}
function drawBody(ctx, b, t) {
	const [c0, c1, c2] = planetFill(b.kind);
	ctx.save();
	ctx.translate(b.x, b.y);
	if (b.kind !== "rock") {
		const atmo = ctx.createRadialGradient(0, 0, b.r * .9, 0, 0, b.r * 1.55);
		atmo.addColorStop(0, "rgba(200,210,220,0.10)");
		atmo.addColorStop(1, "rgba(200,210,220,0)");
		ctx.fillStyle = atmo;
		ctx.beginPath();
		ctx.arc(0, 0, b.r * 1.55, 0, Math.PI * 2);
		ctx.fill();
	}
	if (b.kind === "star") {
		ctx.globalCompositeOperation = "lighter";
		const bloom = ctx.createRadialGradient(0, 0, b.r * .2, 0, 0, b.r * 2.2);
		bloom.addColorStop(0, "rgba(255,244,220,0.55)");
		bloom.addColorStop(.4, "rgba(232,201,154,0.18)");
		bloom.addColorStop(1, "rgba(232,201,154,0)");
		ctx.fillStyle = bloom;
		ctx.beginPath();
		ctx.arc(0, 0, b.r * 2.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.globalCompositeOperation = "source-over";
	}
	if (b.kind === "void") {
		ctx.strokeStyle = "rgba(198,196,210,0.28)";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.ellipse(0, 0, b.r * 1.7, b.r * .42, .4, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = "rgba(198,196,210,0.12)";
		ctx.beginPath();
		ctx.ellipse(0, 0, b.r * 2.1, b.r * .55, .4, 0, Math.PI * 2);
		ctx.stroke();
	}
	const g = ctx.createRadialGradient(-b.r * .35, -b.r * .4, b.r * .1, 0, 0, b.r);
	g.addColorStop(0, c2);
	g.addColorStop(.45, c1);
	g.addColorStop(1, c0);
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.arc(0, 0, b.r, 0, Math.PI * 2);
	ctx.fill();
	if (b.kind === "gas") {
		ctx.save();
		ctx.beginPath();
		ctx.arc(0, 0, b.r, 0, Math.PI * 2);
		ctx.clip();
		ctx.globalAlpha = .22;
		for (let i = -3; i <= 3; i++) {
			ctx.fillStyle = i % 2 === 0 ? "#c9d3d0" : "#243038";
			ctx.fillRect(-b.r, i * b.r * .22 + Math.sin(t * .15 + i) * 3, b.r * 2, b.r * .14);
		}
		ctx.restore();
	}
	if (b.kind === "rocky" || b.kind === "ice") {
		ctx.save();
		ctx.beginPath();
		ctx.arc(0, 0, b.r, 0, Math.PI * 2);
		ctx.clip();
		ctx.globalAlpha = .18;
		ctx.fillStyle = b.kind === "ice" ? "#ffffff" : "#1a1410";
		const rnd = mulberry32(b.x * 13 + b.y * 7 | 0);
		for (let i = 0; i < 7; i++) {
			ctx.beginPath();
			ctx.arc((rnd() - .5) * b.r * 1.2, (rnd() - .5) * b.r * 1.2, 4 + rnd() * b.r * .28, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.restore();
	}
	if (b.kind === "void") {
		const core = ctx.createRadialGradient(0, 0, 0, 0, 0, b.r);
		core.addColorStop(0, "#000000");
		core.addColorStop(.55, "#05040a");
		core.addColorStop(1, "#1a1428");
		ctx.fillStyle = core;
		ctx.beginPath();
		ctx.arc(0, 0, b.r, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function drawCup(ctx, level, t) {
	const { x, y, r } = level.hole;
	ctx.save();
	ctx.translate(x, y);
	ctx.strokeStyle = "rgba(243,236,224,0.55)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.arc(0, 0, r, 0, Math.PI * 2);
	ctx.stroke();
	ctx.strokeStyle = "rgba(243,236,224,0.16)";
	ctx.lineWidth = 1;
	ctx.beginPath();
	ctx.arc(0, 0, r * 1.35 + Math.sin(t * 1.6) * 1.5, 0, Math.PI * 2);
	ctx.stroke();
	const well = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
	well.addColorStop(0, "rgba(8,7,12,0.15)");
	well.addColorStop(.55, "rgba(8,7,12,0.55)");
	well.addColorStop(1, "rgba(106,138,146,0.18)");
	ctx.fillStyle = well;
	ctx.beginPath();
	ctx.arc(0, 0, r, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawBall(ctx, ball, trail) {
	for (let i = 0; i < trail.length; i++) {
		const p = trail[i];
		const a = (i + 1) / trail.length;
		ctx.fillStyle = `rgba(243,236,224,${a * .28})`;
		ctx.beginPath();
		ctx.arc(p.x, p.y, ball.r * a * .8, 0, Math.PI * 2);
		ctx.fill();
	}
	const g = ctx.createRadialGradient(ball.x - 2, ball.y - 2, 1, ball.x, ball.y, ball.r * 1.4);
	g.addColorStop(0, "#ffffff");
	g.addColorStop(.45, "#f3ece0");
	g.addColorStop(1, "#8e8796");
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = "rgba(8,7,12,0.35)";
	ctx.lineWidth = 1;
	ctx.stroke();
}
function drawAim(ctx, ball, path, power) {
	if (path.length < 2) return;
	ctx.save();
	ctx.strokeStyle = `rgba(243,236,224,${.25 + power * .45})`;
	ctx.lineWidth = 1.4;
	ctx.setLineDash([5, 6]);
	ctx.beginPath();
	ctx.moveTo(ball.x, ball.y);
	for (const p of path) ctx.lineTo(p.x, p.y);
	ctx.stroke();
	ctx.setLineDash([]);
	const last = path[path.length - 1];
	ctx.fillStyle = "rgba(243,236,224,0.7)";
	ctx.beginPath();
	ctx.arc(last.x, last.y, 2.4, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawParticles(ctx, parts) {
	for (const p of parts) {
		const a = p.life / p.max;
		ctx.globalAlpha = a * .85;
		if (p.kind === "ring") {
			ctx.strokeStyle = "rgba(243,236,224,0.7)";
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			ctx.arc(p.x, p.y, (1 - a) * 40 + 8, 0, Math.PI * 2);
			ctx.stroke();
		} else {
			ctx.fillStyle = p.kind === "ember" ? "#e8c99a" : "#f3ece0";
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
	}
}
function drawWorld(ctx, cssW, cssH, level, ball, trail, aimPath, aimPower, particles, time, view, dim) {
	ctx.clearRect(0, 0, cssW, cssH);
	ctx.fillStyle = "#08070c";
	ctx.fillRect(0, 0, cssW, cssH);
	const neb = ctx.createRadialGradient(cssW * .7, cssH * .25, 20, cssW * .55, cssH * .4, Math.max(cssW, cssH) * .7);
	neb.addColorStop(0, "rgba(42,48,58,0.35)");
	neb.addColorStop(.5, "rgba(22,20,28,0.18)");
	neb.addColorStop(1, "rgba(8,7,12,0)");
	ctx.fillStyle = neb;
	ctx.fillRect(0, 0, cssW, cssH);
	ctx.save();
	ctx.translate(view.ox + view.shakeX, view.oy + view.shakeY);
	ctx.scale(view.scale, view.scale);
	const stars = starsFor(level);
	for (const s of stars) {
		ctx.fillStyle = `rgba(243,236,224,${s.a})`;
		ctx.fillRect(s.x, s.y, s.s, s.s);
	}
	drawCup(ctx, level, time);
	for (const b of level.bodies) drawBody(ctx, b, time);
	drawParticles(ctx, particles);
	if (aimPath) drawAim(ctx, ball, aimPath, aimPower);
	drawBall(ctx, ball, trail);
	ctx.restore();
	const vig = ctx.createRadialGradient(cssW / 2, cssH / 2, Math.min(cssW, cssH) * .35, cssW / 2, cssH / 2, Math.max(cssW, cssH) * .72);
	vig.addColorStop(0, "rgba(8,7,12,0)");
	vig.addColorStop(1, "rgba(8,7,12,0.55)");
	ctx.fillStyle = vig;
	ctx.fillRect(0, 0, cssW, cssH);
	if (dim) {
		ctx.fillStyle = "rgba(8,7,12,0.45)";
		ctx.fillRect(0, 0, cssW, cssH);
	}
}
var defaults = {
	version: 1,
	bestRound: null,
	bestHoles: Array.from({ length: 9 }, () => null),
	muted: false
};
function migrate(raw) {
	const s = {
		...defaults,
		...raw
	};
	if (!Array.isArray(s.bestHoles) || s.bestHoles.length !== 9) s.bestHoles = defaults.bestHoles.slice();
	s.version = 1;
	return s;
}
function loadSave() {
	try {
		const raw = localStorage.getItem(SAVE_KEY);
		if (!raw) return {
			...defaults,
			bestHoles: defaults.bestHoles.slice()
		};
		return migrate(JSON.parse(raw));
	} catch {
		return {
			...defaults,
			bestHoles: defaults.bestHoles.slice()
		};
	}
}
function writeSave(data) {
	try {
		localStorage.setItem(SAVE_KEY, JSON.stringify({
			...data,
			version: 1
		}));
	} catch {}
}
var PICK_UP = 8;
function resultLabel(strokes, par) {
	const d = strokes - par;
	if (strokes === 1) return {
		label: "Ace",
		delta: "Hole in one"
	};
	if (d <= -2) return {
		label: "Eagle",
		delta: `${d}`
	};
	if (d === -1) return {
		label: "Birdie",
		delta: "−1"
	};
	if (d === 0) return {
		label: "Par",
		delta: "Even"
	};
	if (d === 1) return {
		label: "Bogey",
		delta: "+1"
	};
	if (d === 2) return {
		label: "Double",
		delta: "+2"
	};
	return {
		label: "Over",
		delta: `+${d}`
	};
}
var AphelionGame = class {
	canvas;
	ctx;
	onUi;
	audio = new GameAudio();
	save;
	raf = 0;
	running = false;
	acc = 0;
	last = 0;
	time = 0;
	screen = "title";
	level = ATTRACT;
	holeIndex = 0;
	ball = {
		x: 0,
		y: 0,
		vx: 0,
		vy: 0,
		r: 7
	};
	lastLie = {
		x: 0,
		y: 0
	};
	flying = false;
	aiming = false;
	pointer = {
		x: 0,
		y: 0,
		down: false,
		id: -1
	};
	trail = [];
	particles = [];
	strokes = 0;
	scorecard = [];
	flyAge = 0;
	stopHold = 0;
	trauma = 0;
	punch = 1;
	reduced = false;
	cssW = 1;
	cssH = 1;
	view = {
		scale: 1,
		ox: 0,
		oy: 0,
		shakeX: 0,
		shakeY: 0
	};
	result = {
		label: "",
		delta: ""
	};
	attractTimer = 0;
	ro = null;
	constructor(canvas, onUi) {
		this.canvas = canvas;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Canvas is unavailable.");
		this.ctx = ctx;
		this.onUi = onUi;
		this.save = loadSave();
		this.audio.muted = this.save.muted;
		this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		this.resetBall(ATTRACT);
	}
	start() {
		if (this.running) return;
		this.running = true;
		this.bind();
		this.ro = new ResizeObserver(() => this.resize());
		this.ro.observe(this.canvas);
		this.resize();
		this.last = performance.now();
		this.raf = requestAnimationFrame(this.frame);
		this.emit();
	}
	destroy() {
		this.running = false;
		cancelAnimationFrame(this.raf);
		this.ro?.disconnect();
		this.ro = null;
		this.unbind();
	}
	play() {
		this.audio.unlock();
		this.audio.ui();
		this.holeIndex = 0;
		this.scorecard = [];
		this.screen = "play";
		this.loadHole(0);
		this.emit();
	}
	openHelp() {
		this.audio.unlock();
		this.audio.ui();
		this.screen = "help";
		this.emit();
	}
	closeHelp() {
		this.audio.ui();
		this.screen = this.scorecard.length || this.strokes ? "play" : "title";
		this.emit();
	}
	pause() {
		if (this.screen !== "play") return;
		this.screen = "pause";
		this.aiming = false;
		this.pointer.down = false;
		this.emit();
	}
	resume() {
		this.audio.ui();
		this.screen = "play";
		this.emit();
	}
	quit() {
		this.audio.ui();
		this.screen = "title";
		this.level = ATTRACT;
		this.resetBall(ATTRACT);
		this.flying = false;
		this.aiming = false;
		this.emit();
	}
	restartHole() {
		this.audio.ui();
		this.loadHole(this.holeIndex);
		this.screen = "play";
		this.emit();
	}
	toggleMute() {
		this.save.muted = !this.save.muted;
		this.audio.setMuted(this.save.muted);
		writeSave(this.save);
		this.emit();
	}
	nextHole() {
		this.audio.ui();
		if (this.holeIndex >= HOLE_COUNT - 1) {
			this.finishRound();
			return;
		}
		this.loadHole(this.holeIndex + 1);
		this.screen = "play";
		this.emit();
	}
	finishRound() {
		const total = this.scorecard.reduce((a, b) => a + b, 0);
		if (this.save.bestRound === null || total < this.save.bestRound) this.save.bestRound = total;
		writeSave(this.save);
		this.screen = "card";
		this.emit();
	}
	loadHole(i) {
		this.holeIndex = i;
		this.level = LEVELS[i];
		this.strokes = 0;
		this.flying = false;
		this.aiming = false;
		this.flyAge = 0;
		this.stopHold = 0;
		this.trail = [];
		this.resetBall(this.level);
	}
	resetBall(level) {
		this.ball.x = level.tee.x;
		this.ball.y = level.tee.y;
		this.ball.vx = 0;
		this.ball.vy = 0;
		this.lastLie.x = level.tee.x;
		this.lastLie.y = level.tee.y;
	}
	bind = () => {
		window.addEventListener("resize", this.resize);
		window.addEventListener("keydown", this.onKey);
		window.addEventListener("blur", this.onBlur);
		document.addEventListener("visibilitychange", this.onVis);
		this.canvas.addEventListener("pointerdown", this.onDown);
		window.addEventListener("pointermove", this.onMove);
		window.addEventListener("pointerup", this.onUp);
		window.addEventListener("pointercancel", this.onUp);
	};
	unbind = () => {
		window.removeEventListener("resize", this.resize);
		window.removeEventListener("keydown", this.onKey);
		window.removeEventListener("blur", this.onBlur);
		document.removeEventListener("visibilitychange", this.onVis);
		this.canvas.removeEventListener("pointerdown", this.onDown);
		window.removeEventListener("pointermove", this.onMove);
		window.removeEventListener("pointerup", this.onUp);
		window.removeEventListener("pointercancel", this.onUp);
	};
	resize = () => {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = this.canvas.clientWidth;
		const h = this.canvas.clientHeight;
		this.cssW = w;
		this.cssH = h;
		this.canvas.width = Math.max(1, Math.floor(w * dpr));
		this.canvas.height = Math.max(1, Math.floor(h * dpr));
		this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	};
	onBlur = () => {
		this.aiming = false;
		this.pointer.down = false;
	};
	onVis = () => {
		if (document.visibilityState === "visible") this.audio.unlock();
		if (document.visibilityState === "hidden") writeSave(this.save);
	};
	onKey = (e) => {
		if (e.code === "Escape") {
			if (this.screen === "play") this.pause();
			else if (this.screen === "pause") this.resume();
			else if (this.screen === "help") this.closeHelp();
		}
		if (e.code === "KeyR" && (this.screen === "play" || this.screen === "pause")) this.restartHole();
		if (e.code === "KeyM") this.toggleMute();
		if (e.code === "Space" && this.aiming) {
			e.preventDefault();
			this.aiming = false;
			this.pointer.down = false;
		}
	};
	eventToWorld(e) {
		const rect = this.canvas.getBoundingClientRect();
		return screenToWorld(e.clientX - rect.left, e.clientY - rect.top, this.view);
	}
	onDown = (e) => {
		if (this.screen !== "play" && this.screen !== "title") return;
		if (this.screen === "play" && (this.flying || this.aiming)) return;
		if (this.screen === "title") return;
		try {
			this.canvas.setPointerCapture(e.pointerId);
		} catch {}
		this.pointer.down = true;
		this.pointer.id = e.pointerId;
		const w = this.eventToWorld(e);
		this.pointer.x = w.x;
		this.pointer.y = w.y;
		this.aiming = true;
		this.emit();
	};
	onMove = (e) => {
		if (!this.pointer.down || e.pointerId !== this.pointer.id) return;
		const w = this.eventToWorld(e);
		this.pointer.x = w.x;
		this.pointer.y = w.y;
	};
	onUp = (e) => {
		if (!this.pointer.down || e.pointerId !== this.pointer.id && e.type !== "pointercancel") return;
		this.pointer.down = false;
		if (!this.aiming || this.screen !== "play") {
			this.aiming = false;
			return;
		}
		const shot = shotFromPull(this.pointer.x - this.ball.x, this.pointer.y - this.ball.y, 170, 560);
		this.aiming = false;
		if (shot.power < .06) {
			this.emit();
			return;
		}
		this.launch(shot.vx, shot.vy, shot.power);
	};
	launch(vx, vy, power) {
		this.strokes += 1;
		this.lastLie.x = this.ball.x;
		this.lastLie.y = this.ball.y;
		this.ball.vx = vx;
		this.ball.vy = vy;
		this.flying = true;
		this.flyAge = 0;
		this.stopHold = 0;
		this.audio.shot(power);
		this.addTrauma(.18 + power * .2);
		this.burst(this.ball.x, this.ball.y, 10, "dust");
		this.emit();
	}
	addTrauma(v) {
		if (this.reduced) return;
		this.trauma = Math.min(1, this.trauma + v);
	}
	burst(x, y, n, kind, hue = 0) {
		for (let i = 0; i < n; i++) {
			const a = Math.random() * Math.PI * 2;
			const s = 20 + Math.random() * 80;
			this.particles.push({
				x,
				y,
				vx: Math.cos(a) * s,
				vy: Math.sin(a) * s,
				life: .35 + Math.random() * .4,
				max: .55,
				size: 1.2 + Math.random() * 2.2,
				hue,
				kind
			});
		}
	}
	frame = (now) => {
		if (!this.running) return;
		const raw = Math.min(.1, (now - this.last) / 1e3);
		this.last = now;
		this.acc += raw;
		while (this.acc >= PHYS_DT) {
			this.step(PHYS_DT);
			this.acc -= PHYS_DT;
		}
		this.draw();
		this.raf = requestAnimationFrame(this.frame);
	};
	step(dt) {
		this.time += dt;
		this.trauma = Math.max(0, this.trauma - dt * 1.8);
		this.punch += (1 - this.punch) * (1 - Math.exp(-10 * dt));
		if (this.particles.length) {
			const next = [];
			for (const p of this.particles) {
				p.life -= dt;
				p.x += p.vx * dt;
				p.y += p.vy * dt;
				p.vx *= .98;
				p.vy *= .98;
				if (p.life > 0) next.push(p);
			}
			this.particles = next;
		}
		if (this.screen === "title" || this.screen === "help") {
			this.stepAttract(dt);
			return;
		}
		if (this.screen !== "play") return;
		if (!this.flying) return;
		this.flyAge += dt;
		const sub = 4;
		const sdt = dt / sub;
		for (let i = 0; i < sub; i++) {
			const r = stepBall(this.ball, this.level.bodies, this.level.hole, sdt, this.level.width, this.level.height);
			if (r.fate === "bounce" && r.impulse > 30) {
				this.audio.bounce(r.impulse);
				this.addTrauma(Math.min(.35, r.impulse / 700));
				this.burst(this.ball.x, this.ball.y, 8, "spark");
			}
			if (r.fate === "sink") {
				this.onSink();
				return;
			}
			if (r.fate === "burn" || r.fate === "swallow" || r.fate === "oob") {
				this.onHazard();
				return;
			}
		}
		this.trail.push({
			x: this.ball.x,
			y: this.ball.y
		});
		if (this.trail.length > 22) this.trail.shift();
		if (Math.hypot(this.ball.vx, this.ball.vy) < 18) this.stopHold += dt;
		else this.stopHold = 0;
		if (this.stopHold > .42 || this.flyAge > 14) {
			this.ball.vx = 0;
			this.ball.vy = 0;
			this.flying = false;
			this.trail = [];
			if (this.strokes >= this.level.par + PICK_UP) this.onPickUp();
			else this.emit();
		}
	}
	stepAttract(dt) {
		this.attractTimer += dt;
		if (!this.flying && this.attractTimer > 1.4) {
			this.attractTimer = 0;
			const { ax, ay } = gravityAt(this.ball.x, this.ball.y, this.level.bodies, this.level.hole);
			const tx = this.level.hole.x - this.ball.x;
			const ty = this.level.hole.y - this.ball.y;
			const len = Math.hypot(tx, ty) || 1;
			this.ball.vx = tx / len * 280 - ax * .15;
			this.ball.vy = ty / len * 220 - ay * .15;
			this.flying = true;
			this.flyAge = 0;
		}
		if (this.flying) {
			const r = stepBall(this.ball, this.level.bodies, this.level.hole, dt, this.level.width, this.level.height);
			this.trail.push({
				x: this.ball.x,
				y: this.ball.y
			});
			if (this.trail.length > 22) this.trail.shift();
			if (r.fate !== "none" || this.flyAge > 8) {
				this.resetBall(this.level);
				this.flying = false;
				this.trail = [];
			}
			this.flyAge += dt;
		}
	}
	onSink() {
		this.flying = false;
		this.ball.vx = 0;
		this.ball.vy = 0;
		this.ball.x = this.level.hole.x;
		this.ball.y = this.level.hole.y;
		this.audio.hole();
		this.addTrauma(.28);
		this.punch = 1.04;
		this.particles.push({
			x: this.level.hole.x,
			y: this.level.hole.y,
			vx: 0,
			vy: 0,
			life: .55,
			max: .55,
			size: 8,
			hue: 0,
			kind: "ring"
		});
		this.burst(this.level.hole.x, this.level.hole.y, 22, "spark");
		this.scorecard[this.holeIndex] = this.strokes;
		const best = this.save.bestHoles[this.holeIndex];
		if (best === null || this.strokes < best) {
			this.save.bestHoles[this.holeIndex] = this.strokes;
			writeSave(this.save);
		}
		this.result = resultLabel(this.strokes, this.level.par);
		this.screen = "holed";
		this.emit();
	}
	onHazard() {
		this.audio.hazard();
		this.addTrauma(.4);
		this.burst(this.ball.x, this.ball.y, 16, "ember");
		this.ball.x = this.lastLie.x;
		this.ball.y = this.lastLie.y;
		this.ball.vx = 0;
		this.ball.vy = 0;
		this.flying = false;
		this.trail = [];
		if (this.strokes >= this.level.par + PICK_UP) this.onPickUp();
		else this.emit();
	}
	onPickUp() {
		this.strokes = this.level.par + PICK_UP;
		this.scorecard[this.holeIndex] = this.strokes;
		this.result = {
			label: "Picked up",
			delta: `+${PICK_UP}`
		};
		this.screen = "holed";
		this.emit();
	}
	draw() {
		const mag = this.reduced ? 0 : this.trauma * this.trauma;
		const shakeX = mag * 10 * Math.sin(this.time * 47);
		const shakeY = mag * 10 * Math.cos(this.time * 41);
		this.view = fitView(this.cssW, this.cssH, this.level.width, this.level.height, shakeX, shakeY);
		this.view.scale *= this.punch;
		let aimPath = null;
		let aimPower = 0;
		if (this.aiming && this.screen === "play") {
			const shot = shotFromPull(this.pointer.x - this.ball.x, this.pointer.y - this.ball.y, 170, 560);
			aimPower = shot.power;
			if (shot.power > .04) aimPath = predict(this.ball, shot.vx, shot.vy, this.level.bodies, this.level.hole, this.level.width, this.level.height);
		}
		const dim = this.screen === "pause" || this.screen === "help" || this.screen === "card";
		drawWorld(this.ctx, this.cssW, this.cssH, this.level, this.ball, this.trail, aimPath, aimPower, this.particles, this.time, this.view, dim);
	}
	emit() {
		const total = this.scorecard.reduce((a, b) => a + b, 0);
		this.onUi({
			screen: this.screen,
			holeIndex: this.holeIndex,
			holeName: this.level.name,
			holePar: this.level.par,
			holeCount: HOLE_COUNT,
			strokes: this.strokes,
			totalStrokes: total,
			scorecard: this.scorecard.slice(),
			bestRound: this.save.bestRound,
			bestThisHole: this.save.bestHoles[this.holeIndex] ?? null,
			muted: this.save.muted,
			flying: this.flying,
			aiming: this.aiming,
			resultLabel: this.result.label,
			resultDelta: this.result.delta,
			hint: this.level.hint ?? "",
			reducedMotion: this.reduced
		});
	}
};
var idle = {
	screen: "title",
	holeIndex: 0,
	holeName: "Aphelion",
	holePar: 3,
	holeCount: 9,
	strokes: 0,
	totalStrokes: 0,
	scorecard: [],
	bestRound: null,
	bestThisHole: null,
	muted: false,
	flying: false,
	aiming: false,
	resultLabel: "",
	resultDelta: "",
	hint: "",
	reducedMotion: false
};
function GameView() {
	const canvasRef = (0, import_react.useRef)(null);
	const gameRef = (0, import_react.useRef)(null);
	const [ui, setUi] = (0, import_react.useState)(idle);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const game = new AphelionGame(canvas, setUi);
		gameRef.current = game;
		game.start();
		return () => {
			game.destroy();
			gameRef.current = null;
		};
	}, []);
	const g = () => gameRef.current;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-dvh w-full overflow-hidden bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "absolute inset-0 h-full w-full touch-none select-none",
			onContextMenu: (e) => e.preventDefault()
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, {
			ui,
			onPlay: () => g()?.play(),
			onHelp: () => g()?.openHelp(),
			onCloseHelp: () => g()?.closeHelp(),
			onPause: () => g()?.pause(),
			onResume: () => g()?.resume(),
			onRestart: () => g()?.restartHole(),
			onMute: () => g()?.toggleMute(),
			onNext: () => g()?.nextHole(),
			onQuit: () => g()?.quit()
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameView, {});
}
//#endregion
export { Home as component };
