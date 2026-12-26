# Hacker Dada

Dada hid something on his 1998 computer. Learn real commands to find it.

**Play it: https://shineyrbl-byte.github.io/hacker-dada/**

![Hacker Dada](screenshot.png)

## How to play

Type commands and press Enter. Find eight passwords. Tab finishes a word, the up arrow brings back your last command, and the Hint button helps whenever you like.

## How it works

It is a pretend computer written in JavaScript: a small file system and commands such as ls, cat, grep, sort, uniq, base64, tr and chmod, joined with pipes. Nothing you type can reach your real files. The same commands work on real Linux and Mac computers.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
