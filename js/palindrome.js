function isPalindrome(str) {
    if (typeof str !== "string") {
        throw new Error("Це не рядок");
    }

    const normalized = str.toLowerCase().replace(/\s+/g, "");
    return normalized === normalized.split("").reverse().join("");
}