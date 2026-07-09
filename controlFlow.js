//Control Flow Lab 

const PI = 3.1415;

const radius = 5;

const area = PI * radius * radius;


const minSpacePerPlant = 0.8

const startingPlants = 20;

let week = 1;


let plantCount = startingPlants * (2 ** week)

let maxCapacity = area / minSpacePerPlant;

console.log(week);
console.log(plantCount);



if(plantCount > maxCapacity *0.8){
    console.log("It's prunin time");
}else if (plantCount >= maxCapacity * 0.5){
    console.log("leave them plants be")
}
else{
    console.log("We need more plants");
}

week = 2;
if(plantCount > maxCapacity *0.8){
    console.log("It's prunin time");
}else if (plantCount >= maxCapacity * 0.5){
    console.log("leave them plants be")
}
else{
    console.log("We need more plants");
}

week = 3;
if(plantCount > maxCapacity *0.8){
    console.log("It's prunin time");
}else if (plantCount >= maxCapacity * 0.5){
    console.log("leave them plants be")
}
else{
    console.log("We need more plants");
}


// Second part

const startingPlants = 100;
const weeks = 10;
const plantCount = startingPlants * (2 ** weeks);

const spaceNeeded = plantCount * 0.8;
const moreSpace = spaceNeeded - area;


console.log(plantCount);
console.log(spaceNeeded);
console.log(moreSpace);

//third part *sobs*



try {
    if(spaceNeeded > area){
        throw error("No space for plant");
        
    }
    console.log("Good space for plant");
}
catch{
    console.log("Error");
}