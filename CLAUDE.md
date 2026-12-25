# Desert liveball

A browser tennis game set on a desert court. Built by Michael and Zack, each with their own Claude. Live at https://desert-liveball.vercel.app

## How we work together
- `main` is the live site. Never push straight to it.
- Start by pulling the latest `main`, then make a branch named after the change, such as `zack/doubles`.
- Open a pull request. Vercel adds a preview link. Play the preview, then merge.
- Keep each pull request to one change, so two people rarely touch the same lines.
- Neither of us is a full-time engineer. Explain changes in plain words, and say what will look or feel different.

## How it is built
Plain JavaScript drawn on one canvas. No framework and no build step. `index.html` loads the scripts in this order, and the order matters because later files wrap functions from earlier ones:

| File | What it does |
|---|---|
| `test.js` | Test mode: add `#test` to the link to jump to any round of king of the court. Nothing is saved or posted. Loads first |
| `rules.js` | Rivals, scoring, game state (`S`), look options (`LOOKS`) |
| `court.js` | The scene, sky, night mode, sound context (`ac`) |
| `players.js` | Shared drawing helpers, animal rivals |
| `people.js` | The human player and the "Your player" picker |
| `bananas.js` | Banana outfits, for Zack |
| `stadium.js` | Crowd, umpire, ball kids, LED scoreboard |
| `guests.js` | Extra opponents. Scorpion and tarantula only appear in king of the court, from round 20. So do the tour locals, each starting in its own place: kangaroo rat (Joshua Tree), quail family (Indian Wells), chuckwalla (Indian Canyons), raven (Desert Fest), vulture (Salton Sea), kit fox (Anza Borrego), bobcat (San Jacinto), sand lizard (White Sands). The mountain lion is the boss of round 100 and borrows a different animal's style each point |
| `match.js` | Sets, tiebreaks, ad scoring, serving |
| `show.js` | Calls, announcements, ball and crowd sound |
| `play.js` | Player strokes and movement, difficulty levels |
| `ink.js` | Tattoos |
| `wear.js` | The shared 22 colors for everything worn |
| `weather.js` | Wind and dust storms in king of the court, from round 20 |
| `places.js` | The scenery behind king of the court: a new place every 10 rounds. Only the background changes, never the court, stands, scoreboard or sign. The festival and its art are made up, so keep real festival names and artworks out |
| `breaks.js` | Pausing king of the court, saving the run after every point, and holding the game still when you look away |
| `tips.js` | King of the court tips: one line of 8 words or fewer, before the first serve only, play waits for a tap. Shown the first time you face someone and again after losing to them |
| `serves.js` | Second serves: one earned every 20 rounds held, 3 at most, used automatically to replay a lost round from 0-0 |
| `main.js` | Controls, game loop, keeping phone sound alive |
| `board.js` | Leaderboard on the page |
| `api/scores.js` | Leaderboard storage (Vercel Blob) |
| `api/card.js` | The picture shown when the link is shared |

## Things that bite
- All scripts share one global scope. Two files declaring the same `const` breaks the second one.
- Looks are saved by position in each `LOOKS` list, on people's devices and on the leaderboard. Add new options at the END of a list. Never reorder or remove one.
- Leaderboard looks are limited to 60 characters, one per option type.
- Preview links are not private: anyone with the link can open them. They also use the SAME leaderboard as the live site, so do not post test scores.
- "King of the court" gets harder on purpose. Difficulty settings apply only to the locals and matches.
- On the leaderboard, a reign that used a second serve is saved with `-h` at the end of its file name. Everything without it shows as a Perfect run, including every score from before second serves existed.
- A king of the court run is saved after every point (`dl-king`). `live` in that save means a rally was on, and closing then counts as losing the point. Anything new that changes the run mid-round must keep that save right, or quitting could undo a loss.
- Never put a tip on screen during a rally. An opening must be visible in how the opponent looks and moves, and the tip must match it.
- Every opponent shot that is meant to land in goes through `theirs()` in `rules.js`, not straight to `launch()`. It makes sure the ball reaches the player before its second bounce. Shots played from close to the net are the ones that used to die early.
- Matches use ad scoring, and a tiebreak is won by 2.
- Phones only start sound when a finger lifts. See the end of `main.js` before changing sound.
- Check changes on a phone-sized screen as well as a computer.
- This repository is public. Never commit passwords, keys or private information.

## Credits and permissions
- Ball sound: recording by jacklilley on Freesound (sound 338122), Creative Commons 0.
- Do not use the real CC Tennis Club logo unless the club gives permission.
