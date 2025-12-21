import Character from '../Character';

test('name should be a string', () => {   
    expect(() => new Character(1, 'Bowman', 10, 10)).toThrow('name должно быть строкой');    
});

test('name should has min 2 simbols', () => {
    expect(() => new Character('A', 'Bowman', 10, 10)).toThrow('name должно быть min - 2 симв');    
});

test('name should has max 10 simbols', () => {
    expect(() => new Character('Affffffffffff', 'Bowman', 10, 10)).toThrow('name должно быть max - 10 симв');    
});

test('type should match to known types', () => {
    expect(() => new Character('Anton', 'unknown', 10, 10)).toThrow('type не соотвествует ни одному типу');    
});

test('levelUp should increase level, attack, defence, health', () => {
    const char = new Character('Ann', 'Bowman', 10, 50);
    char.levelUp();

    expect(char.level).toBe(2);
    expect(char.attack).toBe(12);
    expect(char.defence).toBe(60);
    expect(char.health).toBe(100);
});

test('levelUp should throw error if health = 0', () => {
    const char = new Character('Ann', 'Bowman', 10, 50);
    char.health = 0;

    expect(() => char.levelUp()).toThrow('нельзя повысить левел умершего');
});

test('damage should decrease health', () => {
    const char = new Character('Ann', 'Bowman', 10, 50);
    char.damage(20);

    expect(char.health).toBe(90);
});

test('damage should not decrease health if health < 0', () => {
    const char = new Character('Ann', 'Bowman', 10, 0);    // defence = 0
    char.damage(150);// Большой урон

    expect(char.health).toBe(0);// После урона здоровье должно быть 0, а не отрицательным -50
});

test('damage should do nothing when health = 0', () => {
    const char = new Character('Ann', 'Bowman', 10, 50);
    char.health = 0;

    char.damage(100);

    expect(char.health).toBe(0);
});

 