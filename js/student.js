function createStudent(name, grades) {
    if (typeof name !== "string" || name.trim() === "") {
        throw new Error("Невірне ім'я");
    }

    if (!Array.isArray(grades) || grades.length === 0) {
        throw new Error("Некоректні оцінки");
    }

    for (let g of grades) {
        if (typeof g !== "number" || g < 0 || g > 100) {
            throw new Error("Оцінки мають бути 0–100");
        }
    }

    const avg = Number((grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2));

    return {
        name,
        grades,
        average: avg,
        isPassed: avg >= 60
    };
}