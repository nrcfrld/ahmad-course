"use strict";
// https://6af13aa211a6aa866e800a6f.mockapi.io/transaction
const getTransactions = async () => {
    try {
        const response = await fetch('https://6af13aa211a6aa866e800a6f.mockapi.io/transaction');
        const data = await response.json();
        return data;
    }
    catch (err) {
        console.error(err);
        return [];
    }
};
getTransactions().then((data) => {
    console.log(data);
});
