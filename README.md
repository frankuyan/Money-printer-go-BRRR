<h1 align="center">
    Money printer go BRRR
</h1>

<p align="center">
    By the <a href="https://memetic.institute" target="_blank">Institute for Memetic Research & Development</a>
    <br />
    <img height="500" src="/public/print.gif" alt="Money printer go BRRR" />
</p>

---

## About

This project is a visualization of the stock market, inspired by the "Money printer go BRRR" meme. It displays a live-updating stock chart alongside an animation of a money printer. The speed of the printer is controllable, and the stock chart can be customized to display different ticker symbols.

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/zeit/next.js/tree/canary/packages/create-next-app).

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v12.x or later)
-   [Yarn](https://yarnpkg.com/)
-   A valid [Font Awesome 5 Pro](https://fontawesome.com/pro) npm token.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/memetic-institute/Money-printer-go-BRRR.git
    cd Money-printer-go-BRRR
    ```

2.  **Set up Font Awesome:**
    `FONTAWESOME_TOKEN` must be set as an environment variable or replaced in `.npmrc` to a valid Font Awesome 5 Pro npm token.
    ```bash
    export FONTAWESOME_TOKEN=YOUR_TOKEN
    ```
    If you don't have or wish to pay for a Font Awesome license, you can substitute Pro icons such as `faMusicSlash` with free counterparts and replace the `@fortawesome/pro-solid-svg-icons` dependency with `@fortawesome/free-solid-svg-icons`.

3.  **Install dependencies:**
    ```bash
    yarn install
    ```

### Running the development server

To run the development server, execute the following command:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page will auto-update as you edit the files.

## Component Structure

The project is structured into several key components:

-   `pages/`: Contains the Next.js pages.
    -   `_app.js`: The custom Next.js App component, used for global styles and layout.
    -   `_document.js`: The custom Next.js Document component, used for server-side rendering of styles.
    -   `index.js`: The main page of the application.
-   `components/`: Contains the reusable React components.
    -   `Chart/`: Components related to the stock chart.
        -   `Chart.js`: A wrapper for the `TradingView` component.
        -   `TradingView.js`: A component that embeds the TradingView widget.
    -   `Controls/`: Components related to the user controls.
        -   `Button.js`: A styled button component.
        -   `Controls.js`: The main controls component, including the slider and buttons.
        -   `Slider.js`: A styled slider component.
        -   `TickerForm.js`: A form for entering a custom ticker symbol.
        -   `TickerSwitch.js`: A component for switching between predefined ticker symbols.
    -   `Footer.js`: The footer component.
    -   `Music.js`: A component that plays background music.
    -   `Player.js`: A wrapper component for `ReactPlayer`.
    -   `Printer.js`: A component that displays the printer animation.
    -   `Title.js`: The main title component.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/zeit/next.js/) - your feedback and contributions are welcome!

## Deploy on ZEIT Now

The easiest way to deploy your Next.js app is to use the [ZEIT Now Platform](https://zeit.co/) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
