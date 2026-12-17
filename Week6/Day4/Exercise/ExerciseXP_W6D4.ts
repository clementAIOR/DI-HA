// Exercise 1: Intersection Types
export {};
type Person = { name: string; age: number };
type Address = { street: string; city: string };
type PersonWithAddress = Person & Address;
const person: PersonWithAddress = {
  name: 'Alice', age: 30, street: 'Main Street', city: 'Paris'
};
console.log(person);

// Exercise 2: Type Guards
function describeValue(value: number | string): string {
  return typeof value === 'number' ? 'This is a number' : 'This is a string';
}
console.log(describeValue(42));
console.log(describeValue('Hello'));

// Exercise 3: Type Casting
let someValue: any = 'Hello TypeScript';
const text = someValue as string;
console.log(text.toUpperCase());
// An assertion changes the static type, not the runtime value.

// Exercise 4: Type Assertions with Union Types
function getFirstElement(values: (number | string)[]): string {
  if (values.length === 0) throw new Error('Array cannot be empty');
  // Convert numbers before asserting to guarantee a string at runtime.
  return String(values[0]) as string;
}
console.log(getFirstElement(['Hello', 42]));
console.log(getFirstElement([42, 'Hello']));

// Exercise 5: Generic Constraints
function logLength<T extends { length: number }>(value: T): void {
  console.log(value.length);
}
logLength('TypeScript');
logLength([1, 2, 3]);

// Exercise 6: Intersection Types and Type Guards
type Job = { position: string; department: string };
type Employee = Person & Job;
function describeEmployee(employee: Employee): string {
  if (employee.position === 'Manager') {
    return `${employee.name} manages the ${employee.department} department.`;
  }
  if (employee.position === 'Developer') {
    return `${employee.name} develops software in the ${employee.department} department.`;
  }
  return `${employee.name} works as a ${employee.position} in ${employee.department}.`;
}
console.log(describeEmployee({ name: 'Alice', age: 30, position: 'Manager', department: 'Sales' }));
console.log(describeEmployee({ name: 'Bob', age: 25, position: 'Developer', department: 'IT' }));

// Exercise 7: Type Assertions and Generic Constraints
function formatInput<T extends { toString(): string }>(input: T): string {
  const formatted = input.toString() as string;
  return `Formatted input: ${formatted}`;
}
console.log(formatInput(123));
console.log(formatInput('Hello'));
console.log(formatInput(true));

// W6D4
