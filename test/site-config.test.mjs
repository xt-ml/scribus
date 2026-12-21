import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("Scribus kiosk uses its pinned aarch64 Pages asset cache", () => {
  const site = JSON.parse(
    readFileSync(resolve(root, "shadow-claw.config.json"), "utf8"),
  );
  const recipe = JSON.parse(
    readFileSync(resolve(root, site.webvm.recipes[0]), "utf8"),
  );
  const packageJson = JSON.parse(
    readFileSync(resolve(root, "package.json"), "utf8"),
  );
  const lock = JSON.parse(
    readFileSync(resolve(root, "package-lock.json"), "utf8"),
  );

  assert.equal(
    site.webvm.network.provision.alpineCacheMirror,
    "https://xt-ml.github.io/scribus-assets",
  );
  assert.equal(site.webvm.network.provision.netMode, "packages");
  assert.equal(site.webvm.network.runtime.netMode, "off");
  assert.equal(recipe.target.distroVersion, "v3.25");
  assert.deepEqual(recipe.target.arch, ["aarch64"]);
  assert.deepEqual(recipe.repositories, [
    "https://dl-cdn.alpinelinux.org/alpine/v3.25/main",
    "https://dl-cdn.alpinelinux.org/alpine/v3.25/community",
  ]);
  assert.ok(
    recipe.packages.apk.every((spec) =>
      /^[A-Za-z0-9+_.-]+=[A-Za-z0-9+_.~-]+$/.test(spec),
    ),
  );
  assert.ok(
    [
      "adwaita-icon-theme=51.0-r0",
      "font-noto=2026.12.01-r0",
      "ghostscript=10.08.0-r0",
      "scribus=1.6.7-r0",
    ].every((rootPin) => recipe.packages.apk.includes(rootPin)),
  );
  assert.ok(recipe.packages.apk.includes("icu-data-full=78.3-r0"));
  assert.ok(
    !recipe.packages.apk.some((spec) => spec.startsWith("icu-data-en=")),
  );
  assert.equal(packageJson.devDependencies["shadow-claw"], "^1.79.0");
  assert.equal(lock.packages["node_modules/shadow-claw"].version, "1.79.0");
});
