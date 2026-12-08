import {
  BarChart3,
  Bot,
  Box,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  MessageSquareCode,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/portfolio";

const ICON_MAP = {
  brain: BrainCircuit,
  sparkles: Sparkles,
  cloud: Cloud,
  flask: FlaskConical,
  bot: Bot,
  message: MessageSquareCode,
  code: Code2,
  cpu: Cpu,
  database: Database,
  terminal: Terminal,
  layers: Layers,
  workflow: Workflow,
  gitBranch: GitBranch,
  box: Box,
  server: Server,
  shield: ShieldCheck,
  globe: Globe,
  barChart: BarChart3,
} as const;

interface PortfolioIconProps extends LucideProps {
  name: IconName;
}

/**
 * Resolves a serializable icon key from data configs to a Lucide icon component.
 */
export function PortfolioIcon({ name, ...props }: PortfolioIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon {...props} />;
}
