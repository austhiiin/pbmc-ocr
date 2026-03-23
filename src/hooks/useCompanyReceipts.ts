import { useState, useEffect, useMemo } from "react";
import { toast } from "react-hot-toast";
import { Company, CompanyReceipt, mockGetCompanyById, mockGetCompanyReceipts } from "../mock/companyMock";

interface UseCompanyReceiptsReturn {
  company:  Company | null;
  receipts: CompanyReceipt[];
  filtered: CompanyReceipt[];
  loading:  boolean;
  search:   string;
  dateFrom: string;
  dateTo:   string;
  setSearch:   (v: string) => void;
  setDateFrom: (v: string) => void;
  setDateTo:   (v: string) => void;
  clearFilters: () => void;
}

export const useCompanyReceipts = (companyId: string): UseCompanyReceiptsReturn => {
  const [company,  setCompany]  = useState<Company | null>(null);
  const [receipts, setReceipts] = useState<CompanyReceipt[]>([]);
  const [loading,  setLoading]  = useState<boolean>(true);
  const [search,   setSearch]   = useState<string>("");
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo,   setDateTo]   = useState<string>("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [c, r] = await Promise.all([
          mockGetCompanyById(companyId),
          mockGetCompanyReceipts(companyId),
        ]);
        setCompany(c);
        setReceipts(r);
      } catch {
        toast.error("Failed to load company receipts.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [companyId]);

  const filtered = useMemo(() => {
    return receipts.filter((r) => {
      const matchSearch = r.fileName.toLowerCase().includes(search.toLowerCase()) ||
                          r.vendorParty.toLowerCase().includes(search.toLowerCase()) ||
                          r.documentType.toLowerCase().includes(search.toLowerCase());
      const matchFrom   = !dateFrom || r.date >= dateFrom;
      const matchTo     = !dateTo   || r.date <= dateTo;
      return matchSearch && matchFrom && matchTo;
    });
  }, [receipts, search, dateFrom, dateTo]);

  const clearFilters = () => { setSearch(""); setDateFrom(""); setDateTo(""); };

  return {
    company, receipts, filtered, loading,
    search, dateFrom, dateTo,
    setSearch, setDateFrom, setDateTo, clearFilters,
  };
};