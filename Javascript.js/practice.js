

   // print table of 3.

 for(var num =1; num<=10; num++){
      var table = 3;
      console.log(table+"*"+num+"="+table*num);
 }  



  // print all even number from 0 to 100.


  for(let i =0; i<=100; i++){
    if(i % 2 == 0){
        console.log(i);
    }
  }



  // print all prime number from 0 to 50.


  for(let i = 2; i<n; i++){
    if(n % i === 0){
        return false;
    }
    return true;
  }

  for( let i = 2; i<=50; i++){
    if(primeNumber(i)){
        console.log(i);
    }
  }