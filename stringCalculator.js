export function add(numbers) {
    if (numbers === '') {
        return 0;
    }

    let delimiters = /[,\n]/; 

    if (numbers.startsWith('//')) {
        const [delimLine, numString] = numbers.split('\n', 2);
        const customDelimiter = delimLine.slice(2).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); 
        delimiters = new RegExp(`[${customDelimiter},\n]`);
        numbers = numString;
    }

    const numArray = numbers
        .split(delimiters)
        .filter(x => x.trim() !== '')
        .map(num => parseInt(num, 10)).filter(num => num <= 1000);

    const negatives = numArray.filter(num => num < 0);
    if (negatives.length > 0) {
        throw new Error(`Negative numbers not allowed: ${negatives.join(', ')}`);
    }

    return numArray.reduce((sum, num) => sum + num, 0);
}