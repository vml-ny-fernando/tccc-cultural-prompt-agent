import { useEffect, useMemo } from 'react';

import type { Decision, SidesChoice } from '../../shared/types.ts';
import type { Selections } from '../../shared/spec.ts';
import { useAgentTask } from '../lib/useAgentTask.ts';
import { useOnSignedIn } from '../lib/useOnSignedIn.ts';
import { DecisionStep } from './DecisionStep.tsx';
import { keepCustom, useCustomOption } from './useCustomOption.ts';
import { vesselLine } from './optionText.ts';
import type { Brief } from './types.ts';

export function SidesStep({
  brief,
  sel,
  decision,
  selected,
  clearsNote,
  onDecision,
  onPick,
  onNext,
}: {
  brief: Brief;
  sel: Selections;
  decision: Decision<SidesChoice> | null;
  selected: SidesChoice | undefined;
  clearsNote: string | null;
  onDecision: (d: Decision<SidesChoice>) => void;
  onPick: (v: SidesChoice) => void;
  onNext: () => void;
}) {
  const task = useAgentTask('sides');
  const onSignedIn = useOnSignedIn();

  const load = () => task.run({ brief, selections: sel });

  useEffect(() => {
    if (!decision) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (task.result?.kind === 'sides') onDecision(keepCustom(task.result.decision, decision));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task.result]);

  const custom = useCustomOption<SidesChoice>({
    kind: 'sides',
    brief,
    sel,
    decision,
    onDecision,
    onPick,
    describe: (v) =>
      `${v.label} — ${v.accompaniments.map((a) => `${a.name} (${a.role}, ${a.vessel}${a.vesselStyle ? `, ${a.vesselStyle}` : ''})`).join('; ')}`,
    extract: (r) => (r.kind === 'sides' ? r.decision.options[0] : undefined),
  });

  useEffect(() => {
    if (decision?.status === 'resolved' && !selected) onPick(decision.options[0]!.value);
  }, [decision, selected, onPick]);

  // "No sides" is always offered (Fernando, 2026-12-16).
  const shown = useMemo(() => withNoSides(decision), [decision]);

  return (
    <DecisionStep<SidesChoice>
      title="Sides &amp; Accompaniments"
      intro={
        brief.sideDishRequest
          ? `Including your request for ${brief.sideDishRequest} where it fits.`
          : 'What this dish is usually served with here.'
      }
      clearsNote={clearsNote}
      status={task.status}
      timing={task.timing}
      agentError={task.agentError}
      trpcError={task.trpcError}
      workingLabel="Pulling together some side dishes, condiments and accompaniments to go with your main dish."
      decision={shown}
      selected={selected}
      isSame={(a, b) => a.label === b.label}
      renderOption={(v) => ({
        label: v.label,
        summary: v.detail || v.accompaniments.map((a) => a.name).join(' · ') || 'No sides',
        facts: v.accompaniments.map((a) => ({
          label: a.name,
          value: `${a.role} · ${vesselLine(a.vessel, a.vesselStyle)}${a.service === 'shared' ? ' · shared' : ''}`,
        })).concat(v.cutlery ? [{ label: 'Cutlery', value: v.cutlery.length ? v.cutlery.join(' and ') : 'None, eaten by hand' }] : []),
      })}
      onPick={onPick}
      onAskAgain={load}
      onSignedIn={() => onSignedIn(load)}
      onNext={onNext}
      custom={custom}
      customExample={'Describe what you would like to see, e.g. swap one side for a simple green salad'}
    />
  );
}

/**
 * The agent's options plus a last "No sides" card: just the main dish and the drink. It keeps the
 * suggested option's cutlery, since the main still needs it. A dish served one way here (a
 * resolved decision) still shows both cards, so the operator can leave the sides off.
 */
function withNoSides(decision: Decision<SidesChoice> | null): Decision<SidesChoice> | null {
  if (!decision || decision.options.some((o) => o.id === 'none' || o.value.accompaniments.length === 0)) return decision;
  const first = decision.options[0]?.value;
  const none: SidesChoice = {
    label: 'No sides',
    detail: 'Just the main dish and the drink, nothing else on the table.',
    accompaniments: [],
    ...(first?.cutlery ? { cutlery: first.cutlery } : {}),
  };
  return {
    ...decision,
    status: 'choose',
    options: [...decision.options, { id: 'none', suggested: false, rationale: 'Leaves every side, sauce and bread off the table.', value: none }],
  };
}
