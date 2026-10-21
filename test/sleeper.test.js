import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { createSleeper } from "../src/lib/sleeper.js";

test("los temporizadores cumplidos no se acumulan", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const sleeper = createSleeper();
    for (let i = 0; i < 500; i++) {
      const p = sleeper.wait(35);
      assert.equal(sleeper.active, 1);
      mock.timers.tick(35);
      await p;
    }
    assert.equal(sleeper.active, 0);
  } finally {
    mock.timers.reset();
  }
});

test("cancel limpia lo pendiente y la espera no se cumple", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const sleeper = createSleeper();
    let done = false;
    sleeper.wait(100).then(() => { done = true; });
    sleeper.cancel();
    assert.equal(sleeper.active, 0);
    mock.timers.tick(200);
    await Promise.resolve();
    assert.equal(done, false);
  } finally {
    mock.timers.reset();
  }
});
