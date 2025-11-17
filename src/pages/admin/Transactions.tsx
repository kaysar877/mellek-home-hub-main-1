import { DollarSign, TrendingUp, CreditCard, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const transactions = [
  { id: "TXN001", property: "Luxury Villa", buyer: "Ahmed Hassan", amount: "$450,000", commission: "$13,500", date: "2024-01-15", status: "Completed" },
  { id: "TXN002", property: "Modern Apartment", buyer: "Sarah Johnson", amount: "$180,000", commission: "$5,400", date: "2024-01-14", status: "Completed" },
  { id: "TXN003", property: "Beach House", buyer: "John Smith", amount: "$620,000", commission: "$18,600", date: "2024-01-12", status: "Pending" },
  { id: "TXN004", property: "Commercial Space", buyer: "Maria Garcia", amount: "$280,000", commission: "$8,400", date: "2024-01-10", status: "Completed" },
];

export default function Transactions() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Transactions & Payments</h1>
          <p className="text-muted-foreground mt-1">Track all financial activities</p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-3d p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold">$1.53M</p>
              <p className="text-xs text-success mt-1">↑ 23.1% this month</p>
            </div>
          </div>
        </Card>
        <Card className="card-3d p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Commission</p>
              <p className="text-2xl font-bold">$45,900</p>
              <p className="text-xs text-success mt-1">↑ 18.4% this month</p>
            </div>
          </div>
        </Card>
        <Card className="card-3d p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-info" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Payments</p>
              <p className="text-2xl font-bold">$620K</p>
              <p className="text-xs text-muted-foreground mt-1">3 transactions</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="card-3d p-6">
        <h3 className="text-lg font-bold text-foreground mb-6">Recent Transactions</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Property</TableHead>
              <TableHead>Buyer</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Commission</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id} className="hover:bg-muted/50 transition-smooth">
                <TableCell className="font-medium">{transaction.id}</TableCell>
                <TableCell>{transaction.property}</TableCell>
                <TableCell>{transaction.buyer}</TableCell>
                <TableCell className="font-semibold">{transaction.amount}</TableCell>
                <TableCell className="text-success">{transaction.commission}</TableCell>
                <TableCell>{transaction.date}</TableCell>
                <TableCell>
                  <Badge
                    variant={transaction.status === "Completed" ? "default" : "secondary"}
                  >
                    {transaction.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
