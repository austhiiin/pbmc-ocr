import { useState, useEffect, useMemo } from "react";
import { toast } from "react-hot-toast";
import { Company, mockGetCompanies } from "../mock/companyMock";

interface Filters {
  search: string;
  dateFrom: string;
  dateTo: string;
}

interface UseCompaniesReturn {
  companies: Company[];
  filtered: Company[];
  loading: boolean;
  filters: Filters;
  setSearch: (v: string) => void;
  setDateFrom: (v: string) => void;
  setDateTo: (v: string) => void;
  clearFilters: () => void;
}

export const useCompanies = (): UseCompaniesReturn => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading,   setLoading]   = useState<boolean>(true);
  const [search,    setSearch]    = useState<string>("");
  const [dateFrom,  setDateFrom]  = useState<string>("");
  const [dateTo,    setDateTo]    = useState<string>("");

  useEffect(() => {
    mockGetCompanies()
      .then(setCompanies)
      .catch(() => toast.error("Failed to load companies."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
                          c.tin.includes(search);
      const matchFrom   = !dateFrom || c.dateRegistered >= dateFrom;
      const matchTo     = !dateTo   || c.dateRegistered <= dateTo;
      return matchSearch && matchFrom && matchTo;
    });
  }, [companies, search, dateFrom, dateTo]);

  const clearFilters = () => {
    setSearch("");
    setDateFrom("");
    setDateTo("");
  };

  return {
    companies, filtered, loading,
    filters: { search, dateFrom, dateTo },
    setSearch, setDateFrom, setDateTo, clearFilters,
  };
};