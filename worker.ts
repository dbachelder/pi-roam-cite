import { defineFacet } from "@earendil-works/pi-roam/v1";
import { mentionExpander } from "@earendil-works/pi-roam/v1/worker/mentions";
import { CitationMention } from "./contract.ts";
import { citationIds, expandCitation } from "./expansion.ts";

export default defineFacet((_host, self) => {
	mentionExpander(self, CitationMention, {
		ids: citationIds,
		// It carries its own words: there is nothing the agents may not read.
		available: () => ({ kind: "readable" }),
		expand: async (subject, at, budget) => {
			const here =
				subject.conversation === at.conversation && subject.session === at.objects.here.info.value.workspace;
			return expandCitation(subject, here, budget);
		},
	});
});
