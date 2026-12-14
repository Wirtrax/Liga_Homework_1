//задание первое
function firstTask(firstitemInChain) {
    let sum = firstitemInChain;

    function otherArg(nextItemInChain) {// функция для добавления следующего аргумента в цепочке
        sum += nextItemInChain;
        return otherArg; //возвращает ссылку на себя и имеет доступ к sum

    }
    otherArg.toString = () => { // преобразует в данные, пригодные для вывода, иначе будет выводиться функция (срабатывает при попытке неявно приобразовать данные)
        return +sum;
    };

    return otherArg;
}
let res = firstTask(1)(2)(3)(20);
console.log(`res = ${res}`);// res = 26
console.log(2 + firstTask(2)(3)(4));//11
console.log(10 - firstTask(2)(3)(4)); //1
console.log(20 / firstTask(5)(5)(5)(5));// 1
console.log(firstTask(1)(2)(3)(4) * 2);// 20
//все математичесике операции работают
console.log(firstTask(5)(5)(5));// тело функции otherArg, потому что переопределенный toString никак не триггерится

//задание второе
