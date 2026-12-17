// Exercise 1: Class with Access Modifiers
class Employee {
  private name: string;
  private salary: number;
  public position: string;
  protected department: string;

  constructor(name: string, salary: number, position: string, department: string) {
    this.name = name;
    this.salary = salary;
    this.position = position;
    this.department = department;
  }

  public getEmployeeInfo(): string {
    return `${this.name} works as a ${this.position}`;
  }
}

const employee1 = new Employee("John", 5000, "Manager", "Sales");
console.log(employee1.getEmployeeInfo());

// Exercise 2: Readonly Properties
class Product {
  readonly id: number;
  public name: string;
  public price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getProductInfo(): string {
    return `${this.name} costs $${this.price}`;
  }
}

const product1 = new Product(101, "Laptop", 1200);
console.log(product1.getProductInfo());
product1.name = "Gaming Laptop";
product1.price = 1500;
// product1.id = 102; // TypeScript error: id is readonly.

// Exercise 3: Class Inheritance
class Animal {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  makeSound(): string {
    return "Some animal sound";
  }
}

class Dog extends Animal {
  override makeSound(): string {
    return "bark";
  }
}

const dog1 = new Dog("Buddy");
console.log(dog1.name);
console.log(dog1.makeSound());

// Exercise 4: Static Properties and Methods
class Calculator {
  static add(a: number, b: number): number {
    return a + b;
  }

  static subtract(a: number, b: number): number {
    return a - b;
  }
}

console.log(Calculator.add(10, 5));
console.log(Calculator.subtract(10, 5));

// Exercise 5: Extending Interfaces
interface User {
  readonly id: number;
  name: string;
  email: string;
}

interface PremiumUser extends User {
  membershipLevel?: string;
}

function printUserDetails(user: PremiumUser): void {
  console.log(`ID: ${user.id}`);
  console.log(`Name: ${user.name}`);
  console.log(`Email: ${user.email}`);
  console.log(`Membership: ${user.membershipLevel ?? "None"}`);
}

const user1: PremiumUser = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  membershipLevel: "Gold"
};

const user2: PremiumUser = {
  id: 2,
  name: "Bob",
  email: "bob@example.com"
};

printUserDetails(user1);
printUserDetails(user2);

// W6D2
