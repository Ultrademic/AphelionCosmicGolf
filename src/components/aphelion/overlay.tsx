import { Minus, Pause, Play, Settings, Users, Volume2, VolumeX, X } from "lucide-react";
import { BallKit, BallPreview } from "@/components/aphelion/ball-kit";
import { OrbitNine } from "@/components/aphelion/orbit";
import { SkinsPanel } from "@/components/aphelion/skins-panel";
import { TouchControls, useTouchUi } from "@/components/aphelion/touch-controls";
import { Button } from "@/components/ui/button";
import { LEVELS } from "@/game/levels";
import { DEFAULT_STYLES, DIFFICULTY_META } from "@/game/types";
import type { BallColor, BallPattern, Difficulty, SkinId, UiSnapshot } from "@/game/types";
import type { CustomHues } from "@/game/types";
import { cn } from "@/lib/utils";

interface OverlayProps {
  ui: UiSnapshot;
  onPlay: () => void;
  onPlayLocal: () => void;
  onPlayAgain: () => void;
  onLobby: () => void;
  onCloseLobby: () => void;
  onHelp: () => void;
  onCloseHelp: () => void;
  onSettings: () => void;
  onCloseSettings: () => void;
  onSetPlayers: (n: number) => void;
  onSetName: (index: number, name: string) => void;
  onSetStyle: (index: number, patch: { color?: BallColor; pattern?: BallPattern }) => void;
  onSetShake: (on: boolean) => void;
  onSetDifficulty: (d: Difficulty) => void;
  onSetSkin: (id: SkinId) => void;
  onSetHue: (key: keyof CustomHues, value: number) => void;
  onCloseSetup: () => void;
  onConfirmSetup: () => void;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onMute: () => void;
  onNext: () => void;
  onQuit: () => void;
  onPad: (x: number, y: number) => void;
  onPadUp: () => void;
  onCancelAim: () => void;
  onStrike: () => void;
}

export function Overlay({
  ui,
  onPlay,
  onPlayLocal,
  onPlayAgain,
  onLobby,
  onCloseLobby,
  onHelp,
  onCloseHelp,
  onSettings,
  onCloseSettings,
  onSetPlayers,
  onSetName,
  onSetStyle,
  onSetShake,
  onSetDifficulty,
  onSetSkin,
  onSetHue,
  onCloseSetup,
  onConfirmSetup,
  onPause,
  onResume,
  onRestart,
  onMute,
  onNext,
  onQuit,
  onPad,
  onPadUp,
  onCancelAim,
  onStrike,
}: OverlayProps) {
  const touch = useTouchUi();
  return (
    <div className="pointer-events-none absolute inset-0 z-10 text-fg">
      {ui.screen === "title" && (
        <Title ui={ui} onPlay={onPlay} onLobby={onLobby} onHelp={onHelp} onSettings={onSettings} />
      )}
      {ui.screen === "help" && <Help onBack={onCloseHelp} />}
      {ui.screen === "lobby" && (
        <Lobby
          ui={ui}
          onBack={onCloseLobby}
          onPlay={onPlayLocal}
          onSetPlayers={onSetPlayers}
          onSetName={onSetName}
          onSetStyle={onSetStyle}
        />
      )}
      {ui.screen === "settings" && (
        <SettingsPanel
          ui={ui}
          onBack={onCloseSettings}
          onMute={onMute}
          onSetShake={onSetShake}
          onSetStyle={onSetStyle}
          onSetSkin={onSetSkin}
          onSetHue={onSetHue}
        />
      )}
      {ui.screen === "setup" && (
        <Setup
          ui={ui}
          onBack={onCloseSetup}
          onConfirm={onConfirmSetup}
          onSetDifficulty={onSetDifficulty}
        />
      )}
      {ui.screen === "play" && <Hud ui={ui} touch={touch} onPause={onPause} onMute={onMute} />}
      {ui.screen === "play" && touch && (
        <TouchControls
          ui={ui}
          onPad={onPad}
          onPadUp={onPadUp}
          onCancel={onCancelAim}
          onStrike={onStrike}
        />
      )}
      {ui.screen === "pause" && (
        <PauseMenu
          ui={ui}
          onResume={onResume}
          onRestart={onRestart}
          onMute={onMute}
          onQuit={onQuit}
        />
      )}
      {ui.screen === "holed" && <Holed ui={ui} onNext={onNext} />}
      {ui.screen === "card" && <Scorecard ui={ui} onPlay={onPlayAgain} onQuit={onQuit} />}
    </div>
  );
}

