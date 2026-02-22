# Practice 10: Guide Block Renderer

## Scenario
You're building the renderer for Brite's Guide Builder. Guides are composed of content blocks of different types (text, headings, images, videos, callouts, buttons, etc.). Your component needs to render each block appropriately based on its type.

## Your Task
Complete the `GuideRenderer` component to:

1. **Render different block types** - Handle each block type with appropriate markup
2. **Apply block styling** - Use the style properties from each block
3. **Handle interactive blocks** - Buttons should be clickable, videos playable
4. **Maintain content order** - Blocks render in their array order

## Data Structure
```typescript
type BlockType = "heading" | "text" | "image" | "video" | "button" | "callout" | "list" | "divider";

type BaseBlock = {
  id: string;
  type: BlockType;
};

type HeadingBlock = BaseBlock & {
  type: "heading";
  level: 1 | 2 | 3;
  content: string;
};

type TextBlock = BaseBlock & {
  type: "text";
  content: string;
  style?: "normal" | "emphasis" | "muted";
};

type ImageBlock = BaseBlock & {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

type VideoBlock = BaseBlock & {
  type: "video";
  src: string;
  title: string;
};

type ButtonBlock = BaseBlock & {
  type: "button";
  label: string;
  url: string;
  variant: "primary" | "secondary";
};

type CalloutBlock = BaseBlock & {
  type: "callout";
  content: string;
  variant: "info" | "warning" | "success";
  title?: string;
};

type ListBlock = BaseBlock & {
  type: "list";
  style: "bullet" | "numbered";
  items: string[];
};

type DividerBlock = BaseBlock & {
  type: "divider";
};

type Block = HeadingBlock | TextBlock | ImageBlock | VideoBlock | ButtonBlock | CalloutBlock | ListBlock | DividerBlock;
```

## Acceptance Criteria
- [ ] Each block type renders with appropriate HTML elements
- [ ] Headings use correct h1/h2/h3 based on level
- [ ] Images show with alt text and optional caption
- [ ] Buttons render as clickable links with correct variant styling
- [ ] Callouts show with variant-specific styling (info=blue, warning=yellow, success=green)
- [ ] Lists render as ul or ol based on style
- [ ] Unknown block types are handled gracefully

## Time Estimate
~45 minutes
# brite-practice-10
