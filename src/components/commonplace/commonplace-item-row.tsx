"use client";

import { useState } from "react";
import { removeCommonplaceItem, updateCommonplaceItemVisibility } from "@/server/actions/commonplace";
import { EditItemForm } from "./edit-item-form";
import type { BrainItemType } from "@/lib/brain/constants";

const TYPE_LABELS: Record<BrainItemType, string> = {
  THOUGHT: "Thought",
  IDEA: "Idea",
  QUESTION: "Question",
  QUOTE: "Quote",
  PLACE: "Place",
  RECOMMENDATION: "Recommendation",
  PROJECT_IDEA: "Project idea",
  OTHER: "Note",
};

interface CommonplaceItemRowProps {
  item: {
    id: string;
    content: string;
    title: string | null;
    type: string;
    visibility: string;
    sourceUrl: string | null;
    imageUrl: string | null;
  };
  isOwner: boolean;
}

// Display by default; owner can toggle into EditItemForm in place, so
// fixing a typo or adding a cover after the fact doesn't require deleting
// and re-adding the item.
export function CommonplaceItemRow({ item, isOwner }: CommonplaceItemRowProps) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div className="py-6">
        <EditItemForm
          id={item.id}
          content={item.content}
          title={item.title}
          sourceUrl={item.sourceUrl}
          imageUrl={item.imageUrl}
          type={item.type}
          onDone={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="group py-6">
      <div className="flex gap-4">
        {item.imageUrl && (
          <a
            href={item.sourceUrl ?? undefined}
            target={item.sourceUrl ? "_blank" : undefined}
            rel={item.sourceUrl ? "noreferrer" : undefined}
            className="shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- external cover/og:image, not a static asset next/image can optimize */}
            <img
              src={item.imageUrl}
              alt={item.title ?? ""}
              className="h-20 w-20 rounded-sm border border-border object-cover"
              style={{ boxShadow: "var(--note-shadow)" }}
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <p className="whitespace-pre-wrap text-ink">
              {item.content}
              {isOwner && item.visibility !== "PUBLIC" && (
                <span className="ml-2 text-xs font-normal text-muted">· Unpublished</span>
              )}
            </p>
            <span className="flex shrink-0 items-center gap-3 text-xs text-muted">
              {TYPE_LABELS[item.type as BrainItemType] ?? item.type}
              {isOwner && (
                <>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
                  >
                    Edit
                  </button>
                  <form
                    action={updateCommonplaceItemVisibility.bind(
                      null,
                      item.id,
                      item.visibility === "PUBLIC" ? "PRIVATE" : "PUBLIC",
                    )}
                  >
                    <button
                      type="submit"
                      className="opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
                    >
                      {item.visibility === "PUBLIC" ? "Unpublish" : "Publish"}
                    </button>
                  </form>
                  <form action={removeCommonplaceItem.bind(null, item.id)}>
                    <button
                      type="submit"
                      className="opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
                    >
                      Remove
                    </button>
                  </form>
                </>
              )}
            </span>
          </div>

          {(item.title || item.sourceUrl) &&
            (item.sourceUrl ? (
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block text-xs text-muted hover:text-ink hover:underline"
              >
                {item.title || item.sourceUrl}
              </a>
            ) : (
              <p className="mt-1 text-xs text-muted">{item.title}</p>
            ))}
        </div>
      </div>
    </div>
  );
}
