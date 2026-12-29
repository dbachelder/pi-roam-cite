# Cite

A [Pi Roam](https://pi.dev/roam) plugin: highlight text in a conversation, comment on it, and send as many of these
citations as you like in one message.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/dbachelder/pi-roam-cite/main/screenshots/edit-light.png">
  <img alt="A session with three citations in the message box; the first one's comment is open for editing and its text is marked in the answer" src="https://raw.githubusercontent.com/dbachelder/pi-roam-cite/main/screenshots/edit-dark.png" width="864">
</picture>

## Install

```sh
pi-roam plugin install npm:@dbachelder/pi-roam-cite
```

Or from git: `pi-roam plugin install git:github.com/dbachelder/pi-roam-cite`.

Built against Pi Roam 1.12.0; it needs that or a newer 1.x.

## Use

1. Select text in the conversation: an answer, a message, a tool's output. On a phone, press and hold.
2. Press **Cite**, and write a comment if you want one. Enter adds it (on a phone, press **Add**).
3. Repeat for the next passage, write around the citations as you like, and send.

Press a citation in the message box to change its comment or remove it. It is a chip like any mention, so Backspace,
undo and dragging work too, and it stays in the draft when you reload. Press one in a sent message to read it whole and
go to where it came from.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/dbachelder/pi-roam-cite/main/screenshots/phone-light.png">
  <img alt="The Cite button below selected text on a phone" src="https://raw.githubusercontent.com/dbachelder/pi-roam-cite/main/screenshots/phone-dark.png" width="300">
</picture>

## What the agent gets

For each citation: the session, conversation and entry it is from, where in that entry's text it starts and ends, the
exact words, up to 80 characters on either side, and your comment.

## Limits

- A citation holds up to 8,000 characters and a comment up to 4,000.
- A message takes 20 mentions, citations included: Pi Roam reads no more than that to the agent.
- Text cited from an answer that is still being written, or from a tool's step, has no entry to go back to. The agent
  still gets the words and the text around them.

## Develop

```sh
npm install
npm run check
npm test
npm run test:page   # in Chromium, on a desktop and a phone; PI_ROAM_SHOTS=<folder> keeps pictures
```

## License

[MIT](LICENSE). The quote icon is from Google's [Material Symbols](https://github.com/google/material-design-icons)
(Apache-2.0).
