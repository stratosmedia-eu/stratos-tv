// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) Stratos Contributors. See LICENSE in the project root.

import {act, fireEvent, render, screen} from '@testing-library/react';

import {ItemMenuProvider, useItemMenu} from './ItemContextMenu';
import {useAuth} from '../../context/AuthContext';
import {api as activeApi} from '../../services/jellyfinApi';
import {getApiForItem} from '../../services/connectionPool';

// The CLI ships a second copy of React, so the components' JSX goes through the copy under test.
jest.mock('react/jsx-dev-runtime', () => {
	const React = require('react');
	return {
		Fragment: React.Fragment,
		jsxDEV: (type, {children, ...props}, key, isStaticChildren) => {
			const config = key === undefined ? props : {...props, key};
			if (children === undefined) return React.createElement(type, config);
			return isStaticChildren ? React.createElement(type, config, ...children) : React.createElement(type, config, children);
		}
	};
});

jest.mock('@enact/i18n/$L', () => ({__esModule: true, default: (str) => str}));
jest.mock('@enact/spotlight/Spottable', () => (type) => {
	const React = require('react');
	return ({spotlightId, children, ...props}) => React.createElement(type, props, children); // eslint-disable-line no-unused-vars
});
jest.mock('@enact/spotlight/SpotlightContainerDecorator', () => (config, type) => {
	const React = require('react');
	return ({spotlightId, children, ...props}) => React.createElement(type, props, children); // eslint-disable-line no-unused-vars
});
jest.mock('@enact/spotlight', () => ({focus: jest.fn(), getCurrent: jest.fn()}));
jest.mock('../../context/AuthContext', () => ({useAuth: jest.fn()}));
jest.mock('../../context/SettingsContext', () => {
	const value = {settings: {}, updateSetting: jest.fn(), updateSettings: jest.fn()};
	return {useSettings: () => value};
});
jest.mock('../../services/jellyfinApi', () => ({
	api: {setWatched: jest.fn(), hideFromResume: jest.fn(), getUserConfiguration: jest.fn()},
	getServerType: () => 'jellyfin'
}));
jest.mock('../../services/connectionPool', () => ({getApiForItem: jest.fn(() => null)}));
jest.mock('../../services/mergedTitleReads', () => ({findEveryCopy: jest.fn()}));
jest.mock('../../views/Browse/browseFilters', () => ({parseHiddenMap: () => ({})}));
jest.mock('../../services/itemMembershipService', () => ({
	canonicalServerKey: () => 'key',
	clearMembershipCache: jest.fn(),
	getCachedCollectionsContaining: () => [],
	getCachedPlaylistsContaining: () => [],
	getCollectionsContaining: () => Promise.resolve([]),
	getPlaylistsContaining: () => Promise.resolve([]),
	isExternalItem: () => false,
	notifyItemRemovedFromCollection: jest.fn(),
	notifyItemRemovedFromPlaylist: jest.fn()
}));
jest.mock('../AddToCollectionModal', () => () => null);
jest.mock('../AddToPlaylistModal', () => () => null);
jest.mock('../RemoveFromCollectionModal', () => () => null);
jest.mock('../RemoveFromPlaylistModal', () => () => null);
jest.mock('../ChangeArtworkModal', () => () => null);
jest.mock('../IdentifyModal', () => () => null);

const STRATOS = {Id: 'u1', Policy: {AuthenticationProviderId: 'Stratos.Authentication'}};
const JELLYFIN = {Id: 'u1', Policy: {AuthenticationProviderId: 'Jellyfin.Server.Implementations.Users.DefaultAuthenticationProvider'}};

// An episode part way through, which has both ways of leaving the home rows.
const episode = {Id: 'e1', Name: 'Pilot', Type: 'Episode', SeriesId: 's1', UserData: {PlaybackPositionTicks: 50}};

const HIDE = 'Hide from Continue Watching';
const NEXT_UP = 'Hide from Next Up';

const Opener = ({item}) => {
	const menu = useItemMenu();
	return <button onClick={() => menu.open(item)}>open</button>; // eslint-disable-line react/jsx-no-bind
};

// Lets the server's answers arrive and the menu draw again.
const settle = () => act(() => new Promise((resolve) => setTimeout(resolve, 0)));

const openMenu = async (user, item = episode) => {
	useAuth.mockReturnValue({user, serverUrl: 'http://home', hasMultipleServers: false});
	render(<ItemMenuProvider><Opener item={item} /></ItemMenuProvider>);
	fireEvent.click(screen.getByText('open'));
	await settle();
};

const choose = async (label) => {
	fireEvent.click(screen.getByText(label));
	await settle();
};

beforeEach(() => {
	jest.clearAllMocks();
	activeApi.setWatched.mockReturnValue(Promise.resolve());
	getApiForItem.mockReturnValue(null);
});

describe('hiding from the home rows', () => {
	test('is not offered for Continue Watching on a Stratos server', async () => {
		await openMenu(STRATOS);

		expect(screen.getByText(NEXT_UP)).toBeTruthy();
		expect(screen.queryByText(HIDE)).toBeNull();
	});

	test('sends a Stratos server nothing from Next Up', async () => {
		await openMenu(STRATOS);
		await choose(NEXT_UP);

		expect(activeApi.setWatched).not.toHaveBeenCalled();
		expect(activeApi.hideFromResume).not.toHaveBeenCalled();
	});

	test('stays as it was on a Jellyfin server', async () => {
		await openMenu(JELLYFIN);
		await choose(HIDE);

		expect(activeApi.setWatched).toHaveBeenCalledWith('e1', false);
	});

	test('asks another server who it is, and leaves a Stratos one alone', async () => {
		const other = {setWatched: jest.fn(), getUserConfiguration: jest.fn(() => Promise.resolve(STRATOS))};
		getApiForItem.mockReturnValue(other);
		await openMenu(JELLYFIN, {...episode, _serverUrl: 'http://away', _serverType: 'jellyfin'});

		expect(other.getUserConfiguration).toHaveBeenCalled();
		expect(screen.queryByText(HIDE)).toBeNull();
		await choose(NEXT_UP);
		expect(other.setWatched).not.toHaveBeenCalled();
	});

	test('offers it for another server once that one turns out to be Jellyfin', async () => {
		const other = {setWatched: jest.fn(() => Promise.resolve()), getUserConfiguration: jest.fn(() => Promise.resolve(JELLYFIN))};
		getApiForItem.mockReturnValue(other);
		await openMenu(STRATOS, {...episode, _serverUrl: 'http://away', _serverType: 'jellyfin'});
		await choose(HIDE);

		expect(other.setWatched).toHaveBeenCalledWith('e1', false);
	});

	test('sends nothing to a server that does not say who it is', async () => {
		const other = {setWatched: jest.fn(), getUserConfiguration: jest.fn(() => Promise.reject(new Error('offline')))};
		getApiForItem.mockReturnValue(other);
		await openMenu(JELLYFIN, {...episode, _serverUrl: 'http://away', _serverType: 'jellyfin'});

		expect(screen.queryByText(HIDE)).toBeNull();
		await choose(NEXT_UP);
		expect(other.setWatched).not.toHaveBeenCalled();
	});
});
