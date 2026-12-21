import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Code2 } from 'lucide-react';

export default function MonitorMiniGame({ onExit }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const W = canvas.width;
    const H = canvas.height;
    let paddleX = (W - 76) / 2;
    const paddleW = 76;
    const paddleH = 9;
    let ballX = W / 2;
    let ballY = H - 36;
    let dx = 2.4;
    let dy = -2.4;
    const radius = 5.5;

    const rows = 3;
    const cols = 6;
    const brickW = 54;
    const brickH = 14;
    const pad = 8;
    const offsetLeft = 22;
    const offsetTop = 34;

    const labels = ['PY', 'AI', 'ML', 'SQL', 'API', '3D'];
    const colors = ['#f59e0b', '#fb923c', '#38bdf8'];
    const bricks = [];
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        bricks.push({
          x: offsetLeft + c * (brickW + pad),
          y: offsetTop + r * (brickH + pad),
          alive: true,
          color: colors[r % colors.length],
          label: labels[c],
        });
      }
    }

    let leftPressed = false;
    let rightPressed = false;
    let localScore = 0;
    let rafId = 0;
    let ended = false;

    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'd') rightPressed = true;
      if (e.key === 'ArrowLeft' || e.key === 'a') leftPressed = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'd') rightPressed = false;
      if (e.key === 'ArrowLeft' || e.key === 'a') leftPressed = false;
    };
    const updatePaddleFromClientX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const relX = ((clientX - rect.left) / rect.width) * W;
      paddleX = Math.max(0, Math.min(W - paddleW, relX - paddleW / 2));
    };
    const onPointerMove = (e) => updatePaddleFromClientX(e.clientX);
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        updatePaddleFromClientX(e.touches[0].clientX);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('mousemove', onPointerMove);
    canvas.addEventListener('touchstart', onTouchMove, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });

    const draw = () => {
      ctx.fillStyle = '#0c111d';
      ctx.fillRect(0, 0, W, H);

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }

      // Draw bricks
      bricks.forEach((b) => {
        if (!b.alive) return;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, brickW, brickH);
        ctx.fillStyle = '#0b0a09';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, b.x + brickW / 2, b.y + 10);
      });

      // Draw paddle
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(paddleX, H - 18, paddleW, paddleH);

      // Draw ball
      ctx.beginPath();
      ctx.arc(ballX, ballY, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#fde68a';
      ctx.fill();
      ctx.closePath();

      if (!ended) {
        if (rightPressed) paddleX = Math.min(W - paddleW, paddleX + 4.5);
        if (leftPressed) paddleX = Math.max(0, paddleX - 4.5);

        if (ballX + dx > W - radius || ballX + dx < radius) dx = -dx;
        if (ballY + dy < radius) dy = -dy;
        else if (ballY + dy > H - 18 - radius) {
          if (ballX >= paddleX - 4 && ballX <= paddleX + paddleW + 4) {
            const hit = (ballX - (paddleX + paddleW / 2)) / (paddleW / 2);
            dx = hit * 3.1;
            dy = -Math.abs(dy);
          } else if (ballY + dy > H - radius) {
            ended = true;
            setGameOver(true);
          }
        }

        bricks.forEach((b) => {
          if (!b.alive) return;
          if (ballX > b.x && ballX < b.x + brickW && ballY > b.y && ballY < b.y + brickH) {
            dy = -dy;
            b.alive = false;
            localScore += 10;
            setScore(localScore);
            if (bricks.every((item) => !item.alive)) {
              ended = true;
              setWon(true);
            }
          }
        });

        ballX += dx;
        ballY += dy;
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('touchstart', onTouchMove);
      canvas.removeEventListener('touchmove', onTouchMove);
    };
  }, [runId]);

  const restart = () => {
    setScore(0);
    setGameOver(false);
    setWon(false);
    setRunId((r) => r + 1);
  };

  return (
    <div className="flex h-full flex-col justify-between bg-[#0c111d] p-2.5">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-mono text-stone-300">
        <span>SCORE: <strong className="text-amber-400">{score}</strong></span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[10px] hover:bg-white/20"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] text-amber-300 hover:bg-amber-500/30"
          >
            <Code2 className="h-3 w-3" />
            Back to Code
          </button>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-lg border border-white/10">
        <canvas ref={canvasRef} width={410} height={210} className="block h-full w-full touch-none cursor-crosshair" />
        {(gameOver || won) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 text-center">
            <p className="font-serif text-2xl text-amber-300">
              {won ? 'Stack Cleared!' : 'Game Over'}
            </p>
            <p className="mt-1 font-mono text-xs text-stone-300">Final Score: {score}</p>
            <button
              type="button"
              onClick={restart}
              className="mt-3 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-stone-950 hover:bg-amber-400"
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      <p className="mt-1 text-center font-mono text-[10px] text-stone-400">
        Drag, move mouse, or use &larr; / &rarr; keys
      </p>
    </div>
  );
}
