"use client";

import { useMemo, useState } from "react";

import { AssumptionNote, NumberField, Row } from "@/components/calc/fields";
import { formatNumber } from "@/lib/calc/engine";
import { RESOLUTIONS, SENSORS, computeLens, hfovFromLens } from "@/lib/calc/lens";

/** Lens, field of view and pixels per metre at a target, with reach and lens tables. */
export default function LensCalc() {
  const [pixels, setPixels] = useState<number | null>(2560);
  const [mode, setMode] = useState<"lens" | "angle">("lens");
  const [focal, setFocal] = useState<number | null>(2.8);
  const [sensorId, setSensorId] = useState<string>("1/2.8");
  const [customSensor, setCustomSensor] = useState<number | null>(null);
  const [angle, setAngle] = useState<number | null>(90);
  const [distance, setDistance] = useState<number | null>(10);
  const [camH, setCamH] = useState<number | null>(3);
  const [targetH, setTargetH] = useState<number | null>(1.6);

  const n = (v: number | null, d = 0) => (v === null ? d : v);
  const sensorW =
    sensorId === "custom" ? n(customSensor, 5.6) : SENSORS.find((s) => s.id === sensorId)?.widthMm ?? 5.6;
  const hfov = mode === "lens" ? (n(focal) > 0 ? hfovFromLens(n(focal), sensorW) : 0) : n(angle);

  const r = useMemo(
    () =>
      computeLens({
        horizontalPixels: n(pixels),
        hfovDeg: hfov,
        sensorWidthMm: sensorW,
        horizontalDistanceM: n(distance),
        cameraHeightM: n(camH),
        targetHeightM: n(targetH),
      }),
    [pixels, hfov, sensorW, distance, camH, targetH]
  );

  const angleError = hfov <= 0 || hfov >= 180 ? "The angle must be between 1° and 179°." : undefined;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card p-6 sm:p-7">
          <h2 className="text-[1.1rem] font-semibold">Your camera and target</h2>
          <div className="mt-5 flex flex-col gap-4">
            <NumberField
              label="Pixels across the image"
              unit="pixels"
              value={pixels}
              onChange={setPixels}
              min={320}
              max={8000}
              hint="The first number of the resolution, e.g. 2560 for a 2560 × 1440 (4 MP) camera."
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Common resolutions">
              {RESOLUTIONS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setPixels(p.h)}
                  aria-pressed={pixels === p.h}
                  className={`rounded-full border px-3 py-1 text-[0.8rem] ${
                    pixels === p.h ? "border-accent text-accent" : "border-line text-ink-soft hover:border-accent"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-[0.9rem] font-medium text-ink">Field of view from</legend>
              <label className="flex items-center gap-2 text-[0.9rem] text-ink-soft">
                <input type="radio" name="fov-mode" checked={mode === "lens"} onChange={() => setMode("lens")} />
                Lens focal length and sensor size
              </label>
              <label className="flex items-center gap-2 text-[0.9rem] text-ink-soft">
                <input type="radio" name="fov-mode" checked={mode === "angle"} onChange={() => setMode("angle")} />
                The horizontal angle on the datasheet (more accurate)
              </label>
            </fieldset>

            {mode === "lens" ? (
              <>
                <NumberField
                  label="Lens focal length"
                  unit="mm"
                  value={focal}
                  onChange={setFocal}
                  min={1}
                  max={100}
                  step={0.1}
                  hint="For a varifocal lens, try each end of its range."
                />
              </>
            ) : (
              <NumberField
                label="Horizontal angle of view"
                unit="degrees"
                value={angle}
                onChange={setAngle}
                min={1}
                max={179}
                step={0.5}
                error={angleError}
              />
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="lens-sensor" className="text-[0.9rem] font-medium text-ink">
                Sensor size
              </label>
              <select
                id="lens-sensor"
                className="field-input w-full"
                value={sensorId}
                onChange={(e) => setSensorId(e.target.value)}
              >
                {SENSORS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
                <option value="custom">Another width (type it in)</option>
              </select>
              {mode === "angle" && (
                <p className="text-[0.82rem] text-ink-soft">Used only for the focal lengths in the lens table.</p>
              )}
            </div>
            {sensorId === "custom" && (
              <NumberField
                label="Sensor active width"
                unit="mm"
                value={customSensor}
                onChange={setCustomSensor}
                min={1}
                max={40}
                step={0.01}
              />
            )}
            <NumberField
              label="Distance to the target on the floor plan"
              unit="m"
              value={distance}
              onChange={setDistance}
              min={0}
              max={300}
              step={0.5}
              slider
            />
            <NumberField label="Camera mounting height" unit="m" value={camH} onChange={setCamH} min={0} max={30} step={0.1} />
            <NumberField
              label="Height of what you need to see"
              unit="m"
              value={targetH}
              onChange={setTargetH}
              min={0}
              max={10}
              step={0.1}
              hint="About 1.6 m for a face, 0.5 m for a car number plate."
            />
          </div>
        </div>

        <div className="card p-6 sm:p-7">
          <h2 className="text-[1.1rem] font-semibold">At your target</h2>
          <div className="mt-4">
            <Row label="Pixels per metre" value={r.valid ? `${formatNumber(r.ppm, 1)} px/m` : "Check the inputs"} strong />
            <Row label="Detail level" value={r.valid ? r.band : "—"} strong />
            <Row label="Scene width at the target" value={r.valid ? `${formatNumber(r.sceneWidthM, 2)} m` : "—"} />
            <Row label="Line-of-sight distance" value={`${formatNumber(r.slantM, 2)} m`} />
            <Row label="Horizontal angle of view" value={hfov > 0 && hfov < 180 ? `${formatNumber(hfov, 1)}°` : "—"} />
            {mode === "angle" && (
              <Row label={`Equivalent focal length on a ${formatNumber(sensorW, 1)} mm sensor`} value={r.valid ? `${formatNumber(r.focalMm, 2)} mm` : "—"} />
            )}
          </div>
          <AssumptionNote>
            Pixels per metre = pixels across the image ÷ the width the camera sees at the target. The
            250, 125, 62.5 and 25 px/m bands are human image-review planning guidelines, not proof of
            identification or AI performance. This is an ideal-lens geometric estimate; lighting,
            motion, focus and compression affect actual detail. Check representative recorded views.
          </AssumptionNote>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card p-6 sm:p-7">
          <h2 className="text-[1.1rem] font-semibold">How far this camera reaches</h2>
          <p className="mt-2 text-[0.88rem] text-ink-soft">
            The calculated distance to each pixel-density planning threshold with these inputs; actual recorded detail needs a site check.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[0.9rem]">
              <thead>
                <tr className="border-b border-line text-ink-soft">
                  <th scope="col" className="py-2 pr-3 font-medium">Detail level</th>
                  <th scope="col" className="py-2 pr-3 font-medium">px/m</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Line of sight</th>
                  <th scope="col" className="py-2 font-medium">On the floor plan</th>
                </tr>
              </thead>
              <tbody>
                {r.reach.map((b) => (
                  <tr key={b.k} className="border-b border-line last:border-b-0">
                    <th scope="row" className="py-2 pr-3 font-medium text-ink">{b.k}</th>
                    <td className="py-2 pr-3">{b.ppm}</td>
                    <td className="py-2 pr-3">{r.valid ? `${formatNumber(b.slantM, 1)} m` : "—"}</td>
                    <td className="py-2">{!r.valid ? "—" : b.floorM === null ? "Below the camera" : `${formatNumber(b.floorM, 1)} m`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-6 sm:p-7">
          <h2 className="text-[1.1rem] font-semibold">The lens each detail level needs here</h2>
          <p className="mt-2 text-[0.88rem] text-ink-soft">
            For {formatNumber(n(pixels), 0)} pixels across and a {formatNumber(sensorW, 1)} mm wide sensor, at{" "}
            {formatNumber(r.slantM, 1)} m line of sight.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[0.9rem]">
              <thead>
                <tr className="border-b border-line text-ink-soft">
                  <th scope="col" className="py-2 pr-3 font-medium">Detail level</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Focal length, at least</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Angle, at most</th>
                  <th scope="col" className="py-2 font-medium">Scene width, at most</th>
                </tr>
              </thead>
              <tbody>
                {r.lensNeeded.map((b) => (
                  <tr key={b.k} className="border-b border-line last:border-b-0">
                    <th scope="row" className="py-2 pr-3 font-medium text-ink">{b.k}</th>
                    <td className="py-2 pr-3">
                      {!(r.valid && r.slantM > 0) ? "—" : b.focalMm < 2 ? "Calculated below 2 mm" : `${formatNumber(b.focalMm, 1)} mm`}
                    </td>
                    <td className="py-2 pr-3">{r.valid && r.slantM > 0 && b.focalMm >= 2 ? `${formatNumber(b.hfovDeg, 1)}°` : "—"}</td>
                    <td className="py-2">{formatNumber(b.sceneWidthM, 2)} m</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <AssumptionNote>
            For the same sensor, a longer focal length gives a narrower view and more pixels across
            the target. Whether a view is wide depends on both focal length and sensor size. Check
            the camera&apos;s stated angle and representative recorded detail, including the image edges.
          </AssumptionNote>
        </div>
      </div>
    </div>
  );
}
