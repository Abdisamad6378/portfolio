import Image from "next/image";
import { certificates, journey } from "@/data/site";

export function About() {
  return (
    <section id="about" className="pad">
      <h2 className="wave" id="wave">I build apps that work for real people</h2>
      <div className="line"></div>
      <div className="because reveal-group">
        <h6>Because</h6>
        <p>
          I&apos;m a full-stack developer from Nairobi who learned by shipping: a project every week, from my
          first HTML page to real-time dashboards, M-Pesa payments and an AI tool that writes documentation
          with Claude. TypeScript is my main language. I care about clean code, honest tests and products
          people actually use, and I&apos;m looking for a team where I can keep building and growing.
        </p>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section className="sec pad" id="certificates">
      <h2 className="sec-title reveal-chars">
        Certi<span className="pf">f</span>icates
      </h2>
      <div className="split">
        <h6>Verified by ALX</h6>
        <div className="certs">
          {certificates.map((c) => (
            <article className="cert" key={c.name}>
              <div className="img">
                <Image
                  src={c.image}
                  alt={`${c.name} certificate`}
                  width={1280}
                  height={720}
                  sizes="(max-width: 800px) 100vw, 40vw"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <div className="stat">
                <h6>
                  {c.name}
                  <br />
                  <span style={{ opacity: 0.6 }}>{c.issued}</span>
                </h6>
                <h6>
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" data-cur="Verify">
                    Verify ↗
                  </a>
                </h6>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="sec pad" id="journey" style={{ paddingTop: 0 }}>
      <h2 className="sec-title reveal-chars">
        J<span className="pf">o</span>urney
      </h2>
      <div className="split">
        <h6>Aug 2025 — today</h6>
        <div className="rows">
          {journey.map((m) => (
            <div className="stat" key={m.date + m.title}>
              <h6>{m.date}</h6>
              <div>
                <h6>{m.title}</h6>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
