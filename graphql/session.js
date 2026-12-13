import { ApolloLink } from '@apollo/client';

export const sessionMiddleware = new ApolloLink((operation, forward) => {
  if (typeof window !== 'undefined') {
    const session = window.localStorage.getItem('woo-session');
    if (session) {
      operation.setContext(({ headers = {} }) => ({
        headers: { ...headers, 'woocommerce-session': `Session ${session}` },
      }));
    }
  }
  return forward(operation);
});

export const sessionAfterware = new ApolloLink((operation, forward) =>
  forward(operation).map(response => {
    if (typeof window !== 'undefined') {
      const session = operation.getContext().response?.headers?.get('woocommerce-session');
      if (session === 'false') window.localStorage.removeItem('woo-session');
      else if (session) window.localStorage.setItem('woo-session', session);
    }
    return response;
  })
);
