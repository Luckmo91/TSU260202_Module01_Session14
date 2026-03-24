let original = {
    title:"Bob",
    age:30,
};

let original2 = {...original};

original2.title = "Charlie";

console.log(original);
console.log(original2);
