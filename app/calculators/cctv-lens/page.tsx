import Link from "next/link";
import type { Metadata } from "next";

import CalculatorPage from "@/components/calc/CalculatorPage";
import LensCalc from "@/components/calc/LensCalc";
import { CALCULATORS } from "@/lib/calc/registry";
import { pageMeta } from "@/lib/seo";

const record = CALCULATORS.find((c) => c.id === "lens")!;

export const metadata: Metadata = pageMeta({
  title: "CCTV Lens Calculator: Field of View & Pixel Density | PGAK",
  description:
    "Estimate a CCTV camera's field of view, scene width, pixel density and lens needs. Use the planning results to prepare recorded-view checks on site.",
  path: record.path!,
  keywords: [
    "CCTV lens calculator",
    "camera field of view calculator",
    "CCTV pixel density calculator",
    "pixels per metre CCTV",
    "DORI distances",
  ],
});

const FAQ = [
  {
    q: "How do I calculate a CCTV camera's field of view?",
    a: "Horizontal angle of view = 2 × arctan(sensor width ÷ (2 × focal length)). A 2.8 mm lens on a sensor about 5.6 mm wide gives 2 × arctan(1) = 90°. The scene width at a distance is then 2 × distance × tan(angle ÷ 2): 20 m wide at 10 m for a 90° view. If the camera's datasheet gives the horizontal angle, use that instead, because real lenses are not ideal.",
  },
  {
    q: "What does pixels per metre mean for CCTV?",
    a: "It is how many pixels of the image fall across one metre of the scene at the target: the pixels across the image divided by the width the camera sees there. A 2560-pixel-wide camera seeing a 20 m wide scene gives 128 pixels per metre. More pixels per metre means more detail on a face or a number plate.",
  },
  {
    q: "How many pixels per metre do I need to identify a person?",
    a: "Commonly cited human image-review planning values are about 250 px/m for Identify, 125 for Recognise, 62.5 for Observe and 25 for Detect. These are pixel-density guidelines, not a guarantee of identification, number-plate reading or AI detection. Lighting, angle, motion, focus and compression still matter; check representative recorded footage for the intended task.",
  },
  {
    q: "Which lens do I need to identify people at 10 metres?",
    a: "To reach the 250 px/m planning threshold with a 4 MP camera (2560 pixels across) on a sensor about 5.6 mm wide, the calculation gives about 5.5 mm, a view of about 54° and a scene 10.24 m wide. This does not establish that a person can be identified in the recorded image. A 2 MP camera (1920 pixels across) on the same sensor needs about 7.3 mm (42°). The calculator works this out for your camera, distance and mounting height.",
  },
  {
    q: "Does mounting height change the detail?",
    a: "Yes. The camera sees along the line of sight, so a camera 4.6 m high looking at a face 1.6 m high, 4 m away on the plan, is really 5 m from it. A steep downward angle also shows the top of the head rather than the face, so identification views are usually set lower or further back.",
  },
  {
    q: "Why is the real picture worse than the calculator says?",
    a: "The calculator gives the geometric best case for an ideal lens. Video compression, low light and infrared, motion blur, focus, a dirty or scratched dome and the distortion at the edges of wide-angle lenses all reduce what you can see. Treat the result as a planning figure and check critical views with the camera on site.",
  },
];

export default function Page() {
  return (
    <CalculatorPage
      record={record}
      reviewed="30 November 2026"
      faq={FAQ}
      example={{
        inputs:
          "A 4 MP camera (2560 pixels across) with a 2.8 mm lens on a sensor about 5.6 mm wide, which is a 90° view, looking at a target 10 m away at the camera's own height.",
        result:
          "The scene is 20 m wide, giving 128 px/m in the Recognise planning band. The calculated threshold distances are 5.1 m for Identify, 10.2 m for Recognise, 20.5 m for Observe and 51.2 m for Detect. Reaching the 250 px/m planning threshold at 10 m requires about a 5.5 mm lens (54°) in this example. Verify the intended detail on representative recorded footage.",
      }}
      closing={
        <section className="sec pt-0">
          <div className="wrap">
            <div className="card p-7 sm:p-8">
              <h2 className="display text-[clamp(1.4rem,2.6vw,1.9rem)]">Planning a whole building?</h2>
              <p className="mt-3 max-w-[66ch] text-ink-soft">
                One camera is a calculation; a building is a layout. Our ELV design service works from
                your PDF drawings and returns a camera layout, a coverage and blind-spot report, a camera
                schedule in Excel and a 3D model, with the same detail levels used here. It works
                remotely, with site visits on request, and is priced by floor area after a scope review.
              </p>
              <p className="mt-5 flex flex-wrap gap-3">
                <Link href="/elv-consulting/sample-deliverables" data-cta="lens-calc-sample" className="btn btn-ghost">
                  See sample deliverables →
                </Link>
                <Link href="/elv-consulting#book-call" data-cta="lens-calc-book-call" className="btn btn-primary">
                  Book a call about your ELV design
                </Link>
              </p>
              <p className="mt-4 text-[0.88rem] text-ink-soft">
                The calculator stays free whether or not you get in touch.
              </p>
            </div>
          </div>
        </section>
      }
    >
      <LensCalc />
      <p className="mt-6">
        <Link href="/calculators/cctv-storage" className="text-link">
          How much storage will these cameras need? →
        </Link>
      </p>
    </CalculatorPage>
  );
}
