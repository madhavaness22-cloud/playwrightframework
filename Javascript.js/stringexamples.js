



let str = "Automation Test Hub";



  // find all duplicate char.
let str = " Automation Test Hub";


str = str.toLowerCase().replaceAll(" ", "");

let duplicates = "";

for(let i = 0; i < str.length; i++) {
    let count = 0;

    for(let j = 0; j < str.length; j++) {
        if(str[i] === str[j]) {
            count++;
        }
    }

    // print duplicate only once
    if(count > 1 && !duplicates.includes(str[i])) {
        duplicates += str[i] + " ";
    }
}

console.log("Duplicate characters are:", duplicates);



  // find all unique chars.
let str = " Automation Test Hub";
let unique = "";

for(let i = 0; i < str.length; i++)
{
    if(!unique.includes(str[i]))
    {
        unique = unique + str[i];
    }
}

console.log(unique);



// find all words.
let str = "Automation Test Hub";

let words = str.split(" ");
console.log(words);



  // Reverse the string.

  let str = "Automation Test Hub";

  let reversed = str.split(""). reverse(). join("");
  console.log(reversed)



  // Reverse string with words.

  let str = "Automation Test Hub";

  let reversed = str.split(""). reverse(). join(" ");
  console.log(reversedWords)







let str = "Automation Test Hub";

console.log(str.toUpperCase())
console.log(str.toLowerCase())
console.log(str.length)
console.log(str.indexOf("e"))
console.log(str.charAt(5))
console.log(str.substring(2,5))

