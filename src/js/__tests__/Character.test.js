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