function Title({
  ui,
  onPlay,
  onLobby,
  onHelp,
  onSettings,
}: {
  ui: UiSnapshot;
  onPlay: () => void;
  onLobby: () => void;
  onHelp: () => void;
  onSettings: () => void;
}) {
  const style = ui.playerStyles[0] ?? DEFAULT_STYLES[0];
  return (
    <div className="scrim pointer-events-auto flex h-full flex-col items-center justify-end px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 sm:justify-center sm:pb-8">
      <div className="overlay-enter flex w-full max-w-md flex-col items-center text-center">
        <OrbitNine current={0} completed={0} drift className="mb-6 h-16 w-28 text-muted" />
        <p className="kicker">Observatory · nine holes</p>
        <h1 className="font-display mt-3 text-[clamp(3.6rem,16vw,7rem)] leading-[0.86] tracking-display italic">
          Aphelion
        </h1>
        <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted">
          Sink the ball before the dark does. Planets pull. Stars burn.
        </p>
        <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
          <Button onClick={onPlay} className="w-full">
            <Play className="size-4" strokeWidth={1.75} />
            Play
          </Button>
          <Button variant="ghost" onClick={onLobby} className="w-full">
            <Users className="size-4" strokeWidth={1.75} />
            Play 2+
          </Button>
        </div>
        <div className="mt-2 flex items-center justify-center">
          <Button variant="link" size="link" onClick={onSettings}>
            <Settings className="size-3.5" strokeWidth={1.75} />
            Settings
          </Button>
          <span className="text-subtle">·</span>
          <Button variant="link" size="link" onClick={onHelp}>
            How to play
          </Button>
        </div>
        {ui.bestRound !== null && (
          <p className="mt-6 flex items-center gap-2 font-mono text-xs tabular-nums text-subtle">
            <BallPreview color={style.color} pattern={style.pattern} className="size-3.5" />
            Best · {ui.bestRound}
          </p>
        )}
      </div>
    </div>
  );
}

function Help({ onBack }: { onBack: () => void }) {
  const items = [
    { n: "01", t: "Draw the shot", d: "Drag away from the ball and release. On a phone, use the aim pad — then release or tap Strike." },
    { n: "02", t: "Trust the well", d: "Mass bends the path. Bounce the crust. Do not linger in a star or a void." },
    { n: "03", t: "Take the cup", d: "Touch the inner circle and it drops — even at speed." },
    { n: "04", t: "Pass the device", d: "Local play is sequential. Finish the hole, then hand it over." },
  ];
  return (
    <div className="pointer-events-auto flex h-full items-center justify-center bg-bg/50 px-5">
      <div className="panel overlay-enter w-full max-w-md p-6 sm:p-8">
        <p className="kicker">Briefing</p>
        <h2 className="font-display mt-2 text-3xl italic">How it lies</h2>
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item.n} className="flex gap-4">
              <span className="font-mono w-8 shrink-0 pt-0.5 text-xs tabular-nums text-subtle">{item.n}</span>
              <span>
                <span className="block text-sm text-fg">{item.t}</span>
                <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted">{item.d}</span>
              </span>
            </li>
          ))}
        </ul>
        <Button onClick={onBack} className="mt-8 w-full">
          Back
        </Button>
      </div>
    </div>
  );
}

