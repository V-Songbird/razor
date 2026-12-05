#!/usr/bin/env node
'use strict';

// Antigravity entrypoint. Select the native adapter explicitly; shared gates
// do not detect hosts. One process per event, one JSON answer per process.
//
// Antigravity has no session, prompt or subagent event, so its three events
// carry razor as follows. PreInvocation fires before every model call; the
// ladder and ledger baseline are latched once per conversation on the first
// call (so multi-step turns do not pay ~500+ tokens on every tool step), and
// the drift note fires only at the start of each user turn (invocationNum ===
// 0), except when that turn is answering the build check's continuation. A
// turn starts at the call whose invocationNum is 0: the host restarts that
// count on each user turn, but not when a Stop continues the model, and a turn
// can end without a Stop. The turns counted in the session state key the
// per-turn file budget. PreToolUse runs the same gates on the translated call.
// Stop only runs the build check, and has the model continue only once its
// once-per-session mark is on disk; the turn it continues then goes without
// the drift note.
process.env.RAZOR_HOST = 'antigravity';

const harness = require('./lib/antigravity-harness');
const { readState, writeState, isActive } = require('./razor-lib');

function preInvocation(data) {
  const seen = readState(data.session_id);
  if (!isActive(seen)) return harness.flush('PreInvocation');
  const isTurnStart = data.invocationNum === 0;
  if (isTurnStart) {
    seen.antigravityTurn = (seen.antigravityTurn || 0) + 1;
    writeState(data.session_id, seen);
  }
  if (!seen.ladderInjected) {
    require('./session-start').main();
    // Read again: session-start may have saved the ledger baseline meanwhile.
    const state = readState(data.session_id);
    state.ladderInjected = true;
    writeState(data.session_id, state);
  }
  // Emit the drift note only at the start of a user turn (invocationNum === 0),
  // and skip turns answering the build check continuation.
  if (isTurnStart && seen.continuedTurn !== (seen.antigravityTurn || 0)) require('./mode-toggle').main();
  harness.flush('PreInvocation');
}

function preToolUse(data) {
  data.turn_id = String(readState(data.session_id).antigravityTurn || 0);
  require('./pre-tool-use').main();
  harness.flush('PreToolUse');
}

function stop(data) {
  require('./build-ledger').main();
  const state = readState(data.session_id);
  const persisted = Boolean(state.ledger && state.ledger.fired === true);
  // The build check fires once per conversation, so the first Stop that finds
  // its mark is the one that continues the model.
  if (persisted && state.continuedTurn === undefined) {
    state.continuedTurn = state.antigravityTurn || 0;
    writeState(data.session_id, state);
  }
  harness.flush('Stop', { persisted });
}

const EVENTS = { PreInvocation: preInvocation, PreToolUse: preToolUse, Stop: stop };

function main() {
  const event = process.argv[2];
  if (!Object.hasOwn(EVENTS, event)) return;
  const data = harness.readInput();
  // No conversation means no state to keep: allow the call, inject nothing,
  // let the stop stand.
  if (typeof data.session_id !== 'string' || !data.session_id.trim()) return harness.flush(event);
  EVENTS[event](data);
}

if (require.main === module) main();
module.exports = { main, EVENTS };
