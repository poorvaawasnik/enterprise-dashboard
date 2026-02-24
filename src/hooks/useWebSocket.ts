
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setRealTimeData } from '../features/dashboard/dashboardSlice';
import WebSocketService from '../services/websocket/WebSocketService';

export const useWebSocket = (url: string) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const ws = new WebSocketService(url, (data) => {
      dispatch(setRealTimeData(data));
    });

    ws.connect();

    return () => ws.disconnect();
  }, [url, dispatch]);
};
