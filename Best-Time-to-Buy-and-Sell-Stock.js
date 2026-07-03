/*
Problem: Best Time to Buy and Sell Stock

Difficulty: Medium
Topic: Arrays
Platform: Anti Gravity

Problem Breakdown:
We are given the price of a stock for each day.
We need to buy once and sell once later.
Find the maximum profit possible.

Approach:
Keep track of the lowest price seen so far.
For each day, calculate the profit if we sell today.
Update the maximum profit whenever we find a better one.

Time Complexity: -->O(n)
Space Complexity: -->O(1)

*/

function maxProfit(prices) {

    let lowestPrice = prices[0];
    let maxProfit = 0;

    for (let i = 1; i < prices.length; i++) {

        if (prices[i] < lowestPrice) {
            lowestPrice = prices[i];
        }

        let currentProfit = prices[i] - lowestPrice;

        if (currentProfit > maxProfit) {
            maxProfit = currentProfit;
        }
    }
    return maxProfit;
}


//Test Cases
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1]));   // 0