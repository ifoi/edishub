import Document, { DocumentContext, Head, Html, Main, NextScript } from 'next/document';
import { ServerStyleSheet } from 'styled-components';

export default class EdisHubDocument extends Document {
  render() {
    return <Html lang="en" data-scroll-behavior="smooth">
      <Head />
      <body><Main /><NextScript /></body>
    </Html>;
  }

  static async getInitialProps(ctx: DocumentContext) {
    const sheet = new ServerStyleSheet();
    const renderPage = ctx.renderPage;
    try {
      ctx.renderPage = () => renderPage({
        enhanceApp: App => props => sheet.collectStyles(<App {...props} />),
      });
      const initialProps = await Document.getInitialProps(ctx);
      return { ...initialProps, styles: <>{initialProps.styles}{sheet.getStyleElement()}</> };
    } finally {
      sheet.seal();
    }
  }
}
