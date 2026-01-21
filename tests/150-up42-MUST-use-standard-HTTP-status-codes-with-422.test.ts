import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

// Standard codes including 422 (UP42 addition)
const STANDARD_CODES = [
  '100', '101',
  '200', '201', '202', '203', '204', '205', '206', '207',
  '300', '301', '302', '303', '304', '305', '307',
  '400', '401', '402', '403', '404', '405', '406', '407', '408', '409',
  '410', '411', '412', '413', '414', '415', '416', '417', '422', '423',
  '426', '428', '429', '431',
  '500', '501', '502', '503', '504', '505', '511',
  'default',
];

const SOME_INVALID_CODES = ['102', '199', '208', '308', '418', '427', '432', '506', '512', '600'];

describe('UP42: MUST use standard HTTP status codes with 422 support [150-up42]', () => {
  test('should report error when response uses non-standard HTTP status codes', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: {
          responses: [...STANDARD_CODES, ...SOME_INVALID_CODES].reduce(
            (responses, code) => ({
              ...responses,
              [code]: { description: `Response for code ${code}` },
            }),
            {},
          ),
        },
      },
    };
    const result = await lint(openApi, 'up42');
    SOME_INVALID_CODES.forEach((code) => {
      expect(result).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            code: 'up42-must-use-standard-http-status-codes',
            message: `${code} is not a standardized response code`,
            severity: DiagnosticSeverity.Error,
          }),
        ]),
      );
    });
  });

  test('should pass when using 422 status code', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        post: {
          responses: {
            '200': { description: 'OK' },
            '422': { description: 'Unprocessable Content' },
            default: { description: 'Error' },
          },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-standard-http-status-codes');
    expect(filtered).toHaveLength(0);
  });

  test('should pass when 422 is used across all HTTP operations', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: { responses: { '200': {}, '422': { description: 'Unprocessable Content' }, default: {} } },
        post: { responses: { '200': {}, '422': { description: 'Unprocessable Content' }, default: {} } },
        put: { responses: { '200': {}, '422': { description: 'Unprocessable Content' }, default: {} } },
        patch: { responses: { '200': {}, '422': { description: 'Unprocessable Content' }, default: {} } },
        delete: { responses: { '200': {}, '422': { description: 'Unprocessable Content' }, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-should-use-well-understood-http-status-codes');
    expect(filtered).toHaveLength(0);
  });

  test('should report warning when status code is not appropriate for HTTP method', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: {
          responses: {
            '200': {},
            '201': {}, // not allowed for GET
            '304': {},
            default: {},
          },
        },
        post: {
          responses: {
            '200': {},
            '204': {}, // not allowed for POST
            '415': {},
            default: {},
          },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'up42-should-use-well-understood-http-status-codes',
          message: '201 is not a well-understood HTTP status code for GET',
          severity: DiagnosticSeverity.Warning,
        }),
        expect.objectContaining({
          code: 'up42-should-use-well-understood-http-status-codes',
          message: '204 is not a well-understood HTTP status code for POST',
          severity: DiagnosticSeverity.Warning,
        }),
      ]),
    );
  });
});
