import { string, func } from 'prop-types';
import styled from 'styled-components';

export const tickers = ['DJI', 'SPY', 'BTCUSD'];

const Switch = styled.div`
    margin: 0 0.5em;
    display: flex;
    flex-direction: row;
    border: solid 2px #000;
    border-radius: 999px;
`;

const Button = styled.button`
    height: 50px;
    padding: 1em;
    font-size: 1em;
    border: none;
    border-radius: 25px;
    ${({ symbol, value }) =>
        symbol === value
            ? 'background: #000; color: #FFF;'
            : 'background: transparent;'}
    cursor: pointer;
`;

/**
 * A component for switching between ticker symbols.
 *
 * @param {object} props - The component props.
 * @param {string} props.symbol - The current ticker symbol.
 * @param {function} props.handleChangeSymbol - The function to call when the ticker symbol changes.
 * @returns {JSX.Element} The rendered ticker switch component.
 */
const TickerSwitch = ({ symbol, handleChangeSymbol }) => {
    const handleClick = event => {
        event.preventDefault();
        handleChangeSymbol(event.target.value);
    };

    /**
     * A button for the ticker switch.
     *
     * @param {object} props - The component props.
     * @param {string} props.value - The ticker symbol for this button.
     * @returns {JSX.Element} The rendered switch button component.
     */
    const SwitchButton = ({ value }) => (
        <Button
            type="button"
            value={value}
            symbol={symbol}
            onClick={handleClick}
        >
            {value}
        </Button>
    );

    SwitchButton.propTypes = {
        value: string.isRequired
    };

    return (
        <Switch>
            {tickers.map(ticker => (
                <SwitchButton key={ticker} value={ticker} />
            ))}
        </Switch>
    );
};

TickerSwitch.propTypes = {
    symbol: string.isRequired,
    handleChangeSymbol: func.isRequired
};

export default TickerSwitch;
