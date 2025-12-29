export class ErrorRepository {
    constructor(){
        this.errors = new Map();                     
    }  

    addError(code, description){//Добавляет новую ошибку
        if(typeof code !== 'number'){
            throw new Error('код ошибки должен быть числом!');
        }
        if(typeof description !== 'string'){
            throw new Error('значение должно иметь текстовое описание!');
        }

        this.errors.set(code, description);
        return this; // иначе код остановится после ошибки
    }

    translate(code){
        if(!this.errors.has(code)){//в случае отсутствия подобного кода возвращать строку
            return 'Unknown error';
        }
        
        return this.errors.get(code);       
    }

    get size() {
        return this.errors.size;
    }
}

// const errorRepository = new ErrorRepository();
// errorRepository.addError(1, 'игра окончена');
// console.log(errorRepository);