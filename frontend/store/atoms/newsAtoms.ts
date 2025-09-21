import { atom } from "recoil";
import { NewsResponse } from "../types";

export const newsInputAtom = atom({
  key: 'newsInput',
  default: ''
});

export const newsSourceAtom = atom({
  key: 'newsSource', 
  default: ''
});

export const newsHistoryAtom = atom<NewsResponse[]>({
  key: 'newsHistory',
  default: []
});

export const bookmarkedNewsAtom = atom<NewsResponse[]>({
  key: 'bookmarkedNews',
  default: []
});