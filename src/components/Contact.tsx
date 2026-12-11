import { contact, credits, mailto, owner, whatsapp } from "@/data/site";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <footer id="contact">
      <div className="fbase">
        <div className="glow"></div>
        <div className="cta-top">
          <div>
            <h6 style={{ opacity: 0.6 }}>Hiring, or got a project?</h6>
            <h2 className="talk" style={{ marginTop: 18 }}>
              Let&apos;s build
              <br />
              something{" "}
              <span className="nw">
                <span className="pf org">t</span>ogether
              </span>
            </h2>
            <p className="pitch">
              I&apos;m open to junior full-stack and front-end roles, internships and freelance projects. Tell me
              what you&apos;re building and I&apos;ll reply within a day.
            </p>
          </div>
          <div className="ctas">
            <a className="btn" href={mailto(true)} data-cur="Mail"><span>Email me</span></a>
            <a className="btn ghost" href={whatsapp(true)} target="_blank" rel="noopener noreferrer" data-cur="Chat">
              <span>WhatsApp</span>
            </a>
            <a className="btn ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer" data-cur="Open">
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div>
          <div className="contact">
            <div className="stat">
              <h6>Email</h6>
              <h6><a href={mailto()}>{contact.email}</a> <CopyEmail email={contact.email} /></h6>
            </div>
            <div className="stat">
              <h6>WhatsApp</h6>
              <h6><a href={whatsapp()} target="_blank" rel="noopener noreferrer">{contact.whatsappDisplay}</a></h6>
            </div>
            <div className="stat">
              <h6>LinkedIn</h6>
              <h6><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">{contact.linkedinName}</a></h6>
            </div>
            <div className="stat">
              <h6>GitHub</h6>
              <h6><a href={contact.github} target="_blank" rel="noopener noreferrer">{contact.githubHandle}</a></h6>
            </div>
          </div>

          <div className="fword" aria-hidden="true">
            abdisamad<span className="org">.dev</span>
          </div>

          <div className="fbar">
            <span>© 2026 {owner.name} · Designed and built in {owner.city}</span>
            <nav className="flinks" aria-label="Footer">
              <a href="#about">About</a>
              <a href="#work">Work</a>
              <a href="#certificates">Certificates</a>
              <a href="#journey">Journey</a>
            </nav>
            <span><a href="#header" data-cur="Up">Back to top ↑</a></span>
          </div>

          <details className="credits">
            <summary>Photo credits</summary>
            <p>
              {credits.map((c, i) => (
                <span key={c.url}>
                  {i > 0 && " · "}
                  <a href={c.url} target="_blank" rel="noopener noreferrer">{c.title}</a> by {c.author},{" "}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a>
                </span>
              ))}
              . Both cropped and colour-graded.
            </p>
          </details>
        </div>
      </div>
    </footer>
  );
}
