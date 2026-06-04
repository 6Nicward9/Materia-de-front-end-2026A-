import { TodoItem } from "./todoItem2";
import { TodoCollection } from "./todoColeccion";

let todos: TodoItem[] = [
    new TodoItem(1, "Buy Flowers"), 
    new TodoItem(2, "Get Shoes"),
    new TodoItem(3, "Collect Tickets"), 
    new TodoItem(4, "Call Joe", true)];

let collection: TodoCollection = new TodoCollection("Adam", todos);

console.clear();
console.log(`$(collection.userName)'s Todo list` + `(${collection.getItemCounts().incomplete} items to do)`);

collection.getTodoItems(true).forEach(item =>item.printDetalles());
