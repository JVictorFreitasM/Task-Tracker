const { readTasks, saveTasks } = require("../utils/fileHandler");

function addTask(title){
  let tasks = readTasks();

  //loop para encontrar o maior id e evitar duplicação

  let maiorId = 0;
  
  for( let task of tasks ){
    if( task.id > maiorId){
      maiorId = task.id
    }
  
  }
  
  //corpo das tasks

  const novaTask = {
    id: maiorId + 1,
    title: title,
    status: "ToDo",
  };

  tasks.push(novaTask)

  saveTasks(tasks)
  console.log('Task adicionada')
}

module.exports = { addTask }