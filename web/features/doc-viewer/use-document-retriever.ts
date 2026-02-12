"use client";

import { useEffect, useReducer } from "react";
import { RequestPhase } from "@/shared/models/request-phase";

interface DocumentRetrieverState {
  phase: RequestPhase;
  resolvedTitle: string;
}

type DocumentRetrieverAction =
  | { kind: "fetch_started" }
  | { kind: "fetch_resolved"; title: string }
  | { kind: "fetch_failed" };

function reducer(
  _state: DocumentRetrieverState,
  action: DocumentRetrieverAction
): DocumentRetrieverState {
  switch (action.kind) {
    case "fetch_started":
      return { phase: RequestPhase.Pending, resolvedTitle: "" };
    case "fetch_resolved":
      return { phase: RequestPhase.Resolved, resolvedTitle: action.title };
    case "fetch_failed":
      return { phase: RequestPhase.Failed, resolvedTitle: "" };
  }
}

const INITIAL_STATE: DocumentRetrieverState = {
  phase: RequestPhase.Pending,
  resolvedTitle: "",
};

export function useDocumentRetriever(accessKey: string) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  useEffect(() => {
    if (!accessKey) return;

    let cancelled = false;

    dispatch({ kind: "fetch_started" });

    const retrieve = async () => {
      try {
        const response = await fetch(`/api/docs/view/${accessKey}`);
        if (!response.ok) throw new Error("Retrieval failed");
        const result = await response.json();
        if (!cancelled) {
          dispatch({ kind: "fetch_resolved", title: result.documentName });
        }
      } catch (_: unknown) {
        if (!cancelled) {
          dispatch({ kind: "fetch_failed" });
        }
      }
    };

    retrieve();

    return () => {
      cancelled = true;
    };
  }, [accessKey]);

  return { phase: state.phase, resolvedTitle: state.resolvedTitle };
}
