import { jobs, me, projects } from "@/lib/data";

/** Facts about the page in the schema.org format search engines read. Everything here is also on the page. */
export default function StructuredData({ title, description }: { title: string; description: string }) {
  const person = `${me.site}/#person`;
  const website = `${me.site}/#website`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": website, url: `${me.site}/`, name: me.name, inLanguage: "en", publisher: { "@id": person } },
      {
        "@type": "ProfilePage",
        "@id": `${me.site}/#page`,
        url: `${me.site}/`,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": website },
        mainEntity: { "@id": person },
      },
      {
        "@type": "Person",
        "@id": person,
        name: me.name,
        givenName: "Shriram",
        familyName: "Kumar",
        jobTitle: "Full-Stack Developer",
        description,
        url: `${me.site}/`,
        image: `${me.site}/assets/images/profile.jpg`,
        email: `mailto:${me.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Chandigarh", addressCountry: "IN" },
        worksFor: { "@type": "Organization", name: jobs[0].company },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Punjab Technical University" },
        knowsAbout: ["PHP", "Laravel", "React.js", "Vue.js", "AWS", "Docker", "MySQL", "REST API development", "Mobile app development"],
        sameAs: [me.linkedin, me.github],
      },
      {
        "@type": "ItemList",
        name: "Projects",
        itemListElement: projects.filter((p) => p.image).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.subtitle,
            image: `${me.site}${p.image}`,
            contributor: { "@id": person },
            ...(p.links[0]?.href.startsWith("http") ? { url: p.links[0].href } : {}),
          },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
