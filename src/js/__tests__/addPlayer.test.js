import { Team } from '../addPlayer.js';
import Character from '../Character.js';

test('Добавление одного персонажа', () => {
    const char = new Character('Ann', 'Bowman', 10, 50);
    const team = new Team();
    team.add(char);   
    expect(team.toArray()).toContain(char);
});

test('выброс ошибки при дублирование персонажа', () => {
    const char = new Character('Ann', 'Bowman', 10, 50);
    const team = new Team();
    team.add(char);         
    expect(() => {
        team.add(char);
    }).toThrow('объект уже существует в команде');
});

test('Добавление нескольких персонажей успешно', () => {
    const char1 = new Character('Li', 'Bowman', 0, 1);
    const char = new Character('Ann', 'Bowman', 10, 50);
    const team = new Team();
    team.addAll(char, char1);       
    expect(team.members.size).toBe(2);
    expect(team.toArray()).toEqual([char, char1]);
});

