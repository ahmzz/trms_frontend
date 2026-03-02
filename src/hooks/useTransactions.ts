import { useQuery } from "@tanstack/react-query";
import { transactionApi } from "../services/transactionApi";

export const useTransactions = (page: number, perPage = 10) =>
  useQuery({
    queryKey: ["transactions", page, perPage],
    queryFn: () => transactionApi.getTransactions(page, perPage),
  });
