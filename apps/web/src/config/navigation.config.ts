import {
  BarChart2,
  Bot,
  CreditCard,
  FileText,
  FolderOpen,
  Image,
  Images,
  Key,
  LayoutDashboard,
  LayoutGrid,
  LineChart,
  MessageSquare,
  Mic,
  Plus,
  Server,
  Settings2,
  Shield,
  Sparkles,
  Users,
  Video,
  Wallet,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItemConfig {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  keywords?: string[];
  items?: NavItemConfig[];
}

export interface NavSectionConfig {
  id: string;
  title: string;
  items: NavItemConfig[];
  collapsible: boolean;
  defaultOpen: boolean;
}

export interface TeamsConfig {
  name: string;
  logo: LucideIcon;
  plan: string;
}

// Teams configuration
export const teamsConfig: TeamsConfig[] = [
  {
    name: "BilliqAI Studio",
    logo: LayoutGrid,
    plan: "Professional",
  },
  {
    name: "Personal Workspace",
    logo: BarChart2,
    plan: "Creator",
  },
];

// Core section - always visible, non-collapsible
export const coreNavigation: NavItemConfig[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    keywords: ["home", "overview", "main"],
  },
];

// Main navigation sections - workflow centric
export const navigationSections: NavSectionConfig[] = [
  {
    id: "create",
    title: "Create",
    collapsible: true,
    defaultOpen: true,
    items: [
      {
        id: "images",
        title: "Image Studio",
        href: "/dashboard/images",
        icon: Image,
        keywords: ["generate", "picture", "photo", "ai image"],
        items: [
          {
            id: "images-generate",
            title: "Generate",
            href: "/dashboard/images/generate",
            icon: Sparkles,
            keywords: ["create", "new image", "ai generate"],
          },
          {
            id: "images-gallery",
            title: "Gallery",
            href: "/dashboard/images/gallery",
            icon: Images,
            keywords: ["library", "collection", "saved"],
          },
          {
            id: "images-templates",
            title: "Templates",
            href: "/dashboard/images/templates",
            icon: LayoutGrid,
            keywords: ["presets", "styles"],
          },
          {
            id: "images-batch",
            title: "Batch Process",
            href: "/dashboard/images/batch",
            icon: Zap,
            keywords: ["bulk", "multiple", "automation"],
          },
        ],
      },
      {
        id: "videos",
        title: "Video Suite",
        href: "/dashboard/videos",
        icon: Video,
        keywords: ["create video", "animation", "movie"],
        items: [
          {
            id: "videos-generate",
            title: "Generate",
            href: "/dashboard/videos/generate",
            icon: Sparkles,
            keywords: ["create", "new video"],
          },
          {
            id: "videos-library",
            title: "My Videos",
            href: "/dashboard/videos/library",
            icon: Video,
            keywords: ["library", "saved", "collection"],
          },
          {
            id: "videos-avatars",
            title: "AI Avatars",
            href: "/dashboard/videos/avatars",
            icon: Users,
            keywords: ["avatar", "presenter", "virtual"],
          },
          {
            id: "videos-templates",
            title: "Templates",
            href: "/dashboard/videos/templates",
            icon: LayoutGrid,
            keywords: ["presets", "styles"],
          },
        ],
      },
      {
        id: "voice",
        title: "Voice Studio",
        href: "/dashboard/voice",
        icon: Mic,
        keywords: ["audio", "speech", "sound"],
        items: [
          {
            id: "voice-tts",
            title: "Text to Speech",
            href: "/dashboard/voice/tts",
            icon: Mic,
            keywords: ["tts", "speak", "narration"],
          },
          {
            id: "voice-clone",
            title: "Voice Cloning",
            href: "/dashboard/voice/clone",
            icon: Users,
            keywords: ["clone", "copy voice"],
          },
          {
            id: "voice-library",
            title: "My Voices",
            href: "/dashboard/voice/library",
            icon: Mic,
            keywords: ["saved voices", "collection"],
          },
          {
            id: "voice-projects",
            title: "Audio Projects",
            href: "/dashboard/voice/projects",
            icon: FileText,
            keywords: ["projects", "audio files"],
          },
        ],
      },
    ],
  },
  {
    id: "automate",
    title: "Automate",
    collapsible: true,
    defaultOpen: false,
    items: [
      {
        id: "agents",
        title: "AI Agents",
        href: "/dashboard/agents",
        icon: Bot,
        keywords: ["bot", "automation", "assistant"],
        items: [
          {
            id: "agents-create",
            title: "Build Agent",
            href: "/dashboard/agents/create",
            icon: Sparkles,
            keywords: ["create", "new agent"],
          },
          {
            id: "agents-list",
            title: "My Agents",
            href: "/dashboard/agents/list",
            icon: Bot,
            keywords: ["list", "collection"],
          },
          {
            id: "agents-workflows",
            title: "Workflows",
            href: "/dashboard/agents/workflows",
            icon: Zap,
            keywords: ["automation", "flow"],
          },
          {
            id: "agents-integrations",
            title: "Integrations",
            href: "/dashboard/agents/integrations",
            icon: Settings2,
            keywords: ["connect", "apps"],
          },
        ],
      },
      {
        id: "chatbots",
        title: "Chatbots",
        href: "/dashboard/chatbots",
        icon: MessageSquare,
        keywords: ["chat", "conversation", "bot"],
        items: [
          {
            id: "chatbots-list",
            title: "My Chatbots",
            href: "/dashboard/chatbots",
            icon: MessageSquare,
            keywords: ["list", "collection"],
          },
          {
            id: "chatbots-mcp",
            title: "MCP Integration",
            href: "/dashboard/chatbots/mcp",
            icon: Server,
            keywords: ["model context", "protocol"],
          },
          {
            id: "chatbots-new",
            title: "New Chatbot",
            href: "/dashboard/chatbots/new",
            icon: Plus,
            keywords: ["create", "add"],
          },
        ],
      },
    ],
  },
  {
    id: "knowledge",
    title: "Knowledge",
    collapsible: true,
    defaultOpen: false,
    items: [
      {
        id: "documents",
        title: "Documents",
        href: "/dashboard/documents",
        icon: FolderOpen,
        keywords: ["files", "docs", "upload"],
        items: [
          {
            id: "documents-new",
            title: "Upload New",
            href: "/dashboard/documents/new",
            icon: Plus,
            keywords: ["add", "import"],
          },
          {
            id: "documents-vectors",
            title: "Vector Store",
            href: "/dashboard/documents/vectors",
            icon: FileText,
            keywords: ["embeddings", "rag"],
          },
        ],
      },
    ],
  },
  {
    id: "insights",
    title: "Insights",
    collapsible: true,
    defaultOpen: false,
    items: [
      {
        id: "analytics",
        title: "Analytics",
        href: "/dashboard/analytics",
        icon: LineChart,
        keywords: ["stats", "metrics", "reports"],
        items: [
          {
            id: "analytics-usage",
            title: "Usage Overview",
            href: "/dashboard/analytics/usage",
            icon: LineChart,
            keywords: ["usage", "activity"],
          },
          {
            id: "analytics-generations",
            title: "Generation Stats",
            href: "/dashboard/analytics/generations",
            icon: BarChart2,
            keywords: ["stats", "history"],
          },
          {
            id: "analytics-costs",
            title: "Cost Breakdown",
            href: "/dashboard/analytics/costs",
            icon: Wallet,
            keywords: ["billing", "spend", "money"],
          },
        ],
      },
    ],
  },
];

