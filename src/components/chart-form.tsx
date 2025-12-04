"use client";

import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";
import {
  useUserQuery,
} from "@/hooks/use-chartform-query";
import type { Expense } from "@/store/authState";

export const description = "A linear area chart";

const chartConfig = {
  expenses: {
    label: "Expenses",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function ChartComponent() {
  const { expenses, isLoading, error } = useUserQuery();

  if (isLoading) return <p>Loading chart...</p>;
  if (error) return <p>Error loading data.</p>;
  if (expenses.length === 0) return <p>No expense data available.</p>;

  const dailyTotals: Record<string, number> = {};
  expenses.forEach((e: Expense) => {
    const date = new Date(e.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    dailyTotals[date] = (dailyTotals[date] || 0) + e.amount;
  });

  const totalExpenses = expenses?.reduce(
    (sum: number, e: Expense) => sum + e.amount,
    0
  );

  const chartData = Object.entries(dailyTotals).map(([day, total]) => ({
    day,
    expenses: total,
  }));

  return (
    <Card className="border-1">
      <CardHeader>
        <CardTitle>Monthly Expenses</CardTitle>
        <CardDescription>Showing your total expenses by month</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="pt-1 pb-1 m-0">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Area
              dataKey="expenses"
              type="linear"
              fill="var(--color-expenses)"
              fillOpacity={0.4}
              stroke="var(--color-expenses)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground flex items-center gap-2 leading-none">
              Based on current year data
            </div>
            <div className="text-bold flex items-center gap-2 leading-none text-3xl">
              Total Expenses: ₱{totalExpenses?.toLocaleString()}{" "}
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
