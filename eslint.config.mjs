import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
export default defineConfig([
  ...nextCoreWebVitals,
  globalIgnores(['test-results/**', 'playwright-report/**', '.next-test/**']),
]);
