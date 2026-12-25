import Link from "next/link";
import GuideShell from "@/components/guide/GuideShell";
import AuthorCredit from "@/components/guide/AuthorCredit";
import AskAnnaCallout from "@/components/guide/AskAnnaCallout";
import ConversionCard from "@/components/guide/ConversionCard";
import SocialShare from "@/components/guide/SocialShare";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { chapters, overviewDescription } from "@/lib/chapters";
import { site } from "@/lib/content";
import { buildOverviewMetadata } from "@/lib/seo";

export const metadata = buildOverviewMetadata();

export default function Home() {
  return (
    <>
      <PageStructuredData
        title={site.title}
        description={overviewDescription}
        path="/"
      />
      <GuideShell pageName="overview" activeChapterSlug={null}>
        <article className="prose-guide">
          <header id="overview" className="mb-12 scroll-mt-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
              {site.title}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/75 font-light mb-6">
              {site.subtitle}
            </p>
            <AuthorCredit location="hero" />
            <p className="text-base text-foreground/75 border-l-2 border-primary/30 pl-4">
              {site.tagline}
            </p>
          </header>

          <section className="mb-12" aria-label="Introduction">
            <p>
              When we started our Shape Up transition, we weren&apos;t looking
              for a new methodology just to shake things up. We were a
              distributed team struggling with specific, persistent problems
              that our current Scrum implementation wasn&apos;t solving despite
              our continuous adaptations.
            </p>
            <p>
              We had always been mindful about adapting methodologies to our
              needs rather than following them blindly. We tried various
              approaches and adjusted them to our context. But we kept hitting
              the same walls: business context got lost between different teams,
              quarterly plans became obsolete within weeks, and the development
              process had become more about delivering features than solving
              user problems.
            </p>
            <p>
              This guide documents what we learned transitioning from Scrum to
              Shape Up. We discovered that the real transformation wasn&apos;t
              about the methodology itself - it was about finding principles
              that helped our team shift from feature delivery to
              problem-solving. Shape Up happened to be the catalyst that worked
              for our context, but the lessons we learned apply regardless of
              what framework you use.
            </p>
            <p>
              What we found most valuable wasn&apos;t following Shape Up
              perfectly, but understanding which problems we were actually
              trying to solve and adapting our approach accordingly. We kept
              what worked from Scrum, adopted what we needed from Shape Up, and
              discovered communication and bug management strategies that
              transformed how we work together.
            </p>
            <p>
              This guide shares those discoveries - not as prescriptions, but as
              experiences that might help if you&apos;re facing similar
              challenges.
            </p>
          </section>

          <AskAnnaCallout />

          <section className="mb-12" aria-labelledby="chapters-heading">
            <h2
              id="chapters-heading"
              className="font-display text-2xl font-semibold text-foreground mb-3"
            >
              Chapters
            </h2>
            <p className="text-foreground/75 mb-8">
              Read the full guide in order, or jump straight to the chapter that
              matches your current pain point.
            </p>
            <ol className="space-y-5 list-none p-0 m-0">
              {chapters.map((chapter, index) => (
                <li key={chapter.slug} className="border-b border-border/70 pb-5">
                  <Link
                    href={chapter.path}
                    className="group block no-underline hover:no-underline"
                  >
                    <span className="text-xs uppercase tracking-wide text-foreground/60">
                      Chapter {index + 1}
                    </span>
                    <span className="block font-display text-xl font-semibold text-foreground mt-1 group-hover:underline underline-offset-2">
                      {chapter.title}
                    </span>
                    <span className="block text-foreground/75 mt-2 leading-relaxed">
                      {chapter.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <ConversionCard />
          <SocialShare path="/" title={site.title} />
        </article>
      </GuideShell>
    </>
  );
}
