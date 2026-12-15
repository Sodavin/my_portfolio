import PortfolioController from './PortfolioController';
import Portfolio from './Portfolio';
import Settings from './Settings';
const Controllers = {
    PortfolioController: Object.assign(
        PortfolioController,
        PortfolioController,
    ),
    Portfolio: Object.assign(Portfolio, Portfolio),
    Settings: Object.assign(Settings, Settings),
};

export default Controllers;
