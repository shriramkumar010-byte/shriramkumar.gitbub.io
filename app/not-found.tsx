export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <h1><span>Page not found.</span> The link may be old or mistyped.</h1>
          <div className="buttons"><a href="/" className="btn">Go to home</a></div>
        </div>
      </div>
    </section>
  );
}
