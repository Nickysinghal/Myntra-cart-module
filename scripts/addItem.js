
function addItem(){
    let nameInput = document.querySelector("#name").value;
    let companyInput = document.querySelector("#company").value;

    let item = {
        item_name: nameInput,
        company: companyInput,

    }
    console.log(item);
    items.push(item);
    console.log(items);
}