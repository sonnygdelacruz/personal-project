import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type Expense } from "@/store/authState";
import { Button } from "./ui/button";
import { ArchiveIcon, PencilIcon, Search, Trash2Icon } from "lucide-react";
import { Input } from "./ui/input";
import { useEffect, useState } from "react";
import { DialogDemo } from "./add-dialogue";
import { useExpense } from "@/hooks/use-delete-expense-mutation";
import { useUserQuery } from "@/hooks/use-chartform-query";

type GroupedExpense = {
  id: number;
  category: string;
  amount: number;
  date: Date[];
};

const TableComponent = () => {
  const { deleteExpenseMutation } = useExpense();
  const { expenses, isLoading, error } = useUserQuery();

  const { mutateAsync: handleDelete } = deleteExpenseMutation;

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

  const combinedExpenses = expenses.reduce(
    (acc: GroupedExpense[], curr: Expense) => {
      const existing = acc.find((item) => item.category === curr.category);

      if (existing) {
        existing.amount += curr.amount; // sum up
        existing.date.push(curr.date);
      } else {
        acc.push({
          id: curr.id,
          category: curr.category,
          amount: curr.amount,
          date: [curr.date],
        });
      }
      return acc;
    },
    [] as GroupedExpense[]
  );

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [records, setRecords] = useState<GroupedExpense[]>(combinedExpenses);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    setRecords(combinedExpenses);
  }, [combinedExpenses, expenses]);

  const totalExpensesDaily = combinedExpenses.reduce(
    (sum: number, e: GroupedExpense) => sum + e.amount,
    0
  );

  function handleFilter(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value.toLowerCase();
    const filtered = combinedExpenses.filter((row: Expense) =>
      row.category.toLowerCase().includes(value)
    );
    setRecords(filtered);
  }

  return (
    <div>
      <div className="flex justify-end">
        <div className="flex justify-end items-center gap-3 my-2 mb-3">
          <DialogDemo />
          <div className="relative w-64 my-2 mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
            <Input
              type="text"
              placeholder="Search category"
              className="pl-9 pr-3"
              onChange={handleFilter}
            />
          </div>
        </div>
      </div>
      <Table className="w-full">
        <TableHeader>
          <TableRow className="*:border-border [&>:not(:last-child)]:border-r">
            <TableHead>Code</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((expense: GroupedExpense, index: number) => (
            <TableRow
              key={index}
              className="*:border-border [&>:not(:last-child)]:border-r"
            >
              <TableCell className="font-medium">{expense.id}</TableCell>
              <TableCell>{expense.category}</TableCell>
              <TableCell>{expense.amount}</TableCell>
              <TableCell className="flex items-center gap-1 ">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label={`product-${expense?.id}-edit`}
                >
                  <PencilIcon />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-red-200 hover:scale-103"
                  aria-label={`product-${expense?.id}-remove`}
                  onClick={() => {
                    if (
                      confirm("Are you sure you want to delete this expense?")
                    ) {
                      handleDelete(expense.id);
                    }
                  }}
                >
                  <Trash2Icon />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label={`product-${expense?.id}-archive`}
                >
                  <ArchiveIcon />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right">
              ₱{totalExpensesDaily?.toLocaleString()}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default TableComponent;
