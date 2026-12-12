import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy · ${site.name}`,
  description: "What antifirm.com and the ANTIFIRM YouTube uploader collect, and what we do with it.",
};

const updated = "December 12, 2026";

const ext = "underline underline-offset-4 transition-colors hover:text-brand-lime";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
      <h2 className="label text-brand-lime">{title}</h2>
      <div className="grid max-w-[62ch] gap-4 text-[1.05rem] leading-relaxed text-text-secondary">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="container-page border-b border-rule py-14 md:py-16">
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-black uppercase leading-[0.95] [font-stretch:75%]">
            Privacy Policy
          </h1>
          <p className="label mt-4 text-text-secondary">Last updated {updated}</p>
          <p className="mt-6 max-w-[62ch] text-[1.15rem] leading-normal">
            The short version: we collect very little, we don’t sell anything, and we don’t track you around the web. This page
            covers antifirm.com and the ANTIFIRM podcast’s YouTube uploader app. It is run by the ANTIFIRM podcast, produced by
            Campbell Teague.
          </p>
        </div>
        <div className="container-page grid gap-12 py-14 md:py-16">
          <Section title="Newsletter">
            <p>
              If you sign up for Builders, Not Billers, the email address you enter goes to{" "}
              <a href="https://beehiiv.com/privacy" target="_blank" rel="noopener" className={ext}>beehiiv</a>, the service that
              sends the newsletter. We use it only to send you the newsletter. Every issue has an unsubscribe link, and
              unsubscribing stops the emails.
            </p>
          </Section>
          <Section title="Analytics">
            <p>
              We count visits with{" "}
              <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener" className={ext}>Cloudflare Web Analytics</a>,
              which doesn’t use cookies and doesn’t follow you across other sites. We see totals such as page views and
              referring sites, not who you are.
            </p>
          </Section>
          <Section title="Videos and players">
            <p>
              Episode pages embed videos from YouTube in its privacy-enhanced mode, so YouTube doesn’t set cookies until you
              press play. Once you do, YouTube’s own{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener" className={ext}>privacy policy</a>{" "}
              applies. Links to Spotify, Apple Podcasts and our social accounts take you to those services, which have their
              own policies.
            </p>
          </Section>
          <Section title="YouTube uploader">
            <p>
              We use a small app called Antifirm Uploader, built on the YouTube API Services, to upload and manage the
              ANTIFIRM podcast’s own videos. It signs in only to the ANTIFIRM YouTube channel. It doesn’t access, collect or
              store anyone else’s YouTube or Google data.
            </p>
            <p>
              Its sign-in token is stored only on our own computer. We never share, sell or transfer any YouTube data, and we
              use it for nothing other than publishing our own videos.
            </p>
            <p>
              By using the app’s YouTube features you are bound by the{" "}
              <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener" className={ext}>YouTube Terms of Service</a>,
              and Google’s handling of the data is covered by the{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener" className={ext}>Google Privacy Policy</a>.
              The account holder can revoke the app’s access at any time from{" "}
              <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener" className={ext}>Google’s security settings</a>.
            </p>
          </Section>
          <Section title="What we don’t do">
            <p>
              We don’t sell or rent personal information, we don’t run ads on this site, and we don’t use advertising or
              tracking cookies.
            </p>
          </Section>
          <Section title="Changes">
            <p>If this policy changes, we’ll update this page and the date at the top.</p>
          </Section>
          <Section title="Contact">
            <p>
              Questions about privacy, or want your newsletter email deleted? Reach us through{" "}
              <a href="https://campbellteague.com" target="_blank" rel="noopener" className={ext}>Campbell Teague</a>, which
              produces the show.
            </p>
          </Section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
