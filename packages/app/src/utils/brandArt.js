// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) Stratos Contributors. See LICENSE in the project root.

import album from '../assets/brand/stratos-placeholder-album.png';
import artist from '../assets/brand/stratos-placeholder-artist.png';
import audiobook from '../assets/brand/stratos-placeholder-audiobook.png';
import channel from '../assets/brand/stratos-placeholder-channel.png';
import ebook from '../assets/brand/stratos-placeholder-ebook.png';
import episode from '../assets/brand/stratos-placeholder-episode.png';
import movie from '../assets/brand/stratos-placeholder-movie.png';
import person from '../assets/brand/stratos-placeholder-person.png';
import programme from '../assets/brand/stratos-placeholder-programme.png';
import recording from '../assets/brand/stratos-placeholder-recording.png';
import season from '../assets/brand/stratos-placeholder-season.png';
import show from '../assets/brand/stratos-placeholder-show.png';
import track from '../assets/brand/stratos-placeholder-track.png';
import video from '../assets/brand/stratos-placeholder-video.png';
import photo from '../assets/brand/stratos-fallback-photo.png';

// Stratos brand v3 pictures for missing art (CAPI-23), copies of export/apps in the brand folder
// under docs/media. Folders, collections, genres and studios have none and keep their own look.
const PLACEHOLDERS = {
	Movie: movie,
	Trailer: movie,
	Series: show,
	Season: season,
	Episode: episode,
	Video: video,
	MusicVideo: video,
	MusicAlbum: album,
	MusicArtist: artist,
	Audio: track,
	AudioBook: audiobook,
	Book: ebook,
	Person: person,
	TvChannel: channel,
	LiveTvChannel: channel,
	Program: programme,
	LiveTvProgram: programme,
	Recording: recording,
	Photo: photo
};

export const PLACEHOLDER_TYPES = Object.keys(PLACEHOLDERS);

export const placeholderFor = (type) => (Object.prototype.hasOwnProperty.call(PLACEHOLDERS, type) ? PLACEHOLDERS[type] : null);
