import { useQuery } from "@tanstack/react-query";
import { transactionApi } from "../services/transactionApi";

export const useDashboard = () =>
  useQuery({
    queryKey: ["dashboard"],
    queryFn: transactionApi.getDashboard,
  });
