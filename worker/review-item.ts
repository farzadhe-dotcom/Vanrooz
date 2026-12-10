// Editorial rejection is item-local. Infrastructure, model and budget failures remain fatal.
const editorialCodes = new Set([
  "EVIDENCE_SPAN_INVALID",
  "EDITORIAL_LIMIT",
  "EDITORIAL_REVIEW_FAILED",
  "EVENT_REVIEW_FAILED",
]);
export async function reviewItem<T>(work: () => Promise<T>): Promise<
  { ok: true; value: T } | { ok: false; code: string }
> {
  try {
    return { ok: true, value: await work() };
  } catch (error) {
    if (error instanceof Error && editorialCodes.has(error.message))
      return { ok: false, code: error.message };
    throw error;
  }
}
