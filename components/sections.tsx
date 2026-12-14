import type { Section, SiteSettings } from "@/lib/content";
import { Button } from "./button";
import { Photo } from "./photo";
import { Lines, Paragraphs } from "./rich-text";
import { ContactForm } from "./contact-form";
import { YouTubeFeed } from "./youtube-feed";
import { InstagramPosts } from "./instagram-posts";

function Heading({ eyebrow, title, text, center = true }: { eyebrow?: string; title?: string; text?: string; center?: boolean }) {
  if (!eyebrow && !title && !text) return null;
  return (
    <div className={center ? "center" : undefined}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      {title && (
        <h2>
          <Lines text={title} />
        </h2>
      )}
      <Paragraphs text={text} className={center ? "muted" : undefined} />
    </div>
  );
}

function Wrapper({ section, children }: { section: Section; children: React.ReactNode }) {
  const bg = section.background && section.background !== "white" ? ` ${section.background}` : "";
  return (
    <section id={section.id} className={`section${bg}`}>
      {children}
    </section>
  );
}

function SectionView({ section, site, first }: { section: Section; site: SiteSettings; first: boolean }) {
  switch (section.type) {
    case "hero":
      return (
        <section id={section.id} className="hero">
          <div className="wrap hero-inner">
            <div>
              {section.eyebrow && <div className="eyebrow">{section.eyebrow}</div>}
              {first ? (
                <h1>
                  <Lines text={section.title} />
                </h1>
              ) : (
                <h2 className="h1">
                  <Lines text={section.title} />
                </h2>
              )}
              <Paragraphs text={section.text} />
              {section.button && (
                <div className="actions">
                  <Button button={section.button} />
                </div>
              )}
            </div>
            <Photo src={section.image} alt="" className="hero-img" sizes="(max-width: 850px) 100vw, 50vw" priority={first} />
          </div>
        </section>
      );

    case "cards": {
      const cols = section.columns === 4 ? " four" : "";
      return (
        <Wrapper section={section}>
          <div className="wrap">
            <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} />
            <div className={`grid${cols}`}>
              {(section.items ?? []).map((item, i) => (
                <article key={i} className={`card${section.style === "book" ? " book" : ""}`}>
                  <Photo
                    src={item.image}
                    alt={item.title}
                    className={section.style === "book" ? "book-cover" : "card-img"}
                    sizes="(max-width: 550px) 100vw, (max-width: 850px) 50vw, 33vw"
                  />
                  <div className="card-body">
                    {item.badge && section.style !== "book" && <span className="badge">{item.badge}</span>}
                    <h3>{item.title}</h3>
                    <Paragraphs text={item.text} />
                    {item.badge && section.style === "book" && <span className="badge">{item.badge}</span>}
                    <Button button={item.button} variant="link" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Wrapper>
      );
    }

    case "split": {
      const img = <Photo src={section.image} alt={section.title} className="split-img" sizes="(max-width: 850px) 100vw, 50vw" />;
      return (
        <Wrapper section={section}>
          <div className="wrap split">
            {section.imageSide !== "right" && img}
            <div>
              <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} center={false} />
              <Button button={section.button} />
            </div>
            {section.imageSide === "right" && img}
          </div>
        </Wrapper>
      );
    }

    case "stats":
      return (
        <Wrapper section={section}>
          <div className="wrap">
            <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} />
            <div className="statrow">
              {(section.items ?? []).map((s, i) => (
                <div key={i} className="stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Wrapper>
      );

    case "gallery":
      return (
        <Wrapper section={section}>
          <div className="wrap">
            <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} />
            <div className="gallery">
              {(section.images ?? []).map((g, i) => (
                <Photo key={i} src={g.image} alt={g.alt} className="gallery-img" sizes="(max-width: 550px) 100vw, 33vw" />
              ))}
            </div>
          </div>
        </Wrapper>
      );

    case "banner":
      return (
        <Wrapper section={section}>
          <div className="wrap">
            <div className="center">
              {section.eyebrow && <div className="eyebrow">{section.eyebrow}</div>}
              {section.title && (
                <h2>
                  <Lines text={section.title} />
                </h2>
              )}
              <Paragraphs text={section.text} />
              {section.button && (
                <p>
                  <Button button={section.button} />
                </p>
              )}
            </div>
          </div>
        </Wrapper>
      );

    case "social":
      return (
        <Wrapper section={section}>
          <div className="wrap split">
            <div>
              <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} center={false} />
              <div className="actions">
                {site.social?.instagram && <Button button={{ label: "Instagram", link: site.social.instagram }} />}
                {site.social?.youtube && <Button button={{ label: "YouTube", link: site.social.youtube, style: "outline" }} />}
                {site.social?.facebook && <Button button={{ label: "Facebook", link: site.social.facebook, style: "outline" }} />}
              </div>
            </div>
            <Photo src={section.image} alt={section.title} className="split-img" sizes="(max-width: 850px) 100vw, 50vw" />
          </div>
        </Wrapper>
      );

    case "youtube":
      if (!site.social?.youtubeChannelId) return null;
      return (
        <Wrapper section={section}>
          <div className="wrap">
            <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} />
            <YouTubeFeed channelId={site.social.youtubeChannelId} count={section.count ?? 6} channelUrl={site.social.youtube} />
            {site.social.youtube && (
              <p className="center feed-more">
                <a className="link" href={site.social.youtube} target="_blank" rel="noopener noreferrer">
                  More on our YouTube channel ↗
                </a>
              </p>
            )}
          </div>
        </Wrapper>
      );

    case "instagram":
      return (
        <Wrapper section={section}>
          <div className="wrap">
            <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} />
            <InstagramPosts posts={section.posts ?? []} />
            {site.social?.instagram && (
              <p className="center feed-more">
                <a className="link" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                  Follow us on Instagram ↗
                </a>
              </p>
            )}
          </div>
        </Wrapper>
      );

    case "contact":
      return (
        <Wrapper section={section}>
          <div className="wrap split top">
            <div>
              <Heading eyebrow={section.eyebrow} title={section.title} text={section.text} center={false} />
              <div className="card info-card">
                {section.cardTitle && <h3>{section.cardTitle}</h3>}
                <Paragraphs text={section.cardText} className="muted" />
                <p>
                  <strong>Email:</strong>{" "}
                  {site.contactEmail ? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : "[GitaWise contact email to confirm]"}
                </p>
              </div>
              <Photo src={section.image} alt="" className="split-img" sizes="(max-width: 850px) 100vw, 50vw" />
            </div>
            <ContactForm topics={section.topics ?? ["General Inquiry"]} email={site.contactEmail} />
          </div>
        </Wrapper>
      );

    default:
      return null;
  }
}

export function Sections({ sections, site }: { sections: Section[]; site: SiteSettings }) {
  return (
    <>
      {sections.map((s, i) => (
        <SectionView key={i} section={s} site={site} first={i === 0} />
      ))}
    </>
  );
}
