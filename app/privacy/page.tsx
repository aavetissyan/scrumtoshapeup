import Link from "next/link";
import GuideShell from "@/components/guide/GuideShell";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { buildPrivacyMetadata } from "@/lib/seo";

export const metadata = buildPrivacyMetadata();

export default function PrivacyPage() {
  return (
    <>
      <PageStructuredData
        title="Privacy"
        description="How scrumtoshapeup.com uses Google Analytics (GA4) and Mixpanel for analytics and session recording."
        path="/privacy/"
      />
      <GuideShell pageName="privacy" activeChapterSlug={null}>
        <article className="prose-guide max-w-none">
          <header className="mb-10">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
              Privacy
            </h1>
            <p className="text-foreground/75 text-lg">
              A short note on how this site uses analytics.
            </p>
          </header>

          <section className="space-y-4">
            <p>
              This site uses Google Analytics (GA4) and Mixpanel to understand
              how people read the guide. That includes basic usage analytics and
              Mixpanel session recording.
            </p>
            <p>
              These tools may collect information such as pages viewed, scroll
              depth, clicks on outbound links, approximate location derived from
              IP, device or browser details, and on-page interactions. The goal
              is to improve the guide and the conversion paths around it, not to
              sell personal data.
            </p>
            <p>
              If you prefer not to be measured this way, you can use browser
              controls such as Do Not Track settings, an ad or tracker blocker,
              or private browsing.
            </p>
            <p>
              Questions about this page or the guide? Email{" "}
              <a
                href="mailto:aavetissyan@gmail.com"
                className="underline underline-offset-2"
              >
                aavetissyan@gmail.com
              </a>
              .
            </p>
          </section>

          <p className="mt-12">
            <Link
              href="/"
              className="font-medium text-foreground underline underline-offset-2"
            >
              Back to the guide
            </Link>
          </p>
        </article>
      </GuideShell>
    </>
  );
}
