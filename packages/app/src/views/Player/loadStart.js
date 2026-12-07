// Where a load starts and with which tracks. A quality change reloads the item that is playing, and that reload carries
// on from where the viewer was, with the tracks and source they had; any other load starts as the item was opened.
export const loadStart = (qualityReload, opened) => (qualityReload
	? {
		positionTicks: qualityReload.ticks,
		audioIndex: qualityReload.audioIndex,
		subtitleIndex: qualityReload.subtitleIndex,
		mediaSourceId: qualityReload.mediaSourceId || opened.mediaSourceId,
		fromQualityChange: true
	}
	: {
		positionTicks: null,
		audioIndex: opened.audioIndex,
		subtitleIndex: opened.subtitleIndex,
		mediaSourceId: opened.mediaSourceId,
		fromQualityChange: false
	});
