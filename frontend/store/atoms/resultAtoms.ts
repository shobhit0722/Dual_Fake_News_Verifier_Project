import { atom } from "recoil";
import { NewsResponse } from "../types";

export const resultAtom = atom<NewsResponse | null>({
  key: "result",
  default: null,
});

export const errorAtom = atom<string | null>({
  key: "error",
  default: null,
});

export const lastResultAtom = atom<NewsResponse | null>({
  key: "lastResult",
  default: null,
});

export const resultsHistoryAtom = atom<NewsResponse[]>({
  key: "resultsHistory",
  default: [],
});