const test = require("node:test");
const assert = require("node:assert/strict");
const invers = require("./invers");

test("calculates the inverse of a 2x2 matrix", () => {
    const result = invers([[2, 2], [3, 1]]);

    assert.equal(result.determinan, -4);
    assert.deepEqual(result.adjoin, [[1, -2], [-3, 2]]);
    assert.deepEqual(result.inversMatriks, [[-0.25, 0.5], [0.75, -0.5]]);
});

test("returns a non-invertible result when the determinant is zero", () => {
    const result = invers([[1, 2], [2, 4]]);

    assert.equal(result.determinan, 0);
    assert.equal(
        result.inversMatriks,
        "Matrix is not invertible, determinant is 0"
    );
});

test("rejects malformed matrices and non-finite values", () => {
    assert.throws(() => invers([[1, 2, 3], [4, 5, 6]]), TypeError);
    assert.throws(() => invers([[1, Infinity], [3, 4]]), TypeError);
});
