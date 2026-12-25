// The one switch for driving with friends. While this is false the button, the screen, and every connection stay away.
// To turn it on for everybody, change this line to: export const FRIENDS_ON = true;
export const LOCAL = typeof location === 'object' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
export const FRIENDS_ON = LOCAL;
