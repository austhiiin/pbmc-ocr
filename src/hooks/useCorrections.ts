import { useState, useEffect, useMemo } from "react";
import { toast } from "react-hot-toast";
import {
  CorrectionEntry,
  CORRECTABLE_FIELDS,
  mockGetCorrections,
} from "../mock/correctionsMock";
import { MOCK_COMPANIES } from "../mock/companyMock";

interface UseCorrectionsReturn {
  corrections:  CorrectionEntry[];
  filtered:     CorrectionEntry[];
  loading:      boolean;
  search:       string;
  companyFilter: string;
  fieldFilter:  string;
  companies:    { id: string; name: string }[];
  fields:       string[];
  setSearch:        (v: string) => void;
  setCompanyFilter: (v: string) => void;
  setFieldFilter:   (v: string) => void;
  clearFilters:     () => void;
}

export const useCorrections = (): UseCorrectionsReturn => {
  const [corrections, setCorrections] = useState<CorrectionEntry[]>([]);
  const [loading,     setLoading]     = useState<boolean>(true);
  const [search,      setSearch]      = useState<string>("");
  const [companyFilter, setCompanyFilter] = useState<string>("");
  const [fieldFilter,   setFieldFilter]   = useState<string>("");

  useEffect(() => {
    mockGetCorrections()
      .then(setCorrections)
      .catch(() => toast.error("Failed to load corrections."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return corrections.filter((c) => {
      const matchSearch  = !search ||
        c.receiptFileName.toLowerCase().includes(search.toLowerCase()) ||
        c.receiptId.toLowerCase().includes(search.toLowerCase());
      const matchCompany = !companyFilter || c.companyId === companyFilter;
      const matchField   = !fieldFilter   || c.fieldCorrected === fieldFilter;
      return matchSearch && matchCompany && matchField;
    });
  }, [corrections, search, companyFilter, fieldFilter]);

  const clearFilters = () => {
    setSearch("");
    setCompanyFilter("");
    setFieldFilter("");
  };

  return {
    corrections, filtered, loading,
    search, companyFilter, fieldFilter,
    companies: MOCK_COMPANIES.map((c) => ({ id: c.id, name: c.name })),
    fields:    CORRECTABLE_FIELDS,
    setSearch, setCompanyFilter, setFieldFilter, clearFilters,
  };
};