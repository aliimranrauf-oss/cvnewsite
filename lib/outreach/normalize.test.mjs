// Run with:  node --test lib/outreach/
import test from "node:test";
import assert from "node:assert/strict";
import { normalizeDomain, normalizeEmail, normalizePhone, matchableEmailDomain, classifyQuery, parseCsv, fillTemplate } from "./normalize.js";

test("domain", () => {
  assert.equal(normalizeDomain("https://www.Example.com/shop?x=1"), "example.com");
  assert.equal(normalizeDomain("HTTP://example.com/"), "example.com");
  assert.equal(normalizeDomain("www.example.co.uk/a/b#c"), "example.co.uk");
  assert.equal(normalizeDomain("example.com:8080"), "example.com");
  assert.equal(normalizeDomain("not a domain"), null);
  assert.equal(normalizeDomain(""), null);
});
test("email", () => {
  assert.equal(normalizeEmail("  Hello@Example.COM "), "hello@example.com");
  assert.equal(normalizeEmail("mailto:a@b.co"), "a@b.co");
  assert.equal(normalizeEmail("nope"), null);
});
test("free providers ignored for domain match", () => {
  assert.equal(matchableEmailDomain("x@gmail.com"), null);
  assert.equal(matchableEmailDomain("x@shop.com"), "shop.com");
});
test("phone", () => {
  assert.equal(normalizePhone("0300 1234567", "+92"), "+923001234567");
  assert.equal(normalizePhone("0300-1234567", "+92"), "+923001234567");
  assert.equal(normalizePhone("00923001234567", "+92"), "+923001234567");
  assert.equal(normalizePhone("+92 (300) 123-4567", "+92"), "+923001234567");
  assert.equal(normalizePhone("+44 7456 063784", "+92"), "+447456063784");
  assert.equal(normalizePhone("abc", "+92"), null);
  assert.equal(normalizePhone("12", "+92"), null);
});
test("classify", () => {
  assert.deepEqual(classifyQuery("A@B.com"), { kind: "email", value: "a@b.com" });
  assert.deepEqual(classifyQuery("0300 1234567", "+92"), { kind: "phone", value: "+923001234567" });
  assert.deepEqual(classifyQuery("https://www.x.com/y"), { kind: "domain", value: "x.com" });
  assert.deepEqual(classifyQuery("Acme Plumbing"), { kind: "name", value: "Acme Plumbing" });
});
test("csv + template", () => {
  const r = parseCsv('name,website,email,whatsapp\n"Acme, Ltd",acme.com,a@acme.com,0300\n');
  assert.equal(r[0].name, "Acme, Ltd");
  assert.equal(fillTemplate("Hi {{name}} at {{company}} {{x}}", { name: "Sam", company: "Acme" }), "Hi Sam at Acme {{x}}");
});
