import { ErrorRepository } from '../errorsDescription.js';

test('Добавление ошибки успешно', () => {
    const errorRepository = new ErrorRepository();
    errorRepository.addError(1, 'игра окончена'); 
    expect(errorRepository.size).toBe(1);    
});

test('код ошибки не число', () => {
    const errorRepository = new ErrorRepository();     
    expect(() => errorRepository.addError('', 'игра окончена')).toThrow('код ошибки должен быть числом!');    
});

test('значение - не текст', () => {
    const errorRepository = new ErrorRepository();     
    expect(() => errorRepository.addError(1, 123)).toThrow('значение должно иметь текстовое описание!');  
});

test('метод translate выдает код ошибки', () => {
    const errorRepository = new ErrorRepository();
    errorRepository.addError(1, 'игра окончена'); 
    expect(errorRepository.translate(1)).toBe('игра окончена');    
});

test('неизвестный код ошибки', () => {
    const errorRepository = new ErrorRepository();    
    expect(errorRepository.translate(2)).toBe('Unknown error');    
});


 


