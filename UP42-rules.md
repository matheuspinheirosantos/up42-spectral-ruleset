
# UP42

| Category | ID | Rule | Description | Implemented |
|----------|----|------|-------------|-------------|
| REST Basics: Audiences | | MUST use tags in the OpenAPI schema to differentiate between public, internal, and admin endpoints | • Admin: All endpoints exclusively used for Admin UI must use the tag prefix admin-, and access to them must be restricted only to users with a corresponding access scope.  • Internal: All endpoints exclusively used for service-to-service communication must use the tag prefix internal- and be accessible only inside the cluster (no public ingresses).  • Public: All public endpoints must not contain either the admin-, the internal-, or any other excluded tag prefixes. | |
| REST Basics: Audiences | | MUST use prefixes to differentiate between public, internal, and admin endpoints | • Admin: All endpoints exclusively used for Admin UI must be prefixed with /admin, and access to them must be restricted only to users with a corresponding access scope. Note: /manage endpoints are v1 versions of admin endpoints and are not used in v2.  • Internal: All endpoints exclusively used for service-to-service communication must be prefixed with /internal and be accessible only inside the cluster (no public ingresses).  • Public: All public endpoints must contain neither the /admin nor the /internal prefixes. If an endpoint is available to both public and internal audiences, it must not have the internal or admin prefixes. | |
| Data Formats | 144-up42 | SHOULD use UUIDs | All API resources should use UUIDs as their primary identifiers. In some cases, a human-readable identifier is preferable. | |
| URLs | 130-up42 | MUST use camelCase for query parameters | Query parameter names must be in camelCase.  Example: /v2/collections?accountId=8fbccd60 | ✓ |
| JSON Payload | 118-up42 | MUST use camelCase for property names | Property names must be in camelCase.  Example:  json { "companyName": "UP42", "postalCode": "12345" }  | ✓ |
| HTTP Status Codes | 150-up42 | SHOULD only use most common HTTP status codes | Deviations from the respective Zalando rule:  • 422 Unprocessable Content: Should be used and documented in the specification.  • 403 Forbidden: Should be used when the resource belongs to the user's account, but permissions to modify it are missing. Do not document this case in the specification.  • 404 Not Found: Should be returned when the user doesn't have access either to the resource (document this) or to the account (do not document this to hide existence). | ✓ |
| REST Design: Pagination | 160-up42 | SHOULD use page-based pagination | All resource collection endpoints should return paginated collections using a page-based pagination scheme (Spring PageImpl).  Example Schema:  json { "content": [...], "totalPages": 334, "totalElements": 6676, "size": 20, "number": 0, "sort": { "empty": false, "unsorted": false, "sorted": true }, "numberOfElements": 20, "pageable": { "pageNumber": 0, "pageSize": 20, "sort": { ... }, "offset": 0, "unpaged": false, "paged": true }, "first": true, "last": false, "empty": false }  | |
| REST Design: Pagination | | MAY use cursor-based pagination when page-based is not possible | Use size and cursor for query parameters.  Schema:  json { "content": [...], "nextCursor": "56789", // null when no next "prevCursor": "01234" // null when no prev }  | |
| Conformance | 115-up42 | MUST conform to v2 guidelines for /v2 prefix | New or existing endpoints must conform to the API guidelines to use the /v2 prefix. The prefix guarantees conformance. | ✓ |
| Conformance | | SHOULD bring existing /v2 endpoints into conformance | Existing endpoints using /v2 without full conformance should be updated when scheduled for significant work. | |
| Conformance | | SHOULD validate with Zally for guideline conformance | A successful Zally run is a prerequisite for declaring an API as compliant and using the /v2 prefix. | |
| Compatibility | 107-up42 | MUST prefer compatible extensions | Endpoints must be compatible with all previous input and response models. Additive, non-breaking changes are required. This escalates Zalando's "SHOULD" to "MUST". | |
| Compatibility | 109-up42 | MUST design APIs conservatively | Expose only necessary functionality to minimize the surface area for future breaking changes. Every field is a long-term commitment. This escalates Zalando's "SHOULD" to "MUST". | |
| Compatibility | 113-up42 | MUST avoid versioning | Breaking changes are handled by creating new endpoints and deprecating old ones. This escalates Zalando's "SHOULD" to "MUST". | |
| REST Operation | 192-up42 | MUST publish OpenAPI specifications | All service applications must publish OpenAPI specifications (YAML) to the internal Swagger UI. | |
| REST Operation | | MUST link and maintain public endpoint OpenAPI specifications in the API merger | Services with public-facing API endpoints must link their YAML files in the API merger configuration (spec-paths.json). | |


# Zalando

| Category | ID | Rule | Status | Comment | Implemented |
|----------|----|------|--------|---------|-------------|
| General and Meta Information | 100 | MUST follow API first principle | IMPLIED | Implied, via our own process. | |
| General and Meta Information | 101 | MUST provide API specification using OpenAPI | ACTIVELY APPLIED | Actively applied, we're using OpenAPI 3.x. | |
| General and Meta Information | 102 | SHOULD provide API user manual | ACTIVELY APPLIED | Actively applied, via UP42 documentation. | |
| General and Meta Information | 103 | MUST write APIs using U.S. English | ACTIVELY APPLIED | | |
| General and Meta Information | 234 | MUST only use durable and immutable remote references | IMPLIED | | |
| General and Meta Information | 218 | MUST contain API meta information | NOT APPLIED | | |
| General and Meta Information | 116 | MUST use semantic versioning | NOT APPLIED | | ✓ |
| General and Meta Information | 215 | MUST provide API identifiers | ACTIVELY APPLIED | | ✓ |
| General and Meta Information | 219 | MUST provide API audience | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] Audiences. | ✓ |
| Security | 104 | MUST secure endpoints | PARTIALLY APPLIED | Internal and most public endpoints are secured. Some logic allows unsecured endpoints. See Auth column on API reference. | |
| Security | 105 | MUST define and assign permissions (scopes) | ACTIVELY APPLIED | Scopes must be defined in components.securitySchemes and applied via security keyword. | |
| Security | 225 | MUST follow the naming convention for permissions (scopes) | PARTIALLY APPLIED | We use our own <resource>.<access-mode> format (e.g., asset.r, asset.w). | |
| Data Formats | 238 | MUST use standard data formats | IMPLIED | | |
| Data Formats | 171 | MUST define a format for number and integer types | IMPLIED | | ✓ |
| Data Formats | - | MUST encode binary data in base64url | IMPLIED | | |
| Data Formats | 169 | MUST use standard formats for date and time properties | IMPLIED | | ✓ |
| Data Formats | 255 | SHOULD select appropriate one of date or date-time format | IMPLIED | | |
| Data Formats | 127 | SHOULD use standard formats for time duration and interval properties | IMPLIED | | |
| Data Formats | 170 | MUST use standard formats for country, language and currency properties | IMPLIED | | |
| Data Formats | 244 | SHOULD use content negotiation, if clients may choose from different representations | IMPLIED | | |
| Data Formats | 144 | SHOULD only use UUIDs if necessary | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] Data formats. | |
| Resources and URL Structure | 135 | SHOULD not use /api as base path | IMPLIED | | ✓ |
| Resources and URL Structure | 134 | MUST pluralize resource names | IMPLIED | | |
| Resources and URL Structure | 228 | MUST use URL-friendly resource identifiers | ACTIVELY APPLIED | | |
| Resources and URL Structure | 129 | MUST use kebab-case for path segments | ACTIVELY APPLIED | | ✓ |
| Resources and URL Structure | 136 | MUST use normalized paths without empty path segments and trailing slashes | ACTIVELY APPLIED | | ✓ |
| Resources and URL Structure | 141 | MUST keep URLs verb-free | IMPLIED | | |
| Resources and URL Structure | 138 | MUST avoid actions think about resources | IMPLIED | | |
| Resources and URL Structure | 140 | SHOULD define useful resources | IMPLIED | | |
| Resources and URL Structure | 142 | MUST use domain-specific resource names | IMPLIED | | |
| Resources and URL Structure | 139 | SHOULD model complete business processes | IMPLIED | | |
| Resources and URL Structure | 143 | MUST identify resources and sub-resources via path segments | IMPLIED | | |
| Resources and URL Structure | 241 | MAY expose compound keys as resource identifiers | IMPLIED | | |
| Resources and URL Structure | 145 | MAY consider using (non-) nested URLs | IMPLIED | | |
| Resources and URL Structure | 146 | SHOULD limit number of resource types | IMPLIED | | ✓ |
| Resources and URL Structure | 147 | SHOULD limit number of sub-resource levels | IMPLIED | | ✓ |
| Resources and URL Structure | 130 | MUST use snake case (never camelCase) for query parameters | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] URLs. | ✓ |
| Resources and URL Structure | 137 | MUST stick to conventional query parameters | IMPLIED | | |
| JSON Payload and Properties | 167 | MUST use JSON as payload data interchange format | ACTIVELY APPLIED | | |
| JSON Payload and Properties | 252 | SHOULD design single resource schema for reading and writing | IMPLIED | | |
| JSON Payload and Properties | 250 | SHOULD be aware of services not fully supporting JSON/unicode | IMPLIED | | |
| JSON Payload and Properties | 168 | MAY pass non-JSON media types using data specific standard formats | IMPLIED | | |
| JSON Payload and Properties | 172 | SHOULD use standard media types | IMPLIED | | ✓ |
| JSON Payload and Properties | 120 | SHOULD pluralize array names | IMPLIED | | |
| JSON Payload and Properties | 118 | MUST property names must be snake_case (and never camelCase) | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] JSON payload. | ✓ |
| JSON Payload and Properties | 240 | SHOULD declare enum values using UPPER SNAKE_CASE string | IMPLIED | | ✓ |
| JSON Payload and Properties | 235 | SHOULD use naming convention for date/time properties | IMPLIED | | |
| JSON Payload and Properties | 216 | SHOULD define maps using additionalProperties | IMPLIED | | |
| JSON Payload and Properties | 123 | MUST use same semantics for null and absent properties | IMPLIED | | |
| JSON Payload and Properties | 122 | MUST not use null for boolean properties | IMPLIED | | |
| JSON Payload and Properties | 124 | SHOULD not use null for empty arrays | IMPLIED | | |
| JSON Payload and Properties | 174 | MUST use common field names and semantics | IMPLIED | | |
| JSON Payload and Properties | 249 | MUST use the common address fields | IMPLIED | | |
| JSON Payload and Properties | 173 | MUST use the common money object | IMPLIED | | |
| HTTP Methods and Requests | 148 | MUST use HTTP methods correctly | IMPLIED | | |
| HTTP Methods and Requests | 149 | MUST fulfill common method properties | IMPLIED | | |
| HTTP Methods and Requests | 229 | SHOULD consider to design POST and PATCH idempotent | IMPLIED | | |
| HTTP Methods and Requests | 231 | SHOULD use secondary key for idempotent POST design | IMPLIED | | |
| HTTP Methods and Requests | 253 | MAY support asynchronous request processing | IMPLIED | | |
| HTTP Methods and Requests | 154 | MUST define collection format of header and query parameters | IMPLIED | | |
| HTTP Methods and Requests | 236 | SHOULD design simple query languages using query parameters | IMPLIED | | |
| HTTP Methods and Requests | 237 | SHOULD design complex query languages using JSON | IMPLIED | | |
| HTTP Methods and Requests | 226 | MUST document implicit response filtering | NOT APPLIED | | |
| HTTP Status Codes | 243 | MUST use official HTTP status codes | ACTIVELY APPLIED | | |
| HTTP Status Codes | 151 | MUST specify success and error responses | ACTIVELY APPLIED | | ✓ |
| HTTP Status Codes | 150 | SHOULD only use most common HTTP status codes | PARTIALLY APPLIED | See deviations in [UP42] HTTP status codes. | ✓ |
| HTTP Status Codes | 220 | MUST use most specific HTTP status codes | IMPLIED | | |
| HTTP Status Codes | 152 | MUST use code 207 for batch or bulk requests | IMPLIED | | |
| HTTP Status Codes | 153 | MUST use code 429 with headers for rate limits | IMPLIED | | |
| HTTP Status Codes | 176 | MUST support problem JSON | ACTIVELY APPLIED | | ✓ |
| HTTP Status Codes | 177 | MUST not expose stack traces | ACTIVELY APPLIED | | |
| HTTP Status Codes | 251 | SHOULD not use redirection codes | IMPLIED | | |
| Headers | 133 | MAY use standard headers | IMPLIED | | |
| Headers | 132 | SHOULD use kebab-case with uppercase separate words for HTTP headers | IMPLIED | | ✓ |
| Headers | 178 | MUST use Content-* headers correctly | IMPLIED | | |
| Headers | 180 | SHOULD use Location header instead of Content-Location header | IMPLIED | | |
| Headers | 179 | MAY use Content-Location header | IMPLIED | | |
| Headers | 181 | MAY consider to support Prefer header | IMPLIED | | |
| Headers | 182 | MAY consider to support ETag together with If-Match / If-None-Match | NOT APPLIED | | |
| Headers | 230 | MAY consider to support Idempotency-Key header | IMPLIED | | |
| Headers | 183 | SHOULD use only the specified proprietary Zalando headers | NOT APPLIED | | |
| Headers | 184 | MUST propagate proprietary headers | NOT APPLIED | | |
| Headers | 233 | MUST support X-Flow-ID | NOT APPLIED | | |
| REST Maturity and HATEOAS | 162 | MUST use REST maturity level 2 | ACTIVELY APPLIED | | |
| REST Maturity and HATEOAS | 163 | MAY use REST maturity level 3-HATEOAS | NOT APPLIED | | |
| REST Maturity and HATEOAS | 164 | MUST use common hypertext controls | IMPLIED | | |
| REST Maturity and HATEOAS | 165 | SHOULD use simple hypertext controls for pagination and self-references | NOT APPLIED | | |
| REST Maturity and HATEOAS | 217 | MUST use full, absolute URI for resource identification | IMPLIED | | |
| REST Maturity and HATEOAS | 166 | MUST not use link headers with JSON entities | IMPLIED | | |
| Pagination | 159 | MUST support pagination | ACTIVELY APPLIED | | |
| Pagination | 160 | SHOULD prefer cursor-based pagination, avoid offset-based | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] Pagination. | |
| Pagination | 248 | SHOULD use pagination response page object | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] Pagination. | |
| Pagination | 161 | SHOULD use pagination links | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] Pagination. | |
| Pagination | 254 | SHOULD avoid a total result count | NOT APPLIED | | |
| Compatibility and Versioning | 106 | MUST not break backward compatibility | ACTIVELY APPLIED | | |
| Compatibility and Versioning | 107 | SHOULD prefer compatible extensions | EXPLICITLY OVERRULED | Overruled (escalated) by UP42 rule, see [UP42] Compatibility. | |
| Compatibility and Versioning | 109 | SHOULD design APIs conservatively | EXPLICITLY OVERRULED | Overruled (escalated) by UP42 rule, see [UP42] Compatibility. | |
| Compatibility and Versioning | 108 | MUST prepare clients to accept compatible API extensions | IMPLIED | | |
| Compatibility and Versioning | 111 | MUST treat OpenAPI specification as open for extension by default | IMPLIED | | |
| Compatibility and Versioning | 113 | SHOULD avoid versioning | EXPLICITLY OVERRULED | Overruled (escalated) by UP42 rule, see [UP42] Compatibility. | |
| Compatibility and Versioning | 114 | MUST use media type versioning | NOT APPLIED | | |
| Compatibility and Versioning | 115 | MUST not use URL versioning | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] Conformance. | ✓ |
| Compatibility and Versioning | 110 | MUST always return JSON objects as top-level data structures | ACTIVELY APPLIED | | ✓ |
| Compatibility and Versioning | 112 | SHOULD use open-ended list of values (X-extensible-enum) for enumeration types | NOT APPLIED | | |
| Deprecation | 187 | MUST reflect deprecation in API specifications | ACTIVELY APPLIED | | |
| Deprecation | 185 | MUST obtain approval of clients before API shut down | IMPLIED | | |
| Deprecation | 186 | MUST collect external partner consent on deprecation time span | IMPLIED | | |
| Deprecation | 188 | MUST monitor usage of deprecated API scheduled for sunset | ACTIVELY APPLIED | | |
| Deprecation | 189 | SHOULD add Deprecation and Sunset header to responses | ACTIVELY APPLIED | Use RFC 9110 date-time formats. | |
| Deprecation | 190 | SHOULD add monitoring for Deprecation and Sunset header | ACTIVELY APPLIED | | |
| Deprecation | 191 | MUST not start using deprecated APIs | ACTIVELY APPLIED | | |
| Operation | 192 | MUST publish OpenAPI specification for APIs | EXPLICITLY OVERRULED | Overruled by an UP42 rule, see [UP42] REST operation. | |
| Operation | 193 | SHOULD monitor API usage | IMPLIED | | |
