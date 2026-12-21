import test from "node:test";
import assert from "node:assert/strict";
import { newApplicationNumber, trackingFilter, publicData } from "../src/utils/careerTracking.js";
test("new references are random 128-bit identifiers and lookup accepts lowercase",()=>{
  const refs = Array.from({length:100},()=>newApplicationNumber());
  assert.equal(new Set(refs).size,100);
  assert.match(refs[0],/^B19-[A-F0-9]{32}$/);
  assert.deepEqual(trackingFilter(refs[0].toLowerCase()),{applicationNumber:refs[0]});
});
test("old object ID requires correctly formatted phone, no phone-only lookups",()=>{
  const old="507f1f77bcf86cd799439011";
  assert.equal(trackingFilter(old),null);
  assert.equal(trackingFilter("", "9876543210"),null);
  assert.equal(trackingFilter({$ne:null},"9876543210"),null);
  assert.deepEqual(trackingFilter(old, "+91 98765 43210"),{_id:old,phone:"9876543210"});
});
test("public lookup redacts name phone photo and submitted content",()=>{
  const r=publicData({_id:"123", name:"Private",phone:"Private",profileImage:Buffer.from("private"),newsIdea:"Private",status:"reviewing",position:"anchor"});
  assert.deepEqual(Object.keys(r),["applicationNumber","status","position","appliedAt","updatedAt"]);
  assert.equal(r.status,"reviewing");
});
