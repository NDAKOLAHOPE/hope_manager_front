import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

type TreasurySummaryDto = {
  balanceCents: number;
  todayInflowsCents: number;
  todayOutflowsCents: number;
  balanceFormatted: string;
  todayInflowsFormatted: string;
  todayOutflowsFormatted: string;
};

export function useTreasurySummary() {
  return useQuery({
    queryKey: ['treasury-summary'],
    queryFn: async () => {
      const { data } = await api.get<TreasurySummaryDto>('/treasury/summary');
      return data;
    }
  });
}

