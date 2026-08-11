let todoList = [];
displayItem();
function addTodo(){
    let inputElement = document.querySelector('#input-item');
    let dateElement = document.querySelector('#todo-date');
    let todoDate = dateElement.value;
    let inputItem = inputElement.value;
    todoList.push({item:inputItem,dueDate:todoDate});
    inputElement.value = '';
    dateElement.value = ' ';
    displayItem();
  
}
function displayItem(){
    let containerElement = document.querySelector('.todo-container');
   newHtml = '';
        for(let i = 0; i<todoList.length;i++){
            let {item,dueDate} = todoList[i];
         newHtml += `
         <span> ${item}</span>
                  <span> ${dueDate}</span>

         <button class = "btn-delete" onclick="todoList.splice(${i}, 1);
         displayItem();">delete</button>
         `
        }
        containerElement.innerHTML = newHtml
}