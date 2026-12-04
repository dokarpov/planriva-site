// For the next source-based React homepage, not imported by the historical bundle.
import registry from "./registry-16.json";
export type PlanrivaIconId = keyof typeof registry;
export function PlanrivaIcon({ name }: { name: PlanrivaIconId }) {
  const [fillRule, d] = registry[name];
  return <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden="true"
    focusable="false" style={{width:16,height:16,minWidth:16,flexShrink:0,verticalAlign:"middle"}}>
    <path d={d} fill="currentColor" fillRule={fillRule === "evenodd" ? "evenodd" : "nonzero"}/>
  </svg>;
}
// Use next to real labels. Never use as an independent approval signal.
// Use native 24px asset when needed; do not pretend scaled 16px is a 24px master.
