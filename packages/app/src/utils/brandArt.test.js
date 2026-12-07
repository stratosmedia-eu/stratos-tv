// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) Stratos Contributors. See LICENSE in the project root.

import {PLACEHOLDER_TYPES, placeholderFor} from './brandArt';

test('gives every listed item type a plate', () => {
	for (const type of PLACEHOLDER_TYPES) {
		expect(placeholderFor(type)).toBeTruthy();
	}
});

test('leaves folders, collections, genres and unknown types alone', () => {
	for (const type of ['Folder', 'CollectionFolder', 'BoxSet', 'Genre', 'Studio', 'constructor', undefined]) {
		expect(placeholderFor(type)).toBeNull();
	}
});
