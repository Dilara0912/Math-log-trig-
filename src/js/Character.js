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
        this.level = 1;//уровень персонажа
        this.attack = attack;//атака
        this.defence = defence;//защита
    }

    levelUp(){
        if(this.health > 0){ 
            this.level += 1;
            this.attack = Math.floor(this.attack * 1.2);
            this.defence = Math.floor(this.defence * 1.2);
            this.health = 100;
        } else {
            throw new Error('нельзя повысить левел умершего');
        }
    }

    damage(points){
        if(this.health > 0){
           this.health -= points * (1 - this.defence / 100); // Вычитаем урон из здоровья
        } 
        if(this.health < 0){ // Гарантируем, что здоровье не станет меньше 0
           this.health = 0; 
        }         
    }
}

// const char = new Character('Ann', 'Bowman', 10, 50);
// console.log(char);
// char.damage(200);
// console.log(char);
