export const featurePages = [
  {
    slug: "ai-scheduling",
    title: "AI Scheduling Engine",
    subtitle:
      "Adaptive planning that auto-rebalances your day around deadlines and focus energy.",
    gradient: "linear-gradient(135deg, #00b7ff 0%, #00d4aa 100%)",
    capabilities: [
      "Predicts task overflow before it happens",
      "Reorders tasks from urgency + cognitive load",
      "Suggests optimal start windows for deep work",
      "Continuously adapts when plans change",
    ],
    flow: [
      "Capture signals",
      "Score priorities",
      "Allocate slots",
      "Optimize daily loop",
    ],
  },
  {
    slug: "whatsapp-integration",
    title: "WhatsApp Integration",
    subtitle:
      "Create, update, and receive reminders through conversational task control.",
    gradient: "linear-gradient(135deg, #0bbf63 0%, #0ea5e9 100%)",
    capabilities: [
      "Instant task capture from message threads",
      "Natural-language commands for scheduling",
      "Reminder delivery and status updates",
      "OTP + verification support",
    ],
    flow: [
      "Receive message",
      "Parse intent",
      "Create action",
      "Sync app state",
    ],
  },
  {
    slug: "smart-calendar",
    title: "Smart Calendar",
    subtitle:
      "A scheduling grid that understands conflict, momentum, and execution timing.",
    gradient: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)",
    capabilities: [
      "Conflict-aware task placements",
      "Deadline heat zones and visual load balance",
      "Drag-and-reschedule with auto adjustment",
      "Cross-view weekly and monthly planning",
    ],
    flow: [
      "Load events",
      "Detect collisions",
      "Recommend slots",
      "Publish schedule",
    ],
  },
  {
    slug: "analytics",
    title: "Productivity Analytics",
    subtitle:
      "Clear performance signals for planning quality, execution speed, and consistency.",
    gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
    capabilities: [
      "Completion and slippage trend analysis",
      "Priority execution score by category",
      "Focus-time quality metrics",
      "Weekly AI recommendations",
    ],
    flow: [
      "Track outcomes",
      "Model patterns",
      "Score execution",
      "Recommend improvements",
    ],
  },
  {
    slug: "focus-mode",
    title: "Focus Mode",
    subtitle: "Reduce task noise and lock into high-value execution windows.",
    gradient: "linear-gradient(135deg, #22c55e 0%, #14b8a6 100%)",
    capabilities: [
      "Single-lane task focus with queueing",
      "Distraction-limiting interface states",
      "Session timer and completion checkpoints",
      "Adaptive break suggestions",
    ],
    flow: [
      "Select mission",
      "Lock context",
      "Track session",
      "Close with review",
    ],
  },
  {
    slug: "instant-capture",
    title: "Instant Capture",
    subtitle:
      "Convert raw thoughts into structured tasks with near-zero friction.",
    gradient: "linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)",
    capabilities: [
      "Quick-add from keyboard and mobile",
      "NLP parsing for date and priority",
      "Category auto-tagging",
      "One-step promote to scheduled task",
    ],
    flow: [
      "Input thought",
      "Extract entities",
      "Assign metadata",
      "Queue for execution",
    ],
  },
];

export const featureBySlug = Object.fromEntries(
  featurePages.map((feature) => [feature.slug, feature]),
);
