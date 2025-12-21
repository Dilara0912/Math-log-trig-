import { Daemon } from '../Daemon';

test('Daemon class should be correct', () => {
    const daemon = new Daemon('Malfeus');
    expect(daemon.name).toBe('Malfeus');
    expect(daemon.type).toBe('Daemon');
    expect(daemon.health).toBe(100);
    expect(daemon.level).toBe(1);
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
});

