// const digbaji = {
//   name: "jayed",
//   age: 45,
//   country: "bd",
// };
// 🔒
// Object.seal(digbaji)
// ✅ অবজেক্টের বিদ্যমান প্রপার্টিগুলো পরিবর্তন করা যাবে।
// ❌ নতুন প্রপার্টি যোগ করা যাবে না।
// ❌ বিদ্যমান কোনো প্রপার্টি ডিলিট করা যাবে না।

// ❄️
// Object.freeze(digbaji)
// ❌ অবজেক্টের কোনো প্রপার্টির মান পরিবর্তন    করা  যাবে না।
// ❌ নতুন কোনো প্রপার্টি যোগ করা যাবে না।
// ❌ বিদ্যমান কোনো প্রপার্টি ডিলিট করা যাবে না।
// digbaji.country = "not found";

// console.log(digbaji);

// console.log(Object.keys(digbaji));
// console.log(Object.values(digbaji));
// console.log(Object.entries(digbaji));

const digbaji = {
  "full name": "jayed",
  age: 45,
  country: "bd",
};

// console.log(digbaji.age);
// console.log(digbaji['full name']);

// for (let key in digbaji) {
//   console.log(`key: ${key} value:${digbaji[key]} `);
// }

for (let [key, value] of Object.entries(digbaji)) {
  console.log(`key: ${key} value: ${value}`);
}
