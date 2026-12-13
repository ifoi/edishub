import Layout from 'components/Layout';
import getClient from 'components/ApolloClient';
import { PRODUCT_BY_SLUG_QUERY, PRODUCT_SLUGS } from 'graphql/queries/category.queries';
import GalleryCarousel from 'components/single-product/gallery-carousel';
import Image from 'next/image';

export default function Product({ product }) {
  return (
    <Layout>
      <main className="single-product container my-5">
        <div className="row">
          <div className="col-md-6">
            {product.galleryImages?.nodes?.length ? (
              <GalleryCarousel gallery={product.galleryImages.nodes} />
            ) : product.image?.sourceUrl ? (
              <Image src={product.image.sourceUrl} alt={product.image.altText || product.name}
                width={480} height={360} style={{ maxWidth: '100%', height: 'auto' }} />
            ) : null}
          </div>
          <div className="col-md-6">
            <h1>{product.name}</h1>
            <div dangerouslySetInnerHTML={{ __html: product.description ?? '' }} />
            {product.externalUrl && <a href={product.externalUrl}>Visit {product.name}</a>}
          </div>
        </div>
      </main>
    </Layout>
  );
}

export async function getStaticProps({ params: { slug } }) {
  const { data } = await getClient().query({ query: PRODUCT_BY_SLUG_QUERY, variables: { slug } });
  if (!data?.product) return { notFound: true, revalidate: 60 };
  return { props: { product: data.product }, revalidate: 60 };
}

export async function getStaticPaths() {
  const { data } = await getClient().query({ query: PRODUCT_SLUGS });
  return {
    paths: (data?.products?.nodes ?? []).filter(product => product.slug)
      .map(product => ({ params: { slug: product.slug } })),
    fallback: 'blocking',
  };
}
