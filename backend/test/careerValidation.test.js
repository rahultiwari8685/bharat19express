import test from "node:test";
import assert from "node:assert/strict";
import { POSITIONS, validateCareerApplication } from "../src/utils/careerValidation.js";

const valid = {
  name: "Test Candidate", phone: "+91 98765 43210", state: "Uttar Pradesh",
  district: "Lucknow", area: "Aashiana", position: "district-reporter",
  medium: "both", experience: "fresher", skills: ["reporting", "writing"],
  newsIdea: "A local civic issue to report.", workLink: "", consent: true,
};

test("normalizes phone and permits all thirteen positions", () => {
  for (const position of POSITIONS) {
    const result = validateCareerApplication({ ...valid, position });
    assert.equal(result.error, undefined);
    assert.equal(result.data.phone, "9876543210");
    assert.equal(result.data.position, position);
  }
});
test("does not accept client-controlled status or unknown properties", () => {
  const result = validateCareerApplication({ ...valid, status: "selected", admin: true });
  assert.equal(result.data.status, undefined);
  assert.equal(result.data.admin, undefined);
});
test("rejects malformed phone, missing consent, invalid position and unknown skills", () => {
  for (const patch of [
    { phone: "12345" }, { consent: "true" }, { consent: false },
    { position: "admin" }, { skills: [] }, { skills: ["unknown"] },
    { state: "  " }, { newsIdea: "" }, { workLink: "javascript:alert(1)" },
    { workLink: { value: "https://example.com" } }, { workLink: "https://user:pass@example.com" },
  ]) {
    assert.ok(validateCareerApplication({ ...valid, ...patch }).error);
  }
});
test("accepts an optional web link and deduplicates skills", () => {
  const result = validateCareerApplication({ ...valid, workLink: "https://example.com/report", skills: ["writing", "writing"] });
  assert.equal(result.data.workLink, "https://example.com/report");
  assert.deepEqual(result.data.skills, ["writing"]);
});
test("requires a JSON object", () => {
  assert.ok(validateCareerApplication(null).error);
  assert.ok(validateCareerApplication([]).error);
});
