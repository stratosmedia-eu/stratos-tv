// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) Stratos Contributors. See LICENSE in the project root.

// A Stratos server calls itself "Jellyfin Server", since some apps insist on that, and signs in
// like one. What sets it apart is the sign-in provider named in every user's policy, which its
// Jellyfin-compatible API fills in (UserPolicy.AuthenticationProviderId).
const STRATOS_AUTH_PROVIDER = 'Stratos.Authentication';

export const isStratosUser = (user) => user?.Policy?.AuthenticationProviderId === STRATOS_AUTH_PROVIDER;
