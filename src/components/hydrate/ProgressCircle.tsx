"use client";

import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
} from "recharts";

type ProgressCircleProps = {
  value: number;
};

const ProgressCircle = ({ value }: ProgressCircleProps) => {
  const data = [{ name: "progress", value }];

  return (
    <div className="w-48 h-48 sm:w-56 sm:h-56">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="80%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
          barSize={20}
        >
          <defs>
            <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1}/>
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
            </linearGradient>
          </defs>
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: "hsl(var(--muted))" }}
            dataKey="value"
            angleAxisId={0}
            fill="url(#progressGradient)"
            cornerRadius={10}
            className="transition-all duration-500"
          />
           <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-4xl font-bold fill-primary font-headline"
          >
            {`${Math.round(value)}%`}
          </text>
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressCircle;
