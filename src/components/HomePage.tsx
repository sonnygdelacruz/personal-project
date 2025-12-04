import Header from "./Header";
import { ChartComponent } from "./chart-form";
import TableComponent from "./table";
import { useUserQuery } from "@/hooks/use-chartform-query";

function HomePage() {
  const { expenses, isLoading, error } = useUserQuery();

  if (error) {
    return <div>Error loading expenses: {error.message}</div>;
  }
  // Handle loading state
  if (isLoading) {
    return <div>Loading expenses...</div>;
  }

  // Handle error state
  if (error) {
    return <div>Error loading expenses: {error}</div>;
  }

  // Handle case where expenses is undefined or empty
  if (!expenses || expenses.length === 0) {
    return <div>No expenses found.</div>;
  }

  return (
    <div>
      <div>
        <header>
          <Header />
        </header>
        <div className="flex flex-col md:flex-row items-stretch gap-8 p-4 md:pl-20 pt-10">
          <div className="flex-1 ">
            <ChartComponent />
          </div>
          <div className="flex-1 p-6 border-2 border-gray-200 rounded-lg shadow-sm">
            <TableComponent />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
