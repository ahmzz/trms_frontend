import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useTransactions } from "../hooks/useTransactions";

const riskRowClass = (flag?: string | null) => {
  if (flag === "HIGH_RISK") return "bg-destructive/15 hover:bg-destructive/25";
  if (flag === "SUSPICIOUS") return "bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:hover:bg-yellow-900/50";
  return "";
};

export const TransactionTable = () => {
  const [page, setPage] = useState(1);
  const perPage = 10;
  const { data, isLoading } = useTransactions(page, perPage);

const totalPages = data?.pagination?.lastPage ?? 1;

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>User ID</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>Device ID</TableHead>
              <TableHead>Risk Flag</TableHead>
              <TableHead>Rule Triggered</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <TableCell key={j}>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : data?.data?.map((tx) => (
                  <TableRow key={tx.transaction_id} className={cn(riskRowClass(tx.risk_flag))}>
                    <TableCell className="font-mono text-xs">{tx.transaction_id}</TableCell>
                    <TableCell>{tx.user_id}</TableCell>
                    <TableCell className="text-right font-mono">
                      {tx.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-xs">
                      {new Date(tx.timestamp).toLocaleString()}
                    </TableCell>
                    <TableCell>{tx.device_id}</TableCell>
                    <TableCell>
                      {tx.risk_flag && (
                        <span
                          className={cn(
                            "inline-block rounded px-2 py-0.5 text-xs font-semibold",
                            tx.risk_flag === "HIGH_RISK"
                              ? "bg-destructive text-destructive-foreground"
                              : "bg-yellow-500 text-white"
                          )}
                        >
                          {tx.risk_flag}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs">{tx.rule_triggered ?? "—"}</TableCell>
                  </TableRow>
                ))}
            {!isLoading && (!data?.data || data.data.length === 0) && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};