// Settings navigation - footer section
export const settingsNavigation: NavItemConfig = {
  id: "settings",
  title: "Settings",
  href: "/dashboard/settings",
  icon: Settings2,
  keywords: ["preferences", "config"],
  items: [
    {
      id: "settings-api-keys",
      title: "API Keys",
      href: "/dashboard/settings/api-keys",
      icon: Key,
      keywords: ["keys", "tokens", "api"],
    },
    {
      id: "settings-billing",
      title: "Billing & Plans",
      href: "/dashboard/settings/billing",
      icon: CreditCard,
      keywords: ["payment", "subscription", "plan"],
    },
    {
      id: "settings-team",
      title: "Team Members",
      href: "/dashboard/settings/team",
      icon: Users,
      keywords: ["users", "members", "invite"],
    },
    {
      id: "settings-security",
      title: "Security",
      href: "/dashboard/settings/security",
      icon: Shield,
      keywords: ["password", "2fa", "security"],
    },
  ],
};

// Quick actions for command palette
export const quickActions = [
  {
    id: "quick-generate-image",
    title: "Generate Image",
    href: "/dashboard/images/generate",
    icon: Sparkles,
    keywords: ["create image", "new image"],
  },
  {
    id: "quick-generate-video",
    title: "Create Video",
    href: "/dashboard/videos/generate",
    icon: Video,
    keywords: ["create video", "new video"],
  },
  {
    id: "quick-text-to-speech",
    title: "Text to Speech",
    href: "/dashboard/voice/tts",
    icon: Mic,
    keywords: ["tts", "speak"],
  },
  {
    id: "quick-build-agent",
    title: "Build Agent",
    href: "/dashboard/agents/create",
    icon: Bot,
    keywords: ["create agent", "new agent"],
  },
  {
    id: "quick-upload-document",
    title: "Upload Document",
    href: "/dashboard/documents/new",
    icon: Plus,
    keywords: ["upload", "add document"],
  },
];

// Helper to flatten all navigation items for search
export function getAllNavItems(): NavItemConfig[] {
  const items: NavItemConfig[] = [...coreNavigation];

  for (const section of navigationSections) {
    for (const item of section.items) {
      items.push(item);
      if (item.items) {
        items.push(...item.items);
      }
    }
  }

  items.push(settingsNavigation);
  if (settingsNavigation.items) {
    items.push(...settingsNavigation.items);
  }

  return items;
}
