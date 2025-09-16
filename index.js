// 1) გაამრავლე თითოეული ელემენტი 3-ზე.
// Input: [1,2,3] - Output: [3,6,9]
// 2)გაფილტრე ისეთი რიცხვები რომლებიც იყოფა უნაშთოდ 3-ზე
// 3)დააბრუნე ყველა დადებითი რიცხვის ჯამი
// 4)მოცემული სტრინგების მასივიდან წაშალე თითოეული სტრინგის ბოლო სიმბოლო
// let namesArr = ["giorgi","nika","mariami"]
// 5)გაამრავლე ყველა ელემენტი მასივში 2-ზე და შემდეგ ამოიღე რიცხვები, რომლებიც იყოფა 3-ზე
// 6)გაქვთ მასივი - let arr = [
//     {
//         category:"pizza",
//         price:20
//     },
//     {
//         category:"pizza",
//         price:20
//     },
//     {
//         category:"sushi",
//         price:30
//     },
//     {
//         category:"sushi",
//         price:30
//     },
// ]

// თქვენი მიზანია  დააჯგუფოთ შემდეგნაირად - {
//   '20': [
//     { category: 'pizza', price: 20 },
//     { category: 'pizza', price: 20 }
//   ],
//   '30': [
//     { category: 'sushi', price: 30 },
//     { category: 'sushi', price: 30 }
//   ]
// }

// 7) დაალაგე რიცხვები ზრდადობით let numsArr = [1,-1,-2,-10,111,3,2,5]
// 8)გაამრავლე ყველა ელემენტი 2-ზე და დატოვე მხოლოდ ისინი, რომლებიც 5-ზე მეტია.
// 9)let arr = [1,1,1,1,2,2,3,3,3] დააბრუნე let unque = [1,2,3]
// 10), დააბრუნეთ ორი ყველაზე მცირე რიცხვის ჯამს let arr = [-1,20,90,4,5,111]

// 1) გაამრავლე თითოეული ელემენტი 3-ზე.
const arr = [1, 2, 3];
const doubleArr = arr.map((num) => num * 2);

// 2)გაფილტრე ისეთი რიცხვები რომლებიც იყოფა უნაშთოდ 3-ზე
const arr2 = [2, 1, 4, 5, 6, 7, 8, 3, 1, 3, 5];
const filteredArr = arr2.filter((num) => num % 3 === 0);

// 3)დააბრუნე ყველა დადებითი რიცხვის ჯამი
const arr3 = [-5, 23, -7, 5, 23, 6, -3, -7, -10];
const positiveSum = arr3
  .filter((num) => num > 0)
  .reduce((acc, curr) => acc + curr, 0);

// 4)მოცემული სტრინგების მასივიდან წაშალე თითოეული სტრინგის ბოლო სიმბოლო
const namesArr = ["giorgi", "nika", "mariami"];
const res = namesArr.map((elem) => elem.slice(0, -1));

// 5)გაამრავლე ყველა ელემენტი მასივში 2-ზე და შემდეგ ამოიღე რიცხვები, რომლებიც იყოფა 3-ზე
const arr4 = [1, 2, 3, 4, 5, 6];
const result = arr4.map((elem) => elem * 2).filter((num) => num % 3 === 0);

// 6)გაქვთ მასივი - let arr = [
//     {
//         category:"pizza",
//         price:20
//     },
//     {
//         category:"pizza",
//         price:20
//     },
//     {
//         category:"sushi",
//         price:30
//     },
//     {
//         category:"sushi",
//         price:30
//     },
// ]

// თქვენი მიზანია  დააჯგუფოთ შემდეგნაირად - {
//   '20': [
//     { category: 'pizza', price: 20 },
//     { category: 'pizza', price: 20 }
//   ],
//   '30': [
//     { category: 'sushi', price: 30 },
//     { category: 'sushi', price: 30 }
//   ]
// }

const arr5 = [
  {
    category: "pizza",
    price: 20,
  },
  {
    category: "pizza",
    price: 20,
  },
  {
    category: "sushi",
    price: 30,
  },
  {
    category: "sushi",
    price: 30,
  },
];

const grouped = arr5.reduce((acc, curr) => {
    const key = curr.price;
    if (!acc[key]) acc[key] = [];

    acc[key].push(curr);
    return acc;
}, {})

// console.log(grouped);

// 7) დაალაგე რიცხვები ზრდადობით let numsArr = [1,-1,-2,-10,111,3,2,5]

const numsArr = [1,-1,-2,-10,111,3,2,5];
numsArr.sort((a,b) => a - b);

// console.log(numsArr);

// 8)გაამრავლე ყველა ელემენტი 2-ზე და დატოვე მხოლოდ ისინი, რომლებიც 5-ზე მეტია.

const arr6 = [1,2,3,4,5,6,7,8];
const resultArr = arr6.map(num => num * 2).filter(num => num > 5);

// 9)let arr = [1,1,1,1,2,2,3,3,3] დააბრუნე let unque = [1,2,3]
const arr7 = [1,1,1,1,2,2,3,3,3];
const unique = [...new Set(arr7)]

// 10), დააბრუნეთ ორი ყველაზე მცირე რიცხვის ჯამს let arr = [-1,20,90,4,5,111]
const arr8 = [-1,20,90,4,5,111];
arr8.sort((a,b) => a - b);
const sum = arr8.slice(-2).reduce((acc, curr) => acc + curr, 0);







