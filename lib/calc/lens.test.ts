import { test } from "node:test";
import assert from "node:assert/strict";

import { bandFor, computeLens, hfovFromLens, slantDistance } from "./lens.ts";

test("2.8 mm on a 5.6 mm sensor is a 90° view", () => {
  assert.equal(Math.round(hfovFromLens(2.8, 5.6) * 10) / 10, 90);
});

test("4 MP at 90°, 10 m at camera height: 20 m scene, 128 px/m, Recognise", () => {
  const r = computeLens({ horizontalPixels: 2560, hfovDeg: 90, sensorWidthMm: 5.6, horizontalDistanceM: 10, cameraHeightM: 1.6, targetHeightM: 1.6 });
  assert.equal(r.sceneWidthM, 20);
  assert.equal(r.ppm, 128);
  assert.equal(r.band, "Recognise");
  // Same reach as the ELV sample building (5.1 / 10.2 / 20.5 / 51.2 m).
  assert.deepEqual(r.reach.map((b) => b.slantM), [5.1, 10.2, 20.5, 51.2]);
});

test("lens needed for Identify at 10 m with 4 MP on 5.6 mm: about 5.5 mm, 54°", () => {
  const r = computeLens({ horizontalPixels: 2560, hfovDeg: 90, sensorWidthMm: 5.6, horizontalDistanceM: 10, cameraHeightM: 1.6, targetHeightM: 1.6 });
  const id = r.lensNeeded[0];
  assert.equal(id.k, "Identify");
  assert.equal(id.focalMm, 5.5);
  assert.equal(id.hfovDeg, 54.2);
  assert.equal(id.sceneWidthM, 10.24);
});

test("height difference lengthens the line of sight", () => {
  assert.equal(Math.round(slantDistance(4, 4.6, 1.6) * 100) / 100, 5);
  const r = computeLens({ horizontalPixels: 2560, hfovDeg: 90, sensorWidthMm: 5.6, horizontalDistanceM: 4, cameraHeightM: 4.6, targetHeightM: 1.6 });
  assert.equal(r.slantM, 5);
  // Identify reaches 5.12 m line of sight, which is 4.1 m on the plan with a 3 m drop.
  assert.equal(r.reach[0].floorM, 4.1);
});

test("bands", () => {
  assert.equal(bandFor(250), "Identify");
  assert.equal(bandFor(249.9), "Recognise");
  assert.equal(bandFor(62.5), "Observe");
  assert.equal(bandFor(25), "Detect");
  assert.equal(bandFor(24), "Below Detect");
});

test("invalid angle is flagged", () => {
  const r = computeLens({ horizontalPixels: 2560, hfovDeg: 180, sensorWidthMm: 5.6, horizontalDistanceM: 10, cameraHeightM: 3, targetHeightM: 1.6 });
  assert.equal(r.valid, false);
});
