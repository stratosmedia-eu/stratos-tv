import StratosLoader from '../StratosLoader';
import css from './LoadingSpinner.module.less';

const LoadingSpinner = ({message}) => (
	<div className={css.container}>
		<StratosLoader size={96} />
		{message && <div className={css.message}>{message}</div>}
	</div>
);

export default LoadingSpinner;
