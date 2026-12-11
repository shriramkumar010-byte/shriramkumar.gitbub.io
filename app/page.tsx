import ContactForm from "@/components/ContactForm";
import Posts from "@/components/Posts";
import ResumeLink from "@/components/ResumeLink";
import TechSphere from "@/components/TechSphere";
import { jobs, me, projects, services, skills, type Project } from "@/lib/data";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";

const CODE = [
  <><b>const</b> developer = {"{"}</>,
  <>{"  "}backend: <i>&quot;PHP Laravel&quot;</i>,</>,
  <>{"  "}frontend: <i>&quot;React.js&quot;</i>,</>,
  <>{"  "}cloud: <i>&quot;AWS&quot;</i>,</>,
  <>{"}"};</>,
];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p>{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Delivered({ p }: { p: Project }) {
  if (!p.points.length) return null;
  return (
    <details>
      <summary>What I delivered</summary>
      <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
    </details>
  );
}

function Links({ p }: { p: Project }) {
  if (!p.links.length) return null;
  return <div className="links">{p.links.map((l) => <Ext key={l.href} href={l.href}>{l.label}</Ext>)}</div>;
}

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const shown = projects.filter((p) => p.image);
  const others = projects.filter((p) => !p.image);
  return (
    <>
      <section id="home" className="home">
        <div className="hero">
          <div className="wrap">
            <div>
              <h1><span>Shriram Kumar.</span> Full-stack developer for web and mobile products.</h1>
              <p className="lead">
                I build with PHP Laravel, React.js and AWS, and own the work from the first client conversation to the
                live server and the app stores.
              </p>
              <div className="buttons">
                <a href="#projects" className="btn">View projects</a>
                <ResumeLink className="btn btn-line">Download resume</ResumeLink>
              </div>
              <div className="links">
                <a href={`mailto:${me.email}`}>{me.email}</a>
                <Ext href={me.linkedin}>LinkedIn</Ext>
                <Ext href={me.github}>GitHub</Ext>
              </div>
            </div>
            <figure className="portrait lit">
              <div className="portrait-in">
                <img src="/assets/images/profile.webp" width={390} height={510} fetchPriority="high" alt="Shriram Kumar, full-stack developer" />
                <figcaption>
                  <strong>Chandigarh, India</strong>
                  <span>Open to relocation and remote</span>
                </figcaption>
                <pre className="code" aria-hidden="true">
                  {CODE.map((line, i) => <code key={i} style={{ "--i": i } as CSSProperties}>{line}</code>)}
                </pre>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="bento">
          <div className="card lit about-main">
            <p>
              I have spent 4+ years building and shipping web and mobile applications. I built 10–12 projects from
              scratch and owned them end to end: scoping requirements with the client, designing the architecture,
              writing the code, and running the cloud servers.
            </p>
            <p>
              My work includes the government-backed PM-WANI public Wi-Fi platform, a student portal on
              Adventus.io&apos;s multi-tenant SaaS, and modular ERP and inventory systems. Today I&apos;m the sole
              technical owner at Allifyd Technology, building two Colifyd apps for Google Play and the App Store.
            </p>
          </div>
          <div className="card lit stat"><strong>4+ years</strong><span>building web and mobile applications</span></div>
          <div className="card lit stat"><strong>20+ projects</strong><span>live in production</span></div>
          <div className="card lit stat"><strong>99.9% uptime</strong><span>across 15+ AWS production servers</span></div>
          <div className="card lit stat"><strong>10 developers</strong><span>mentored through code reviews</span></div>
          <div className="card lit about-half">
            <h3>Education</h3>
            <p><strong>Bachelor of Technology (B.Tech)</strong><br />Punjab Technical University, 2018 – 2022</p>
            <p><strong>Senior Secondary (Class XII)</strong><br />V M Inter College</p>
          </div>
          <div className="card lit about-half">
            <h3>Certifications</h3>
            <p><strong>AWS Certified DevOps Engineer</strong><br />LinkedIn Learning</p>
            <p><strong>Docker Foundations Professional Certificate</strong><br />Docker, Inc.</p>
            <p><strong>Practical GitHub Actions</strong><br />LinkedIn Learning</p>
          </div>
        </div>
      </Section>

      <Section id="experience" title="Experience" lead="From junior developer to sole technical owner, across SaaS, government, healthcare and education.">
        <ol className="jobs">
          {jobs.map((j) => (
            <li key={j.company} className="job">
              <div className="job-when">
                <p>{j.dates}</p>
                <p>{j.place}</p>
              </div>
              <div>
                <h3>{j.title}</h3>
                <p className="job-company">{j.company}</p>
                <ul>
                  {j.points.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <div className="skills">
          <TechSphere />
          <dl>
            {skills.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="projects" title="Projects" lead="Platforms in use today, with the live site behind each one.">
        <div className="projects">
          {shown.map((p) => (
            <article key={p.name} className="card lit project">
              <img src={p.image} alt={p.alt} width={1280} height={700} loading="lazy" />
              <div className="project-body">
                <h3>{p.name}</h3>
                <p className="project-sub">{p.subtitle}</p>
                <p>{p.paragraphs[0]}</p>
                <Delivered p={p} />
                <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                <Links p={p} />
              </div>
            </article>
          ))}
        </div>
        <h3 className="sub-title">More projects</h3>
        <div className="others">
          {others.map((p) => (
            <article key={p.name}>
              <h4>{p.name}</h4>
              <p>{p.paragraphs[0]}</p>
              <p className="other-tech">{p.tech.join(", ")}</p>
              <Links p={p} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="services" title="Services" lead="What you can hire me for.">
        <div className="services">
          {services.map((s) => (
            <article key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="blog" title="Blog" lead="Notes from building SaaS, ERP and government platforms.">
        <Posts />
      </Section>

      <Section id="contact" title="Contact" lead="Tell me about the role or project.">
        <div className="contact">
          <ContactForm />
          <dl>
            <div><dt>Email</dt><dd><a href={`mailto:${me.email}`}>{me.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={`tel:${me.tel}`}>{me.phone}</a></dd></div>
            <div><dt>Location</dt><dd>{me.location}</dd></div>
            <div><dt>Profiles</dt><dd><Ext href={me.linkedin}>LinkedIn</Ext> and <Ext href={me.github}>GitHub</Ext></dd></div>
          </dl>
        </div>
      </Section>
    </>
  );
}
