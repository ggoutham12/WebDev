// function sender(){
// 	let array=[10,20,30,40,50];
// 	return array;
// }


// function display (array){
// 	for(let i =0 ; i<array.length; i++){
// 		console.log(array[i]);
// 	}
// }

function addition(array1, array2){
	let array3=[];

	if((array1.length==array2.length)){
		for(let i=0;i<array1.length;i++){
			array3[i]=array1[i]+array2[i];
		}
	}
	return array3;
}
function display(array){
	for(let i=0;i<array.length;i++){
		console.log(array[i]);
	}
}