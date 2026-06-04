"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const todoItem2_1 = require("./todoItem2");
const todoColeccion_1 = require("./todoColeccion");
let todos = [
    new todoItem2_1.TodoItem(1, "Buy Flowers"),
    new todoItem2_1.TodoItem(2, "Get Shoes"),
    new todoItem2_1.TodoItem(3, "Collect Tickets"),
    new todoItem2_1.TodoItem(4, "Call Joe", true)
];
let collection = new todoColeccion_1.TodoCollection("Adam", todos);
console.clear();
console.log(`$(collection.userName)'s Todo list` + `(${collection.getItemCounts().incomplete} items to do)`);
collection.getTodoItems(true).forEach(item => item.printDetalles());
