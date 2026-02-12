"use client";

import { useReducer } from "react";

interface LinkCreatorState {
  generatedUrls: Record<string, string>;
  activeFile: string | null;
  error: string | null;
}

type LinkCreatorAction =
  | { kind: "request_started"; file: string }
  | { kind: "request_succeeded"; file: string; url: string }
  | { kind: "request_failed"; error: string }
  | { kind: "request_finished" };

function reducer(
  state: LinkCreatorState,
  action: LinkCreatorAction
): LinkCreatorState {
  switch (action.kind) {
    case "request_started":
      return { ...state, activeFile: action.file, error: null };
    case "request_succeeded":
      return {
        ...state,
        generatedUrls: { ...state.generatedUrls, [action.file]: action.url },
      };
    case "request_failed":
      return { ...state, error: action.error };
    case "request_finished":
      return { ...state, activeFile: null };
  }
}

const INITIAL_STATE: LinkCreatorState = {
  generatedUrls: {},
  activeFile: null,
  error: null,
};

export function useLinkCreator() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const requestNewLink = async (documentName: string) => {
    try {
      dispatch({ kind: "request_started", file: documentName });

      const response = await fetch("/api/generate-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentName }),
      });

      if (!response.ok) throw new Error("Link generation failed");

      const result = await response.json();

      dispatch({
        kind: "request_succeeded",
        file: documentName,
        url: result.link,
      });
    } catch (err: unknown) {
      dispatch({
        kind: "request_failed",
        error: err instanceof Error ? err.message : "Link generation failed",
      });
    } finally {
      dispatch({ kind: "request_finished" });
    }
  };

  return {
    generatedUrls: state.generatedUrls,
    activeFile: state.activeFile,
    error: state.error,
    requestNewLink,
  };
}
