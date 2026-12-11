import Image from "next/image";
import type { Project } from "@/data/site";

/** Plain grid of projects, used only if the carousel cannot run on a browser. */
export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="pad" style={{ height: "auto", padding: "40px 0 80px" }}>
      <div className="certs">
        {projects.map((p) => (
          <a key={p.repo} href={p.repo} target="_blank" rel="noopener noreferrer" className="cert">
            <div className="img">
              <Image src={p.cover} alt={`${p.name}: ${p.category}`} width={1500} height={1000} sizes="(max-width: 800px) 100vw, 45vw" style={{ width: "100%", height: "auto" }} />
            </div>
            <div className="stat">
              <h6>
                {p.name}
                <br />
                <span style={{ opacity: 0.6, textTransform: "none" }}>{p.description}</span>
              </h6>
              <h6 className="org">GitHub ↗</h6>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
