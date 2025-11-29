import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

// Source: https://git.io/Jv1ZT

export const BarStyles = {
    BARS: '0',
    CANDLES: '1',
    HOLLOW_CANDLES: '9',
    HEIKIN_ASHI: '8',
    LINE: '2',
    AREA: '3',
    RENKO: '4',
    LINE_BREAK: '7',
    KAGI: '5',
    POINT_AND_FIGURE: '6'
};

export const IntervalTypes = {
    D: 'D',
    W: 'W',
    H: 'H'
};

export const RangeTypes = {
    YTD: 'ytd',
    ALL: 'all'
};

export const Themes = {
    LIGHT: 'Light',
    DARK: 'Dark'
};

const SCRIPT_ID = 'tradingview-widget-script';
const CONTAINER_ID = 'tradingview-widget';

/**
 * A React component that wraps the TradingView widget.
 *
 * This component is responsible for loading the TradingView widget script,
 * initializing the widget, and cleaning up when the component is unmounted.
 *
 * @extends {PureComponent}
 */
class TradingViewWidget extends PureComponent {
    containerId = CONTAINER_ID;

    componentDidMount = () => this.appendScript(this.initWidget);

    componentDidUpdate = () => {
        this.cleanWidget();
        this.initWidget();
    };

    /**
     * Checks if the component is running in a browser environment.
     * @returns {boolean} True if the component is running in a browser environment, false otherwise.
     */
    canUseDOM = () =>
        !!(
            typeof window !== 'undefined' &&
            window.document &&
            window.document.createElement
        );

    /**
     * Appends the TradingView widget script to the document head.
     * @param {function} onload - The callback to execute when the script has loaded.
     */
    appendScript = onload => {
        if (!this.canUseDOM()) {
            onload();
            return;
        }

        if (this.scriptExists()) {
            /* global TradingView */
            if (typeof TradingView === 'undefined') {
                this.updateOnloadListener(onload);
                return;
            }
            onload();
            return;
        }
        const script = document.createElement('script');
        script.id = SCRIPT_ID;
        script.type = 'text/javascript';
        script.async = true;
        script.src = 'https://s3.tradingview.com/tv.js';
        script.onload = onload;
        document.getElementsByTagName('head')[0].appendChild(script);
    };

    /**
     * Gets the TradingView widget script element.
     * @returns {HTMLElement} The script element.
     */
    getScriptElement = () => document.getElementById(SCRIPT_ID);

    /**
     * Checks if the TradingView widget script has already been appended to the document.
     * @returns {boolean} True if the script exists, false otherwise.
     */
    scriptExists = () => this.getScriptElement() !== null;

    /**
     * Updates the onload listener for the TradingView widget script.
     * @param {function} onload - The new onload callback.
     */
    updateOnloadListener = onload => {
        const script = this.getScriptElement();
        const oldOnload = script.onload;
        return (script.onload = () => {
            oldOnload();
            onload();
        });
    };

    /**
     * Initializes the TradingView widget.
     */
    initWidget = () => {
        /* global TradingView */
        if (
            typeof TradingView === 'undefined' ||
            !document.getElementById(this.containerId)
        )
            return;

        const { widgetType, ...widgetConfig } = this.props;
        const config = { ...widgetConfig, container_id: this.containerId };

        if (config.autosize) {
            delete config.width;
            delete config.height;
        }

        if (typeof config.interval === 'number')
            config.interval = config.interval.toString();

        if (config.popup_width && typeof config.popup_width === 'number')
            config.popup_width = config.popup_width.toString();

        if (config.popup_height && typeof config.popup_height === 'number')
            config.popup_height = config.popup_height.toString();

        /* global TradingView */
        new TradingView[widgetType](config);
    };

    /**
     * Cleans up the TradingView widget.
     */
    cleanWidget = () => {
        if (!this.canUseDOM()) return;
        document.getElementById(this.containerId).innerHTML = '';
    };

    /**
     * Gets the style for the widget container.
     * @returns {object} The style object.
     */
    getStyle = () => {
        if (!this.props.autosize) return {};
        return {
            width: '100%',
            height: '100%'
        };
    };

    /**
     * Renders the widget container.
     * @returns {JSX.Element} The rendered widget container.
     */
    render = () => <section id={this.containerId} style={this.getStyle()} />;
}

TradingViewWidget.propTypes = {
    allow_symbol_change: PropTypes.bool,
    autosize: PropTypes.bool,
    calendar: PropTypes.bool,
    details: PropTypes.bool,
    enable_publishing: PropTypes.bool,
    height: PropTypes.number,
    hideideas: PropTypes.bool,
    hide_legend: PropTypes.bool,
    hide_side_toolbar: PropTypes.bool,
    hide_top_toolbar: PropTypes.bool,
    hotlist: PropTypes.bool,
    interval: PropTypes.oneOf([
        1,
        3,
        5,
        15,
        30,
        60,
        120,
        180,
        '1',
        '3',
        '5',
        '15',
        '30',
        '60',
        '120',
        '180',
        IntervalTypes.D,
        IntervalTypes.W,
        IntervalTypes.H
    ]),
    locale: PropTypes.string,
    news: PropTypes.arrayOf(PropTypes.string),
    no_referral_id: PropTypes.bool,
    popup_height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    popup_width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    range: PropTypes.oneOf([
        '1d',
        '5d',
        '1m',
        '3m',
        '6m',
        RangeTypes.YTD,
        '12m',
        '60m',
        RangeTypes.ALL
    ]),
    referral_id: PropTypes.string,
    save_image: PropTypes.bool,
    show_popup_button: PropTypes.bool,
    studies: PropTypes.arrayOf(PropTypes.string),
    style: PropTypes.oneOf([
        BarStyles.BARS,
        BarStyles.CANDLES,
        BarStyles.HOLLOW_CANDLES,
        BarStyles.HEIKIN_ASHI,
        BarStyles.LINE,
        BarStyles.AREA,
        BarStyles.RENKO,
        BarStyles.LINE_BREAK,
        BarStyles.KAGI,
        BarStyles.POINT_AND_FIGURE
    ]),
    symbol: PropTypes.string.isRequired,
    theme: PropTypes.oneOf([Themes.LIGHT, Themes.DARK]),
    timezone: PropTypes.string,
    toolbar_bg: PropTypes.string,
    watchlist: PropTypes.arrayOf(PropTypes.string),
    widgetType: PropTypes.string,
    width: PropTypes.number,
    withdateranges: PropTypes.bool
};

TradingViewWidget.defaultProps = {
    allow_symbol_change: true,
    autosize: true,
    enable_publishing: false,
    height: 300,
    hideideas: true,
    hide_legend: false,
    hide_side_toolbar: true,
    hide_top_toolbar: true,
    interval: 'H',
    locale: 'en',
    save_image: false,
    show_popup_button: false,
    style: BarStyles.CANDLES,
    theme: Themes.LIGHT,
    timezone: 'Etc/UTC',
    toolbar_bg: '#FFF',
    widgetType: 'widget',
    width: 400,
    withdateranges: false
};

export default TradingViewWidget;
