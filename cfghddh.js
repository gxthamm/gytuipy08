
let book = {
  title: "War and Peace",
  author: "Leo Tolstoy",
  year: 1869
};

console.log(book.title);
console.log(book.author);
console.log(book.year);


book.pages = 1225;

console.log(book.pages);


delete book.year;

console.log(book); // проверка


let student = {
  "full name": "Ivan Ivanov"
};

console.log(student["full name"]); // через скобки


let person = { name: "Ivan", age: 30 };

person.age += 1;

console.log(person.age); // 31


let car = {
  engine: {
    power: 150,
    type: "diesel"
  }
};

console.log(car.engine.type);


console.log(car.owner?.name); 
// undefined (ошибки не будет)


let user = { id: 1, login: "root", isAdmin: true };

for (let key in user) {
  console.log(key, ":", user[key]);
}


let orders = {
  id1: { product: "Phone", price: 500 },
  id2: { product: "Laptop", price: 1500 }
};

console.log(orders.id2.price); // 1500
