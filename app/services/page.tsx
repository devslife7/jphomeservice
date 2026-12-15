import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/services"
import AnimateOnScroll from "@/components/ui/AnimateOnScroll"

export const metadata: Metadata = {
  title: "Services | JP Home Services",
  description:
    "Complete home remodeling solutions — painting, carpentry, plumbing, electrical, decks, fences, landscaping, and more.",
}

export default function ServicesPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] pt-16 md:pt-20">
      <div className="site-container text-center">
        <p className="eyebrow">Our Services</p>
        <h1 className="section-title">Home Remodeling, Repairs and Maintenance</h1>
      </div>

      {/* Services grid */}
      <AnimateOnScroll>
        <section className="py-12 md:py-16 lg:py-20">
          <div className="site-container">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
              {categories.map((category) => (
                <div
                  key={category.number}
                  id={category.id}
                  className="overflow-hidden rounded-md bg-surface-subtle ring-1 ring-black/[0.04]"
                >
                  {/* Category image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute bottom-3 left-4 font-mono text-xs font-semibold tracking-widest text-white/70">
                      {category.number}
                    </span>
                  </div>

                  <div className="p-6 md:p-8">
                    <h2 className="mb-6 text-xl font-bold tracking-tight text-foreground md:text-2xl">
                      {category.title}
                    </h2>

                    {/* Service items */}
                    <div className="space-y-5">
                      {category.services.map((service) => (
                        <div key={service.name} className="flex gap-3">
                          <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <service.icon className="h-4 w-4" strokeWidth={1.5} />
                          </div>
                          <div>
                            <h3 className="text-[0.938rem] font-semibold text-foreground">
                              {service.name}
                            </h3>
                            <p className="mt-0.5 text-[0.85rem] leading-relaxed text-muted-foreground">
                              {service.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimateOnScroll>

      {/* CTA */}
      <AnimateOnScroll>
        <section className="pb-16 md:pb-24">
          <div className="site-container text-center">
            <h2 className="font-roboto text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Ready to transform your home?
            </h2>
            <div className="mt-6">
              <Link href="/#quote-form" className="btn-pill">
                Get a Free Estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </AnimateOnScroll>
    </main>
  )
}
