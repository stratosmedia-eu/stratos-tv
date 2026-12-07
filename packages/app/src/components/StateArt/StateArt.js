// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) Stratos Contributors. See LICENSE in the project root.

import emptyLibrary from '../../assets/brand/stratos-state-empty-library.png';
import noAccess from '../../assets/brand/stratos-state-no-access.png';
import noConnection from '../../assets/brand/stratos-state-no-connection.png';
import noResults from '../../assets/brand/stratos-state-no-results.png';

import css from './StateArt.module.less';

const STATES = {emptyLibrary, noAccess, noConnection, noResults};

// The brand picture above the text of an empty or error state (CAPI-23). Decorative: the text
// beside it says what happened.
const StateArt = ({state}) => <img className={css.stateArt} src={STATES[state]} alt="" />;

export default StateArt;
