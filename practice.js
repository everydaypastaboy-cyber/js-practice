// ===== 1. 変数 =====
const name = "永山";
let count = 0;
count = count + 1;
console.log(name, count);

// ===== 2. 文字列の埋め込み =====
const age = 20;
console.log(`${name}さんは${age}歳です`);

// ===== 3. 条件分岐 =====
const score = 75;
if (score >= 80) {
  console.log("合格");
} else if (score >= 60) {
  console.log("ギリギリ合格");
} else {
  console.log("不合格");
}

// ===== 4. 繰り返し =====
for (let i = 0; i < 5; i++) {
  console.log(`${i}回目`);
}

// ===== 5. 配列（Pythonのリスト） =====
const fruits = ["りんご", "みかん", "ぶどう"];
fruits.push("もも");           // 末尾に追加
console.log(fruits.length);    // 要素の数
for (const fruit of fruits) {
  console.log(fruit);
}

// ===== 6. オブジェクト（Pythonの辞書） =====
const car = {
  name: "フィット",
  price: 1800000,
  fuel: 20, // 燃費(km/L)
};
console.log(car.name);

// ===== 7. 関数 =====
function add(a, b) {
  return a + b;
}
const multiply = (a, b) => a * b; // アロー関数
console.log(add(3, 4));
console.log(multiply(3, 4));

// ===== 8. 配列の便利な使い方 =====
const prices = [120, 450, 980, 300];
const discounted = prices.map((p) => p * 0.9);     // 全部に同じ処理
const expensive = prices.filter((p) => p >= 400);  // 条件に合うものだけ
const total = prices.reduce((sum, p) => sum + p, 0); // 合計
console.log(discounted, expensive, `合計：${total}円`);

// ===== 9. まとめ：車の年間ガソリン代 =====
function yearlyGasCost(car, kmPerYear, gasPrice) {
  const liters = kmPerYear / car.fuel;  // 使うガソリンの量
  return Math.round(liters * gasPrice); // 四捨五入
}
const cost = yearlyGasCost(car, 8000, 170);
console.log(`${car.name}の年間ガソリン代：約${cost.toLocaleString()}円`);

fruits.push("ぶどう");

for (const fruit of fruits) {
    console.log(`${fruit}が好きです`);
}

const cheap = prices.filter((p) => p <= 500);

const cheapTotal = cheap.reduce((sum, p) => sum + p, 0);

console.log(`500円未満の合計:${cheapTotal}円`);

const car2 = {
    name: "RX-8",
    price: 1300000,
    fuel: 6, //燃費リッター６
    };

const cost1 = yearlyGasCost(car, 8000, 170);
const cost2 = yearlyGasCost(car2, 8000, 180);

if (car < car2) {
    console.log(`${car.name}のほうが安い`);
} else {
    console.log(`${car.name}のほうが安い`);
}     

console.log(`${car.name}の年間ガソリン代：約${cost.toLocaleString()}円`);
console.log(`${car2.name}の年間ガソリン代：約${cost2.toLocaleString()}円`);
