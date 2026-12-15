//задание первое
function firstTask(firstItemInChain) {
    let sum = firstItemInChain;

    function otherArg(nextItemInChain) {// функция для добавления следующего аргумента в цепочке
        sum += nextItemInChain;
        return otherArg; //возвращает ссылку на себя и имеет доступ к sum

    }
    otherArg[Symbol.toPrimitive] = (refer) => refer === 'string' ? String(sum) : sum;// преобразует в данные, пригодные для вывода, иначе будет выводиться функция (срабатывает при попытке неявно приобразовать данные)

    return otherArg;
}
console.log(`${firstTask(5)(5)(5)}`);//15

console.log(2 + firstTask(2)(3)(4));//11
console.log(10 - firstTask(2)(3)(4)); //1
console.log(20 / firstTask(5)(5)(5)(5));// 1
console.log(firstTask(1)(2)(3)(4) * 2);// 20
console.log(+firstTask(3)(2)(5));// 10
//все математичесике операции работают

console.log(firstTask(5)(5)(5) === 15) ;//false
console.log(firstTask(5)(5)(5) == 15); // true, проверка с нестрогим равенством
console.log(+firstTask(5)(5)(5) === 15); // true

console.log(firstTask(5)(5)(5));// тело функции otherArg, потому что переопределенный toString никак не триггерится (особенности console.log)

//задание второе
const data = 'one.two.three.four.five';

function cabbageObject(str) {
    const splitData = str.split('.');
    
    let cabbageLeaf = {};
    let current = cabbageLeaf; // текущий уровень вложенности объекта

    splitData.forEach((key) => {
        current[key] = {};
        current = current[key]; // переходим на следующий уровень вложенности
    })
    return cabbageLeaf;

}
console.log(cabbageObject(data));
