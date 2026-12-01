import { readFile } from 'node:fs/promises';

const text = await readFile('./input1.txt', 'utf8');
let nums = text.trim().split("\n");

function findMin(numbers) {
    let list = {};
    let min = Infinity;
    let answer = 0;

    numbers.forEach((num) => {
        if (!list[num]) {
            list[num] = 0
        }
        list[num] = list[num] + 1
    });

    for (let num in list) {
        if (list[num] < min) {
            min = list[num]
            answer = num
        }
    }

    return answer;
}

let a1 = findMin(nums);
const a2Nums = nums.filter((num) => num != a1)
let a2 = findMin(a2Nums);
const a3Nums = a2Nums.filter((num) => num != a2)
let a3 = findMin(a3Nums)

let answer = a1 * a2 * a3;

console.log(answer + " " + a1 + " " + a2 + " " + a3);