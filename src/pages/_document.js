import NextDocument, { Html, Head, Main, NextScript } from 'next/document';
import { ServerStyleSheet } from 'styled-components';

/**
 * Custom Next.js Document component.
 *
 * This component is used to inject server-side rendered styles into the <head>
 * of the HTML document, preventing a flash of unstyled content on initial load.
 *
 * @extends {NextDocument}
 */
class Document extends NextDocument {
    /**
     * Injects server-side rendered styles into the <head> of the HTML document.
     *
     * This method is called on the server side to collect styles from
     * styled-components and inject them into the <head> of the HTML document.
     * This prevents a flash of unstyled content on initial load.
     *
     * @param {object} ctx - The Next.js context object.
     * @returns {Promise<object>} A promise that resolves to the initial props with styles.
     */
    static async getInitialProps(ctx) {
        const sheet = new ServerStyleSheet();
        const originalRenderPage = ctx.renderPage;

        try {
            ctx.renderPage = () =>
                originalRenderPage({
                    enhanceApp: App => props =>
                        sheet.collectStyles(<App {...props} />)
                });

            const initialProps = await super.getInitialProps(ctx);

            return {
                ...initialProps,
                styles: (
                    <>
                        {initialProps.styles}
                        {sheet.getStyleElement()}
                    </>
                )
            };
        } finally {
            sheet.seal();
        }
    }

    render() {
        return (
            <Html lang="en">
                <Head />
                <body>
                    <Main />
                    <NextScript />
                </body>
            </Html>
        );
    }
}

export default Document;
