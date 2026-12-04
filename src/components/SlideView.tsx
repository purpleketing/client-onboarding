import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import type { Slide } from "@/lib/slides";
import { Icon } from "./Icon";

/**
 * One slide. Every slide has its own layout so the deck never repeats itself.
 * Everything inside is sized in em, so it scales with the stage.
 * The surfaces stay light and calm: white, warm beige and soft lilac, with
 * purple kept for accents. Little text: Alex explains the rest out loud.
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
            {slide.cards.map((card, i) => (
              <div key={card.tag} className={`layer${i === 1 ? " layer--tint" : ""}`}>
                <span className="tag">
                  <Icon name={card.icon} />
                  {card.tag}
                </span>
                <p>{card.text}</p>
                <ul className="chips">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      );

    case "setup":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="setup__main">
            <p className="kicker">{slide.kicker}</p>
            <h1 className="title">{slide.title}</h1>
            <article className="card setup__card">
              <h2>
                <Icon name={slide.icon} />
                {slide.heading}
              </h2>
              <p>
                <Rich text={slide.text} />
              </p>
            </article>
          </div>
          <div className="setup__photo">
            <div className="photo">
              <Image src={slide.photo} alt={slide.photoAlt} fill sizes="40vw" />
            </div>
          </div>
        </section>
      );

    case "training":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head">
            <p className="kicker">{slide.kicker}</p>
            <h1 className="title">{slide.title}</h1>
          </header>
          <ol className="train">
            {slide.items.map((item, i) => (
              <li key={item.title} className="card" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                <span className="train__num">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={item.icon} className="train__icon" />
                <h2>{item.title}</h2>
                {item.text ? <p>{item.text}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      );

    case "foundation":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="found__main">
            <h1 className="title">{slide.title}</h1>
            <div className="found__sum">
              {slide.parts.map((part, i) => (
                <Fragment key={part.phrase}>
                  {i > 0 ? (
                    <span className="found__plus" aria-hidden="true">
                      +
                    </span>
                  ) : null}
                  <div className="found__part">
                    <Icon name={part.icon} className="found__icon" />
                    <div>
                      <p className="found__phrase">
                        <mark>{part.phrase}</mark>
                      </p>
                      <p className="found__who">{part.who}</p>
                      <ul className="chips">
                        {part.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div className="found__photo">
            <div className="photo">
              <Image src={slide.photo} alt={slide.photoAlt} fill sizes="35vw" />
            </div>
          </div>
        </section>
      );

    case "timeline": {
      const at = (week: number) => `${((week - 0.5) / slide.weeks) * 100}%`;
      const called = new Set(slide.calls.map((c) => c.week));
      const label = (call: (typeof slide.calls)[number]) => {
        const align = call.week <= 2 ? "start" : call.week >= slide.weeks - 1 ? "end" : "center";
        return (
          <div key={call.week} className={`tl__label tl__label--${align}`} style={{ left: at(call.week), order: call.week }}>
            <strong>{call.label}</strong>
            {call.tag ? <span className="tl__tag">{call.tag}</span> : null}
            <p>{call.text}</p>
          </div>
        );
      };
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head head--wide">
            <h1 className="title">{slide.title}</h1>
            <p className="lead">{slide.subtitle}</p>
          </header>
          <div className="tl">
            <div className="tl__row tl__row--above">{slide.calls.filter((c) => c.place === "above").map(label)}</div>
            <div className="tl__track">
              <span className="tl__line" />
              {Array.from({ length: slide.weeks }, (_, i) => i + 1).map((week) =>
                called.has(week) ? (
                  <span key={week} className="tl__node" style={{ left: at(week) }}>
                    {week}
                  </span>
                ) : (
                  <span key={week} className="tl__dot" style={{ left: at(week) }} />
                ),
              )}
            </div>
            <div className="tl__months">
              {slide.months.map((month, i) => (
                <span key={month} style={{ left: `${(i / (slide.months.length - 1)) * 100}%` }}>
                  {month}
                </span>
              ))}
            </div>
            <div className="tl__row tl__row--below">{slide.calls.filter((c) => c.place === "below").map(label)}</div>
          </div>
          <p className="tl__note">
            <Icon name="chat" />
            <span>{slide.note}</span>
          </p>
        </section>
      );
    }

    case "anytime":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="any__head">
            <p className="kicker">{slide.kicker}</p>
            <h1 className="any__word">{slide.word}</h1>
            <p className="lead">{slide.text}</p>
          </header>
          <div className="any__list">
            <p className="kicker">{slide.listTitle}</p>
            <ul>
              {slide.items.map((item, i) => (
                <li key={item.text} className="card" style={{ animationDelay: `${0.2 + i * 0.08}s` }}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "timeoff":
      return (
        <section className={cls} aria-label={slide.label}>
          <header className="head">
            <h1 className="title">{slide.title}</h1>
          </header>
          <div className="off">
            {slide.cards.map((card) => (
              <article key={card.title} className="card off__card">
                <h2>
                  <Icon name={card.icon} />
                  {card.title}
                </h2>
                <div className="off__feature">
                  {"value" in card.feature ? (
                    <p className="off__figure">
                      <strong>
                        <CountUp value={card.feature.value} />
                      </strong>
                      <span>{card.feature.unit}</span>
                    </p>
                  ) : (
                    <Placeholder>{card.feature.placeholder}</Placeholder>
                  )}
                  <p className="off__caption">{card.feature.caption}</p>
                </div>
                <ul className="ticks">
                  {card.items.map((item) => (
                    <li key={item}>
                      <span className="tick">
                        <Icon name="check" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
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
          <ol className="pay">
            {slide.steps.map((step, i) => (
              <li key={step.when} className="card" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                <Icon name={step.icon} className="pay__icon" />
                <strong>{step.when}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="pay__extras">
            <p className="pill">
              <Icon name="repeat" />
              {slide.autopay}
            </p>
            <p className="pill pill--soft">
              <Icon name="heart" />
              {slide.thanks}
            </p>
          </div>
        </section>
      );

    case "referral":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="refer__main">
            <h1 className="title">
              {slide.titleTop} <span>{slide.titleBottom}</span>
            </h1>
            <p className="lead">{slide.intro}</p>
            <p className="kicker refer__ways-title">{slide.waysTitle}</p>
            <ul className="chips refer__ways">
              {slide.ways.map((way) => (
                <li key={way}>{way}</li>
              ))}
            </ul>
            <p className="refer__thanks">
              <Icon name="heart" />
              {slide.thanks}
            </p>
          </div>
          <div className="refer__rewards">
            {slide.rewards.map((reward, i) => (
              <article key={reward.title} className={`card reward${i === 1 ? " reward--tint" : ""}`}>
                <strong>
                  $<CountUp value={reward.amount} />
                </strong>
                <div>
                  <h2>{reward.title}</h2>
                  <p>{reward.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );

    case "affiliate":
      return (
        <section className={cls} aria-label={slide.label}>
          <div className="aff__main">
            <p className="kicker">{slide.kicker}</p>
            <h1 className="title">{slide.title}</h1>
            <p className="lead">{slide.lead}</p>
            <ol className="aff__steps">
              {slide.steps.map((step) => (
                <li key={step.title}>
                  <Icon name={step.icon} />
                  <div>
                    <h2>{step.title}</h2>
                    {step.text ? <p>{step.text}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="aff__example">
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
                {typeof team.email === "string" ? (
                  <a href={`mailto:${team.email}`}>
                    {team.email.split("@")[0]}@<wbr />
                    {team.email.split("@")[1]}
                  </a>
                ) : (
                  <Placeholder className="person__email">{team.email.placeholder}</Placeholder>
                )}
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

/** Text with ==highlighted== parts, drawn with the lilac highlighter. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("==").map((part, i) => (i % 2 === 1 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

/** Something Alex still has to send. Visible on purpose, so it is not forgotten. */
function Placeholder({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={className ? `ph ${className}` : "ph"}>[{children}]</span>;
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
