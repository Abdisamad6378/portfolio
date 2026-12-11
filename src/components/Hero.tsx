import Image from "next/image";
import { owner, stats } from "@/data/site";
import Clock from "./Clock";

function Name({ hidden = false }: { hidden?: boolean }) {
  const inner = (
    <>
      <span className="chars">
        abdis<span className="pf">a</span>mad
      </span>
      <br />
      <span className="chars org">.dev</span>
    </>
  );
  // Two copies of the name: the front one sits over the photo and fades out
  // above shoulder height, revealing the back copy that sits behind the photo.
  return hidden ? (
    <div className="word wback" aria-hidden="true">{inner}</div>
  ) : (
    <h1 className="word" aria-label={owner.domain}>{inner}</h1>
  );
}

const marquee = (
  <span>
    Full-stack <b>✦</b> TypeScript <b>✦</b> Nairobi <b>✦</b>&nbsp;
  </span>
);

export default function Hero() {
  return (
    <section id="header" className="pad">
      <div className="back" aria-hidden="true">
        <div className="bx">
          <div className="bgm">
            <div>{marquee}</div>
            <div>{marquee}</div>
          </div>
          <div className="halo"></div>
          <div className="floor"></div>
        </div>
      </div>

      <div className="seq">
        <div className="sticky">
          <div className="pwrap">
            <div className="portrait">
              <Image
                id="me"
                src="/images/me-cut-shadow.webp"
                alt={owner.name}
                width={574}
                height={1154}
                priority
                style={{ width: "auto", height: "105.484%" }}
              />
            </div>
            <div className="chip c1" data-d="1.2"><i></i>TypeScript</div>
            <div className="chip c2" data-d="1.6"><i></i>M-Pesa Daraja <small>API</small></div>
            <div className="chip c3" data-d="0.9"><i></i>React + Node</div>
            <div className="code" data-d="0.7" aria-hidden="true">
              <b>const</b> dev: <u>Developer</u> = {"{"}
              <br />&nbsp;&nbsp;name: <em>&quot;Abdisamad&quot;</em>,
              <br />&nbsp;&nbsp;city: <em>&quot;Nairobi&quot;</em>,
              <br />&nbsp;&nbsp;shipping: <b>true</b>
              <br />{"}"}<span className="cur"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="head">
        <div className="head-top reveal-group">
          <div>
            <h6>{owner.domain}</h6>
            <div className="availrow">
              <span className="avail"><i></i>Available for work</span>
              <a className="btn talkbtn" href="#contact" data-cur="Say hi"><span>Let&apos;s talk</span></a>
            </div>
          </div>
          <div>
            <h6 style={{ textAlign: "right" }}>portfolio 2026</h6>
            <div className="scrollcue">Scroll<span></span></div>
          </div>
        </div>
        <div className="head-bot">
          <div className="intro reveal-group">
            <h6>Hi there</h6>
            <p>
              <svg className="star" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="currentColor" d="M24 0c1.6 13.2 10.8 22.4 24 24-13.2 1.6-22.4 10.8-24 24-1.6-13.2-10.8-22.4-24-24C13.2 22.4 22.4 13.2 24 0z" />
              </svg>
              <span>I turn ideas into full-stack web apps, <br />typed, tested and shipped.</span>
            </p>
          </div>
          <div className="line"></div>
          <div className="wordwrap">
            <Name />
            <Name hidden />
          </div>
        </div>
      </div>

      <div id="info">
        <h6>Info</h6>
        <div className="stats">
          {stats.slice(0, 2).map((s) => <Stat key={s.label} {...s} />)}
          <div className="stat"><h6>Timezone</h6><h6><Clock /></h6></div>
          {stats.slice(2).map((s) => <Stat key={s.label} {...s} />)}
          <a className="btn" href="#work" data-cur="Go"><span>View work</span></a>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string[] }) {
  return (
    <div className="stat">
      <h6>{label}</h6>
      <h6>
        {value.map((v, i) => (
          <span key={v}>{i > 0 && <br />}{v}</span>
        ))}
      </h6>
    </div>
  );
}
