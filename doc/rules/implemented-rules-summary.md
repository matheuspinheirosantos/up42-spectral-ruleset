# Implemented Spectral Rules Summary

This document summarizes all rules implemented in `zalando.yml` and their corresponding tests.

## Rule 110 - MUST always return JSON objects as top-level data structures

| Property | Value |
|----------|-------|
| **Rule Key** | `must-always-return-json-objects-as-top-level-data-structures` |
| **Rule Number** | 110 |
| **Severity** | error |
| **Test File** | `110-MUST-always-return-JSON-objects-as-top-level-data-structures.test.ts` |

### Tests Summary
- Validates JSON content type (`application/json`)
- Validates specific content type (`application/x.zalando.cart+json;version=2`)
- Ignores non-JSON content types like PDF
- Detects if top-level data structure does not have a type
- Detects if top-level data structure is an array
- Detects if top-level data structure is anyOf object or array
- Detects if top-level data structure is a map

---

## Rule 112 - SHOULD use open-ended list of values (x-extensible-enum) for enumerations

| Property | Value |
|----------|-------|
| **Rule Key** | `should-use-x-extensible-enum` |
| **Rule Number** | 112 |
| **Severity** | warn |
| **Test File** | `112-SHOULD-use-open-ended-list-of-values-x-extensible-enum-for-enumerations.test.ts` |

### Tests Summary
- Detects regular enum usage (suggests using `x-extensible-enum` instead)

---

## Rule 115 - MUST not use URI versioning

| Property | Value |
|----------|-------|
| **Rule Key** | `must-not-use-uri-versioning` |
| **Rule Number** | 115 |
| **Severity** | error |
| **Test File** | `115-MUST-not-use-URI-versioning.test.ts` |

### Tests Summary
- Detects if path contains version number (e.g., `/v1/example`)

---

## Rule 116 - MUST use semantic versioning

| Property | Value |
|----------|-------|
| **Rule Key** | `must-use-semantic-versioning` |
| **Rule Number** | 116 |
| **Severity** | error |
| **Test File** | `116-MUST-use-semantic-versioning.test.ts` |

### Tests Summary
- Detects if `version` does not match SemVer pattern
- Validates `version` matches SemVer pattern (e.g., `47.11.1`)
- Validates `version` matches SemVer pattern with snapshot (e.g., `47.11.1-SNAPSHOT`)
- Detects if `version` does not match SemVer pattern with snapshot (e.g., `47.11-SNAPSHOT`)

---

## Rule 118 - MUST property names must be ASCII snake_case

| Property | Value |
|----------|-------|
| **Rule Key** | `must-use-snake-case-for-property-names` |
| **Rule Number** | 118 |
| **Severity** | error |
| **Test File** | `118-MUST-property-names-must-be-ASCII-snake-case.test.ts` |

### Tests Summary
- Detects property names in response schema
- Detects property names in requestBody schema
- Detects property names in response ref schema

---

## Rule 129 - MUST use lowercase separate words with hyphens for path segments

| Property | Value |
|----------|-------|
| **Rule Key** | `must-use-lowercase-with-hypens-for-path-segements` |
| **Rule Number** | 129 |
| **Severity** | error |
| **Test File** | `129-MUST-use-lowercase-separate-words-with-hyphens-for-path-segments.test.ts` |

### Tests Summary
- Detects if path segment contains uppercase characters
- Detects if path segment contains underscore character
- Asserts that path parameters are unaffected

---

## Rule 130 - MUST use snake_case for query parameters

| Property | Value |
|----------|-------|
| **Rule Key** | `must-use-snake-case-for-query-parameters` |
| **Rule Number** | 130 |
| **Severity** | error |
| **Test File** | `130-MUST-use-snake-case-for-query-parameters.test.ts` |

### Tests Summary
- Detects invalid character in query parameter
- Detects invalid character in referenced query parameter

---

## Rule 132 - SHOULD prefer hyphenated-pascal-case for HTTP header fields

| Property | Value |
|----------|-------|
| **Rule Key** | `should-use-hyphenated-pascal-case-for-header-parameters` |
| **Rule Number** | 132 |
| **Severity** | warn |
| **Test File** | `132-SHOULD-prefer-hyphenated-pascal-case-for-HTTP-header-fields.test.ts` |

### Tests Summary
- Detects invalid character in header parameter
- Detects invalid character in referenced header parameter

---

## Rule 135 - SHOULD not use /api as base path

| Property | Value |
|----------|-------|
| **Rule Key** | `should-not-use-api-as-base-path` |
| **Rule Number** | 135 |
| **Severity** | warn |
| **Test File** | `135-SHOULD-not-use-api-as-base-path.test.ts` |

### Tests Summary
- Detects path starts with `/api`

---

