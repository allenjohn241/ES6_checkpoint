console.log("Hello, ES6!");

// Example of let and const
let username = "John";
const age = 30;

username = "Kenny";
// age = 31; // This will cause an error because age is a constant

// ES5 style string concatenation
// traditional concatenation do not support multi-line strings
console.log("Name: " + username + ", Age: " + age);

const sample_html = "<div>" +
                        "<h2>Welcome " + username + "</h2>" +
                        "<p>"
                            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam molestias, architecto similique illum mollitia ipsa voluptatem esse fugiat saepe soluta!" +
                        "</p>" +
                    "</div>";

// ES6 template literals
// Template literals support multi-line strings and embedded expressions
const es6_sample_html = `<div>
                            <h2>Welcome ${username}</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam molestias, architecto similique illum mollitia ipsa voluptatem esse fugiat saepe soluta!</p>
                        </div>`;

console.log(`Name: ${username}, Age: ${age}`);

// Note: ES6 replaced var with let and const for better variable scoping.

// normal function
function add_with_normal_func(a, b) {
    return a + b;
}

// arrow function
const add_with_arrow_func = (a, b) => {
    return a + b;
};

// arrow function can simplify a function further if it has a single expression.
const add_with_arrow_func_2 = (a, b) => a + b;

add_with_normal_func(5, 10);
add_with_arrow_func(5, 10);
add_with_arrow_func_2(5, 10);

// using arrow function in event listener
// submitButton.addEVentListener("click", () => {
    
// });

// using normal function in event listener
// submitButton.addEVentListener("click", function() {

// });

// Higher-order array methods/functions
// .find()
// .forEach()
// .filter()
// .map()
// .reduce()

// CALLBACK FUNCTIONS - these are FUNCTIONS passed as ARGUMENTS to OTHER FUNCTIONS
// Note: 1. These methods take callback functions as arguments, often using arrow functions for conciseness.
// 2. The higher-order array methods can replace many traditional for loops (for loop), leading to more readable and maintainable code.

function budget(x, y, callback) {
    const result = x + y;

    // invoking the callback function
    // since the balance function is passed as an argument to the sum function, the "callback" here is logicaly equivalent to "balance"
    callback(result); // this is the same thing as calling balance(result);
}

function expense(x, y, callback) {
    const result = x + y;

    callback(result);
}

function balance(result){
    console.log("The sum is calculated." + " " + result);
}

// Calling the sum function with a callback
// the balance function will be called after the sum is calculated
// the balance function is passed as an argument to the sum function - makes it a callback function
// budget(5, 10, balance);
// expense(20, 40, balance);

// another way
budget(5, 10, function(result) {
    console.log("The sum is calculated using an anonymous callback function." + " " + result);
});


// if you need a function to be used in multiple places, define it separately and then pass it as a callback to the event listeners
function register(){
    console.log("Button clicked - using arrow function.");
};

// submitButton.addEventListener("click", register);

// clickButton.addEventListener("click", register);

// // another way
// submitButton.addEventListener("click", function(){
//     console.log("Button clicked - using normal function.");
// });


// forEach - iterates (loop) over each element in an array and executes a "provided function" once for each array element
const numbers = [1, 2, 3, 4, 5]; // array of numbers

// with for loop
for (let i = 0; i < numbers.length; i++) {
    // console.log('for loop: ' + numbers[i]);
}

// for
// Each
numbers.forEach(function(number){
    // console.log('for Each ' + number);
});


// find - returns the first element in the array that satisfies the provided testing function
const ages = [18, 21, 25, 30, 35, 40];

// find the first age that is greater than or equal to 30

for (let i = 0; i < ages.length; i++) {
    if (ages[i] >= 30) {
        // console.log('for loop find: ' + ages[i]);
        break; // exit the loop after finding the first match
    }
}

// find
const foundAge = ages.find(function(age){
    if (age > 30) {
        return true; // found the first age that is greater than or equal to 30
    }
});

console.log(foundAge); // Output: 30


