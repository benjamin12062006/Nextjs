import { Suspense } from "react";
import TransactionListFallback from "./api/transaction-list-fallback";
import TrendDashboard from "./api/trend";
import Skeleton from "@/components/skeleton";
import TrendFallback from "./api/trend-fallback";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { sizes, variants } from "@/lib/variants";
import { createClient } from "@/lib/supabase/server";
import { ErrorBoundary } from "react-error-boundary";
import { types } from "@/lib/consts";
import Range from "@/components/range";
import TransactionListWrapper from "@/components/transaction-list-wraper";

export default async function Dashboard({searchParams}) {
  const resolvedSearchParams = await searchParams;
  const supabase = await createClient();
  const {data: { user: {user_metadata: settings}} } = await supabase.auth.getUser();
  const range = resolvedSearchParams?.range ?? settings?.defaultView ?? 'Last30days';
  console.log(await supabase.auth.getUser());

  return (
    <div className="space-y-8">
      <section className=" flex justify-between items-center">
        <h1 className="text-4xl font-semibold">Summary</h1>
        <aside>
          <Range defaultView={range} />
        </aside>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
        {types.map(type => (
          <ErrorBoundary key={type} fallback={<div className="text-red-500">Cant not fetch {type} trend data</div>}>
            <Suspense fallback={<TrendFallback />}>
              <TrendDashboard type={type} range={range} />
            </Suspense>
          </ErrorBoundary>
        ))}
      </section>

      <section className="flex justify-between items-center ">
        <h2>Transactions</h2>
        <Link href="/dashboard/transaction/add" className={`flex items-center space-x-1 ${variants['outline']} ${sizes['sm']}`}>
          <PlusCircle className="w-4 h-4" />
          <div>
            Add
          </div>
        </Link>
      </section>

      <ErrorBoundary fallback={<div className="text-red-500">Error loading transaction list</div>}>
        <Suspense fallback={<TransactionListFallback />}>
          <TransactionListWrapper range={range} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

