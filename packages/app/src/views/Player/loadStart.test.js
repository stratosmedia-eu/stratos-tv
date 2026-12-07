import {loadStart} from './loadStart';

const opened = {audioIndex: 1, subtitleIndex: 3, mediaSourceId: 'source-a'};

describe('loadStart', () => {
	test('a quality change carries on from where the viewer was, with their tracks', () => {
		const start = loadStart({ticks: 12_340_000_000, audioIndex: 2, subtitleIndex: -1, mediaSourceId: 'source-b'}, opened);

		expect(start).toEqual({positionTicks: 12_340_000_000, audioIndex: 2, subtitleIndex: -1, mediaSourceId: 'source-b', fromQualityChange: true});
	});

	test('a quality change without a known source keeps the one the item was opened with', () => {
		expect(loadStart({ticks: 5, audioIndex: null, subtitleIndex: -1, mediaSourceId: null}, opened).mediaSourceId).toBe('source-a');
	});

	test('any other load starts as the item was opened, leaving the position to the resume rules', () => {
		expect(loadStart(null, opened)).toEqual({positionTicks: null, audioIndex: 1, subtitleIndex: 3, mediaSourceId: 'source-a', fromQualityChange: false});
	});
});
