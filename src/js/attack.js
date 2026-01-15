import Character from './Character.js';

export class Attack extends Character {
	constructor(name, type, attack, defence) { // Вызываем конструктор родительского класса
		super(name, type, attack, defence);
		this._stoned = false; // флаг "дурмана"
		this.distance = 1; // расстояние по умолчанию
	}

	set attack(value) {
		this._attack = value; //создаем приватное свойство=переданному 
	}

	get attack() { // Геттер (вычисляемое свойство) для атаки с учетом расстояния и дурмана
		const baseAttack = this._attack; // Базовое значение атаки
		let calculatedAttack = baseAttack * (1 - (this.distance - 1) * 0.1); //линейное падение % базового значения в зависимости от дистанции

		if (this._stoned) { //Если есть дурман, применяем доп урон
			calculatedAttack -= Math.log2(this.distance) * 5;
		}

		return Math.max(0, Math.round(calculatedAttack)); // Округляем. Возвращаем результат (не менее 0) 
	}

	get stoned() { // Геттер для дурмана - читаем св-во
		return this._stoned;
	}

	set stoned(value) { // Сеттер для дурмана - записываем
		this._stoned = Boolean(value);
	}
}

export class Magician extends Attack {
	constructor(name) {
		super(name, 'Magician', 100, 10);
	}
}

export class Daemon extends Attack {
	constructor(name) {
		super(name, 'Daemon', 100, 20);
	}
}

// const daemon = new Daemon('Lucifer');
// daemon.attack = 90;
// daemon.distance = 2;
// daemon.stoned = true;
// console.log(daemon.attack);//76

//Math.log2(x) vозвращает логарифм числа x по основанию 2.
//Если 2³ = 8, то log₂(8) = 3