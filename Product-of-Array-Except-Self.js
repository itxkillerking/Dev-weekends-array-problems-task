/*
Problem: Product of Array Except Self

Difficulty: Medium
Topic: Arrays
Platform: Anti Gravity

Problem Breakdown:
Given an array, return a new array where each element is
the product of all other elements except itself.

You cannot use division.

Approach:
First, store the product of all numbers on the left.
Then, multiply it with the product of all numbers on the right.

Time Complexity: O(n)
Space Complexity: O(1) (excluding output array)
*/

function productExceptSelf(nums) {

    let result = new Array(nums.length).fill(1);

    let leftProduct = 1;

    for (let i = 0; i < nums.length; i++) {
        result[i] = leftProduct;
        leftProduct *= nums[i];
    }

    let rightProduct = 1;

    for (let i = nums.length - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }

    return result;
}


//Test Cases

console.log(productExceptSelf([1, 2, 3, 4]));
// [24,12,8,6]

console.log(productExceptSelf([-1, 1, 0, -3, 3]));
// [0,0,9,0,0]