function Lobby({
  ui,
  onBack,
  onPlay,
  onSetPlayers,
  onSetName,
  onSetStyle,
}: {
  ui: UiSnapshot;
  onBack: () => void;
  onPlay: () => void;
  onSetPlayers: (n: number) => void;
  onSetName: (index: number, name: string) => void;
  onSetStyle: (index: number, patch: { color?: BallColor; pattern?: BallPattern }) => void;
}) {
  const count = Math.max(2, ui.playerCount);
  return (
    <div className="pointer-events-auto flex h-full items-center justify-center px-5 py-6">
      <div className="panel overlay-enter flex max-h-[min(42rem,calc(100dvh-2rem))] w-full max-w-md flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
          <div>
            <p className="kicker">Local</p>
            <h2 className="font-display mt-1 text-3xl italic">Players</h2>
          </div>
          <Button variant="icon" size="icon" aria-label="Back to title" onClick={onBack}>
            <X className="size-4" strokeWidth={1.75} />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6 touch-pan-y sm:px-8 sm:pb-8">
          <p className="kicker mt-6">How many</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onSetPlayers(n)}
                className={cn(
                  "h-11 rounded-md text-sm font-medium transition-[background-color,color] duration-150",
                  n === count ? "bg-accent text-accent-fg" : "hairline text-fg hover:bg-fg/6",
                )}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-subtle">
            Finish the hole, then pass the device. Lowest strokes wins.
          </p>
          <div className="mt-5 flex flex-col gap-4">
            {ui.playerNames.slice(0, count).map((name, i) => {
              const style = ui.playerStyles[i] ?? DEFAULT_STYLES[i];
              return (
                <div key={i} className="well p-4">
                  <div className="flex items-center gap-3">
                    <BallPreview color={style.color} pattern={style.pattern} className="size-10 shrink-0" />
                    <label className="min-w-0 flex-1">
                      <span className="kicker mb-1.5 block">Player {i + 1}</span>
                      <input
                        value={name}
                        maxLength={16}
                        placeholder={`Player ${i + 1}`}
                        onChange={(e) => onSetName(i, e.target.value)}
                        className="field"
                      />
                    </label>
                  </div>
                  <div className="mt-3">
                    <BallKit
                      color={style.color}
                      pattern={style.pattern}
                      onColor={(color) => onSetStyle(i, { color })}
                      onPattern={(pattern) => onSetStyle(i, { pattern })}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <Button onClick={onPlay} className="mt-8 w-full">
            <Play className="size-4" strokeWidth={1.75} />
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}

function Setup({
  ui,
  onBack,
  onConfirm,
  onSetDifficulty,
}: {
  ui: UiSnapshot;
  onBack: () => void;
  onConfirm: () => void;
  onSetDifficulty: (d: Difficulty) => void;
}) {
  return (
    <div className="pointer-events-auto flex h-full items-center justify-center px-5 py-6">
      <div className="panel overlay-enter w-full max-w-md p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="kicker">Course</p>
            <h2 className="font-display mt-1 text-3xl italic">Gravity</h2>
          </div>
          <Button variant="icon" size="icon" aria-label="Back" onClick={onBack}>
            <X className="size-4" strokeWidth={1.75} />
          </Button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Start on Normal if you are new to the wells.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          {DIFFICULTY_META.map((opt) => {
            const on = ui.difficulty === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetDifficulty(opt.id)}
                className={cn(
                  "rounded-xl px-4 py-3 text-left transition-[background-color,box-shadow] duration-150",
                  on ? "bg-fg/8 hairline" : "hover:bg-fg/5",
                )}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium">{opt.name}</span>
                  {opt.tag && (
                    <span className="kicker">{opt.tag}</span>
                  )}
                </span>
                <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted">
                  {opt.blurb}
                </span>
              </button>
            );
          })}
        </div>
        <Button onClick={onConfirm} className="mt-8 w-full">
          <Play className="size-4" strokeWidth={1.75} />
          Tee off
        </Button>
      </div>
    </div>
  );
}

function SettingsPanel({
  ui,
  onBack,
  onMute,
  onSetShake,
  onSetStyle,
  onSetSkin,
  onSetHue,
}: {
  ui: UiSnapshot;
  onBack: () => void;
  onMute: () => void;
  onSetShake: (on: boolean) => void;
  onSetStyle: (index: number, patch: { color?: BallColor; pattern?: BallPattern }) => void;
  onSetSkin: (id: SkinId) => void;
  onSetHue: (key: keyof CustomHues, value: number) => void;
}) {
  const style = ui.playerStyles[0] ?? DEFAULT_STYLES[0];
  return (
    <div className="pointer-events-auto flex h-full items-center justify-center px-5 py-6">
      <div className="panel overlay-enter max-h-[min(42rem,calc(100dvh-2rem))] w-full max-w-md overflow-y-auto overscroll-contain p-6 touch-pan-y sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="kicker">Menu</p>
            <h2 className="font-display mt-1 text-3xl italic">Settings</h2>
          </div>
          <Button variant="icon" size="icon" aria-label="Close settings" onClick={onBack}>
            <X className="size-4" strokeWidth={1.75} />
          </Button>
        </div>
        <div className="mt-8">
          <SkinsPanel
            skinId={ui.skinId}
            customHues={ui.customHues}
            onSkin={onSetSkin}
            onHue={onSetHue}
          />
        </div>
        <p className="kicker mt-8">Your ball</p>
        <div className="mt-3 flex items-center gap-3">
          <BallPreview color={style.color} pattern={style.pattern} className="size-12 shrink-0" />
          <p className="text-sm leading-relaxed text-muted">Solo rounds use this ball.</p>
        </div>
        <div className="mt-3">
          <BallKit
            color={style.color}
            pattern={style.pattern}
            onColor={(color) => onSetStyle(0, { color })}
            onPattern={(pattern) => onSetStyle(0, { pattern })}
          />
        </div>
        <p className="kicker mt-8">Feel</p>
        <div className="mt-2">
          <button
            type="button"
            onClick={onMute}
            className="flex h-12 w-full items-center justify-between rounded-md px-3 text-sm hover:bg-fg/5"
          >
            <span>Sound</span>
            <span className={cn("font-mono text-xs tabular-nums", ui.muted ? "text-subtle" : "text-fg")}>
              {ui.muted ? "Off" : "On"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onSetShake(!ui.shake)}
            className="flex h-12 w-full items-center justify-between rounded-md px-3 text-sm hover:bg-fg/5"
          >
            <span>Screen shake</span>
            <span className={cn("font-mono text-xs tabular-nums", ui.shake ? "text-fg" : "text-subtle")}>
              {ui.shake ? "On" : "Off"}
            </span>
          </button>
        </div>
        <Button onClick={onBack} className="mt-8 w-full">
          Done
        </Button>
      </div>
    </div>
  );
}

function Hud({
  ui,
  touch,
  onPause,
  onMute,
}: {
  ui: UiSnapshot;
  touch: boolean;
  onPause: () => void;
  onMute: () => void;
}) {
  const look = ui.players[ui.playerIndex] ?? ui.playerStyles[0];
  const done = ui.scorecard.filter((s) => Number.isFinite(s)).length;
  const name = ui.currentPlayer;
  return (
    <>
      <div className="absolute top-0 right-0 left-0 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="pointer-events-none flex items-center justify-center px-4">
          <p className="font-display flex max-w-[min(92vw,28rem)] items-center justify-center gap-3 truncate text-[clamp(1.85rem,8vw,4.25rem)] italic leading-[0.9] tracking-display">
            {look && (
              <BallPreview color={look.color} pattern={look.pattern} className="size-8 shrink-0 sm:size-10" />
            )}
            <span className="truncate">{name}</span>
          </p>
        </div>
        <div className="pointer-events-auto mt-3 flex items-start justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <OrbitNine current={ui.holeIndex} completed={done} className="mt-1 h-10 w-16 shrink-0 text-muted" />
            <div className="min-w-0">
              <p className="kicker">
                Hole {ui.holeIndex + 1}
                <span className="text-subtle"> / {ui.holeCount}</span>
              </p>
              <p className="font-display mt-0.5 truncate text-xl italic leading-tight">{ui.holeName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="chip px-3 py-2">
              <p className="font-mono text-center text-lg leading-none tabular-nums">
                {ui.strokes}
                <span className="text-subtle"> / {ui.holePar}</span>
              </p>
              <p className="kicker mt-1 text-center">Stroke</p>
            </div>
            <Button variant="icon" size="icon" aria-label={ui.muted ? "Unmute" : "Mute"} onClick={onMute}>
              {ui.muted ? (
                <VolumeX className="size-4" strokeWidth={1.75} />
              ) : (
                <Volume2 className="size-4" strokeWidth={1.75} />
              )}
            </Button>
            <Button variant="icon" size="icon" aria-label="Pause" onClick={onPause}>
              <Pause className="size-4" strokeWidth={1.75} />
            </Button>
          </div>
        </div>
      </div>
      {!ui.flying && !ui.aiming && ui.hint && ui.strokes === 0 && (
        <p
          className={cn(
            "pointer-events-none absolute left-1/2 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 text-center text-xs leading-relaxed text-muted",
            touch ? "bottom-44" : "bottom-24 sm:bottom-8",
          )}
        >
          {ui.hint}
        </p>
      )}
    </>
  );
}

function PauseMenu({
  ui,
  onResume,
  onRestart,
  onMute,
  onQuit,
}: {
  ui: UiSnapshot;
  onResume: () => void;
  onRestart: () => void;
  onMute: () => void;
  onQuit: () => void;
}) {
  const done = ui.scorecard.filter((s) => Number.isFinite(s)).length;
  return (
    <div className="pointer-events-auto flex h-full items-center justify-center bg-bg/40 px-5">
      <div className="panel overlay-enter w-full max-w-sm p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="kicker">{ui.players.length > 1 ? ui.currentPlayer : "Paused"}</p>
            <h2 className="font-display mt-1 text-3xl italic">{ui.holeName}</h2>
            <p className="mt-1 text-sm text-muted">{DIFFICULTY_META.find((d) => d.id === ui.difficulty)?.name}</p>
          </div>
          <Button variant="icon" size="icon" aria-label="Resume" onClick={onResume}>
            <X className="size-4" strokeWidth={1.75} />
          </Button>
        </div>
        <OrbitNine current={ui.holeIndex} completed={done} className="mx-auto mt-5 h-12 w-24 text-muted" />
        <div className="mt-6 flex flex-col gap-3">
          <Button onClick={onResume} className="w-full">
            Resume
          </Button>
          <Button variant="ghost" onClick={onRestart} className="w-full">
            Restart hole
          </Button>
          <Button variant="ghost" onClick={onMute} className="w-full">
            {ui.muted ? "Unmute" : "Mute"}
          </Button>
          <Button variant="ghost" onClick={onQuit} className="w-full">
            Quit to title
          </Button>
        </div>
      </div>
    </div>
  );
}

function Holed({ ui, onNext }: { ui: UiSnapshot; onNext: () => void }) {
  const look = ui.players[ui.playerIndex] ?? ui.playerStyles[0];
  return (
    <div className="pointer-events-auto flex h-full items-end justify-center px-5 pb-10 sm:items-center sm:pb-0">
      <div className="panel overlay-enter w-full max-w-sm p-6 text-center">
        {ui.players.length > 1 && (
          <p className="kicker">{ui.currentPlayer}</p>
        )}
        <p className={cn("kicker", ui.players.length > 1 && "mt-2")}>{ui.resultDelta}</p>
        <h2 className="font-display mt-2 text-4xl italic">{ui.resultLabel}</h2>
        <p className="mt-2 font-mono text-sm tabular-nums text-muted">
          {ui.strokes} stroke{ui.strokes === 1 ? "" : "s"} · par {ui.holePar}
        </p>
        <OrbitNine
          current={ui.holeIndex}
          completed={ui.holeIndex + 1}
          className="mx-auto mt-5 h-12 w-24 text-muted"
        />
        {ui.handingOff ? (
          <div className="mt-6 border-t border-border pt-5">
            <div className="flex items-center justify-center gap-3">
              {look && <BallPreview color={look.color} pattern={look.pattern} className="size-5 opacity-40" />}
              <span className="text-subtle">→</span>
              <BallPreview color={ui.nextColor} pattern={ui.nextPattern} className="size-10" />
            </div>
            <p className="kicker mt-3">Pass the device</p>
            <p className="font-display mt-1 text-2xl italic">{ui.nextPlayer}</p>
          </div>
        ) : null}
        <Button onClick={onNext} className="mt-6 w-full">
          {ui.nextCta}
        </Button>
      </div>
    </div>
  );
}

function Scorecard({
  ui,
  onPlay,
  onQuit,
}: {
  ui: UiSnapshot;
  onPlay: () => void;
  onQuit: () => void;
}) {
  const parTotal = LEVELS.reduce((a, l) => a + l.par, 0);
  const multi = ui.players.length > 1;
  const min = multi ? Math.min(...ui.players.map((p) => p.total)) : ui.totalStrokes;
  const winners = multi ? ui.players.filter((p) => p.total === min) : [];
  const vs = ui.totalStrokes - parTotal;
  const vsLabel = vs === 0 ? "Even" : vs > 0 ? `+${vs}` : `${vs}`;

  return (
    <div className="pointer-events-auto flex h-full items-center justify-center px-5">
      <div className="panel overlay-enter max-h-[min(42rem,calc(100dvh-2rem))] w-full max-w-lg overflow-y-auto overscroll-contain p-6 touch-pan-y sm:p-8">
        <p className="kicker">Round · {DIFFICULTY_META.find((d) => d.id === ui.difficulty)?.name}</p>
        <h2 className="font-display mt-1 text-4xl italic">
          {multi && winners.length === 1 ? winners[0].name : "Scorecard"}
        </h2>
        {multi ? (
          <p className="mt-1 text-sm text-muted">
            {winners.length === 1
              ? `Wins · ${winners[0].total}`
              : `${winners.map((w) => w.name).join(" & ")} tied · ${min}`}
          </p>
        ) : (
          <p className="mt-1 font-mono text-sm tabular-nums text-muted">
            {ui.totalStrokes} · {vsLabel} to par
            {ui.bestRound !== null ? ` · best ${ui.bestRound}` : ""}
          </p>
        )}
        <OrbitNine current={8} completed={9} className="mx-auto mt-4 h-12 w-24 text-muted" />

        {multi ? (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[18rem] border-collapse text-sm">
              <thead>
                <tr className="text-left">
                  <th className="kicker py-2 pr-3 font-medium">Hole</th>
                  {ui.players.map((p, pi) => (
                    <th key={pi} className="px-2 py-2 text-right font-medium">
                      <span className="inline-flex items-center justify-end gap-1.5">
                        <BallPreview color={p.color} pattern={p.pattern} className="size-3.5" />
                        <span className="text-xs">{p.name}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEVELS.map((level, i) => (
                  <tr key={level.id} className="border-t border-border">
                    <td className="truncate py-2 pr-3 text-muted">
                      <span className="font-mono mr-2 tabular-nums text-subtle">{i + 1}</span>
                      {level.name}
                    </td>
                    {ui.players.map((p, pi) => {
                      const s = p.card[i];
                      const d = s - level.par;
                      return (
                        <td key={pi} className="font-mono px-2 py-2 text-right tabular-nums">
                          {s == null ? "—" : s}
                          <span
                            className={cn(
                              "ml-1 text-xs",
                              d > 0 ? "text-danger" : d < 0 ? "text-good" : "text-subtle",
                            )}
                          >
                            {s == null ? "" : d === 0 ? "E" : d > 0 ? `+${d}` : `${d}`}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr className="border-t border-border">
                  <td className="py-2 pr-3 font-medium">Total</td>
                  {ui.players.map((p, pi) => (
                    <td
                      key={pi}
                      className={cn(
                        "font-mono px-2 py-2 text-right tabular-nums",
                        p.total === min ? "text-fg" : "text-muted",
                      )}
                    >
                      {p.total}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <ol className="mt-5 divide-y divide-border">
            {LEVELS.map((level, i) => {
              const s = ui.scorecard[i];
              const d = s - level.par;
              return (
                <li key={level.id} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                  <span className="min-w-0 truncate text-muted">
                    <span className="font-mono mr-2 tabular-nums text-subtle">{i + 1}</span>
                    {level.name}
                  </span>
                  <span className="font-mono flex items-center gap-3 tabular-nums">
                    <span className="text-subtle">{level.par}</span>
                    <span>{s ?? <Minus className="inline size-3" />}</span>
                    <span className={cn("w-8 text-right", d > 0 ? "text-danger" : d < 0 ? "text-good" : "text-muted")}>
                      {s == null ? "" : d === 0 ? "E" : d > 0 ? `+${d}` : `${d}`}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        )}
        <div className="mt-6 flex flex-col gap-3">
          <Button onClick={onPlay} className="w-full">
            Play again
          </Button>
          <Button variant="ghost" onClick={onQuit} className="w-full">
            Title
          </Button>
        </div>
      </div>
    </div>
  );
}
