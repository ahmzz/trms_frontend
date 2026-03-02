import { CsvUpload } from "@/components/CsvUpload";
import { DashboardStats } from "@/components/DashboardStats";
import { TransactionTable } from "@/components/TransactionTable";
import { Separator } from "@/components/ui/separator";


const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-2xl font-bold tracking-tight">Transaction Risk Monitor</h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold">Dashboard</h2>
          <DashboardStats />
        </section>

        <Separator />

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Transactions</h2>
            <CsvUpload />
          </div>
          <TransactionTable />
        </section>
      </main>
    </div>
  );
};

export default Index;
