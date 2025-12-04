import { Button } from "@/components/ui/button";
import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { ComboboxDemo } from "./comboxCategory";
import { useAuthStore, useExpenseStore } from "@/store/authState";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

export function DialogDemo() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const setExpenses = useExpenseStore((state) => state.setExpesnses);
  const [date, setDate] = useState<Date>();
  const [category, setCategory] = useState<string>("");
  const [amount, setAmount] = useState<string>("");

  const setExpense = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!date || !category || !amount || !user?.userId) {
      alert("Please fill in all fields");
      return;
    }

    const newExpense = {
      amount: Number(amount),
      date: date.toISOString(),
      category: category,
      userId: user.userId,
    };

    try {
      await axios.post(`http://localhost:4000/expenses`, newExpense);
      
      // Update the store
      setExpenses({
        id: Date.now(), // Temporary ID, should be replaced with actual ID from response
        ...newExpense,
        date: date
      });

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["expenses", user.userId] });

      // Reset form
      setAmount("");
      setDate(undefined);
      setCategory("");
      
    } catch (error) {
      console.error("Failed to create expense:", error);
      alert("Failed to create expense");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" title="Add Expense">
          <Plus />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add expense</DialogTitle>
          <DialogDescription>
            Add to your expenses here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={setExpense}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-3">
              <Label htmlFor="category">Category</Label>
              <ComboboxDemo 
                expenses={[]} 
                selectedCategory={category}
                onCategoryChange={setCategory}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar 
                    mode="single" 
                    selected={date} 
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="amount">Amount</Label>
              <Input 
                id="amount" 
                name="amount" 
                placeholder="Enter amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}