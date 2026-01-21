import { lint, loadOpenApiSpec } from './helpers';

test('should pass all rules when using valid base-openapi.yml', async () => {
  const basicOpenApi = await loadOpenApiSpec('base-openapi.yml');
  const result = await lint(basicOpenApi);
  expect(result).toHaveLength(0);
});
