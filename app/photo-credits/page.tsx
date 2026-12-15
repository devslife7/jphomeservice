import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Photo Credits | JP Home Services",
  description: "Photographers and original sources for the Before & After gallery.",
}

export default function PhotoCreditsPage() {
  return (
    <main className="site-container py-16">
      <h1 className="section-title">Photo Credits</h1>
      <div className="max-w-prose space-y-6 [&_a]:text-green-800 [&_a]:underline [&_a]:underline-offset-4">
        <p>
          We cropped the photos in our <a href="/projects">Before &amp; After gallery</a> for
          side-by-side comparisons. The photographers shared them under the{" "}
          <a href="https://creativecommons.org/licenses/by/2.0/">Creative Commons Attribution 2.0</a> license.
        </p>
        <section>
          <h2 className="mb-2 text-xl">Kitchen Renovation</h2>
          <p><a href="https://www.flickr.com/photos/gamene/13875496075/">BEFORE AND AFTER: kitchen</a> by gamene</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl">Deck Restoration</h2>
          <p>
            <a href="https://www.flickr.com/photos/onefish2/2917020376/">Our House (before)</a> and{" "}
            <a href="https://www.flickr.com/photos/onefish2/2916174667/">Our House (after)</a> by Steve Fishman
          </p>
        </section>
      </div>
    </main>
  )
}
