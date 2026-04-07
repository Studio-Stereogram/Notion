import React from "react";

export function SectionHeading({ eyebrow, title, body, align = "left" }) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}
