import { Swordsman } from '../Swordsman';

test('Swordsman class should be correct', () => {
    const swordsman = new Swordsman('Torin');
    expect(swordsman.name).toBe('Torin');
    expect(swordsman.type).toBe('Swordsman');
    expect(swordsman.health).toBe(100);
    expect(swordsman.level).toBe(1);
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
});

