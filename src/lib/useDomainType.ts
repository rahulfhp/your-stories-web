"use client";

import { useSyncExternalStore } from "react";
import { getDomainType } from "./domainUtils";

// The hostname is constant until a full navigation. During hydration,
// use the same empty snapshot as the server before reading the browser URL.
const subscribe = () => () => {};
const serverSnapshot = () => null;

export function useDomainType() {
  return useSyncExternalStore(subscribe, getDomainType, serverSnapshot);
}
