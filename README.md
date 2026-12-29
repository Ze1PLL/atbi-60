# ATBI-60: Around the British Language in 60 Days

A spoken British English coach. It teaches, prepares and helps you communicate like an expat working in the UK.
Record a line, compare its melody with a target tune, and get marks for tone, rhythm, accuracy, articulation,
modulation, pauses, stress and pattern.

Plain HTML, CSS and JavaScript with no build step. Serve this folder from any https host, or from localhost.
Without Claude, the role-plays and the coach are hidden and progress is saved only in the browser.

| File | What it holds |
|---|---|
| `course.js` | The 60 days, drills, warm-ups and role-play scenes |
| `engine.js` | Voice measurement and marking |
| `audio.js` | Model voice, microphone, speech recognition, kept checkpoint recordings |
| `listen.js`, `audio/` | Listening practice with real accents |
| `vowels.js`, `charts.js` | Vowel test and progress charts |
| `app.js` | Pages, saved progress, daily review |

Test: `node tests/app.test.js` (needs Playwright with Chromium).

## Where the work stands (29 December 2026)

Done: the full course, marking, vowel test, charts, blue check and glass design, listening practice,
weak-spot review, pass mark of 70, before-and-after recordings, and safer saving.

Still to do:
- Try it on a real iPhone and Android phone, especially recording and speech recognition together.
- Check that the marks feel fair on a learner's own voice.
- Put it online as a website, so the microphone can be used on a phone without signing in.
- Later: real British speakers as models for the practice lines, a home screen icon, and offline use.

The accent recordings are licensed CC BY-SA 4.0. See `audio/CREDITS.txt`.
