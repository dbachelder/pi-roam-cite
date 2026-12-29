// The panel a citation's comment is written in, a new one's and one's already in the composer. Its text takes the focus
// in the commit that draws it: iOS raises the keyboard only for a focus made while the press is handled.

import { Button, TextArea } from "@earendil-works/elanor-react";
import { useMessages, useNarrowViewport } from "@earendil-works/pi-roam/v1/web";
import { type KeyboardEvent, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import styles from "./cite.module.css";
import { COMMENT_MAX } from "./contract.ts";
import { messages } from "./messages.ts";
import { type Box, placePanel, visibleView } from "./place.ts";

export type CommentPanelProps = {
	readonly kind: "new" | "edit";
	readonly text: string;
	readonly comment: string;
	/** Where the citation is on the page now. */
	readonly near: () => Box;
	readonly save: (comment: string) => void;
	readonly remove: () => void;
	readonly close: () => void;
};

export function CommentPanel(props: CommentPanelProps) {
	const { kind, text, near } = props;
	const { t } = useMessages(messages);
	const narrow = useNarrowViewport();
	const [comment, setComment] = useState(props.comment);
	const [discarding, setDiscarding] = useState(false);
	const panel = useRef<HTMLDivElement>(null);
	const field = useRef<HTMLTextAreaElement>(null);
	const changed = comment.trim() !== props.comment;
	const save = () => props.save(comment.trim());

	const place = useEffectEvent(() => {
		const element = panel.current;
		if (element === null) return;
		const size = { width: element.offsetWidth, height: element.offsetHeight };
		const { left, top } = placePanel(near(), size, visibleView(), narrow);
		element.style.left = `${left}px`;
		element.style.top = `${top}px`;
	});
	useLayoutEffect(() => {
		const element = panel.current;
		const area = field.current;
		if (element === null || area === null) return;
		place();
		area.focus({ preventScroll: true });
		area.setSelectionRange(area.value.length, area.value.length);
		const resized = new ResizeObserver(() => place());
		resized.observe(element);
		const moved = () => place();
		const view = window.visualViewport;
		view?.addEventListener("resize", moved);
		view?.addEventListener("scroll", moved);
		window.addEventListener("resize", moved);
		return () => {
			resized.disconnect();
			view?.removeEventListener("resize", moved);
			view?.removeEventListener("scroll", moved);
			window.removeEventListener("resize", moved);
		};
	}, []);

	// A press elsewhere keeps what was written. A click, not a press: a finger may scroll the conversation meanwhile.
	const pressed = useEffectEvent((event: MouseEvent) => {
		if (event.target instanceof Node && panel.current?.contains(event.target)) return;
		if (changed) save();
		else props.close();
	});
	useEffect(() => {
		const listener = (event: MouseEvent) => pressed(event);
		document.addEventListener("click", listener, true);
		return () => document.removeEventListener("click", listener, true);
	}, []);

	const onKeyDown = (event: KeyboardEvent) => {
		event.stopPropagation();
		if (event.nativeEvent.isComposing) return;
		if (event.key === "Escape") {
			event.preventDefault();
			if (changed && !discarding) setDiscarding(true);
			else props.close();
		} else if (event.key === "Enter" && event.target === field.current && !event.shiftKey) {
			// A phone's keyboard has no Shift+Enter: its Enter is a new line.
			if (!event.metaKey && !event.ctrlKey && matchMedia("(pointer: coarse)").matches) return;
			event.preventDefault();
			save();
		}
	};
	return (
		<div
			aria-label={t(kind === "new" ? "newCitation" : "editCitation")}
			className={`${styles.float} ${styles.panel}`}
			data-cite-panel={kind}
			data-narrow={narrow ? "" : undefined}
			onKeyDown={onKeyDown}
			ref={panel}
			role="dialog"
		>
			<blockquote className={styles.quote}>{text}</blockquote>
			<TextArea
				aria-label={t("comment")}
				maxLength={COMMENT_MAX}
				onValueChange={(value) => {
					setComment(value);
					setDiscarding(false);
				}}
				placeholder={t("commentHint")}
				ref={field}
				rows={3}
				value={comment}
			/>
			{discarding ? <output className={styles.note}>{t("discard")}</output> : null}
			<div className={styles.actions}>
				{kind === "edit" ? (
					<Button className={styles.remove} data-cite-remove="" hierarchy="tertiary" onClick={props.remove}>
						{t("remove")}
					</Button>
				) : null}
				<Button data-cite-cancel="" hierarchy="tertiary" onClick={props.close}>
					{t("cancel")}
				</Button>
				<Button data-cite-save="" hierarchy="primary" onClick={save}>
					{t(kind === "new" ? "add" : "save")}
				</Button>
			</div>
		</div>
	);
}
