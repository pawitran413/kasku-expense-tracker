import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const HistoryPage = () => {
  return (
    <div className="lg:w-3/4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Bensin (Pertalite)</TableCell>
            <TableCell>Rp20.000</TableCell>
            <TableCell>Transportasi</TableCell>
            <TableCell>11/11/2026 16.00</TableCell>
            <TableCell>Delete</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bensin (Pertalite)</TableCell>
            <TableCell>Rp20.000</TableCell>
            <TableCell>Transportasi</TableCell>
            <TableCell>11/11/2026 16.00</TableCell>
            <TableCell>Delete</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default HistoryPage;
