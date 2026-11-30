import Image from "next/image";
import { useEffect, useState } from "react";
import type { Slide } from "@/lib/slides";
import { Icon } from "./Icon";

/**
 * One slide. Every slide has its own layout so the deck never repeats itself.
 * Everything inside is sized in em, so it scales with the stage.
 * The surfaces stay light and calm: white, warm beige and soft lilac, with
 * purple kept for accents.
 */
export function SlideView({ slide }: { slide: Slide }) {
  const cls = `slide slide--${slide.kind}`;

  switch (slide.kind) {
    case "cover":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="cover__text">
            <Image className="cover__logo" src="/brand/logo-full-color.png" alt="Purple" width={360} height={318} priority />
            <p className="kicker">{slide.kicker}</p>
            <h1 className="title title--hero">{slide.title}</h1>
            <span className="rule" />
            <p className="lead">{slide.text}</p>
          </div>
          <div className="cover__frame">
            <div className="photo">
              <Image src={slide.photo} alt={slide.photoAlt} fill sizes="50vw" priority />
            </div>
          </div>
        </section>
      );

    case "layers":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="layers__intro">
            <p className="kicker">{slide.kicker}</p>
            <h1 className="title">{slide.title}</h1>
            <span className="rule" />
            <p className="layers__closing">{slide.closing}</p>
          </div>
          <div className="layers__stack">
            <div className="layer layer--you">
              <span className="tag">
                <Icon name="user" />
                {slide.you.tag}
              </span>
              <p>{slide.you.text}</p>
              <ul className="chips">
                {slide.you.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="layer layer--purple">
              <span className="tag">
                <Icon name="shield" />
                {slide.purple.tag}
              </span>
              <h2>{slide.purple.heading}</h2>
              <ul>
                {slide.purple.items.map((item) => (
                  <li key={item}>
                    <span className="tick">
                      <Icon name="check" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );

    case "pillars": {
      const [first, ...rest] = slide.items;
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head">
            <h1 className="title">{slide.title}</h1>
            <p className="lead">{slide.subtitle}</p>
          </header>
          <div className="pillars">
            <article className="pillar pillar--feature">
              <div className="photo">
                <Image src={slide.photo} alt={slide.photoAlt} fill sizes="40vw" />
              </div>
              <div className="pillar__body">
                <span className="pillar__num">01</span>
                <div>
                  <h2>
                    <Icon name={first.icon} />
                    {first.title}
                  </h2>
                  <p>{first.text}</p>
                </div>
              </div>
            </article>
            {rest.map((item, i) => (
              <article key={item.title} className="pillar">
                <div className="pillar__body">
                  <span className="pillar__num">{String(i + 2).padStart(2, "0")}</span>
                  <div>
                    <h2>
                      <Icon name={item.icon} />
                      {item.title}
                    </h2>
                    <p>{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    case "foundation":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="foundation__photo">
            <div className="photo">
              <Image src={slide.photo} alt={slide.photoAlt} fill sizes="35vw" />
            </div>
          </div>
          <div className="foundation__main">
            <header className="head">
              <h1 className="title">{slide.title}</h1>
              <p className="lead">{slide.subtitle}</p>
            </header>
            <div className="foundation__blocks">
              {slide.blocks.map((block) => (
                <article key={block.title} className="card">
                  <span className="badge">
                    <Icon name={block.icon} />
                  </span>
                  <h2>{block.title}</h2>
                  {block.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    case "calendar": {
      const called = new Map(slide.calls.map((c) => [c.week, c]));
      const weeks = Array.from({ length: slide.weeks }, (_, i) => i + 1);
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head head--wide">
            <h1 className="title">{slide.title}</h1>
            <p className="cal__sub">{slide.subtitle}</p>
          </header>
          <ol className="cal">
            {weeks.map((week, i) => {
              const call = called.get(week);
              return (
                <li key={week} className={call ? "is-call" : undefined} style={{ animationDelay: `${0.15 + i * 0.04}s` }}>
                  <strong>{call ? call.label : `Week ${week}`}</strong>
                  {call?.tag ? <span className="cal__tag">{call.tag}</span> : null}
                  {call ? <p>{call.text}</p> : null}
                </li>
              );
            })}
          </ol>
          <p className="cal__note">
            <Icon name="chat" />
            <span>{slide.note}</span>
          </p>
        </section>
      );
    }

    case "reasons":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="reasons__head">
            <h1 className="title title--big">{slide.title}</h1>
            <span className="rule" />
            <p className="lead">{slide.subtitle}</p>
            <div className="photo">
              <Image src={slide.photo} alt={slide.photoAlt} fill sizes="35vw" />
            </div>
          </header>
          <ul className="reasons__list">
            {slide.items.map((item, i) => (
              <li key={item.text} className="card" style={{ animationDelay: `${0.2 + i * 0.08}s` }}>
                <span className="badge">
                  <Icon name={item.icon} />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </section>
      );

    case "timeoff":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head">
            <h1 className="title">{slide.title}</h1>
          </header>
          <div className="timeoff">
            <article className="pto">
              <p className="kicker">{slide.pto.kicker}</p>
              <div className="pto__figure">
                <strong>
                  <CountUp value={slide.pto.value} />
                </strong>
                <div>
                  <span>{slide.pto.unit}</span>
                  <em>{slide.pto.caption}</em>
                </div>
              </div>
              <ul className="ticks">
                {slide.pto.items.map((item) => (
                  <li key={item}>
                    <span className="tick">
                      <Icon name="check" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="card holidays">
              <h2>
                <span className="badge">
                  <Icon name="sun" />
                </span>
                {slide.holidays.title}
              </h2>
              <p>{slide.holidays.intro}</p>
              <ul className="ticks">
                {slide.holidays.items.map((item) => (
                  <li key={item}>
                    <span className="tick">
                      <Icon name="check" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="holidays__closing">
                <Icon name="bell" />
                <span>{slide.holidays.closing}</span>
              </p>
            </article>
          </div>
        </section>
      );

    case "billing":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head">
            <p className="kicker">{slide.kicker}</p>
            <h1 className="title">{slide.title}</h1>
          </header>
          <div className="billing">
            {slide.items.map((item, i) => (
              <article key={item.title} className={`card bill${i === 1 ? " bill--tint" : ""}`}>
                <span className="badge">
                  <Icon name={item.icon} />
                </span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="billing__note">
            <Icon name="heart" />
            <span>{slide.note}</span>
          </p>
        </section>
      );

    case "referral":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="refer__main">
            <h1 className="title">
              {slide.titleTop} <span>{slide.titleBottom}</span>
            </h1>
            <p className="refer__intro">{slide.intro}</p>
            <div className="refer__rewards">
              {slide.rewards.map((reward, i) => (
                <article key={reward.title} className={`card reward${i === 1 ? " reward--tint" : ""}`}>
                  <strong>
                    $<CountUp value={reward.amount} />
                  </strong>
                  <h2>{reward.title}</h2>
                  <p>{reward.text}</p>
                </article>
              ))}
            </div>
            <p className="refer__thanks">
              <Icon name="heart" />
              {slide.thanks}
            </p>
          </div>
          <div className="refer__side">
            <p className="kicker">{slide.howTitle}</p>
            <ol className="refer__steps">
              {slide.steps.map((step) => (
                <li key={step.title}>
                  <Icon name={step.icon} />
                  <div>
                    <h2>{step.title}</h2>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <figure className="refer__example">
              <div className="browser">
                <div className="browser__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="browser__page">
                  <Image src={slide.example.image} alt={slide.example.imageAlt} fill sizes="45vw" />
                </div>
              </div>
              <figcaption>
                {slide.example.caption}
                <span>{slide.example.url}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      );

    case "contacts":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head head--wide">
            <h1 className="title">{slide.title}</h1>
          </header>
          <ul className="people">
            {slide.teams.map((team) => (
              <li key={team.name} className="card person">
                <div className="person__faces">
                  {team.people.map((person) => (
                    <span key={person.name} className="face">
                      <Image src={person.photo} alt={person.name} fill sizes="12vw" style={{ objectPosition: person.focus }} />
                    </span>
                  ))}
                </div>
                <p className="person__names">{team.people.map((person) => person.name).join(" · ")}</p>
                <h2>{team.name}</h2>
                <p>{team.text}</p>
                <a href={`mailto:${team.email}`}>
                  {team.email.split("@")[0]}@<wbr />
                  {team.email.split("@")[1]}
                </a>
              </li>
            ))}
          </ul>
        </section>
      );

    case "buyout":
      return (
        <section className={cls} aria-label={slide.label}>
          <span className="halo" aria-hidden="true">
            <b />
            <b />
          </span>
          <p className="kicker">{slide.kicker}</p>
          <h1 className="title">{slide.title}</h1>
          <p className="buyout__text">{slide.before}</p>
          <p className="buyout__amount">
            $<CountUp value={slide.amount} />
          </p>
          <p className="buyout__text">{slide.after}</p>
        </section>
      );
  }
}

/**
 * Counts up to the number when the slide opens. Screen readers get the final
 * value, and with reduced motion it shows the final value at once.
 */
function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(() => (typeof window === "undefined" ? value : 0));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    const duration = 1300;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span aria-hidden="true">{shown.toLocaleString("en-US")}</span>
      <span className="sr-only">{value.toLocaleString("en-US")}</span>
    </>
  );
}
