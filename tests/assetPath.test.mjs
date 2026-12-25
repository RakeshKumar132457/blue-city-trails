import assert from "node:assert/strict";
import test from "node:test";
import { withBasePath } from "../src/lib/assetPath.ts";

test("withBasePath returns root-relative paths unchanged when basePath is empty", () => {
  assert.equal(
    withBasePath("/images/jodhpur/mehrangarh-sunset.webp", ""),
    "/images/jodhpur/mehrangarh-sunset.webp"
  );
});

test("withBasePath prefixes root-relative paths for GitHub Pages subpaths", () => {
  assert.equal(
    withBasePath("/images/logo.svg", "/blue-city-trails"),
    "/blue-city-trails/images/logo.svg"
  );
  assert.equal(
    withBasePath("/images/logo.svg", "/blue-city-trails/"),
    "/blue-city-trails/images/logo.svg"
  );
});

test("withBasePath avoids double-prefixing and ignores external URLs", () => {
  assert.equal(
    withBasePath("/blue-city-trails/images/logo.svg", "/blue-city-trails"),
    "/blue-city-trails/images/logo.svg"
  );
  assert.equal(
    withBasePath("https://example.com/photo.webp", "/blue-city-trails"),
    "https://example.com/photo.webp"
  );
});
