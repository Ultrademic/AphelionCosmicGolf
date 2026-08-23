import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Overlay } from "@/components/aphelion/overlay";
import { AphelionGame } from "@/game/engine";
import { resolveSkin, skinCssVars } from "@/game/skins";
import { DEFAULT_CUSTOM, DEFAULT_NAMES, DEFAULT_STYLES } from "@/game/types";
import type { UiSnapshot } from "@/game/types";

const idle: UiSnapshot = {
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
  shake: true,
  flying: false,
  aiming: false,
  aimPullX: 0,
  aimPullY: 0,
  resultLabel: "",
  resultDelta: "",
  hint: "",
  reducedMotion: false,
  playerCount: 1,
  playerIndex: 0,
  playerNames: DEFAULT_NAMES.slice(),
  playerStyles: DEFAULT_STYLES.map((s) => ({ ...s })),
  players: [],
  currentPlayer: "Player 1",
  nextCta: "Next hole",
  handingOff: false,
  nextPlayer: "",
  nextColor: "ivory",
  nextPattern: "solid",
  difficulty: "normal",
  skinId: "observatory",
  customHues: { ...DEFAULT_CUSTOM },
};

export function GameView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<AphelionGame | null>(null);
  const [ui, setUi] = useState<UiSnapshot>(idle);

  useEffect(() => {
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
  const theme = useMemo(
    () => skinCssVars(resolveSkin(ui.skinId, ui.customHues)),
    [ui.skinId, ui.customHues],
  );

  return (
    <div
      className="relative h-dvh w-full overflow-hidden bg-bg text-fg"
      style={theme as CSSProperties}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none select-none"
        style={{ touchAction: "none" }}
        onContextMenu={(e) => e.preventDefault()}
      />
      <Overlay
        ui={ui}
        onPlay={() => g()?.playSolo()}
        onPlayLocal={() => g()?.play()}
        onPlayAgain={() => g()?.playAgain()}
        onLobby={() => g()?.openLobby()}
        onCloseLobby={() => g()?.closeLobby()}
        onHelp={() => g()?.openHelp()}
        onCloseHelp={() => g()?.closeHelp()}
        onSettings={() => g()?.openSettings()}
        onCloseSettings={() => g()?.closeSettings()}
        onSetPlayers={(n) => g()?.setPlayerCount(n)}
        onSetName={(i, name) => g()?.setPlayerName(i, name)}
        onSetStyle={(i, patch) => g()?.setPlayerStyle(i, patch)}
        onSetShake={(on) => g()?.setShake(on)}
        onSetDifficulty={(d) => g()?.setDifficulty(d)}
        onSetSkin={(id) => g()?.setSkin(id)}
        onSetHue={(key, value) => g()?.setCustomHue(key, value)}
        onCloseSetup={() => g()?.closeSetup()}
        onConfirmSetup={() => g()?.confirmSetup()}
        onPause={() => g()?.pause()}
        onResume={() => g()?.resume()}
        onRestart={() => g()?.restartHole()}
        onMute={() => g()?.toggleMute()}
        onNext={() => g()?.nextHole()}
        onQuit={() => g()?.quit()}
        onPad={(x, y) => g()?.padAim(x, y)}
        onPadUp={() => g()?.padRelease()}
        onCancelAim={() => g()?.cancelAim()}
        onStrike={() => g()?.strike()}
      />
    </div>
  );
}
