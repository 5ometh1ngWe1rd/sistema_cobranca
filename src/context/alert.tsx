"use client";

import { createContext, useState } from "react";

import * as Modal from "@/ui/modal";

export const AlertContext = createContext<{ setLoading: (loading: boolean) => void }>({
  setLoading: () => {},
});

export default function AlertProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(false);

  return (
    <AlertContext.Provider value={{ setLoading }}>
      {loading && (
        <Modal.Root open={loading}>
          <Modal.Content>
            <Modal.Title className="flex w-full justify-center">Loading...</Modal.Title>
          </Modal.Content>
        </Modal.Root>
      )}

      {children}
    </AlertContext.Provider>
  );
}
