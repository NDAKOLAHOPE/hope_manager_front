import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import { useTreasuryRealtime } from '../realtime/useTreasuryRealtime';
import { useTreasurySummary } from '../queries/useTreasurySummary';

export default function DashboardPage() {
  useTreasuryRealtime();
  const { data, isLoading } = useTreasurySummary();

  return (
    <AppShell title="Dashboard">
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <Card className="p-5">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">Balance</div>
          {isLoading ? (
            <Skeleton className="mt-3 h-8 w-40" />
          ) : (
            <div className="mt-2 text-2xl font-semibold">
              {data?.balanceFormatted ?? '—'}
            </div>
          )}
        </Card>
        <Card className="p-5">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Today Inflows
          </div>
          {isLoading ? (
            <Skeleton className="mt-3 h-8 w-40" />
          ) : (
            <div className="mt-2 text-2xl font-semibold">
              {data?.todayInflowsFormatted ?? '—'}
            </div>
          )}
        </Card>
        <Card className="p-5">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Today Outflows
          </div>
          {isLoading ? (
            <Skeleton className="mt-3 h-8 w-40" />
          ) : (
            <div className="mt-2 text-2xl font-semibold">
              {data?.todayOutflowsFormatted ?? '—'}
            </div>
          )}
        </Card>
      </div>

      <div className="mt-6 grid gap-4 grid-cols-1 lg:grid-cols-2">
        <Card className="p-5">
          <div className="text-sm font-medium">Real-time Activity</div>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            When payments or treasury entries are saved, this dashboard refreshes
            automatically (no reload).
          </p>
        </Card>
        <Card className="p-5">
          <div className="text-sm font-medium">Reports</div>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Automated financial reports will live here (daily, monthly, yearly).
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

