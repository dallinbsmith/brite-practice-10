export type BlockType = "heading" | "text" | "image" | "video" | "button" | "callout" | "list" | "divider";

type BaseBlock = {
  id: string;
  type: BlockType;
};

export type HeadingBlock = BaseBlock & {
  type: "heading";
  level: 1 | 2 | 3;
  content: string;
};

export type TextBlock = BaseBlock & {
  type: "text";
  content: string;
  style?: "normal" | "emphasis" | "muted";
};

export type ImageBlock = BaseBlock & {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type VideoBlock = BaseBlock & {
  type: "video";
  src: string;
  title: string;
};

export type ButtonBlock = BaseBlock & {
  type: "button";
  label: string;
  url: string;
  variant: "primary" | "secondary";
};

export type CalloutBlock = BaseBlock & {
  type: "callout";
  content: string;
  variant: "info" | "warning" | "success";
  title?: string;
};

export type ListBlock = BaseBlock & {
  type: "list";
  style: "bullet" | "numbered";
  items: string[];
};

export type DividerBlock = BaseBlock & {
  type: "divider";
};

export type Block =
  | HeadingBlock
  | TextBlock
  | ImageBlock
  | VideoBlock
  | ButtonBlock
  | CalloutBlock
  | ListBlock
  | DividerBlock;

export type GuidePage = {
  id: string;
  title: string;
  blocks: Block[];
};

export const guidePage: GuidePage = {
  id: "page-medical",
  title: "Medical Benefits Overview",
  blocks: [
    {
      id: "block-1",
      type: "heading",
      level: 1,
      content: "Your Medical Benefits",
    },
    {
      id: "block-2",
      type: "text",
      content: "We're excited to offer you comprehensive medical coverage that keeps you and your family healthy. Review the options below to find the plan that works best for your needs.",
      style: "normal",
    },
    {
      id: "block-3",
      type: "callout",
      variant: "info",
      title: "Open Enrollment Deadline",
      content: "Remember to make your selections by March 15, 2026. After this date, changes can only be made during qualifying life events.",
    },
    {
      id: "block-4",
      type: "divider",
    },
    {
      id: "block-5",
      type: "heading",
      level: 2,
      content: "Plan Options",
    },
    {
      id: "block-6",
      type: "text",
      content: "We offer three medical plan options to fit different healthcare needs and budgets:",
      style: "normal",
    },
    {
      id: "block-7",
      type: "list",
      style: "bullet",
      items: [
        "HMO Plan - Lower premiums, requires referrals for specialists",
        "PPO Plan - More flexibility, higher premiums, no referral needed",
        "HDHP with HSA - Lowest premiums, paired with tax-advantaged savings account",
      ],
    },
    {
      id: "block-8",
      type: "image",
      src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
      alt: "Doctor with patient",
      caption: "All plans include access to our nationwide provider network",
    },
    {
      id: "block-9",
      type: "heading",
      level: 2,
      content: "Watch: Understanding Your Options",
    },
    {
      id: "block-10",
      type: "video",
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Medical Benefits Explained",
    },
    {
      id: "block-11",
      type: "callout",
      variant: "warning",
      content: "If you waive medical coverage, you will not be eligible to enroll until the next open enrollment period unless you experience a qualifying life event.",
    },
    {
      id: "block-12",
      type: "heading",
      level: 3,
      content: "Next Steps",
    },
    {
      id: "block-13",
      type: "list",
      style: "numbered",
      items: [
        "Review each plan's coverage details",
        "Use the cost calculator to estimate your expenses",
        "Compare provider networks",
        "Make your selection before the deadline",
      ],
    },
    {
      id: "block-14",
      type: "text",
      content: "Need help deciding? Our benefits team is here to assist you.",
      style: "emphasis",
    },
    {
      id: "block-15",
      type: "button",
      label: "Compare Plans",
      url: "/compare",
      variant: "primary",
    },
    {
      id: "block-16",
      type: "button",
      label: "Contact Benefits Team",
      url: "/contact",
      variant: "secondary",
    },
    {
      id: "block-17",
      type: "divider",
    },
    {
      id: "block-18",
      type: "text",
      content: "Coverage is effective the first of the month following your enrollment.",
      style: "muted",
    },
    {
      id: "block-19",
      type: "callout",
      variant: "success",
      title: "Preventive Care",
      content: "All plans cover preventive care at 100% with no deductible. This includes annual physicals, immunizations, and screenings.",
    },
  ],
};
