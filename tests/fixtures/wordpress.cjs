const http = require('node:http');
const port = Number(process.env.FIXTURE_PORT || 4010);
const origin = `http://127.0.0.1:${port}`;
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { buildSchema, graphql } = require('graphql');

const productFields = `
  id: ID! databaseId: Int averageRating: String slug: String description: String
  image: Media name: String galleryImages: MediaConnection
`;
const schema = buildSchema(`
  enum IdType { SLUG }
  interface Product { ${productFields} }
  type SimpleProduct implements Product { ${productFields} price: String regularPrice: String }
  type VariableProduct implements Product { ${productFields} price: String regularPrice: String }
  type ExternalProduct implements Product { ${productFields} price: String regularPrice: String externalUrl: String }
  type GroupProduct implements Product { ${productFields} products: ProductConnection }
  type ProductConnection { nodes: [Product!]! }
  type Media { id: ID uri: String title: String srcSet: String sourceUrl: String altText: String mediaItemUrl: String }
  type MediaConnection { nodes: [Media!]! }
  type Category { id: ID name: String slug: String image: Media products(first: Int): ProductConnection }
  type CategoryConnection { nodes: [Category!]! }
  type Post { id: ID! title: String content: String }
  type PostConnection { nodes: [Post!]! }
  type Query {
    productCategories(first: Int): CategoryConnection
    productCategory(id: ID!, idType: IdType): Category
    products(first: Int): ProductConnection
    product(id: ID!, idType: IdType): Product
    posts(first: Int): PostConnection
  }
`);

const image = (id) => ({
  id, title: `Screenshot ${id}`, altText: `Resource screenshot ${id}`,
  sourceUrl: `${origin}/wp-content/uploads/resource.png`,
  mediaItemUrl: `${origin}/wp-content/uploads/resource.png`,
});
const product = {
  __typename: 'ExternalProduct', id: 'resource-1', databaseId: 1,
  name: 'GraphQL fundamentals', slug: 'graphql-fundamentals',
  description: '<p>A practical GraphQL course.</p>', averageRating: '5',
  externalUrl: 'https://example.com/course', image: image('1'),
  galleryImages: { nodes: [image('1'), image('2'), image('3')] },
};
const category = {
  id: 'category-1', name: 'Development', slug: 'development', image: image('1'),
  products: { nodes: [product] },
};
const rootValue = {
  productCategories: () => ({ nodes: [category] }),
  productCategory: ({ id }) => id === category.slug ? category : null,
  products: () => ({ nodes: [product] }),
  product: ({ id }) => id === product.slug ? product : null,
  posts: () => ({ nodes: [{ id: 'post-1', title: 'Learning GraphQL', content: '<p>Start with a query.</p>' }] }),
};

http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, woocommerce-session');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
  if (req.url === '/health') { res.end('ok'); return; }
  // Test-only control: change the category name to check that pages pick up backend edits.
  if (req.method === 'POST' && req.url === '/__fixture/category-name') {
    let name = '';
    for await (const chunk of req) name += chunk;
    category.name = name || 'Development';
    res.end('ok');
    return;
  }
  if (req.url.startsWith('/wp-content/uploads/')) {
    res.setHeader('Content-Type', 'image/png');
    res.end(readFileSync(join(__dirname, '../../public/images/Rectangle7.png')));
    return;
  }
  const url = new URL(req.url, origin);
  let body = '';
  for await (const chunk of req) body += chunk;
  const request = req.method === 'GET'
    ? { query: url.searchParams.get('query'), variables: JSON.parse(url.searchParams.get('variables') || '{}') }
    : JSON.parse(body || '{}');
  const result = await graphql({ schema, source: request.query || '', variableValues: request.variables, rootValue });
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(result));
}).listen(port, '127.0.0.1');
