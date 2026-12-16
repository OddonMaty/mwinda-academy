import { useSyncExternalStore } from "react";

import { contentVersion, subscribeContent } from "@/lib/content";

/** Fait re-dessiner le composant quand le contenu en ligne vient de changer. */
export function useContentVersion() {
  return useSyncExternalStore(subscribeContent, contentVersion, contentVersion);
}
