import {useSettings} from '../../context/SettingsContext';
import StratosLoader from '../StratosLoader';
import {sizeLayout} from './loadingAnimationLayout';

import css from './LoadingAnimation.module.less';

// The loading animation with its label under it, pulsing in the Moonfin gradient. Every image
// choice but 'none' is the Stratos loader (CAPI-23). The preview draws it smaller, so it can
// hand in its own size and gap.
const LoadingOverlay = ({label, pixelSize, labelSpacing}) => {
	const {settings} = useSettings();

	const layout = sizeLayout(settings.loadingAnimationSize);
	const text = label ? label.trim() : '';
	const hasLabel = settings.showLoadingAnimationText !== false && text.length > 0;
	const hasImage = settings.loadingAnimationImage !== 'none';
	if (!hasImage && !hasLabel) return null;

	return (
		<div className={css.overlay}>
			{hasImage && <StratosLoader size={pixelSize || layout.pixelSize} />}
			{hasLabel && (
				<div
					className={css.label}
					style={{
						marginTop: hasImage ? (labelSpacing != null ? labelSpacing : layout.labelSpacing) + 'px' : 0,
						fontSize: layout.labelFontSize + 'px',
						letterSpacing: layout.labelLetterSpacing + 'px'
					}}
				>
					{text.toUpperCase()}
				</div>
			)}
		</div>
	);
};

export default LoadingOverlay;
