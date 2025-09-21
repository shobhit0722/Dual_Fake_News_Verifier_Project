import { atom } from "recoil";
import { NewsResponse } from "../types";

export const cacheAtom = atom<Map<string, NewsResponse>>({
  key: 'cache',
  default: new Map()
});

export const cacheExpiryAtom = atom<Map<string, number>>({
  key: 'cacheExpiry',
  default: new Map()
});