let ids = [10,20,30,40,50]
let searchedId = prompt("enter id")
let index = ids.findIndex((item) => item == searchedId);

if (index !== -1) {
    console.log("Found at index:", index);
} else {
    ids.push(searchedId);
    console.log(ids);
}
