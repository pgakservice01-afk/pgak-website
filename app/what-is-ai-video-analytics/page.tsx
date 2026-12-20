import BuyerPage, { BuyerCTA } from "@/components/b2b/Page";
import Architecture from "@/components/b2b/Architecture";
import PagePictureFigure from "@/components/PagePictureFigure";
import ProofVideo from "@/components/ProofVideo";
import { pageMeta } from "@/lib/seo";
import { faqSchema, guideArticleSchema } from "@/lib/schema";
import { FEATURE_PHOTOS } from "@/lib/feature-explorer";
import type { PagePicture } from "@/lib/page-pictures";
import { publishedProjects } from "@/lib/proof/projects";

/**
 * Pillar guide (Dec 2026). Semrush showed Staqu's most-linked page after its
 * homepage is one explainer on real-time AI video analytics (159 referring
 * domains). This is our own, more complete guide, written to be the page
 * others link to when they explain the subject. Informational intent only:
 * the commercial query "ai video analytics" stays with /ai-video-analytics.
 *
 * Same rules as the glossary (checked in lib/glossary.test.ts): no prices,
 * accuracy or detection rates, savings or customer results.
 */

const PATH = "/what-is-ai-video-analytics";
const PUBLISHED = "2026-12-20";

const TITLE = "What is AI video analytics? A complete guide";
const INTRO =
  "AI video analytics is software that watches camera video, recognises people, vehicles and objects, and applies rules to them, so a defined event, such as a person entering a restricted zone after hours, becomes an alert or a record someone can act on. It turns CCTV from footage you search after something goes wrong into information you can use while it is happening.";

/* ─── Pictures (owner, 20 Dec 2026: "add some pictures, it looks very boring").
 * Only pictures the site already publishes: the AI-generated feature-guide
 * illustrations, one illustrative insight cover, and PGAK's own recordings.
 * Every caption says what the picture is not. Grid pictures use 720px copies
 * in public/features/thumbs so the page stays light. */

const ai = (key: keyof typeof FEATURE_PHOTOS, subject: string): PagePicture => ({
  src: FEATURE_PHOTOS[key].src,
  alt: FEATURE_PHOTOS[key].alt,
  width: 1200,
  height: 800,
  kind: "ai",
  subject,
});

const HERO = ai("object-classification", "a person and a vehicle marked while a dog is left alone");
const EDGE = ai("edge-ai", "analytics running on a chip inside the camera");
const PRIVACY = ai("privacy-masking", "faces masked in an office lobby");

type Tile = { key: keyof typeof FEATURE_PHOTOS; label: string };
const thumb = (key: string) => `/features/thumbs/${key}-720.webp`;

const DETECT_TILES: Tile[] = [
  { key: "custom-text-alerts", label: "A person inside a forklift zone" },
  { key: "ppe-detection", label: "A missing helmet in a marked zone" },
  { key: "virtual-perimeter", label: "A boundary crossed after hours" },
  { key: "number-plates", label: "A number plate logged at a gate" },
  { key: "people-counting", label: "People counted in and out" },
  { key: "scene-change", label: "An exit newly blocked by cartons" },
];

const MODE_TILES: Tile[] = [
  { key: "smoke-flame", label: "Real time: visible smoke flagged as it happens, alongside detectors" },
  { key: "natural-language-search", label: "Search: finding a white van at the gate in recorded video" },
];

const AI_NOTE =
  "AI-generated illustrations. They explain the idea; they are not PGAK screenshots, customer sites or measured results.";

