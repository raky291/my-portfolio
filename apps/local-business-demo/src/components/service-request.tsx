"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type ServiceRequestValue = {
  serviceId: string | null;
  version: number;
  requestService: (serviceId: string) => void;
  rememberService: (serviceId: string) => void;
  clearService: () => void;
};

const ServiceRequestContext = createContext<ServiceRequestValue | null>(null);

export function ServiceRequestProvider({ children }: { children: ReactNode }) {
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const requestService = useCallback((id: string) => {
    setServiceId(id);
    setVersion((current) => current + 1);
  }, []);

  const rememberService = useCallback((id: string) => {
    setServiceId(id);
  }, []);

  const clearService = useCallback(() => {
    setServiceId(null);
  }, []);

  const value = useMemo(
    () => ({ serviceId, version, requestService, rememberService, clearService }),
    [serviceId, version, requestService, rememberService, clearService],
  );

  return <ServiceRequestContext.Provider value={value}>{children}</ServiceRequestContext.Provider>;
}

export function useServiceRequest(): ServiceRequestValue {
  const value = useContext(ServiceRequestContext);

  if (!value) {
    throw new Error("useServiceRequest must be used within ServiceRequestProvider");
  }

  return value;
}
