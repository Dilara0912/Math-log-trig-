import {
	Daemon,
	Magician
} from '../attack.js';

const characters = [{
		name: 'Daemon',
		Class: Daemon,
		charactersName: 'Lucifer',
		charactersType: 'Daemon',
		charactersDefence: 20,
		charactersStoned: false,
		charactersDistance: 1
	},
	{
		name: 'Magician',
		Class: Magician,
		charactersName: 'Tom',
		charactersType: 'Magician',
		charactersDefence: 10,
		charactersStoned: false,
		charactersDistance: 1
	}
]

test.each(characters)('should create character with correct properties', ({
	Class,
	newName,
	newType,
	newDefence,
	newStoned,
	newDistance
}) => {
	const character = new Class('newName');
	expect(characters.name).toBe(newName);
	expect(characters.type).toBe(newType);
	expect(characters.defence).toBe(newDefence);
	expect(characters.stoned).toBe(newStoned);
	expect(characters.distance).toBe(newDistance);
});

test('should calculate attack without stoned', () => {
	const daemon = new Daemon('Lucy');
	daemon.attack = 90;
	daemon.distance = 2;
	expect(daemon.attack).toBe(81);
});

test('should calculate attack with stoned', () => {
	const daemon = new Daemon('Tim');
	daemon.attack = 90;
	daemon.distance = 2;
	daemon.stoned = true;
	expect(daemon.attack).toBe(76);
});

test('should not return negative attack', () => {
	const daemon = new Daemon('Bob');
	daemon.attack = 10;
	daemon.distance = 5;
	daemon.stoned = true;
	expect(daemon.attack).toBe(0);
});

test('should return stoned status via getter', () => {
	const daemon = new Daemon('Test');

	expect(daemon.stoned).toBe(false); // По умолчанию false    

	daemon.stoned = true; // После установки через сеттер
	expect(daemon.stoned).toBe(true);

	daemon.stoned = false;
	expect(daemon.stoned).toBe(false);
});