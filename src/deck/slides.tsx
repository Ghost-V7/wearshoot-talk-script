import type React from "react";
import { Cover, Story } from "@/slides/opening";
import { Competitors, Gaps, GoNoGo, MarketMap, P1Chapter } from "@/slides/research";
import { BuildDay, P2Chapter, Stack } from "@/slides/build";
import { Deploy, P3Chapter, Results } from "@/slides/launch";
import { FreeTools, Marketing, PaySecure, Problem, SiteTour } from "@/slides/extra";
import { PathMap, Thanks } from "@/slides/finale";
import { NameIt, SearchDemand } from "@/slides/naming";
import { TestDebug, Workbench } from "@/slides/workbench";
import { AgentMarketing, LaunchReady, LaunchWeek } from "@/slides/growth";

// Maps each outline key to the component that draws it.
// Slides cut from the long version (agenda, demand, channels, PRD, server, domain, SEO...) still live in
// src/slides/*.tsx and can be added back here and in outline.ts.
export const SLIDE_COMPONENTS: Record<string, React.ComponentType> = {
  cover: Cover,
  story: Story,

  "p1-chapter": P1Chapter,
  problem: Problem,
  competitors: Competitors,
  "market-map": MarketMap,
  gaps: Gaps,
  search: SearchDemand,
  go: GoNoGo,
  name: NameIt,

  "p2-chapter": P2Chapter,
  stack: Stack,
  workbench: Workbench,
  "build-day": BuildDay,
  "site-tour": SiteTour,
  "pay-secure": PaySecure,
  test: TestDebug,

  "p3-chapter": P3Chapter,
  deploy: Deploy,
  "launch-ready": LaunchReady,
  "free-tools": FreeTools,
  marketing: Marketing,
  "agent-marketing": AgentMarketing,
  "launch-week": LaunchWeek,
  results: Results,

  path: PathMap,
  thanks: Thanks,
};
