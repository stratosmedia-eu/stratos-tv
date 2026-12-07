import {useState, useEffect, useCallback, useRef} from 'react';
import $L from '@enact/i18n/$L';
import Spottable from '@enact/spotlight/Spottable';
import Spotlight from '@enact/spotlight';

import {api, getServerUrl} from '../../services/jellyfinApi';
import {confirmOffline} from '../../utils/connectionProbe';
import {OverlayContainer} from '../../utils/spotlightContainers';
import StateArt from '../StateArt';

import css from './NoConnection.module.less';

const SpottableButton = Spottable('button');

const NoConnection = () => {
	const [offline, setOffline] = useState(false);
	const checkingRef = useRef(false);

	// Retry asks the server again rather than reading the flag back, so a set that never
	// changes its mind still has a way through.
	const check = useCallback(async () => {
		if (checkingRef.current) return;
		checkingRef.current = true;
		try {
			setOffline(await confirmOffline({
				probe: () => api.getPublicInfo(),
				serverUrl: getServerUrl()
			}));
		} finally {
			checkingRef.current = false;
		}
	}, []);

	useEffect(() => {
		if (!navigator.onLine) check();
		const goOffline = () => check();
		const goOnline = () => setOffline(false);

		window.addEventListener('offline', goOffline);
		window.addEventListener('online', goOnline);

		return () => {
			window.removeEventListener('offline', goOffline);
			window.removeEventListener('online', goOnline);
		};
	}, [check]);

	useEffect(() => {
		if (offline) {
			setTimeout(() => Spotlight.focus('[data-spotlight-id="no-connection-retry"]'), 200);
		}
	}, [offline]);

	if (!offline) return null;

	return (
		<OverlayContainer className={css.overlay}>
			<div className={css.content}>
				<StateArt state="noConnection" />
				<h1 className={css.title}>{$L('No Internet Connection')}</h1>
				<p className={css.message}>{$L('Check your network settings and try again.')}</p>
				<SpottableButton
					className={css.retryButton}
					data-spotlight-id="no-connection-retry"
					onClick={check}
				>
					{$L('Retry')}
				</SpottableButton>
			</div>
		</OverlayContainer>
	);
};

export default NoConnection;
