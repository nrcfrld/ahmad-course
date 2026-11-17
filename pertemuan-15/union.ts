type Angka = number | string;
type Status = "PENDING" | "SUCCESS" | "ERROR" // enum

let num : number | string = "2000";
let stat : Status = "ERROR";

interface Transaction {
    id: number;
    amount: number;
    invoiceNumber: string;
    transactionStatus: Status
};

const transaction : Transaction = {
    id: 1,
    amount: 50000,
    invoiceNumber: "INV-123123",
    transactionStatus: "SUCCESS"
};