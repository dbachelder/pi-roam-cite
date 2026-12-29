// A citation: a passage somebody highlighted in a conversation, with their comment. It travels as a mention, so the
// composer keeps it as a chip and the session's worker writes what the agent reads.

import { int, obj, oneOf, opt, SessionId, type Static, str } from "@earendil-works/pi-roam/v1";
import { ConversationKey } from "@earendil-works/pi-roam/v1/harness";
import { defineMentionType } from "@earendil-works/pi-roam/v1/mentions";
import { citePlugin } from "./plugin.ts";

/** The longest passage and comment, in UTF-16 units. */
export const TEXT_MAX = 8_000;
export const COMMENT_MAX = 4_000;
/** How much of the text around a passage goes along, to tell it from the same words elsewhere in the message. */
export const AROUND_MAX = 80;
/** Pi Roam reads the first 20 mentions of a message to the agent; a citation past them would lose its comment. */
export const MENTIONS_READ = 20;

const Entry = int({ min: 1, max: Number.MAX_SAFE_INTEGER });
const Offset = int({ min: 0, max: Number.MAX_SAFE_INTEGER });

/** Stored with the message: it may only grow, by optional fields. */
export const CitationSubject = obj({
	session: SessionId,
	conversation: ConversationKey,
	/** What it was highlighted in: an answer, a message to the agent, or anything else (a tool's step, a notice). */
	from: oneOf("answer", "message", "other"),
	/** The conversation entry it starts in; none while an answer is still being written, or in a tool's step. */
	entry: opt(Entry),
	/** The entry it ends in, when that is another one. */
	through: opt(Entry),
	/** Where it starts in the first entry's text as shown, and ends in the last one's. */
	start: Offset,
	end: Offset,
	before: str({ max: AROUND_MAX }),
	text: str({ min: 1, max: TEXT_MAX }),
	after: str({ max: AROUND_MAX }),
	/** Empty for a citation without one. */
	comment: str({ max: COMMENT_MAX }),
});

export type CitationSubject = Static<typeof CitationSubject>;

export const CitationMention = defineMentionType(citePlugin.id("passage"), CitationSubject);

/** `text` on one line, cut to `max` characters, never inside one. */
export function oneLine(text: string, max: number): string {
	const line = text.replace(/\s+/g, " ").trim();
	const letters = [...line];
	return letters.length <= max ? line : `${letters.slice(0, max).join("").trimEnd()}…`;
}

/** The words a citation leaves in the message's own text. */
export const citationLabel = ({ text }: Pick<CitationSubject, "text">): string => `“${oneLine(text, 60)}”`;
