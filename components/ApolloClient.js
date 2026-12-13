import '../faust.config';
import { getApolloClient } from '@faustwp/core';

// On the server, Faust's getApolloClient() returns a new client on every call.
// Call this inside each data function: a client kept at module scope keeps its cache
// across ISR revalidations and serves old content.
export default function getClient() {
  return getApolloClient();
}
