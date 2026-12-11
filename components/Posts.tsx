"use client";

import { useState } from "react";
import { posts } from "@/lib/data";

const FIRST = 5;

export default function Posts() {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className="posts">
        {posts.map((p, i) => {
          const outside = !p.href.startsWith("/");
          return (
            <article key={p.title} className="post" hidden={!all && i >= FIRST}>
              <p className="post-date">{p.date}</p>
              <div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                {outside ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>
                ) : (
                  <a href={p.href.slice(1)}>See related work</a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <button type="button" className="btn btn-line more" aria-expanded={all} onClick={() => setAll(!all)}>
        {all ? "Show fewer articles" : `Show all ${posts.length} articles`}
      </button>
    </>
  );
}
