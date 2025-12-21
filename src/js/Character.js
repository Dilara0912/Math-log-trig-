export default class Character {
    constructor(name, type, attack, defence){
        if(typeof name !== 'string'){// Проверка имени*3
            throw new Error('name должно быть строкой');
        }
        if(name.length < 2){
            throw new Error('name должно быть min - 2 симв');
        }
        if(name.length > 10){
            throw new Error('name должно быть max - 10 симв');
        }
        
        const types = ['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'];
        if(!types.includes(type)){// Проверка типа
            throw new Error('type не соотвествует ни одному типу');
        }

        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
        this.attack = attack;
        this.defence = defence;
    }
}

