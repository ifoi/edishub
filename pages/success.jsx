import Head from 'next/head'
import Link from 'next/link'

// import Footer from '@components/Footer'

export default function Success() {
  return (
    <div className="container">
      <Head>
        <title>EdisHub contact form submission!</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <h1>Submission Received!</h1>
        <p>Thank you for your feedback! Head back to the <Link href="/">home page</Link>.</p>
      </main>

      {/* <Footer /> */}
    </div>
  );
}