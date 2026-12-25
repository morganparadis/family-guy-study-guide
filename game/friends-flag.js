// The one switch for driving with friends. If this is false the button, the screen, and every connection stay away.
// On for everybody since December 25, 2026. To turn it off again, change the last line to: export const FRIENDS_ON = false;
export const LOCAL = typeof location === 'object' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
export const FRIENDS_ON = true;
