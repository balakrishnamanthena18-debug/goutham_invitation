"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { getFamily, getPerson, type FamilySide } from "@/lib/family";
import type { FamilyDetails, PersonIdentity } from "@/types/wedding";

type FamilyDataApi = {
  person: (side: FamilySide) => PersonIdentity;
  family: (side: FamilySide) => FamilyDetails;
};

const defaultApi: FamilyDataApi = {
  person: getPerson,
  family: getFamily,
};

const FamilyDataContext = createContext<FamilyDataApi>(defaultApi);

export function FamilyDataProvider({
  person,
  family,
  children,
}: {
  person?: (side: FamilySide) => PersonIdentity;
  family?: (side: FamilySide) => FamilyDetails;
  children: ReactNode;
}) {
  return (
    <FamilyDataContext.Provider
      value={{
        person: person ?? getPerson,
        family: family ?? getFamily,
      }}
    >
      {children}
    </FamilyDataContext.Provider>
  );
}

export function useFamilyPerson(side: FamilySide): PersonIdentity {
  return useContext(FamilyDataContext).person(side);
}

export function useFamilyDetails(side: FamilySide): FamilyDetails {
  return useContext(FamilyDataContext).family(side);
}
