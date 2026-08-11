// PHẦN 1: BÀI TẬP VỚI MẢNG PEOPLE
const people = [
  { name: 'Jack', age: 50 },
  { name: 'Michael', age: 9 },
  { name: 'John', age: 40 },
  { name: 'Ann', age: 19 },
  { name: 'Elisabeth', age: 16 }
];

// 1. Tìm người đầu tiên trong mảng thuộc độ tuổi thiếu niên (tuổi >= 10 và tuổi <= 20)
const firstTeenager = people.find(p => p.age >= 10 && p.age <= 20);
console.log("1. Người thiếu niên đầu tiên:", firstTeenager);

// 2. Tìm tất cả những người trong mảng thuộc độ tuổi thiếu niên (tuổi >= 10 và tuổi <= 20)
const allTeenagers = people.filter(p => p.age >= 10 && p.age <= 20);
console.log("2. Tất cả người thiếu niên:", allTeenagers);

// 3. Kiểm tra xem TẤT CẢ mọi người trong mảng có phải là thiếu niên không (trả về true hoặc false)
const isEveryTeenager = people.every(p => p.age >= 10 && p.age <= 20);
console.log("3. Tất cả mọi người đều là thiếu niên?:", isEveryTeenager);

// 4. Kiểm tra xem CÓ AI trong mảng là thiếu niên hay không (trả về true hoặc false)
const isAnyTeenager = people.some(p => p.age >= 10 && p.age <= 20);
console.log("4. Có ai là thiếu niên không?:", isAnyTeenager);


// PHẦN 2: BÀI TẬP VỚI HÀM REDUCE VÀ ARROW FUNCTION
const array = [1, 2, 3, 4];

// Tính tổng các phần tử trong mảng sử dụng reduce và arrow function
const sumArray = array.reduce((acc, curr) => acc + curr, 0);
console.log("\nTổng mảng [1, 2, 3, 4]:", sumArray);

// Tính tích các phần tử trong mảng sử dụng reduce và arrow function
const productArray = array.reduce((acc, curr) => acc * curr, 1);
console.log("Tích mảng [1, 2, 3, 4]:", productArray);


// PHẦN 3: BÀI TẬP VỚI MẢNG COMPANIES, AGES VÀ PHẦN TỬ OBJECT
const companies = [
  { name: "Company One", category: "Finance", start: 1981, end: 2004 },
  { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
  { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
  { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
  { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
  { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
  { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
  { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
  { name: "Company Nine", category: "Retail", start: 1981, end: 1989 }
];

const ages = [33, 12, 20, 16, 5, 54, 21, 44, 61, 13, 15, 45, 25, 64, 32];

const person = {
  name: "Costas",
  address: {
    street: "Lalaland 12"
  }
};

// 1. In tên của từng công ty bằng hàm forEach
console.log("\n--- Tên các công ty ---");
companies.forEach(company => console.log(company.name));

// 2. In tên các công ty thành lập sau năm 1987
console.log("\n--- Các công ty thành lập sau năm 1987 ---");
companies
  .filter(company => company.start > 1987)
  .forEach(company => console.log(company.name));

// 3. Lọc ra các công ty thuộc lĩnh vực Retail, tăng năm bắt đầu thêm 1 và trả về đối tượng mới
const retailCompanies = companies
  .filter(c => c.category === "Retail")
  .map(c => ({
    ...c,
    start: c.start + 1
  }));
console.log("\n--- Các công ty Retail (năm bắt đầu + 1) ---", retailCompanies);

// 4. Sắp xếp danh sách công ty theo năm kết thúc tăng dần
const sortedCompaniesByEnd = [...companies].sort((a, b) => a.end - b.end);
console.log("\n--- Sắp xếp công ty theo năm kết thúc tăng dần ---", sortedCompaniesByEnd);

// 5. Sắp xếp mảng độ tuổi ages theo thứ tự giảm dần
const sortedAgesDesc = [...ages].sort((a, b) => b - a);
console.log("\n--- Mảng độ tuổi sắp xếp giảm dần ---", sortedAgesDesc);

// 6. Tính tổng tất cả độ tuổi bằng hàm reduce
const totalAgesSum = ages.reduce((total, age) => total + age, 0);
console.log("\n--- Tổng tất cả độ tuổi ---", totalAgesSum);

// 7. Tạo đối tượng mới lấy name và category từ companies[0] kèm phương thức print sử dụng destructuring và ES6
const { name: compName, category: compCat } = companies[0];
const companyObj = {
  name: compName,
  category: compCat,
  print() {
    console.log(`Tên công ty: ${this.name}, Lĩnh vực: ${this.category}`);
  }
};
console.log("\n--- Gọi phương thức print() của đối tượng mới ---");
companyObj.print();

// 8. Tạo hàm nhận số lượng tham số tùy ý là các số và trả về tổng của chúng
function sumNumbers(...nums) {
  return nums.reduce((sum, n) => sum + n, 0);
}
console.log("\nTổng các số (10, 20, 30, 40):", sumNumbers(10, 20, 30, 40));

// 9. Tạo hàm nhận số lượng tham số tùy ý kiểu bất kỳ và gom thành mảng (xử lý cả mảng con)
function collectArgs(...args) {
  return args.reduce((acc, curr) => {
    return acc.concat(Array.isArray(curr) ? curr : [curr]);
  }, []);
}
console.log("Gom tham số (1, [2, 3], 'hello', [4]):", collectArgs(1, [2, 3], 'hello', [4]));

// 10. Trích xuất thuộc tính street vào biến street từ đối tượng person sử dụng destructuring
const { address: { street } } = person;
console.log("\nThuộc tính street được bóc tách:", street);

// 11. Viết hàm mỗi lần gọi sẽ trả về một số tự tăng bắt đầu từ 0 (Sử dụng Closure)
function createCounter() {
  let count = 0;
  return function() {
    return count++;
  };
}
const getNextNumber = createCounter();
console.log("\nCác lần gọi hàm đếm:", getNextNumber(), getNextNumber(), getNextNumber());

// 12. Viết hàm bóc tách tham số truy vấn (query parameters) của URL thành một đối tượng chứa cặp key-value
function parseQueryParams(url) {
  const queryStr = url.includes('?') ? url.split('?')[1] : url;
  const searchParams = new URLSearchParams(queryStr);
  const result = {};
  for (const [key, value] of searchParams.entries()) {
    result[key] = value;
  }
  return result;
}
console.log("\nKết quả phân tích Query Params từ URL:", parseQueryParams("https://example.com/api?user=John&role=admin&page=2"));


// PHẦN 4: BÀI TẬP PROMISE
function checkRandomNumber() {
  return new Promise((resolve, reject) => {
    const randomNum = Math.floor(Math.random() * 10) + 1;
    console.log(`\nSố ngẫu nhiên được tạo: ${randomNum}`);
    if (randomNum > 5) {
      resolve(`Thành công: Số ngẫu nhiên là ${randomNum}`);
    } else {
      reject("Error");
    }
  });
}

checkRandomNumber()
  .then(res => console.log(res))
  .catch(err => console.log("Thông báo:", err));
