import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { api } from '../lib/api';

export default function PaymentsPage() {
  const qc = useQueryClient();
  const [studentId, setStudentId] = React.useState('demo-student-1');
  const [amount, setAmount] = React.useState('5000');

  const createPayment = useMutation({
    mutationFn: async () => {
      const { data } = await api.post('/payments', {
        studentId,
        amountCents: Number(amount) * 100,
        method: 'CASH'
      });
      return data;
    },
    onMutate: async () => {
      // Optimistic UX: immediate feedback; server event will reconcile.
      toast.message('Payment processing...');
    },
    onSuccess: async () => {
      toast.success('Payment saved');
      await qc.invalidateQueries({ queryKey: ['treasury-summary'] });
    },
    onError: () => toast.error('Failed to save payment')
  });

  return (
    <AppShell title="Payments">
      <Card className="p-6 max-w-xl px-0">
        <div className="px-6">
          <h3 className="text-sm font-semibold">New Payment</h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            This will create a payment and a treasury entry, then emit a real-time
            update.
          </p>
        </div>
        <div className="mt-5 px-6 grid gap-3">
          <Input
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Student ID"
          />
          <Input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (XOF)"
            inputMode="numeric"
          />
          <Button
            className="h-10"
            onClick={() => createPayment.mutate()}
            disabled={createPayment.isPending}
          >
            {createPayment.isPending ? 'Saving...' : 'Save Payment'}
          </Button>
        </div>
      </Card>
    </AppShell>
  );
}

