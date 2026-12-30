import type { Metadata } from "next";
import { InteractiveCanvas } from "@/components/InteractiveCanvas";
import { SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Canvas — ${SITE_CONFIG.fullName}`,
  description: `Interactive desktop canvas of ${SITE_CONFIG.fullName} with draggable cards, a working terminal, a snake game, and theme controls.`,
};

export default function CanvasPage() {
  return <InteractiveCanvas />;
}
