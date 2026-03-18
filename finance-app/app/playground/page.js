import Button from "@/components/button";
import Label from "@/components/label";
import Input from "@/components/input";
import Select from "@/components/select";
import PageHeader from "@/components/page-header";
import TransactionItem from "@/components/transaction-item";
import TransactionSummaryItem from "@/components/transaction-summary-item";
import Trend from "@/components/trend";
import Separator from "@/components/separator";
import Skeleton from "@/components/skeleton";


export const metadata = {
  title:   "Playground",
};

export default function Playground() {
  return (
    <>
      <main className="space-y-8 mb-44">
        <h1 className="text-4xl mt-8">Playground</h1>

        <div>
          <h2 className="mb-4 text-lg font-mono">Page Header</h2>
          <Separator />
          <div>
            <PageHeader />
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-lg font-mono">Buttons</h2>
          <Separator />
          <div className="flex space-x-4">
            <Trend type="Income" amount={1000} prevAmount={800} />
            <Trend type="Expense" amount={500} prevAmount={600} />
            <Trend type="Investment" amount={1200} prevAmount={1000} />
            <Trend type="Saving" amount={300} prevAmount={250} />
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-lg font-mono">Transaction Item</h2>
          <Separator />
          <div className="space-x-4">
            <TransactionItem
              type="Income"
              category="Salary"
              description="Monthly Salary"
              amount={1000}
            />
            <TransactionItem
              type="Expense"
              category="Food"
              description="Groceries"
              amount={200}
            />
            <TransactionItem
              type="Investment"
              category="Stocks"
              description="AAPL Shares"
              amount={1500}
            />
            <TransactionItem
              type="Saving"
              category="Emergency Fund"
              description="Monthly Savings"
              amount={300}
            />
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-lg font-mono">
            TransactionSummaryItem + TransactionItem
          </h2>
          <Separator />
          <div className="space-x-4">
            <TransactionSummaryItem date="2023-01-01" amount={3000} />
            <TransactionItem
              type="Income"
              category="Salary"
              description="Monthly Salary"
              amount={1000}
            />
            <TransactionItem
              type="Expense"
              category="Food"
              description="Groceries"
              amount={200}
            />
            <TransactionItem
              type="Investment"
              category="Stocks"
              description="AAPL Shares"
              amount={1500}
            />
            <TransactionItem
              type="Saving"
              category="Emergency Fund"
              description="Monthly Savings"
              amount={300}
            />
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-lg font-mono">Buttons</h2>
          <Separator />
          <div className="space-x-4">
            <Button>Hello</Button>
            <Button variant="outline">Hello</Button>
            <Button variant="ghost">Hello</Button>
            <Button size="xs">Hello</Button>
            <Button size="sm">Hello</Button>
            <Button size="lg">Hello</Button>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-lg font-mono">Forms</h2>
          <Separator />
          <div className="grid grid-cols-2  gap-4">
            <div>
              <Label className="block mb-1" htmlFor="name">
                Your Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="The something is here ..."
              />
            </div>
            <div>
              <Label className="block mb-1" htmlFor="city">
                City
              </Label>
              <Select id="city">
                <option>Warsaw</option>
                <option>New York</option>
                <option>London</option>
              </Select>
            </div>
            <div>
              <Input type="checkbox" id="terms" />
              <Label className="ml-2" htmlFor="terms">
                Accept Terms
              </Label>
            </div>
          </div>
        </div>


        <div>
          <h2 className="mb-4 text-lg font-mono">Loading Skeleton</h2>
          <Separator />
          <div className="space-y-8">
            <div className="flex space-x-4">
                <Skeleton/>
                <Skeleton/>
                <Skeleton/>
            </div>           
            <div className="space-y-4">
                <Skeleton/>
                <Skeleton/>
                <Skeleton/>
            </div>           
           
          </div>
        </div>
      </main>
    </>
  );
}