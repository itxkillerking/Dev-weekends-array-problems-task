/*
Problem: Two Sum
Difficulty: Easy
Topic: Arrays
Platform: Anti Gravity

Problem Breakdown:
Given an array of integers and a target value, return the
indices of the two numbers whose sum equals the target.

Approach:
1. Create a Hash Map.
2. Traverse the array once.
3. For each number, calculate the required complement.
4. If the complement already exists in the Hash Map,
   return both indices.
5. Otherwise, store the current number and its index.

Time Complexity:
-->O(n)

Space Complexity:
-->O(n)

*/

function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

// Test Cases

console.log(twoSum([2, 7, 11, 15], 9));   // -->Output: [0, 1]
console.log(twoSum([3, 2, 4], 6));       // -->Output: [1, 2]
console.log(twoSum([3, 3], 6));           // -->Output: [0, 1]