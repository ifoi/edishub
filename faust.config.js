import { setConfig } from '@faustwp/core';
import { sessionMiddleware, sessionAfterware } from './graphql/session';

export default setConfig({
  templates: {},
  possibleTypes: { Product: ['SimpleProduct', 'VariableProduct', 'ExternalProduct', 'GroupProduct'] },
  useGETForQueries: false,
  plugins: [{
    apply(hooks) {
      hooks.addFilter('apolloClientOptions', 'edishub/woocommerce-session', options => ({
        ...options,
        link: sessionMiddleware.concat(sessionAfterware.concat(options.link)),
      }));
    },
  }],
});
