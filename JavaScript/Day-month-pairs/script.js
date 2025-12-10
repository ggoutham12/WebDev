const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
let pairs = [];

for (let i = 0; i < days.length; i++) {
    // console.log(days[i])

    for (let j = 0; j < months.length; j++) {
        if(days[i].length==months[j].length){
            console.log(days[i]+" " +months[j]);

            pairs.push(days[i]+ " " +months[j])
        }
       
    }
}
document.write(pairs)

