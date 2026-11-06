import { useLayoutEffect, useRef, useState } from "react";
import { ProposedBoard } from "./ProposedBoard";

/* ============================================================================
 * FutureDashboard — the Proposed-plane board: the real "pipeline performance"
 * GoHighLevel dashboard (live data, scoped under .pdash) framed as a browser
 * "screenshot" and scaled to fit, with a GREEN "real-time data" pointer. Shown
 * in "What we see tomorrow" — a board with data and information to make
 * decisions off, the promise of the solved system.
 * ========================================================================== */

const DESIGN_W = 1300;

export function FutureDashboard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const recompute = () => setScale(board.clientWidth / DESIGN_W);
    recompute();
    const ro = new ResizeObserver(recompute);
    ro.observe(board);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="rc-board-outer">
      <div className="rc-board-stage">
        <div className="rc-chrome">
          <div className="rc-chrome-bar">
            <div className="rc-chrome-dots"><i /><i /><i /></div>
            <span className="rc-chrome-url">app.financeos.au · Pipeline performance</span>
          </div>
          <div className="rc-board" ref={boardRef}>
            <div className="rc-board-inner pdash" style={{ width: DESIGN_W, transform: `scale(${scale})` }}>
              <ProposedBoard />
            </div>
          </div>
        </div>
      </div>

      <div className="rc-live" aria-hidden="true">
        <span className="rc-live-text">Real-time data for business decisions</span>
        <svg className="rc-live-arrow" viewBox="0 0 180 120" fill="none" stroke="currentColor"
          strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* one clean curved line — dips low, then points up at the board */}
          <path d="M160 14 C 156 70, 104 104, 30 90" />
          <path d="M30 90 l 14 11" />
          <path d="M30 90 l 18 -4" />
        </svg>
      </div>
    </div>
  );
}