function Tiles({ tiles, cols, note }: { tiles: Tile[]; cols: 2 | 3; note: string }) {
  return (
    <figure className="m-0 my-8">
      <div className={`grid gap-4 ${cols === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
        {tiles.map((t) => (
          <div key={t.key}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb(t.key)}
              width={720}
              height={480}
              alt={FEATURE_PHOTOS[t.key].alt}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full rounded-[14px] border border-line object-cover"
            />
            <p className="mt-2 text-[0.92rem] font-semibold leading-snug text-ink">{t.label}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-[0.78rem] leading-snug text-ink-soft">{note}</figcaption>
    </figure>
  );
}

/** PGAK's own clips, through the same approval gate as the homepage. */
const RECORDING_IDS = ["dock-count", "ppe-assembly-line", "hot-work-flammable"];

export const metadata = pageMeta({
  title: "What Is AI Video Analytics? How It Works, Uses, Limits | Ai Alerto",
  description:
    "AI video analytics turns CCTV feeds into events people can act on. How it works, what it detects, edge vs cloud, its limits, privacy in India, and how to test it.",
  path: PATH,
  image: HERO.src,
  type: "article",
  publishedTime: PUBLISHED,
  keywords: [
    "what is ai video analytics",
    "what is video analytics",
    "how does video analytics work",
    "ai video analytics explained",
    "real-time video analytics",
    "cctv analytics guide",
  ],
});

const TOC: [string, string][] = [
  ["in-one-minute", "In one minute"],
  ["how-it-works", "How it works, step by step"],
  ["what-it-detects", "What it can detect"],
  ["real-recordings", "What it looks like on real cameras"],
  ["real-time-and-search", "Real-time alerts and searching recorded video"],
  ["where-it-runs", "Edge, on-premise or cloud"],
  ["what-it-needs", "What it needs from your cameras"],
  ["what-affects-results", "What affects the results"],
  ["what-it-cannot-do", "What it cannot do"],
  ["privacy-india", "Privacy and the law in India"],
  ["how-to-test", "How to test a supplier"],
  ["questions", "Questions to ask any supplier"],
  ["where-used", "Where it is used"],
  ["faq", "Frequently asked questions"],
];

const FAQS = [
  {
    q: "Is AI video analytics the same as CCTV?",
    a: "No. CCTV captures and records video. AI video analytics interprets that video and turns defined events into alerts, counts or records. Most analytics systems work alongside the CCTV a site already has.",
  },
  {
    q: "Do I need new cameras for AI video analytics?",
    a: "Often not. Many existing IP cameras and recorders provide a usable stream. Whether a given view works depends on its angle, distance, lighting and resolution for the event you care about, so it is checked camera by camera.",
  },
  {
    q: "How is it different from motion detection?",
    a: "Motion detection reacts to changing pixels, so shadows, rain, trees and headlights can all set it off. AI video analytics classifies what moved, a person, a vehicle or an animal, and then applies rules about where, when and for how long.",
  },
  {
    q: "Can AI video analytics work without the internet?",
    a: "Detection can run entirely on site when processing is on an edge device or an on-premise server. Sending alerts to phones or a remote control room needs some connectivity.",
  },
  {
    q: "Does AI video analytics mean face recognition?",
    a: "No. Most analytics detect that a person is present, where they are and what they are near, without identifying who they are. Face recognition is a separate capability with its own legal and consent questions.",
  },
  {
    q: "How long should a pilot run?",
    a: "Long enough to cover the conditions that matter on your site: day and night, busy and quiet shifts, and the weather your outdoor cameras face. Agree the length and the success measures in writing before it starts.",
  },
];

export default function Page() {
  return (
    <BuyerPage
      title={TITLE}
      intro={INTRO}
      path={PATH}
      eyebrow="AI ALERTO GUIDE"
      picture={HERO}
      schema={[
        {
          ...guideArticleSchema({ headline: TITLE, description: INTRO, path: PATH, image: HERO.src }),
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
        },
        faqSchema(FAQS),
      ]}
    >
      <p className="buyer-micro">Published 20 December 2026 · You are welcome to quote or link to this guide.</p>

      <nav aria-label="On this page" className="buyer-notice">
        <p className="kicker">On this page</p>
        <ol className="buyer-list glossary-list">
          {TOC.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="in-one-minute">
        <h2>In one minute</h2>
        <ul className="buyer-list glossary-list">
          <li>It works on video from cameras, very often the CCTV a site already has.</li>
          <li>A vision model finds people, vehicles and objects in each frame. Rules decide which of them matter.</li>
          <li>The output is an event: an alert, a count or a log entry, usually with the clip that shows it.</li>
          <li>Results depend on the camera view as much as on the software.</li>
          <li>A fair test runs on your own cameras and counts false alerts and missed events, not only the good ones.</li>
        </ul>
      </section>

      <section id="how-it-works">
        <h2>How AI video analytics works, step by step</h2>
        <ol className="buyer-list glossary-list">
          <li>
            <strong>Capture.</strong> Cameras record the scene. Most IP cameras and recorders share a live stream over{" "}
            <a href="/insights/rtsp-cctv-integration-explained">RTSP</a>, and{" "}
            <a href="/features/guides/onvif-integration">ONVIF</a> helps systems from different makers find and configure each other.
          </li>
          <li>
            <strong>Decode and sample.</strong> The stream is decoded into frames. Many systems analyse a selection of frames rather than
            every one, depending on how quickly the event of interest happens.
          </li>
          <li>
            <strong>Detect.</strong> A <a href="/glossary/vision-ai">vision AI</a> model finds and labels objects in each frame: a person, a
            vehicle, a forklift, a helmet, a number plate.
          </li>
          <li>
            <strong>Track.</strong> The system links detections from frame to frame, so it knows the person in one frame is the same person in
            the next, and which way they are moving.
          </li>
          <li>
            <strong>Apply rules.</strong> Zones, lines, schedules, distances and durations turn tracked objects into events. &ldquo;A person
            inside zone B between 10 pm and 6 am&rdquo; is a rule. So is &ldquo;a person within an agreed distance of a moving
            forklift&rdquo;.
          </li>
          <li>
            <strong>Deliver.</strong> The event goes to whoever acts on it: a supervisor&rsquo;s phone, a control-room screen, a siren, or a
            daily summary.
          </li>
          <li>
            <strong>Review and record.</strong> Someone confirms or dismisses the event, and the record and clip are kept for as long as your
            policy allows.
          </li>
        </ol>
        <Architecture />
      </section>

      <section id="what-it-detects">
        <h2>What AI video analytics can detect</h2>
        <Tiles tiles={DETECT_TILES} cols={3} note={`${AI_NOTE} Real recordings are in the next section.`} />
        <div className="buyer-table-wrap">
          <table className="buyer-table">
            <caption>Typical events by area. What works on a given site is confirmed on its own cameras.</caption>
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Typical events</th>
                <th scope="col">Where it is used</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Security</th>
                <td>
                  After-hours intrusion, line crossing at a boundary, <a href="/features/loitering-detection">loitering</a>,{" "}
                  <a href="/features/guides/tailgating">tailgating</a> at doors, <a href="/anpr-number-plate-recognition">number-plate logs</a>{" "}
                  at gates
                </td>
                <td>Perimeters, gates, warehouses, critical sites</td>
              </tr>
              <tr>
                <th scope="row">Safety</th>
                <td>
                  People too close to moving forklifts, missing helmet or vest in a marked zone, entry into machine zones, visible smoke or
                  flame as an early cue (alongside detectors, not instead of them)
                </td>
                <td>Plants, warehouses, docks</td>
              </tr>
              <tr>
                <th scope="row">Operations</th>
                <td>
                  <a href="/features/guides/people-counting">People counts</a> and occupancy, waiting time at counters or bays, vehicle time
                  at a dock, items counted across a line
                </td>
                <td>Dispatch bays, gates, counters, workstations</td>
              </tr>
              <tr>
                <th scope="row">Quality</th>
                <td>Visible defects at a fixed inspection station</td>
                <td>Production lines; scoped product by product</td>
              </tr>
              <tr>
                <th scope="row">Search</th>
                <td>Finding a person or vehicle in recorded video by description, time and place</td>
                <td>Investigations and audits</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="real-recordings">
        <h2>What it looks like on real cameras</h2>
        <p>
          Three short clips we recorded ourselves, on ordinary fixed cameras. Each one says the conditions it was recorded under and what it
          does not prove. Press play; none of them has sound.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {publishedProjects()
            .filter((p) => RECORDING_IDS.includes(p.id))
            .map((p) =>
              p.media.kind === "video" ? (
                <ProofVideo
                  key={p.id}
                  src={p.media.src}
                  poster={p.media.poster}
                  durationSeconds={p.media.durationSeconds}
                  title={p.title}
                  caption={p.description}
                  conditions={`${p.conditions} ${p.limits}`}
                />
              ) : null,
            )}
        </div>
        <p className="mt-6">
          <a href="/resources/evidence" className="text-link">
            See all our recorded demonstrations →
          </a>
        </p>
      </section>

      <section id="real-time-and-search">
        <h2>Real-time alerts and searching recorded video</h2>
        <p>
          Analytics does two different jobs. <strong>Real-time</strong> analytics raises an alert while the event is happening, so someone
          can act: stop a vehicle, send a guard, move a worker out of a forklift aisle. It needs low delay, a clear owner for every alert and
          a way to confirm the alert was received.
        </p>
        <p>
          <strong>Search</strong> works after the fact. The system indexes what it saw, so an investigator can find &ldquo;a white truck at
          gate 2 on Tuesday night&rdquo; without watching hours of footage. It needs the index to be kept, and access to it controlled.
        </p>
        <p>Many projects start with one of the two. Decide which problem you are solving first; it changes what you test.</p>
        <Tiles tiles={MODE_TILES} cols={2} note={AI_NOTE} />
      </section>

      <section id="where-it-runs">
        <h2>Where the processing runs: edge, on-premise or cloud</h2>
        <PagePictureFigure picture={EDGE} className="my-8 max-w-[640px]" />
        <div className="buyer-table-wrap">
          <table className="buyer-table">
            <caption>Deployment options. Many enterprise projects combine them.</caption>
            <thead>
              <tr>
                <th scope="col">Option</th>
                <th scope="col">How it works</th>
                <th scope="col">Suits</th>
                <th scope="col">Watch for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <a href="/features/guides/edge-ai">Edge</a>
                </th>
                <td>A device near the cameras, or the camera itself, runs the models. Only events leave the site.</td>
                <td>Sites with limited internet, privacy-sensitive areas</td>
                <td>How many streams each device can handle; maintenance of devices across sites</td>
              </tr>
              <tr>
                <th scope="row">On-premise server</th>
                <td>A server on site or in your data centre processes many streams.</td>
                <td>Large single sites, IT-managed environments</td>
                <td>Hardware sizing, who owns updates and backups</td>
              </tr>
              <tr>
                <th scope="row">Cloud</th>
                <td>Video or selected frames are sent to a cloud service for processing.</td>
                <td>Many small sites with good upload bandwidth</td>
                <td>Upload capacity, where data is stored and for how long</td>
              </tr>
              <tr>
                <th scope="row">Hybrid</th>
                <td>Detection on site; dashboards, event records and reports in the cloud.</td>
                <td>Multi-site enterprises</td>
                <td>A written map of what data goes where</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="what-it-needs">
        <h2>What it needs from your cameras and site</h2>
        <ul className="buyer-list glossary-list">
          <li>A camera that actually sees the place where the event happens, from a usable angle and height.</li>
          <li>
            Enough detail on the target. Reading a number plate needs far more pixels on the plate than noticing that a person is present.
          </li>
          <li>Light at night: infrared or white light that covers the zone you care about.</li>
          <li>
            A stable stream and enough network capacity. Use the <a href="/resources/storage-bandwidth">storage and bandwidth estimator</a>{" "}
            to size it.
          </li>
          <li>Power, space and cooling for any processing hardware.</li>
          <li>A named person who receives each type of alert and is expected to act on it.</li>
        </ul>
        <p>
          The <a href="/platform/compatibility">camera compatibility self-check</a> helps you spot likely blockers before anyone visits your
          site.
        </p>
      </section>

      <section id="what-affects-results">
        <h2>What affects the results</h2>
        <ul className="buyer-list glossary-list">
          <li>Scene conditions: glare, rain, dust, fog, steam and sudden changes in light</li>
          <li>Crowding and obstruction by racks, vehicles and other people</li>
          <li>Distance from the camera and the size of the target in the image</li>
          <li>Compression and low bitrates that blur fine detail</li>
          <li>How different the site is from the conditions the model learned from: uniforms, vehicles, layouts</li>
          <li>Configuration: zones drawn too tight or too loose, schedules that do not match shifts</li>
        </ul>
        <p>
          Any results figure a supplier quotes describes only the conditions it was measured in. Ask what those conditions were, then test
          on yours.
        </p>
      </section>

      <section id="what-it-cannot-do">
        <h2>What AI video analytics cannot do</h2>
        <ul className="buyer-list glossary-list">
          <li>It cannot see what the camera cannot see.</li>
          <li>It does not prevent anything by itself. A person, or a connected device, has to act on the alert.</li>
          <li>
            It cannot confirm things that are not visible, such as whether a machine is isolated (see{" "}
            <a href="/glossary/lockout-tagout-loto">lockout/tagout</a>) or whether a gas is present.
          </li>
          <li>
            It will raise some <a href="/features/false-alarm-filtering">false alarms</a> and miss some events. The useful questions are how
            many, on your views, and whether your team can work with that.
          </li>
          <li>It does not make an unclear or excessive purpose lawful.</li>
        </ul>
        <p>
          For more detail, read <a href="/capabilities-explained">what CCTV analytics can and cannot do</a>.
        </p>
      </section>

      <section id="privacy-india">
        <h2>Privacy and the law in India</h2>
        <p>
          Video that shows identifiable people can contain personal data. India&rsquo;s Digital Personal Data Protection Act, 2023 is
          coming into force in phases, so plan any analytics project around a clear purpose, notice to the people recorded, controlled access
          and a defined retention period. Treat face recognition as a separate decision from detection.
        </p>
        <PagePictureFigure picture={PRIVACY} className="my-8 max-w-[640px]" />
        <p>This guide is not legal advice. Review the actual deployment with your adviser. These explainers help you prepare:</p>
        <ul className="buyer-list glossary-list">
          <li>
            <a href="/insights/is-ai-cctv-legal-in-india-dpdp-act">Is AI CCTV legal in India? Consent and the DPDP Act</a>
          </li>
          <li>
            <a href="/insights/cctv-workplace-privacy-india">CCTV and workplace privacy in India</a>
          </li>
          <li>
            <a href="/insights/cctv-signage-requirements-india">CCTV signage requirements in India</a>
          </li>
          <li>
            <a href="/features/guides/privacy-masking">Privacy masking</a>
          </li>
        </ul>
      </section>

      <section id="how-to-test">
        <h2>How to test a supplier: a pilot on your own cameras</h2>
        <figure className="my-8 max-w-[760px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/insights/covers/top-ai-video-analytics-for-factories.webp"
            width={1600}
            height={900}
            alt="Illustration of a factory control room where a supervisor reviews camera views and alerts on large screens"
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-[18px] border border-line object-cover"
          />
          <figcaption className="mt-2 text-[0.78rem] leading-snug text-ink-soft">
            Illustrative image of a factory control room. It does not show a PGAK product screen, customer site or installation. In a
            pilot, the people who will act on the alerts are the ones who review them.
          </figcaption>
        </figure>
        <ol className="buyer-list glossary-list">
          <li>Pick the few camera views where the problem actually happens, not the easiest views on site.</li>
          <li>Write down each event in one sentence: who or what, where, when, and for how long.</li>
          <li>Agree who receives each alert and what they are expected to do.</li>
          <li>Run the pilot before tuning and again after tuning, across the shifts and conditions that matter.</li>
          <li>
            Count three things: useful alerts, false alerts, and missed events. Misses only show up if someone reviews footage of the
            periods with no alerts.
          </li>
          <li>Decide on rollout from those counts, on your views, rather than on a demonstration somewhere else.</li>
        </ol>
        <p>
          The <a href="/resources/evaluation-method">pilot test worksheet</a> sets this out as a form you can print and share with suppliers.
        </p>
      </section>

      <section id="questions">
        <h2>Questions to ask any supplier</h2>
        <ol className="buyer-list glossary-list">
          <li>Which of my camera views can you use as they are, and which need changes?</li>
          <li>Where will processing run, and what hardware does that need on my sites?</li>
          <li>How will false alerts and missed events be counted during the pilot?</li>
          <li>Who receives alerts, and how is receipt confirmed?</li>
          <li>What happens when a camera goes offline, is moved or is blocked?</li>
          <li>Where is video stored, for how long, and who can see it?</li>
          <li>Do you need camera passwords, and how will access be granted and removed?</li>
          <li>Which integrations, with our VMS, alarms or ERP, already exist, and which would be custom work?</li>
          <li>Who tunes the rules after go-live, and what does ongoing support include?</li>
          <li>What will the cost depend on: cameras, analytics types, hardware, integration or support?</li>
        </ol>
      </section>

      <section id="where-used">
        <h2>Where AI video analytics is used</h2>
        <div className="buyer-links">
          <article>
            <h3>Manufacturing plants</h3>
            <p>Forklift proximity, PPE in marked zones, machine-zone entry and visual checks at a line station.</p>
            <a href="/ai-video-analytics/safety">AI Safety →</a>
          </article>
          <article>
            <h3>Warehouses and logistics</h3>
            <p>Dock activity, dispatch counts, vehicle time at bays and after-hours intrusion.</p>
            <a href="/ai-video-analytics/dispatch">AI Dispatch →</a>
          </article>
          <article>
            <h3>Gates and perimeters</h3>
            <p>Boundary crossing, restricted areas and a searchable number-plate log at the gate.</p>
            <a href="/ai-video-analytics/security">AI Security →</a>
          </article>
          <article>
            <h3>Counters, bays and stations</h3>
            <p>People counts, occupancy and waiting time, so bottlenecks show up as numbers.</p>
            <a href="/ai-video-analytics/productivity">AI Productivity →</a>
          </article>
          <article>
            <h3>Production quality</h3>
            <p>Visual defect checks at a fixed station, scoped product by product.</p>
            <a href="/ai-video-analytics/quality">AI Quality (pilot) →</a>
          </article>
          <article>
            <h3>Words used in this guide</h3>
            <p>Plain definitions of vision AI, edge AI, ONVIF, near miss, line of fire and more.</p>
            <a href="/glossary">Glossary →</a>
          </article>
        </div>
      </section>

      <section className="buyer-notice">
        <h2>How Ai Alerto approaches it</h2>
        <p>
          Ai Alerto, by PGAK, runs AI video analytics on the CCTV you already have, in five solution areas: dispatch, safety, security,
          productivity and quality. The first four are demonstrated live on a call or on footage from your own cameras. Quality is offered
          as a pilot programme. Every rollout starts with a test on your views that records useful, false and missed alerts.
        </p>
        <p>
          <a href="/ai-video-analytics" className="text-link">
            Explore Ai Alerto AI video analytics →
          </a>
        </p>
      </section>

      <section id="faq" aria-labelledby="faq-h">
        <h2 id="faq-h">Frequently asked questions</h2>
        <div className="buyer-faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <BuyerCTA label="Book a free assessment" href="/enterprise-assessment" />
    </BuyerPage>
  );
}
