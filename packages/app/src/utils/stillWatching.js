// How many episodes play back to back before the viewer gets asked whether they
// are still there. The counts match the other clients so a shared setting means
// the same thing everywhere.
export const STILL_WATCHING_EPISODES = {
	disabled: 0,
	// The trailing underscores are the names the other clients serialise, so they
	// have to be carried exactly or the value wont survive a sync.
	short_: 2,
	medium: 3,
	long_: 5,
	veryLong: 8
};

export const episodesBeforePrompt = (behavior) => STILL_WATCHING_EPISODES[behavior] ?? 0;

// Counts episodes that started themselves. Picking the next one by hand says the
// viewer is there, which is what the prompt was going to ask.
export const shouldAskStillWatching = (consecutive, behavior) => {
	const threshold = episodesBeforePrompt(behavior);
	return threshold > 0 && consecutive >= threshold;
};

// "Don't ask again today": remembered on this device until local midnight, so a
// day-long binge runs without the prompt and tomorrow it is back on its own.
const MUTED_DAY_KEY = 'stratos.stillWatching.mutedDay';

const localDay = (now) => {
	const d = now instanceof Date ? now : new Date(now);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const muteStillWatchingToday = (now = Date.now()) => {
	try { window.localStorage.setItem(MUTED_DAY_KEY, localDay(now)); } catch (e) { /* storage unavailable: asks again */ }
};

export const isStillWatchingMutedToday = (now = Date.now()) => {
	try { return window.localStorage.getItem(MUTED_DAY_KEY) === localDay(now); } catch (e) { return false; }
};
