import type { GuidePage, Block, HeadingBlock, TextBlock, ImageBlock, VideoBlock, ButtonBlock, CalloutBlock, ListBlock, DividerBlock } from "../data";
import "../index.css";

const cn = (...classes: ( boolean | string | undefined)[]) => classes.filter(Boolean).join(" ");

type GuideRendererProps = {
  page: GuidePage;
};

const HeadingBlock = ({ level, content }: HeadingBlock) => {
  const base = "heading-block";
  const levelClass = `heading-${level}`;
  return (
    <>
      {level === 1 && <h1 className={cn(base, levelClass)}>{content}</h1>}
      {level === 2 && <h2 className={cn(base, levelClass)}>{content}</h2>}
      {level === 3 && <h3 className={cn(base, levelClass)}>{content}</h3>}
    </>
  );
};

const TextBlock = ({ content, style }: TextBlock) => (
  <p className={cn("text", style ?? "normal")}>{content}</p>
);

const ImageBlock = ({ src, alt, caption }: ImageBlock) => (
  <figure className="image-container">
    <img src={src} alt={alt} className="image" />
    {caption && <figcaption className="image-caption">{caption}</figcaption>}
  </figure>
);

const VideoBlock = ({ src, title }: VideoBlock) => (
  <div className="video-wrapper">
    <iframe src={src} title={title} className="video absolute inset-0 w-full h-full" />
  </div>
);
const ButtonBlock = ({ label, url, variant }: ButtonBlock) => {
  return <a href={url} className={`button ${variant}`}>{label}</a>;
};
const CalloutBlock = ({ content, variant, title }: CalloutBlock) => (
  <div className={`callout ${variant}`}>
    {title && <h3>{title}</h3>}
    <p>{content}</p>
  </div>
);
const ListBlock = ({ items, style }: ListBlock) => {
  return <ul className={`list ${style}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
};
const DividerBlock = (_props: DividerBlock) => {
  return <hr className="divider" />;

};
export const GuideRenderer = ({ page }: GuideRendererProps) => {
  const renderBlock = (block: Block) => {
    switch (block.type) {
      case "heading":
        return <HeadingBlock key={block.id} {...block} />;
      case "text":
        return <TextBlock key={block.id} {...block} />;
      case "image":
        return <ImageBlock key={block.id} {...block} />;
      case "video":
        return <VideoBlock key={block.id} {...block} />;
      case "button":
        return <ButtonBlock key={block.id} {...block} />;
      case "callout":
        return <CalloutBlock key={block.id} {...block} />;
      case "list":
        return <ListBlock key={block.id} {...block} />;
      case "divider":
        return <DividerBlock key={block.id} {...block} />;
      default:
        return null;
    }
  };

  return (
    <article className="guide-page">
      <header className="guide-header">
        <h1>{page.title}</h1>
      </header>

      <div className="guide-content">
        {page.blocks.map((block) => (
          <div key={block.id} className="guide-block">
            {renderBlock(block)}
          </div>
        ))}
      </div>
    </article>
  );
};
