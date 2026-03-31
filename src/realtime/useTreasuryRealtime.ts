import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';
import { SOCKET_URL } from '../lib/config';
import { getAccessToken } from '../security/authStorage';

export function useTreasuryRealtime() {
  const qc = useQueryClient();

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;

    const socket = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: {
        token
      }
    });

    socket.on('connect', () => {
      // no-op
    });

    socket.on('treasury.updated', async () => {
      await qc.invalidateQueries({ queryKey: ['treasury-summary'] });
    });

    return () => {
      socket.disconnect();
    };
  }, [qc]);
}

