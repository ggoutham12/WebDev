function isAutobiographical(n){
	let c=0;
	let s=0;
	let r=0;

	for(let t=n; t!=0; t=Math.floor(t/10)){
		r=Math.floor(t%10);
		c++;
		s=s+r;
	}
}
if(s==r){
	console.log(n+ "is Autobiographical number")
}
else{
	console.log(n+ "is not Autobiographical")
}

console.log("-----------------")

// function isSpyNumber(num) {
//     let product = 1;
//     let sum = 0;
//     let r = 0;

//     for (let t = num; t != 0; t = Math.floor(t / 10)) {
//         r = Math.floor(t % 10);
//         sum += r;
//         product *= r;
//     }

//     if (sum == product) {
//         console.log(num + " is a Spy Number");
//     } else {
//         console.log(num + " is not a Spy Number");
//     }
// }

// function isSpyNumber(num){
// 	let product=1;
// 	let sum=0;
// 	let rem=0;
// 	let t=num;

// 	while(t>0){
// 		rem=Math.floor(t%10);
// 		sum=sum+rem;
// 		product=product*rem;
// 		t=Math.floor(t/10);
// 	}
// 	if(sum==product){
// 		console.log(num+ " isSpyNumber")
// 	}
// 	else{
// 		console.log(num+ " is Not SpyNumber")
// 	}
// }

// function isSpecialNumber(num1) {
//     let sum1 = 0;
//     let product1 = 1;
//     let rem1 = 0;
//     let t1 = num1;

//     while (t1 > 0) {
//         rem1 = Math.floor(t1 % 10); // Get the last digit
//         sum1 += rem1;                // Add it to the sum
//         product1 *= rem1;            // Multiply it to the product
//         t1 = Math.floor(t1 / 10);    // Remove the last digit
        
//     }
//     let sum2 = sum1 + product1;

//     if (sum2 == num1) {
//         console.log(num1 + " is a Special Number");
//     } else {
//         console.log(num1 + " is not a Special Number");
//     }
// }


// function primeOrComposite(num){
// 	let count=0;

// 	for(let i=1;i<=num;i++){
// 		if(num % i ==0){
// 			count++;
// 		}
// 	}
// 	if(count==2){
// 	console.log(num+ " is prime number")
// }
// else{
// 	console.log(num+ " is composite number")
// }
// }

// function BeautifulNumberOrNot(num){
// 	let oddCount=0;
// 	let evenCount =0;
// 	let t=num;
// 	let rem=0

// 	while(t>0){
// 		rem=Math.floor(t%10);
// 		t=Math.floor(t/10);

// 		if(t % 2 ==0){
// 		evenCount++;
// 	    }
// 	    else{
// 		oddCount++;
// 	    }
// 	}

	
// 	if(evenCount == oddCount){
// 		console.log(num+ " is BeautifulNumber")
// 	}
// 	else{
// 		console.log(num+ " is not BeautifulNumber")
// 	}
// }