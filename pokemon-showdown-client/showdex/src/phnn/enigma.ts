import { type ItemName } from '@smogon/calc';

export interface PhnnEnigmaItem {
  item: ItemName;
  enigmaItem: string;
  enigmaParam: number;
}

interface EnigmaDexItem {
  exists?: boolean;
  name?: string;
  enigmaBase?: string;
  enigmaParam?: number;
  enigmaPreset?: boolean;
}

interface EnigmaDex {
  items?: {
    get: (name: string) => unknown;
  };
}

const allowsEnigmaItems = (
  format: string | number,
): boolean => {
  const enigma = (typeof Dex === 'undefined' ? null : Dex as unknown as {
    enigma?: { rules?: (formatid: string) => { enabled: boolean; }; };
  })?.enigma;

  if (typeof format !== 'string' || !format || typeof enigma?.rules !== 'function') {
    return true;
  }

  return enigma.rules(format).enabled;
};

export const getPhnnEnigmaItem = (
  dex: EnigmaDex,
  name: string,
  format?: string | number,
): PhnnEnigmaItem => {
  if (!name || typeof dex?.items?.get !== 'function') {
    return null;
  }

  const dexItem = dex.items.get(name) as EnigmaDexItem;

  if (!dexItem?.exists || typeof dexItem.enigmaBase !== 'string') {
    return null;
  }

  if (dexItem.enigmaPreset && dexItem.enigmaBase && !allowsEnigmaItems(format)) {
    return null;
  }

  const baseItem = dex.items.get(dexItem.enigmaBase || 'enigmaberry') as EnigmaDexItem;

  if (!baseItem?.exists || !baseItem.name) {
    return null;
  }

  return {
    item: baseItem.name as ItemName,
    enigmaItem: dexItem.name,
    enigmaParam: dexItem.enigmaParam ?? null,
  };
};

export const getPhnnBaseItem = <T extends string>(
  dex: EnigmaDex,
  name: T,
  format?: string | number,
): T => (getPhnnEnigmaItem(dex, name, format)?.item as string as T) || name;
