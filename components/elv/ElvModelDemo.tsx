"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * The interactive 3D coverage model of a made-up building
 * (public/elv/sample-model.html), shown as a still picture until the visitor
 * asks for it. The model loads about 600 KB of 3D code, so it is never fetched
 * with the page: only after the click.
 */
export default function ElvModelDemo({ cta }: { cta: string }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="elv-demo">
      <div className="elv-demo__frame">
        {open ? (
          <iframe
            src="/elv/sample-model.html"
            title="Interactive 3D CCTV coverage model of a sample building"
            allow="fullscreen"
          />
        ) : (
          <button
            type="button"
            className="elv-demo__poster"
            onClick={() => setOpen(true)}
            data-cta={`${cta}-open-model`}
            aria-label="Open the interactive 3D coverage model"
          >
            <Image
              src="/elv/sample-model-poster.jpg"
              alt="3D model of a sample building with CCTV cameras, their coverage and blind spots"
              fill
              sizes="(max-width: 1180px) 100vw, 1132px"
            />
            <span className="elv-demo__play">
              <span aria-hidden="true">▶</span> Open the 3D model
            </span>
          </button>
        )}
      </div>
      <figcaption className="elv-demo__cap">
        Sample building made up for illustration, not a client project or an installed-site test. Its coverage figures use
        plan-view geometry; height, tilt, lighting and changing obstructions are not included in those percentages.{" "}
        <a href="/elv/sample-model.html" target="_blank" rel="noopener" data-cta={`${cta}-model-fullscreen`}>
          Open full screen
        </a>
      </figcaption>
    </figure>
  );
}
