// https://6af13aa211a6aa866e800a6f.mockapi.io/transaction

interface Transaction {
    id: number;
    amount: number;
    type_category: string;
    title: string;
    createdAt: string;
}


const getTransactions = async () : Promise<Transaction[]> => {
    try{
        const response = await fetch('https://6af13aa211a6aa866e800a6f.mockapi.io/transaction');

        const data = await response.json();

        return data;
    }catch(err){
        console.error(err);
        return [];
    }
}

getTransactions().then((data) => {
    data.forEach((t) => {
        console.log(t.type_category)
    })
})