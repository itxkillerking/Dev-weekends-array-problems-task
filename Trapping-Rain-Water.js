/*
Problem: Trapping Rain Water

Difficulty: Hard
Topic: Arrays
Platform: Anti Gravity

Problem Breakdown:
Given an array where each number represents the height of
a building, find how much rain water can be trapped after
it rains.

Approach:
Use two pointers.
Keep track of the highest wall from the left and right.
Move the pointer with the smaller height and calculate the
water trapped at each position.

Time Complexity: O(n)
Space Complexity: O(1)
*/

function trap(height) {

    let left = 0;
    let right = height.length - 1;

    let leftMax = 0;
    let rightMax = 0;

    let totalWater = 0;

    while (left < right) {

        if (height[left] < height[right]) {

            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                totalWater += leftMax - height[left];
            }

            left++;

        } else {

            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                totalWater += rightMax - height[right];
            }

            right--;
        }
    }

    return totalWater;
}


//Test Cases

console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // 6

console.log(trap([4, 2, 0, 3, 2, 5])); // 9