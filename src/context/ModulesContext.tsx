import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { Module, ModuleStep } from "@/types/module";
import { mockModules } from "@/data/mockModules";

interface ModulesContextType {
  modules: Module[];
  addModule: (module: Omit<Module, "id" | "createdAt" | "updatedAt" | "isPreset">) => Module;
  updateModule: (id: number, updates: Partial<Pick<Module, "title" | "description" | "steps" | "isPublished" | "isGlobal">>) => void;
}

const ModulesContext = createContext<ModulesContextType | null>(null);

export const useModules = () => {
  const ctx = useContext(ModulesContext);
  if (!ctx) throw new Error("useModules must be used within ModulesProvider");
  return ctx;
};

export const ModulesProvider = ({ children }: { children: ReactNode }) => {
  const [modules, setModules] = useState<Module[]>(mockModules);

  const addModule = useCallback((data: Omit<Module, "id" | "createdAt" | "updatedAt" | "isPreset">) => {
    const now = new Date().toISOString();
    const newModule: Module = {
      ...data,
      id: Date.now(),
      isPreset: false,
      createdAt: now,
      updatedAt: now,
    };
    setModules((prev) => [...prev, newModule]);
    return newModule;
  }, []);

  const updateModule = useCallback((id: number, updates: Partial<Pick<Module, "title" | "description" | "steps" | "isPublished" | "isGlobal">>) => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
      )
    );
  }, []);

  return (
    <ModulesContext.Provider value={{ modules, addModule, updateModule }}>
      {children}
    </ModulesContext.Provider>
  );
};
