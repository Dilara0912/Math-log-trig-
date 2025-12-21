import { Magician } from '../Magician';

test('Magician class should be correct', () => {
    const magician = new Magician('Eldrin');
    expect(magician.name).toBe('Eldrin');
    expect(magician.type).toBe('Magician');
    expect(magician.health).toBe(100);
    expect(magician.level).toBe(1);
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
});

