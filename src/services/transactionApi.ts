import type { CsvImportResult, Dashboard, PaginatedResponse, Transaction } from "../types/transaction";

const BASE_URL = "http://localhost:3000/api/v1/transaction";

export const transactionApi = {
  async getDashboard(): Promise<Dashboard> {
    const res = await fetch(`${BASE_URL}/dashboard`);
    if (!res.ok) throw new Error("Failed to fetch dashboard");
    return res.json();
  },

  async getTransactions(page: number, perPage: number): Promise<PaginatedResponse<Transaction>> {
    const res = await fetch(`${BASE_URL}?page=${page}&perPage=${perPage}`);
    if (!res.ok) throw new Error("Failed to fetch transactions");
    return res.json();
  },

  async importCsv(file: File): Promise<CsvImportResult> {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${BASE_URL}/import`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error("Failed to import CSV");
    return res.json();
  },
};
