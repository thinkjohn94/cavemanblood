import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProgressEntry {
  id: string;
  date: string;
  weight?: string;
  bodyFatPercentage?: string;
  muscleMass?: string;
}

interface ProgressChartProps {
  data: ProgressEntry[];
}

export default function ProgressChart({ data }: ProgressChartProps) {
  // Transform data for chart
  const chartData = data
    .filter(entry => entry.weight)
    .map(entry => ({
      date: new Date(entry.date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      }),
      weight: parseFloat(entry.weight || '0'),
      bodyFat: entry.bodyFatPercentage ? parseFloat(entry.bodyFatPercentage) : null,
    }))
    .reverse(); // Show oldest to newest

  if (chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p className="text-lg font-medium mb-2">No progress data yet</p>
          <p className="text-sm">Start logging your weight to see progress charts</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip 
            formatter={(value, name) => [
              `${value}${name === 'weight' ? ' lbs' : '%'}`, 
              name === 'weight' ? 'Weight' : 'Body Fat'
            ]}
          />
          <Line 
            type="monotone" 
            dataKey="weight" 
            stroke="hsl(var(--primary))" 
            strokeWidth={2}
            dot={{ r: 4 }}
          />
          {chartData.some(d => d.bodyFat) && (
            <Line 
              type="monotone" 
              dataKey="bodyFat" 
              stroke="hsl(var(--secondary))" 
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
