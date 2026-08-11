const products = [
  { id: 1, name: "Laptop ASUS", inputPrice: 15000, outPrice: 18500, stock: 5 },
  { id: 2, name: "Chuột", inputPrice: 300, outPrice: 450, stock: 0 },
  { id: 3, name: "Bàn phím", inputPrice: 800, outPrice: 1200, stock: 10 },
  { id: 4, name: "Màn hình Dell", inputPrice: 3500, outPrice: 4200, stock: 2 }
];

// 1. Hiển thị danh sách sản phẩm kèm trạng thái Còn hàng / Hết hàng
const productListWithStatus = products.map(item => ({
  ...item,
  status: item.stock > 0 ? "Còn hàng" : "Hết hàng"
}));

console.log("1. Danh sách sản phẩm kèm trạng thái:");
console.log(productListWithStatus);

// 2. Tìm sản phẩm có giá bán lớn nhất và nhỏ nhất
const maxProduct = products.reduce((max, item) => item.outPrice > max.outPrice ? item : max, products[0]);
const minProduct = products.reduce((min, item) => item.outPrice < min.outPrice ? item : min, products[0]);

console.log("\n2. Sản phẩm giá bán lớn nhất:", maxProduct.name, `(${maxProduct.outPrice})`);
console.log("Sản phẩm giá bán nhỏ nhất:", minProduct.name, `(${minProduct.outPrice})`);

// 3. Sắp xếp danh sách sản phẩm theo lợi nhuận giảm dần (Lợi nhuận = outPrice - inputPrice)
const sortedByProfit = [...products]
  .map(item => ({
    ...item,
    profit: item.outPrice - item.inputPrice
  }))
  .sort((a, b) => b.profit - a.profit);

console.log("\n3. Danh sách sản phẩm sắp xếp theo lợi nhuận giảm dần:");
console.log(sortedByProfit);
