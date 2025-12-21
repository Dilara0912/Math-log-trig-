import { Zombie } from '../Zombie';

test('Zombie class should be correct', () => {
    const zombie = new Zombie('Groan');
    expect(zombie.name).toBe('Groan');
    expect(zombie.type).toBe('Zombie');
    expect(zombie.health).toBe(100);
    expect(zombie.level).toBe(1);
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
});