## Rule 136 - MUST use normalized paths without empty path segments and trailing slashes

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-use-normalized-paths-without-empty-path-segments`, `must-use-normalized-paths-without-trailing-slash` |
| **Rule Number** | 136 |
| **Severity** | error |
| **Test File** | `136-MUST-use-normalized-paths-without-empty-path-segments-and-trailing-slashes.test.ts` |

### Tests Summary
- Detects empty path segment (`/some//example`)
- Detects path with trailing slash (`/foo/`)

---

## Rule 146 - SHOULD limit number of resource types

| Property | Value |
|----------|-------|
| **Rule Key** | `should-limit-number-of-resource-types` |
| **Rule Number** | 146 |
| **Severity** | warn |
| **Test File** | `146-SHOULD-limit-number-of-resource-types.test.ts` |

### Tests Summary
- Detects if more than 8 resource types are defined
- Asserts that sub-resources are not counted

---

## Rule 147 - SHOULD limit number of sub-resource levels

| Property | Value |
|----------|-------|
| **Rule Key** | `should-limit-number-of-sub-resource-levels` |
| **Rule Number** | 147 |
| **Severity** | warn |
| **Test File** | `147-SHOULD-limit-number-of-sub-resource-levels.test.ts` |

### Tests Summary
- Detects > 3 sub-resource levels
- Ignores resource identifiers when counting sub-resource levels

---

## Rule 150 - MUST use standard HTTP status codes

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-use-standard-http-status-codes`, `should-use-well-understood-http-status-codes` |
| **Rule Number** | 150 |
| **Severity** | error (standard), warn (well-understood) |
| **Test File** | `150-MUST-use-standard-HTTP-status-codes.test.ts` |

### Tests Summary
- Detects non-standard HTTP status codes
- Detects not well-understood HTTP status codes
- Detects not well-understood HTTP status codes for specific operations (e.g., 201 for GET, 204 for POST)

---

## Rule 151 - MUST specify success and error responses

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-specify-default-response`, `must-use-problem-json-as-default-response` |
| **Rule Number** | 151 |
| **Severity** | error |
| **Test File** | `151-MUST-specify-success-and-error-responses.test.ts` |

### Tests Summary
- Detects default response is missing
- Detects default response is not problem json

---

## Rule 169 - MUST use standard formats for date and time properties

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-use-standard-formats-for-date-and-time-properties-example`, `must-use-standard-formats-for-date-and-time-properties-utc` |
| **Rule Number** | 169 |
| **Severity** | warn |
| **Test File** | `169-MUST-use-standard-formats-for-date-and-time-properties.test.ts` |

### Tests Summary
- Providing an example should not warn
- Not providing an example should warn
- Not providing an example in a nested structure should warn
- Not providing an example for various formats (date-time, date, time, duration, period) should warn
- Not using UTC should warn

---

## Rule 171 - MUST define a format for number and integer types

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-define-a-format-for-number-types`, `must-define-a-format-for-integer-types` |
| **Rule Number** | 171 |
| **Severity** | error |
| **Test File** | `171-MUST-define-a-format-for-number-and-integer-types.test.ts` |

### Tests Summary
- Asserts number format wrong
- Asserts integer format wrong
- Asserts number format missing
- Asserts integer format missing
- Asserts number format valid

---

## Rule 172 - SHOULD prefer standard media type name application/json

| Property | Value |
|----------|-------|
| **Rule Key** | `should-prefer-standard-media-type-names` |
| **Rule Number** | 172 |
| **Severity** | warn |
| **Test File** | `172-SHOULD-prefer-standard-media-type-name-application-json.test.ts` |

### Tests Summary
- Detects non-standard media type name
- Allows `application/json`, `application/problem+json`, and versioned media type names

---

