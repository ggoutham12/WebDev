let array=[1,2,3,4,5]
let c=0;
for(let i=0;i<array.length;i++){
	if(array[i]<(array[i+1])){
		c++;
	}
}
if(c==(array.length-1)){
	console.log("array is strictly increasing")
}
else{
	console.log("array is not strictly increasing")
}
let array1=[5,4,3,2,1]
let c1=0;
for(let i=0;i<array.length;i++){
	if(array1[i]>(array1[i+1])){
		c1++
	}
}
if(c1==(array1.length-1)){
	console.log("array1 is strictly decreasing")
}
else{
	console.log("array1 is not strictly decreasing")
}
let array2=[3,4,2,1,0]
let c2=0;
for(let i=0;i<array2.length;i++){
	if(array2[i]<(array2[i+1]) && (array2[i+2]>(array2[i+3])))  {
		c2++;
	}
}
if(c2==(array2.length-1)){
	console.log("array2 is increasing and then decreasing")
}
else{
	console.log("array2 is decreasing and then increasing")
}