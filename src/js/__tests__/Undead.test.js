import { Undead } from '../Undead';

test('Undead class should be correct', () => {
    const undead = new Undead('Sirius');
    expect(undead.name).toBe('Sirius');
    expect(undead.type).toBe('Undead');
    expect(undead.health).toBe(100);
    expect(undead.level).toBe(1);
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
});


