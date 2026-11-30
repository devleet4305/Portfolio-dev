import { Activity, Cloud, Workflow } from "lucide-react";

const highlights = [
  {
    icon: Workflow,
    title: "Delivery automation",
    copy: "Build repeatable CI/CD workflows that move changes from source control toward reliable releases.",
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure",
    copy: "Use containers and infrastructure as code to make environments easier to provision and maintain.",
  },
  {
    icon: Activity,
    title: "Operational visibility",
    copy: "Bring monitoring and observability into the workflow to help teams understand system health.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-shell scroll-mt-20">
      <div className="site-container">
        <div data-motion-reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow">About me</p>
          <h2 id="about-title" className="section-title mt-3">
            Building software and the systems that deliver it.
          </h2>
          <p className="section-copy mx-auto mt-5">
            I&apos;m a DevOps Engineer and Full-Stack Developer working across the
            software lifecycle: automating delivery pipelines, containerizing
            applications, managing infrastructure as code, and improving
            visibility into running systems. My web development background helps
            me connect application needs with practical infrastructure
            decisions. I care about repeatable deployments, maintainable
            systems, and dependable collaboration from development through
            production.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, copy }) => (
            <article key={title} className="surface h-full text-center" data-motion-reveal>
              <span className="mx-auto mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
