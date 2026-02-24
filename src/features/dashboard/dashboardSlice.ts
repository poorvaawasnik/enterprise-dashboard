
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ChartData {
  id: string;
  name: string;
  value: number;
}

interface DashboardState {
  chartData: ChartData[];
}

const initialState: DashboardState = {
  chartData: []
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setRealTimeData: (state, action: PayloadAction<ChartData>) => {
      state.chartData.push(action.payload);
    }
  }
});

export const { setRealTimeData } = dashboardSlice.actions;
export default dashboardSlice.reducer;
