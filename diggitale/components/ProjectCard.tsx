import React from "react";

type ProjectCardProps = {
  title: string;
  categoryName: string;
  description: string;
  image: string;
  url: string;
  tags?: string[];
};

export function ProjectCard({
  title,
  categoryName,
  description,
  image,
  url,
  tags,
}: ProjectCardProps) {
  return (
    <article className="work-card">
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} case study`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="work-card__image" src={image} alt={`${title} — project preview`} loading="lazy" />
      </a>
      <div className="work-card__body">
        <div className="work-card__category">{categoryName}</div>
        <h3 className="work-card__title">{title}</h3>
        <p className="work-card__desc">{description}</p>
        {tags ? (
          <div className="work-card__tags">
            {tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        ) : null}
        <a className="work-card__link" href={url} target="_blank" rel="noopener noreferrer">
          View live project →
        </a>
      </div>
    </article>
  );
}
