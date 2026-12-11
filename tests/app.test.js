
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("IT Helpdesk project has a valid package.json", () => {
    const packageData = JSON.parse(
        fs.readFileSync("package.json", "utf8")
    );

    assert.equal(packageData.name, "musanze-it-helpdesk");
    assert.equal(packageData.scripts.start, "node server.js");
    assert.equal(packageData.scripts.test, "node --test");
});