## Rule 176 - MUST support problem JSON

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-use-problem-json-for-errors`, `must-use-valid-problem-json-schema` |
| **Rule Number** | 176 |
| **Severity** | error |
| **Test File** | `176-MUST-support-problem-JSON.test.ts` |

### Tests Summary
- Detects if 4xx response != `application/problem+json`
- Detects if 5xx response != `application/problem+json`
- Detects if `application/problem+json` has invalid schema
- Verifies custom problem extending valid problem object does not cause error

---

## Rule 215 - MUST provide API identifiers

| Property | Value |
|----------|-------|
| **Rule Key** | `must-provide-api-identifiers` |
| **Rule Number** | 215 |
| **Severity** | error |
| **Test File** | `215-MUST-provide-API-identifiers.test.ts` |

### Tests Summary
- Detects if `x-api-id` does not match UUID pattern

---

## Rule 218 - MUST contain API meta information

| Property | Value |
|----------|-------|
| **Rule Keys** | `must-have-info-description`, `must-have-info-contact-name`, `must-have-info-contact-url`, `must-have-info-contact-email`, `must-have-info-x-api-id` |
| **Rule Number** | 218 |
| **Severity** | error |
| **Test File** | `218-MUST-contain-API-meta-information.test.ts` |

### Tests Summary
- Detects missing `info`
- Detects if `info` is not an object
- Detects missing `info.title`
- Detects missing `info.version`
- Detects missing `info.description`
- Detects missing `info.contact`
- Detects missing `info.contact.name`
- Detects missing `info.contact.url`
- Detects missing `info.contact.email`
- Detects missing `info.x-api-id`

---

## Rule 219 - MUST provide API audience

| Property | Value |
|----------|-------|
| **Rule Key** | `must-provide-api-audience` |
| **Rule Number** | 219 |
| **Severity** | error |
| **Test File** | `219-MUST-provide-API-audience.test.ts` |

### Tests Summary
- Detects missing `info.x-audience`
- Detects wrong `info.x-audience`

---

## Rule 240 - SHOULD declare enum values using UPPER_SNAKE_CASE format

| Property | Value |
|----------|-------|
| **Rule Key** | `should-declare-enum-values-using-upper-snake-case-format` |
| **Rule Number** | 240 |
| **Severity** | warn |
| **Test File** | `240-SHOULD-declare-enum-values-using-upper-snake-case-format.test.ts` |

### Tests Summary
- Detects wrong enum format in `x-extensible-enum`
- Detects wrong enum format in `enum`

---

## Summary Table

| Rule # | Rule Key | Severity | Test File |
|--------|----------|----------|-----------|
| 110 | `must-always-return-json-objects-as-top-level-data-structures` | error | `110-MUST-always-return-JSON-objects-as-top-level-data-structures.test.ts` |
| 112 | `should-use-x-extensible-enum` | warn | `112-SHOULD-use-open-ended-list-of-values-x-extensible-enum-for-enumerations.test.ts` |
| 115 | `must-not-use-uri-versioning` | error | `115-MUST-not-use-URI-versioning.test.ts` |
| 116 | `must-use-semantic-versioning` | error | `116-MUST-use-semantic-versioning.test.ts` |
| 118 | `must-use-snake-case-for-property-names` | error | `118-MUST-property-names-must-be-ASCII-snake-case.test.ts` |
| 129 | `must-use-lowercase-with-hypens-for-path-segements` | error | `129-MUST-use-lowercase-separate-words-with-hyphens-for-path-segments.test.ts` |
| 130 | `must-use-snake-case-for-query-parameters` | error | `130-MUST-use-snake-case-for-query-parameters.test.ts` |
| 132 | `should-use-hyphenated-pascal-case-for-header-parameters` | warn | `132-SHOULD-prefer-hyphenated-pascal-case-for-HTTP-header-fields.test.ts` |
| 135 | `should-not-use-api-as-base-path` | warn | `135-SHOULD-not-use-api-as-base-path.test.ts` |
| 136 | `must-use-normalized-paths-without-empty-path-segments`, `must-use-normalized-paths-without-trailing-slash` | error | `136-MUST-use-normalized-paths-without-empty-path-segments-and-trailing-slashes.test.ts` |
| 146 | `should-limit-number-of-resource-types` | warn | `146-SHOULD-limit-number-of-resource-types.test.ts` |
| 147 | `should-limit-number-of-sub-resource-levels` | warn | `147-SHOULD-limit-number-of-sub-resource-levels.test.ts` |
| 150 | `must-use-standard-http-status-codes`, `should-use-well-understood-http-status-codes` | error/warn | `150-MUST-use-standard-HTTP-status-codes.test.ts` |
| 151 | `must-specify-default-response`, `must-use-problem-json-as-default-response` | error | `151-MUST-specify-success-and-error-responses.test.ts` |
| 169 | `must-use-standard-formats-for-date-and-time-properties-example`, `must-use-standard-formats-for-date-and-time-properties-utc` | warn | `169-MUST-use-standard-formats-for-date-and-time-properties.test.ts` |
| 171 | `must-define-a-format-for-number-types`, `must-define-a-format-for-integer-types` | error | `171-MUST-define-a-format-for-number-and-integer-types.test.ts` |
| 172 | `should-prefer-standard-media-type-names` | warn | `172-SHOULD-prefer-standard-media-type-name-application-json.test.ts` |
| 176 | `must-use-problem-json-for-errors`, `must-use-valid-problem-json-schema` | error | `176-MUST-support-problem-JSON.test.ts` |
| 215 | `must-provide-api-identifiers` | error | `215-MUST-provide-API-identifiers.test.ts` |
| 218 | `must-have-info-description`, `must-have-info-contact-name`, `must-have-info-contact-url`, `must-have-info-contact-email`, `must-have-info-x-api-id` | error | `218-MUST-contain-API-meta-information.test.ts` |
| 219 | `must-provide-api-audience` | error | `219-MUST-provide-API-audience.test.ts` |
| 240 | `should-declare-enum-values-using-upper-snake-case-format` | warn | `240-SHOULD-declare-enum-values-using-upper-snake-case-format.test.ts` |

**Total: 22 rules implemented (with 32 individual rule keys)**
