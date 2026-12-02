// Menghitung invers matriks 2x2.
function invers(matrix) {
    const isValidMatrix =
        Array.isArray(matrix) &&
        matrix.length === 2 &&
        matrix.every(row =>
            Array.isArray(row) &&
            row.length === 2 &&
            row.every(value => typeof value === "number" && Number.isFinite(value))
        );

    if (!isValidMatrix) {
        throw new TypeError("Input must be a 2x2 matrix containing finite numbers.");
    }

    const [[a, b], [c, d]] = matrix;
    const adjoin = [[d, -b], [-c, a]];
    const determinan = a * d - b * c;

    if (determinan === 0) {
        return {
            inversMatriks: "Matrix is not invertible, determinant is 0",
            adjoin,
            determinan
        };
    }

    const inverseMatrix = adjoin.map(row =>
        row.map(value => value / determinan)
    );

    return {
        inversMatriks: inverseMatrix,
        adjoin,
        determinan
    };
}

if (require.main === module) {
    const inputMatrix = [[2, 2], [3, 1]];
    const result = invers(inputMatrix);

    console.log("INVERS NYA ADALAH", result.inversMatriks);
    console.log("ADJOIN NYA ADALAH", result.adjoin);
    console.log("DETERMINAN NYA ADALAH", result.determinan);
}

module.exports = invers;
