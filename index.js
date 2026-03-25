const { addTask } = require('./actions/add')
const { readTasks } = require('./utils/fileHandler')

const args = process.argv.slice(2)

const comando = args[0]
const value = args[1]


switch (comando) {
  case "add": console.log("Adicionando item...")
    addTask(value);
    break
  case "update": console.log("atualizando item...")
    break
  case "list": console.log("Listando itens...")
    readTasks()
    break
  case "delete": console.log("Deletando item item...")
    break
  default : console.log("Comando inválido")
  
}