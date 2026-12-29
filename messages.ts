// The texts people read.
import { citePlugin } from "./plugin.ts";

export const messages = citePlugin.messages({
	en: {
		citations: "Citations",
		citation: "citation",
		cite: "Cite",
		tooLong: "Too long to cite",
		tooMany: (max: number) => `${max} mentions is the most`,
		newCitation: "Cite this text",
		editCitation: "Edit citation",
		comment: "Comment",
		commentHint: "Add a comment (optional)",
		add: "Add",
		save: "Save",
		cancel: "Cancel",
		remove: "Remove",
		discard: "Press Escape again to discard your comment.",
		goTo: "Go to message",
	},
});
