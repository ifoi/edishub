import 'faust.config';
import 'styles/globals.css';
import 'styles/global.scss';
import 'bootstrap/dist/css/bootstrap.css';

import type { AppProps } from 'next/app';
import Header from 'components/Header';
import { useEffect } from 'react';
import { FaustProvider } from '@faustwp/core';


function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap");
  }, [])
  return (
    <>
      <FaustProvider pageProps={pageProps}>

        <Header />
        <Component {...pageProps} />
      </FaustProvider>
    </>
  );
}

export default MyApp
