import Table from "../components/Table";

const taxColumns = [
  { key: "id",             label: "Tax ID" },
  { key: "taxType",        label: "Tax Type",        type: "taxType" },
  { key: "period",         label: "Period / Return" },
  { key: "taxableAmount",  label: "Taxable Amount" },
  { key: "taxAmount",      label: "Tax Amount" },
  { key: "totalTax",       label: "Total Tax" },
  { key: "status",         label: "Status",          type: "taxStatus" },
  { key: "actions",        label: "Action",          type: "actions" },
];

const taxFilters = [
  {
    key: "branch",
    label: "Branch",
    options: [
      "All Branches",
      "MG Road, Bangalore",
      "Koramangala, Bangalore",
      "Indiranagar, Bangalore",
      "Whitefield, Bangalore",
      "HSR Layout, Bangalore",
    ],
  },
  {
    key: "taxType",
    label: "Tax Type",
    options: ["All Tax Types", "CGST (9%)", "SGST (9%)", "IGST (18%)", "TDS (194C)"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Collected", "Deducted", "Filed", "Pending", "Overdue"],
  },
];

const taxData = [
  {
    id: "TAX-2024-000125",
    taxType: "CGST (9%)",
    period: "May 2024",
    taxableAmount: "₹13,48,975",
    taxAmount: "₹1,21,308",
    totalTax: "₹1,21,308",
    status: "Collected",
    branch: "MG Road, Bangalore",
  },
  {
    id: "TAX-2024-000124",
    taxType: "SGST (9%)",
    period: "May 2024",
    taxableAmount: "₹13,48,975",
    taxAmount: "₹1,21,308",
    totalTax: "₹1,21,308",
    status: "Collected",
    branch: "Koramangala, Bangalore",
  },
  {
    id: "TAX-2024-000123",
    taxType: "IGST (18%)",
    period: "May 2024",
    taxableAmount: "₹13,48,975",
    taxAmount: "₹2,42,614",
    totalTax: "₹2,42,614",
    status: "Collected",
    branch: "Indiranagar, Bangalore",
  },
  {
    id: "TAX-2024-000122",
    taxType: "TDS (194C)",
    period: "May 2024",
    taxableAmount: "₹45,670",
    taxAmount: "₹45,670",
    totalTax: "₹45,670",
    status: "Deducted",
    branch: "Whitefield, Bangalore",
  },
  {
    id: "TAX-2024-000121",
    taxType: "CGST (9%)",
    period: "Apr 2024",
    taxableAmount: "₹11,25,600",
    taxAmount: "₹1,01,304",
    totalTax: "₹1,01,304",
    status: "Filed",
    branch: "MG Road, Bangalore",
  },
  {
    id: "TAX-2024-000120",
    taxType: "SGST (9%)",
    period: "Apr 2024",
    taxableAmount: "₹11,25,600",
    taxAmount: "₹1,01,304",
    totalTax: "₹1,01,304",
    status: "Filed",
    branch: "Koramangala, Bangalore",
  },
  {
    id: "TAX-2024-000119",
    taxType: "IGST (18%)",
    period: "Apr 2024",
    taxableAmount: "₹11,25,600",
    taxAmount: "₹2,02,608",
    totalTax: "₹2,02,608",
    status: "Filed",
    branch: "Indiranagar, Bangalore",
  },
  {
    id: "TAX-2024-000118",
    taxType: "TDS (194C)",
    period: "Apr 2024",
    taxableAmount: "₹38,900",
    taxAmount: "₹38,900",
    totalTax: "₹38,900",
    status: "Filed",
    branch: "Whitefield, Bangalore",
  },
];

export default function TaxManagementTable() {
  return (
    <Table
      data={taxData}
      columns={taxColumns}
      filters={taxFilters}
      searchKeys={["id", "taxType", "period"]}
      totalCount={2457}
    />
  );
}