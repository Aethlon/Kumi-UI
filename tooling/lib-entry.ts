/*
 * Library build entry. Lives outside the packages so the published bundle can
 * own the compiled CSS (tokens + utilities) without a package importing the
 * app's stylesheet.
 *
 * Consumers get:
 *   @kumi/ui            -> dist/index.js
 *   @kumi/ui/styles.css -> dist/index.css
 */
import "../src/index.css"

export * from "../packages/ui/src/index"
