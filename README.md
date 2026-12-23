# Family Guy study guide

A fan-made web app for learning Family Guy's pop culture references and trivia.

**Live site:** https://familyguystudyguide.com

- **References:** search 403 references by movie, show, song, episode, season, or character
- **Flashcards:** cards you miss come back more often
- **Trivia:** five difficulty levels, up to one where you type every answer, with your best scores saved
- **Gag map:** 28 running gags, characters, and themes joined by strings to the episodes they appear in; pick a gag or an episode to follow its connections
- **Cast:** a photo wall of 15 voice actors and their characters
- **Episodes:** a list of 461 episodes with air dates and writers

Progress is saved in your browser, on that device only.

## Run it

Open `index.html` in a browser, or run a local server with [Node.js](https://nodejs.org):

```
node scripts/serve.mjs
```

Then go to http://localhost:4173. There is nothing to install or build.

## Add references

Add a line to `data/references.js`:

```
season|episode|type|how|target|clue
```

Clues are also flashcards, so don't name the target in the clue. Show facts live in `data/facts.js`, and the hardest ones in `data/hard.js`. Check your changes with:

```
node scripts/check.mjs
```

## Sources

References and facts were checked against Wikipedia and the [Family Guy Wiki](https://familyguy.fandom.com) in December 2026, and the clues are original summaries. Entries marked `title` are wordplay in the episode name itself. Episode data is adapted from Wikipedia under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This is a starting set, not every reference in the show.

The gag map in `data/gags.js` lists notable appearances, not every one. It was inspired by [Recurring Developments](https://recurringdevelopments.com), which does this for *Arrested Development*. `node scripts/check-gags.mjs` checks its data.

The cartoon scenes in `art.js` are original drawings. Cast photos come from Wikimedia Commons under their own licenses, with the credit for each one in `data/cast.js` and on the Cast page.

This is an unofficial fan project. It is not affiliated with Fox, Disney, or the show's creators.
