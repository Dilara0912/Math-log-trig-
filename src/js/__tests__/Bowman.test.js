import { Bowman } from '../Bowman';

test('Bowman class should be correct', () => {
    const bowman = new Bowman('Aelis');
    expect(bowman.name).toBe('Aelis');
    expect(bowman.type).toBe('Bowman');
    expect(bowman.health).toBe(100);
    expect(bowman.level).toBe(1);
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
});

