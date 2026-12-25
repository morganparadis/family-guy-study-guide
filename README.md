# Family Guy Study Guide

A fan-made Family Guy encyclopedia and study app.

**Live site:** https://familyguystudyguide.com

- **Search:** describe a scene the way you remember it, and it ranks every cutaway, reference, episode, character, and lore entry by how well it fits. It runs in the browser, with no server or account
- **Cutaways:** a catalog of cutaway gags for every season, with who set each one up and what it spoofs. Each has its own page, with the clip when there is one
- **References:** 4,520 movies, shows, songs, books, and events the show has spoofed
- **Episodes:** a guide page for each of 463 episodes, with its cutaways, references, gags, and lore, plus a quiz on that episode, watched tracking, and an episode picker
- **Characters:** files full of lesser-known facts, with pictures from the show's verified GIPHY account
- **Character map:** who knows whom, how they met when the show says so, and which episodes each character is in
- **Deep lore:** retcons, hidden details, cut scenes, and callbacks
- **Map of Quahog:** an original city map to drag and zoom, with driving distances. Point at one of 44 places for a clip from it, or open it for all of its clips, pictures, and stories
- **Gag map:** running gags, characters, and themes joined by strings to the episodes they appear in
- **The Driving Exam:** a 3D driving game around an original Quahog, where original trivia questions steer the missions. Built with [three.js](https://threejs.org)
- **Trivia and flashcards:** original questions at five difficulty levels, up to one where you type every answer

Progress is saved in your browser, on that device only.

Spot a mistake? Use **Submit a correction** at the bottom of any page. The optional service that files those notes as GitHub issues is in [`worker/`](worker/README.md).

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
node scripts/check-pics.mjs
node scripts/stamp.mjs   # run last, before every publish, so browsers load the new files
```

`stamp.mjs` also runs `scripts/pieces.mjs`, which cuts the notes and questions into the small files in `data/pieces/`. Those load faster on a phone. Never edit them, but do commit them.

## Sources

Cutaways (`data/cutaways.js`), lore (`data/lore.js`), the full episode notes (`data/notes.js`), and character files (`data/characters.js`) are adapted and reworded from the fan-written [Family Guy Wiki](https://familyguy.fandom.com), and the text in those files is shared under [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/), like the original. Some episode notes also draw on English Wikipedia season and episode articles and English Wikiquote season pages, both CC BY-SA, and are written fresh. They have not been checked against the episodes themselves.

A picture only appears next to an entry when the clip is from that exact moment. Pictures listed in `data/clips.js` load from GIPHY's servers and come from the show's [verified account](https://giphy.com/family-guy) or Fox's verified [FOX TV](https://giphy.com/foxtv) and [AniDom](https://giphy.com/anidom) accounts. Longer scenes (`data/videos.js`, and the town map's in `data/places.js`) play in YouTube's own player, from the show's official [Family Guy](https://www.youtube.com/@FamilyGuyFOX) and [AniDom](https://www.youtube.com/@AniDom) channels, and load only when somebody presses play. The image files are not in this repo, and should not be added. GIPHY's terms allow personal, non-commercial use.

Each episode's still loads from [TVmaze](https://www.tvmaze.com/shows/84/family-guy), which allows linking to its images with credit. The list is in `data/stills.js`.

References and facts were checked against Wikipedia and the [Family Guy Wiki](https://familyguy.fandom.com) in December 2026, and the clues are original summaries. Entries marked `title` are wordplay in the episode name itself. Episode data is adapted from Wikipedia under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This is a starting set, not every reference in the show.

The gag map in `data/gags.js` lists notable appearances, not every one. It was inspired by [Recurring Developments](https://recurringdevelopments.com), which does this for *Arrested Development*. `node scripts/check-gags.mjs` checks its data, and `node scripts/check-ties.mjs` does the same for the character map in `data/ties.js`.

The cartoon scenes in `art.js` are original drawings. Cast photos come from Wikimedia Commons under their own licenses, with the credit for each one in `data/cast.js` and on the Cast page.

This is an unofficial fan project. It is not affiliated with Fox, Disney, or the show's creators.
