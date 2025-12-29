import Character from './Character.js';

export class Team {
    constructor(){
        this.members = new Set();                     
    }   

    add(char){//Добавление одного персонажа
        if(this.members.has(char)){
            throw new Error('объект уже существует в команде');//дублирования персонажа происходить не должно
        }
        this.members.add(char);
        return this; // Для цепочки вызовов
    }

    addAll(...players){//Добавление нескольких персонажей
        players.forEach(player => {
            this.members.add(player);
        })    
        return this;  
    }

    toArray(){//Конвертация Set в массив
        return Array.from(this.members);        
    }
}

// const char = new Character('Ann', 'Bowman', 10, 50);
// console.log(char);

// const team = new Team();
// console.log(team);

// team.add(char);
// console.log(team);

// console.log(team.toArray());

// try {
//     team.add(char); 
// } catch (error) {
//     console.error(error.message);
// }

// const char2 = new Character('Li', 'Bowman', 0, 1);
// const char3 = new Character('Bob', 'Daemon', 20, 60);
// team.addAll(char3, char2);
// console.log(team);