// Higher-order array methods/functions
// .find()
// .forEach()
// .filter()
// .map()
// .reduce()

// CALLBACK FUNCTIONS - these are FUNCTIONS passed as ARGUMENTS to OTHER FUNCTIONS
// Note: 1. These methods take callback functions as arguments, often using arrow functions for conciseness.
// 2. The higher-order array methods can replace many traditional for loops (for loop), leading to more readable and maintainable code.

// array of companies - array of objects
const companies = [
    { name: "Company One", category: "Finance", start: 1981, end: 2003 },
    { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
    { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
    { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
    { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
    { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
    { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
    { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
    { name: "Company Nine", category: "Retail", start: 1981, end: 1989 }
];

// using loops
// 1. print out all the company names along with their category
//  for example - Company One - Finance
for (let i = 0; i < companies.length; i++) {
    console.log(companies[i].name + " - " + companies[i].category);
}

// forEach - iterates (loop) over each element (object) in an array and executes a "provided function" once for each array element
// For Each doesnt return a new array or value, it simply executes the provided function for each element in the array

// using forEach
companies.forEach(function(company){
    // console.log(company);
    // console.log(`${company.name} - ${company.category}`);
});

// 2. print out all the companies that started operation before the year 1990

for (let i = 0;  i < companies.length; i++) {
    if (companies[i].start < 1990) {
    //     console.log(companies[start]);
    }
}

// filter - CREATES and RETURN a new ARRAY with all elements that pass the test (condition) implemented by the provided function
const oldCompanies = companies.filter(function(company){
    if (company.start < 1990) {
        return true; // keep the company that started before 1990
    }
});

console.log(companies); // original array
console.log(oldCompanies); // filtered array

// 3. print out all the companies that operated for more than 10 years
const ten_yrs_above = companies.filter(function(company) {
    if (company.end - company.start > 10) {
        return true;
    }
});

console.log(ten_yrs_above);
// 4. print out all the companies that are in the technology category
const tech = companies.filter(function(company) {
    if (company.category === "Technology") {
        return true;
    }
});

console.log(tech);
// 5. print out all the companies that ended operation after the year 2005
const end_2005 = companies.filter(function(company) {
    if (company.end > 2005) {
        return true;
    }
});
console.log(end_2005);
// 6. print out all the companies that started operation in the 80s
const start_80s = companies.filter(function(company) {
    if (company.start < 1990) {
        return true;
    }
});

console.log(start_80s);
// 7. print out all the companies that operated for less than 5 years
const less_5yrs = companies.filter(function(company) {
    if (company.end - companies.start < 5) {
        return true;
    }
});

console.log(less_5yrs);
// 8. print out all the companies that are in the retail category and started operation before the year 1990
const company_in_retail = companies.filter(function(company) {
    if (company.category === "Retail" && company.start < 1990) {
        return true;
    }
});

console.log(company_in_retail);
// 9. print out all the companies that are in the finance category and ended operation after the year 2000
const company_in_finance = companies.filter(function(company) {
    if (company.category === "Finance" && company.end >2000) {
        return true;
    }
});

console.log(company_in_finance);
// 10. print out all the companies that are in the auto category and operated for more than 5 years
const company_in_auto = companies.filter(function(company) {
    if (company.category === "Auto" && company.end - company.start > 5) {
        return true;
    }
});

console.log(company_in_auto);
// 11. print out all the companies that are in the technology category and started operation after the year 2010
const company_in_tech = companies.filter(function(company) {
    if (company.category === "Technology" && company.start > 2010) {
        return true;
    }
});

console.log(company_in_tech);
// 12. print out all the companies that are in the retail category and ended operation before the year 2000
const retail_company = companies.filter(function(company) {
    if (company.category === "Retail" && company.end < 2000) {
        return true;
    }
});

console.log(retail_company);
// 13. print out all the companies that are in the finance category and started operation in the 80s
const finance_company = companies.filter(function(company) {
    if (company.category === "Finance" && company.start < 1990) {
        return true;
    }
});

console.log(finance_company);
// 14. print out all the companies that are in the auto category and ended operation in the 90s
const auto_company = companies.filter(function(company) {
    if (company.category === "Auto" && company.end <= 1999) {
        return true;
    }
});

console.log(auto_company);
// 15. print out all the companies that are in the technology category and operated for more than 3 years
const technology_company = companies.filter(function(company) {
    if (company.category === "Technology" && company.end - company.start > 3) {
        return true;
    }
});

console.log(technology_company);
// 16. print out all the companies that are in the retail category and started operation after the year 1990
const retail = companies.filter(function(company) {
    if (company.category === "Retail" && company.start > 1990) {
        return true;
    }
});

console.log(retail);
// 17. print out all the companies that are in the finance category and ended operation before the year 2010
const financeComp = companies.filter(function(company) {
    if (company.category === "Finance" && company.end < 2010) {
        return true;
    }
});

console.log(financeComp);
// 18. print out all the companies that are in the auto category and started operation in the 80s
const autoComp = companies.filter(function(company) {
    if (company.category === "Auto" && company.start < 1990) {
        return true;
    }
});

console.log(autoComp);
// 19. print out all the companies that are in the technology category and ended operation in the 2010s
const techComp = companies.filter(function(company) {
    if (company.category === "Technology" && company.end < 2020) {
        return true;
    }
});

console.log(techComp);
// 20. print out all the companies that are in the retail category and operated for less than 10 years
const retailComp = companies.filter(function(company) {
    if (company.category === "Retail" && company.end - company.start < 10) {
        return true;
    }
});

console.log(retailComp);
// 21. print out all the companies that are in the finance category and started operation after the year 1985
const finComp = companies.filter(function(company) {
    if (company.category === "Finance" && company.start > 1985) {
        return true;
    }
});

console.log(finComp);
// 22. print out all the companies that are in the auto category and ended operation before the year 2000
const autocategory = companies.filter(function(company) {
    if (company.category === "Auto" && company.end < 2000) {
        return true;
    }
});

console.log(autocategory);
// 23. print out all the companies that are in the technology category and started operation in the 2000s
const technoComp = companies.filter(function(company) {
    if (company.category === "Technology" && company.start <= 2010) {
        return true;
    }
});

console.log(technoComp);
// 24. print out all the companies that are in the retail category and ended operation in the 90s
const ret_comp = companies.filter(function(company) {
    if (company.category === "Retail" && company.end < 2000) {
        return true;
    }
});

console.log(ret_comp);
// 25. print out all the companies that are in the finance category and operated for more than 15 years
const fin_comp = companies.filter(function(company) {
    if (company.category === "Finance" && company.end - company.start > 15) {
        return true;
    }
});

console.log(fin_comp);
// 26. print out all the companies that are in the auto category and started operation after the year 1980
const Auto = companies.filter(function(company) {
    if (company.category === "Auto" && company.start > 1980) {
        return true;
    }
});

console.log(Auto);
// 27. print out all the companies that are in the technology category and ended operation
// 28. print out all the companies that are in the retail category and started operation before the year 1995
const Retail = companies.filter(function(company) {
    if (company.category === "Retail" && company.start < 1995) {
        return true;
    }
});

console.log(Retail);
// 29. print out all the companies that are in the finance category and ended operation after the year 2005
const Finance = companies.filter(function(company) {
    if (company.category === "Finance" && company.end > 2005) {
        return true;
    }
});

console.log(Finance);
// 30. print out all the companies that are in the auto category and operated for less than 8 years
 const Auto_company = companies.filter(function(company) {
    if (company.category === "Auto" && company.end - company.start < 8) {
        return true;
    }
});

console.log(Auto_company);
// 31. print out all the companies that are in the technology category and started operation in the 2010s
const Tech = companies.filter(function(company) {
    if (company.category === "Technology" && company.start < 2020) {
        return true;
    }
});

console.log(Tech);
// 32. print out all the companies that are in the retail category and ended operation before the year 2010
const RetailComp = companies.filter(function(company) {
    if (company.category === "Retail" && company.end < 2010) {
        return true;
    }
});

console.log(RetailComp);
// 33. print out all the companies that are in the finance category and started operation in the 90s
const FinComp = companies.filter(function(company) {
    if (company.category === "Finance" && company.start < 2000) {
        return true;
    }
});

console.log(FinComp);
// 34. print out all the companies that are in the auto category and ended operation in the 2000s
const AutoComp = companies.filter(function(company) {
    if (company.category === "Auto" && company.end < 2011 && company.end > 2000) {
        return true;
    }
});

console.log(AutoComp);
// 35. print out all the companies that are in the technology category and operated for more than 5 years
const TecComp = companies.filter(function(company) {
    if (company.category === "Technology" && company.end - company.start > 5) {
        return true;
    }
});

console.log(TecComp);
// 36. print out all the companies that are in the retail category and started operation after the year 1985
const RetComp = companies.filter(function(company) {
    if (company.category === "Retail" && company.start > 1985) {
        return true;
    }
});

console.log(RetComp);
// 37. print out all the companies that are in the finance category and ended operation before the year 2000
const FInComp = companies.filter(function(company) {
    if (company.category === "Finance" && company.end < 2000) {
        return true;
    }
});

console.log(FInComp);
// 38. print out all the companies that are in the auto category and started operation in the 90s
const AUtoComp = companies.filter(function(company) {
    if (company.category === "Auto" && company.start < 2000) {
        return true;
    }
});

console.log(AUtoComp);
// 39. print out all the companies that are in the technology category and ended operation in the 2020s
const TECHComp = companies.filter(function(company) {
    if (company.category === "Technology" && company.end < 2030 && company.end >2020) {
        return true;
    }
});

console.log(TECHComp);
// 40. print out all the companies that are in the retail category and operated for less than 7 years
const RETAILComp = companies.filter(function(company) {
    if (company.category === "Retail" && company.end - company.start < 7) {
        return true;
    }
});

console.log(RETAILComp);

function sum(a, b) {
    return a + b;
}

const result = sum(5, 10);
// console.log(result); // 15

const user_ages = [18, 21, 25, 30, 35, 40];

// reduce - reduces the array to a single value by executing a reducer function on each element of the array (from left to right)
// The reduce (reducer) function takes two arguments - the ACCUMULATED VALUE and the CURRENT VALUE
// sum up all the ages in the user_ages array
// This helps to keep track of the CURRENT VALUE and the ACCUMULATED RESULT (TOTAL) as we iterate through the array.
// 18 + 21 + 25 + 30 + 35 + 40 = 169

let initialValue = 0;

for (let i = 0; i < user_ages.length; i++) {
    // initialValue += user_ages[i];
    initialValue = initialValue + user_ages[i];
}

// console.log('Total age using for loop: ' + initialValue);

// reduce
const total_age = user_ages.reduce(function(accumulated, current){
    // console.log('Accumulated: ' + accumulated);
    // console.log('Current: ' + current);
    return accumulated + current; // return the updated accumulated value
}, initialValue);


// map() transforms each element and returns a new array
// This example multiplies every value by 2
const values = [18, 21, 25, 30, 35, 40];

const values_to_the_power_of_two = values.map(function(number){
    return number * 2;
});

// console.log(values); // original array
// console.log(values_to_the_power_of_two); // new array with values multiplied by 2


const add_revenue_to_companies = companies.map(function(company){
    // add a new property "revenue" to each company object
    company.revenue = company.end - company.start; // revenue is calculated as the difference between end year and start year
    return company; // return the updated company object
});

// console.log(add_revenue_to_companies); // new array with added revenue property to each company object

// using for loops add revenue to each company object
for (let i = 0; i < companies.length; i++) {
    companies[i].revenue = companies[i].end - companies[i].start;
}

// console.log(companies); // original array with added revenue property to each company object