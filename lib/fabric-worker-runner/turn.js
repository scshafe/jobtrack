'use strict';

// These values are part of the worker graph and its durable evidence.
// The descriptor declares requirements; it does not enforce a sandbox.
const WORKER_ENVIRONMENT = Object.freeze({
  schemaVersion: 'environment-descriptor.v1',
  network: 'egress-allowlist',
  capabilities: Object.freeze(['network:model', 'os:automation', 'filesystem:workspace']),
  mounts: Object.freeze([]),
  secretRefs: Object.freeze([]),
  io: Object.freeze({ mode: 'batch' })
});

const STATIC_INSTRUCTIONS = [
  'You are a JobTrack fabric stage worker. Your entire mission — identity,',
  'rules, protocol, and this item\'s specifics — is the briefing document',
  'carried as this step\'s input. Execute it exactly as written, then print',
  'a short factual report; the ledgers are the record, not your narration.'
].join(' ');

function truncate(text, max) {
  const value = String(text ?? '');
  return value.length > max ? `${value.slice(0, max - 15)}\n…[truncated]` : value;
}

/** No trustworthy telemetry: charge the frozen UNAVAILABLE_USAGE_FLOOR. */
function unavailableReceipt(elapsedMs) {
  return {
    schemaVersion: 'usage-receipt.v1',
    trust: 'unavailable',
    observedInputTokens: null,
    observedOutputTokens: null,
    chargedTokens: 1,
    observedCostMicroUsd: null,
    chargedCostMicroUsd: 1,
    durationMs: Math.max(1, Math.round(elapsedMs))
  };
}

module.exports = Object.freeze({ STATIC_INSTRUCTIONS, WORKER_ENVIRONMENT, truncate, unavailableReceipt });
