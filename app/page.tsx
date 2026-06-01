import Link from "next/link";
import type { Metadata } from "next";

// Per-page metadata — overrides the layout default for the homepage
export const metadata: Metadata = {
  alternates: {
    canonical: "https://your-domain.com", // ← swap once deployed
  },
};

// JSON-LD structured data — tells Google exactly what this page/site is
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://your-domain.com/#website",
      url: "https://your-domain.com",
      name: "Anonymous Stranger Chat",
      description:
        "Chat anonymously with random strangers online. No signup or registration required.",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://your-domain.com/chat",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://your-domain.com/#app",
      name: "Anonymous Stranger Chat",
      url: "https://your-domain.com",
      applicationCategory: "CommunicationApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Instantly connect with random strangers for anonymous text conversations. No account needed.",
      featureList: [
        "Anonymous chatting",
        "No registration required",
        "Instant random matching",
        "Private temporary conversations",
        "Free to use",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is anonymous stranger chat free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The platform is completely free to use with no hidden fees or subscriptions.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need an account to chat with strangers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. You can start chatting instantly without any registration or account creation.",
          },
        },
        {
          "@type": "Question",
          name: "Are the chats saved or recorded?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Chats are temporary and not permanently stored. Once you disconnect or skip to the next stranger, the conversation is gone.",
          },
        },
        {
          "@type": "Question",
          name: "Can I switch to another stranger?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Click the Next Stranger button at any time to instantly end the current conversation and get matched with someone new.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* Inject JSON-LD into <head> */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        {/* ── Hero ── */}
        <section className="mx-auto max-w-5xl px-6 py-24 text-center">
          {/* h1 must contain the primary keyword */}
          <h1 className="mx-auto mb-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight">
            Anonymous Stranger Chat – Talk To Random People Online
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-600">
            Chat instantly with random strangers online. No signup, no
            registration, and no accounts required. Meet new people through
            private text conversations and switch to a new stranger whenever you
            want.
          </p>

          <Link
            href="/chat"
            className="rounded-xl bg-blue-600 px-8 py-4 text-white hover:bg-blue-700"
          >
            Start Chatting Free
          </Link>
        </section>

        {/* ── Features ── */}
        {/* section id helps Google understand page structure */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="mx-auto max-w-5xl px-6 py-16"
        >
          <h2 id="features-heading" className="mb-8 text-3xl font-bold">
            Why Use Anonymous Stranger Chat?
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="mb-2 text-xl font-semibold">No Registration</h3>
              <p>
                Start chatting immediately without creating an account or
                sharing any personal information. Just click and connect.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="mb-2 text-xl font-semibold">Instant Matching</h3>
              <p>
                Get connected to a random stranger within seconds and start a
                conversation right away. No waiting rooms, no delays.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="mb-2 text-xl font-semibold">Complete Privacy</h3>
              <p>
                Conversations are temporary and disappear when users disconnect
                or skip to the next stranger. Nothing is permanently stored.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="mb-2 text-xl font-semibold">Free To Use</h3>
              <p>
                Chat with strangers online completely free of charge. No
                subscriptions, no ads, no paywalls — ever.
              </p>
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section
          id="how-it-works"
          aria-labelledby="how-heading"
          className="mx-auto max-w-5xl px-6 py-16"
        >
          <h2 id="how-heading" className="mb-6 text-3xl font-bold">
            How Anonymous Stranger Chat Works
          </h2>

          <p className="mb-4">
            Anonymous Stranger Chat is a simple platform that connects people
            from around the world through random text conversations. When you
            click Start Chatting, our matching system finds another available
            user and connects both participants instantly.
          </p>

          <p className="mb-4">
            Since no account is required, you can begin chatting immediately. If
            the conversation is not interesting, simply click{" "}
            <strong>Next Stranger</strong> and get matched with someone new in
            seconds.
          </p>

          <p>
            This makes the platform a great choice for meeting new people,
            casual conversations, language exchange, or simply passing the time.
            It is a modern, privacy-focused alternative to platforms like
            Omegle.
          </p>
        </section>

        {/* ── Privacy ── */}
        <section
          id="privacy"
          aria-labelledby="privacy-heading"
          className="mx-auto max-w-5xl px-6 py-16"
        >
          <h2 id="privacy-heading" className="mb-6 text-3xl font-bold">
            Privacy First Anonymous Chat
          </h2>

          <p className="mb-4">
            Privacy is one of the core principles of our platform. We do not
            require registration, usernames, email addresses, or profile
            creation of any kind.
          </p>

          <p className="mb-4">
            Messages are not permanently stored and all conversations are
            designed to be temporary by default.
          </p>

          <p>
            Once a user disconnects or moves to the next stranger, the previous
            conversation is no longer accessible to anyone.
          </p>
        </section>

        {/* ── FAQ ── */}
        {/* itemScope + itemType tells Google to render this as a rich FAQ result */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="mx-auto max-w-5xl px-6 py-16"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          <h2 id="faq-heading" className="mb-8 text-3xl font-bold">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8">
            <div
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 className="text-xl font-semibold" itemProp="name">
                Is anonymous chat free?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Yes. The platform is completely free to use with no hidden
                  costs or premium tiers.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 className="text-xl font-semibold" itemProp="name">
                Do I need an account to chat with strangers online?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  No. You can start chatting instantly without any registration
                  or account creation.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 className="text-xl font-semibold" itemProp="name">
                Are chats saved or recorded?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Chats are intended to be temporary and are not permanently
                  stored on any server.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 className="text-xl font-semibold" itemProp="name">
                Can I switch to another stranger?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Yes. Click the Next Stranger button at any time to instantly
                  end the current conversation and get matched with someone new.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="mb-6 text-3xl font-bold">
            Ready To Meet Someone New?
          </h2>

          <Link
            href="/chat"
            className="rounded-xl bg-blue-600 px-8 py-4 text-white hover:bg-blue-700"
          >
            Start Anonymous Chat Free
          </Link>
        </section>
      </main>
    </>
  );
}
