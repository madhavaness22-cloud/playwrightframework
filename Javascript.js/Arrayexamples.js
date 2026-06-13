

const arr = [];

arr.push(10);
arr.push(20);

console.log(arr[1])



[1,2,3,4].forEach(x => console.log(x));





let arr = [1,2,3,4,5,6,7,7];

let duplicates = [];

for(let i = 0; i < arr.length; i++) {

    for(let j = i + 1; j < arr.length; j++) {

        if(arr[i] === arr[j]) {

            duplicates.push(arr[i]);
        }
    }
}

console.log("Duplicate elements:", duplicates);



let arr = [3,4,5,6,7,9,5];

arr.sort(function(a, b){
    return b-a;
});
 
console.log(arr);


let x:String =("apple","mango","orange","grapes");
