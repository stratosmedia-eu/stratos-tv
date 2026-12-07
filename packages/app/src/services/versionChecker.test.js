// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) Stratos Contributors. See LICENSE in the project root.

jest.mock('@enact/i18n/$L', () => ({__esModule: true, default: (str) => str}));
jest.mock('./storage', () => ({getFromStorage: jest.fn(), saveToStorage: jest.fn()}));
jest.mock('../platform', () => ({isTizen: () => true, isVega: () => false, isWebOS: () => false, isXbox: () => false}));

import {act, renderHook} from '@testing-library/react';

import useVersionCheck from '../hooks/useVersionCheck';
import {getFromStorage, saveToStorage} from './storage';
import {checkForUpdates, checkForUpdatesDetailed} from './versionChecker';

// A release that would be offered if anything asked for it.
const release = {tag_name: 'v999.0.0', body: 'New', assets: [{name: 'app.wgt'}]};

describe('update checks while Stratos has no releases of its own', () => {
	const originalFetch = global.fetch;
	const originalOta = window.__moonfinOta;

	beforeEach(() => {
		global.fetch = jest.fn(() => Promise.resolve({ok: true, json: () => Promise.resolve([release])}));
		window.__moonfinOta = {ready: jest.fn(), check: jest.fn(), download: jest.fn()};
		getFromStorage.mockReset();
		saveToStorage.mockReset();
	});

	afterEach(() => {
		global.fetch = originalFetch;
		window.__moonfinOta = originalOta;
		jest.useRealTimers();
	});

	const expectNothingAsked = () => {
		expect(global.fetch).not.toHaveBeenCalled();
		expect(window.__moonfinOta.check).not.toHaveBeenCalled();
		expect(saveToStorage).not.toHaveBeenCalled();
	};

	test('no check offers an update, forced or not', async () => {
		await expect(checkForUpdates()).resolves.toBeNull();
		await expect(checkForUpdates(true)).resolves.toBeNull();
		await expect(checkForUpdates(true, {includeDismissed: true})).resolves.toBeNull();
		await expect(checkForUpdatesDetailed()).resolves.toMatchObject({status: 'disabled'});
		expectNothingAsked();
	});

	test('neither the launch check nor the show event brings up a notice', async () => {
		jest.useFakeTimers();
		const {result} = renderHook(() => useVersionCheck(3000));

		await act(async () => {
			jest.advanceTimersByTime(3000);
		});
		await act(async () => {
			window.dispatchEvent(new window.CustomEvent('moonfin:show-update'));
		});
		await act(async () => {
			await result.current.manualCheck();
		});

		expect(result.current.updateInfo).toBeNull();
		expectNothingAsked();
	});
});
