import Panel from "./Panel";
import Frame from "./Frame";
import { invitation } from "@/config/invitation";

/** One scene per group (18 Candles, 18 Treasures, 18 Roses ...).
 *  A group with `perFrame` set is split over several frames. The first frame
 *  keeps the original section id, extra frames get "-p2", "-p3" ... */
export default function Eighteens() {
  const { eighteens: groups, age } = invitation;

  return (
    <>
      {groups.map((g, i) => {
        const alt = i % 2 === 1;
        const size = g.perFrame && g.perFrame > 0 ? g.perFrame : Math.max(g.people.length, 1);
        const pageCount = Math.max(1, Math.ceil(g.people.length / size));
        const baseId = i === 0 ? "eighteens" : `eighteens-${i + 1}`;

        return Array.from({ length: pageCount }, (_, p) => {
          const start = p * size;
          const page = g.people.slice(start, start + size);
          return (
            <Panel
              key={`${g.title}-${p}`}
              id={p === 0 ? baseId : `${baseId}-p${p + 1}`}
              tone={alt ? "rose" : "velvet"}
              rouge={alt}
              clusters={alt ? ["tr", "bl"] : ["tl", "br"]}
              butterflies={alt ? 0 : 1}
            >
              <Frame>
                <div className="ecard__num gold-text">{age}</div>
                <h2 className="script-title">{g.title}</h2>
                {g.subtitle && (
                  <p className="eyebrow">
                    {g.subtitle}
                    {pageCount > 1 ? ` · ${p + 1} of ${pageCount}` : ""}
                  </p>
                )}
                <div className="divider" />
                <ol className="ecard__list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {page.map((person, j) => (
                    <li key={`${person.name}-${start + j}`}>
                      <span className="ecard__n">{start + j + 1}.</span>{" "}
                      {!g.roleBelow && person.role && <em>({person.role}) </em>}
                      <span className="ecard__name">{person.name}</span>
                      {g.roleBelow && person.role && (
                        <span className="ecard__virtue">{person.role}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </Frame>
            </Panel>
          );
        });
      })}
    </>
  );
}