function fizzBuzz(n) {
    if (typeof n !== "number" || !Number.isInteger(n) || n <= 0) {
        throw new Error("n має бути додатним цілим числом");
    }

    const result = [];

    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) result.push("FizzBuzz");
        else if (i % 3 === 0) result.push("Fizz");
        else if (i % 5 === 0) result.push("Buzz");
        else result.push(i.toString());
    }

    return result;
}