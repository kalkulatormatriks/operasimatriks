"use strict";


/* =====================================================
   STATE
===================================================== */

let currentOperation = null;


/* =====================================================
   ELEMENT
===================================================== */

const rowsA = document.getElementById("rowsA");
const colsA = document.getElementById("colsA");

const rowsB = document.getElementById("rowsB");
const colsB = document.getElementById("colsB");

const matrixA = document.getElementById("matrixA");
const matrixB = document.getElementById("matrixB");

const matrixBoxB =
    document.getElementById("matrixBoxB");

const matrixSettingB =
    document.getElementById("matrixSettingB");

const sizeA =
    document.getElementById("sizeA");

const sizeB =
    document.getElementById("sizeB");

const calculateArea =
    document.getElementById("calculateArea");

const calculateButton =
    document.getElementById("calculateButton");

const clearButton =
    document.getElementById("clearButton");

const resultSection =
    document.getElementById("resultSection");

const resultDescription =
    document.getElementById("resultDescription");

const resultContent =
    document.getElementById("resultContent");

const stepsSection =
    document.getElementById("stepsSection");

const stepsContent =
    document.getElementById("stepsContent");

const errorBox =
    document.getElementById("errorBox");

const themeButton =
    document.getElementById("themeButton");

const selectedOperation =
    document.getElementById("selectedOperation");

const operationDescription =
    document.getElementById("operationDescription");

const operationButtons =
    document.querySelectorAll(".operation");


/* =====================================================
   OPERATION INFO
===================================================== */

const operationInfo = {

    add: {
        name: "Penjumlahan Matriks",
        description:
            "Menjumlahkan setiap elemen Matriks A dan B pada posisi yang sama."
    },

    subtract: {
        name: "Pengurangan Matriks",
        description:
            "Mengurangkan setiap elemen Matriks A dengan Matriks B pada posisi yang sama."
    },

    multiply: {
        name: "Perkalian Matriks",
        description:
            "Mengalikan baris Matriks A dengan kolom Matriks B."
    },

    transpose: {
        name: "Transpose Matriks",
        description:
            "Mengubah baris menjadi kolom dan kolom menjadi baris."
    },

    determinant: {
        name: "Determinan Matriks",
        description:
            "Menghitung det(A) menggunakan ekspansi kofaktor."
    },

    inverse: {
        name: "Invers Matriks",
        description:
            "Mencari A⁻¹ menggunakan operasi baris elementer pada [ A | I ]."
    },

    gauss: {
        name: "Eliminasi Gauss",
        description:
            "Mengubah matriks menjadi bentuk eselon baris."
    },

    "gauss-jordan": {
        name: "Gauss-Jordan",
        description:
            "Mengubah matriks menjadi bentuk eselon baris tereduksi (RREF)."
    },

    lu: {
        name: "Dekomposisi LU",
        description:
            "Memisahkan A menjadi matriks L dan U sehingga A = LU."
    },

    linear: {
        name: "Persamaan Linear",
        description:
            "Menyelesaikan sistem persamaan linear Ax = b."
    }

};


/* =====================================================
   DEFAULT DARK MODE
===================================================== */

document.body.classList.add("dark");

themeButton.innerHTML =
    "☀ <span>Terang</span>";


/* =====================================================
   THEME BUTTON
===================================================== */

themeButton.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark"
        );


        const isDark =
            document.body.classList.contains(
                "dark"
            );


        themeButton.innerHTML =
            isDark
                ? "☀ <span>Terang</span>"
                : "☾ <span>Gelap</span>";

    }
);


/* =====================================================
   OPERATION BUTTON
===================================================== */

operationButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                operationButtons.forEach(
                    function (item) {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                currentOperation =
                    button.dataset.operation;


                updateOperationInterface();

            }
        );

    }
);


/* =====================================================
   UPDATE OPERATION
===================================================== */

function updateOperationInterface() {

    if (!currentOperation) {

        selectedOperation.textContent =
            "Belum ada operasi dipilih";

        operationDescription.textContent =
            "Silakan pilih salah satu operasi di atas.";

        calculateArea.classList.add(
            "hidden"
        );

        matrixBoxB.classList.remove(
            "hidden"
        );

        matrixSettingB.classList.remove(
            "hidden"
        );

        return;
    }


    const info =
        operationInfo[
            currentOperation
        ];


    selectedOperation.textContent =
        info.name;


    operationDescription.textContent =
        info.description;


    calculateArea.classList.remove(
        "hidden"
    );


    const needsB =
        [
            "add",
            "subtract",
            "multiply"
        ].includes(
            currentOperation
        );


    if (needsB) {

        matrixBoxB.classList.remove(
            "hidden"
        );

        matrixSettingB.classList.remove(
            "hidden"
        );

    } else {

        matrixBoxB.classList.add(
            "hidden"
        );

        matrixSettingB.classList.add(
            "hidden"
        );

    }

}


/* =====================================================
   SNAPSHOT MATRIX
===================================================== */

function snapshotMatrix(
    container
) {

    const inputs =
        container.querySelectorAll(
            ".matrix-cell"
        );


    if (!inputs.length) {
        return [];
    }


    const matrix = [];


    inputs.forEach(
        function (input) {

            const r =
                Number(input.dataset.row);

            const c =
                Number(input.dataset.col);


            if (!matrix[r]) {
                matrix[r] = [];
            }


            matrix[r][c] =
                input.value;

        }
    );


    return matrix;

}


/* =====================================================
   CREATE MATRIX INPUT
===================================================== */

function createMatrixInputs(
    container,
    rows,
    cols,
    oldValues,
    prefix
) {

    container.innerHTML = "";

    container.style.gridTemplateColumns =
        `repeat(${cols}, 62px)`;


    for (
        let i = 0;
        i < rows;
        i++
    ) {

        for (
            let j = 0;
            j < cols;
            j++
        ) {

            const wrapper =
                document.createElement(
                    "div"
                );

            wrapper.className =
                "cell-wrap";


            const input =
                document.createElement(
                    "input"
                );


            /*
             * TEXT digunakan agar pecahan 1/2
             * dapat dimasukkan.
             */

            input.type = "text";

            input.inputMode = "decimal";

            input.autocomplete = "off";

            input.spellcheck = false;

            input.className =
                "matrix-cell";


            input.dataset.row = i;
            input.dataset.col = j;


            input.value =
                oldValues &&
                oldValues[i] &&
                oldValues[i][j] !== undefined
                    ? oldValues[i][j]
                    : "0";


            /* =================================
               KONTROL ATAS / BAWAH
            ================================= */

            const controls =
                document.createElement(
                    "div"
                );

            controls.className =
                "cell-controls";


            const upButton =
                document.createElement(
                    "button"
                );

            upButton.type = "button";

            upButton.textContent = "▲";


            const downButton =
                document.createElement(
                    "button"
                );

            downButton.type = "button";

            downButton.textContent = "▼";


            upButton.addEventListener(
                "mousedown",
                function (event) {

                    event.preventDefault();

                    changeCellValue(
                        input,
                        1
                    );

                }
            );


            downButton.addEventListener(
                "mousedown",
                function (event) {

                    event.preventDefault();

                    changeCellValue(
                        input,
                        -1
                    );

                }
            );


            controls.appendChild(
                upButton
            );

            controls.appendChild(
                downButton
            );


            wrapper.appendChild(
                input
            );

            wrapper.appendChild(
                controls
            );

            container.appendChild(
                wrapper
            );

        }

    }

}


/* =====================================================
   CHANGE CELL VALUE
===================================================== */

function changeCellValue(
    input,
    amount
) {

    const value =
        parseNumber(
            input.value
        );


    const base =
        value === null
            ? 0
            : value;


    input.value =
        formatInputNumber(
            base + amount
        );


    input.focus();

}


/* =====================================================
   FORMAT INPUT
===================================================== */

function formatInputNumber(
    value
) {

    if (
        Math.abs(value) < 1e-10
    ) {
        return "0";
    }


    if (
        Number.isInteger(value)
    ) {
        return String(value);
    }


    return String(
        Number(
            value.toFixed(10)
        )
    );

}


/* =====================================================
   CREATE ALL MATRICES
===================================================== */

function createMatrices() {

    const oldA =
        snapshotMatrix(
            matrixA
        );

    const oldB =
        snapshotMatrix(
            matrixB
        );


    const rA =
        Number(rowsA.value);

    const cA =
        Number(colsA.value);

    const rB =
        Number(rowsB.value);

    const cB =
        Number(colsB.value);


    sizeA.textContent =
        `${rA} × ${cA}`;

    sizeB.textContent =
        `${rB} × ${cB}`;


    createMatrixInputs(
        matrixA,
        rA,
        cA,
        oldA,
        "A"
    );


    createMatrixInputs(
        matrixB,
        rB,
        cB,
        oldB,
        "B"
    );

}


/* =====================================================
   DIMENSION CHANGE
===================================================== */

[
    rowsA,
    colsA,
    rowsB,
    colsB
].forEach(
    function (select) {

        select.addEventListener(
            "change",
            function () {

                createMatrices();

                clearResultOnly();

            }
        );

    }
);


/* =====================================================
   PARSE NUMBER
===================================================== */

function parseNumber(value) {

    if (
        value === null ||
        value === undefined
    ) {
        return null;
    }


    value =
        String(value)
            .trim()
            .replace(",", ".");


    if (value === "") {
        return 0;
    }


    if (
        value.includes("/")
    ) {

        const parts =
            value.split("/");


        if (
            parts.length !== 2
        ) {
            return null;
        }


        const numerator =
            Number(
                parts[0]
            );


        const denominator =
            Number(
                parts[1]
            );


        if (
            !Number.isFinite(
                numerator
            ) ||
            !Number.isFinite(
                denominator
            ) ||
            denominator === 0
        ) {
            return null;
        }


        return (
            numerator /
            denominator
        );

    }


    const number =
        Number(value);


    return Number.isFinite(
        number
    )
        ? number
        : null;

}


/* =====================================================
   GET MATRIX
===================================================== */

function getMatrix(
    container
) {

    const inputs =
        container.querySelectorAll(
            ".matrix-cell"
        );


    const matrix = [];


    inputs.forEach(
        function (input) {

            const row =
                Number(
                    input.dataset.row
                );

            const col =
                Number(
                    input.dataset.col
                );


            if (!matrix[row]) {
                matrix[row] = [];
            }


            const value =
                parseNumber(
                    input.value
                );


            if (value === null) {

                throw new Error(
                    `Nilai pada baris ${row + 1}, kolom ${col + 1} tidak valid.`
                );

            }


            matrix[row][col] =
                value;

        }
    );


    return matrix;

}


/* =====================================================
   GCD
===================================================== */

function gcd(a, b) {

    a = Math.abs(a);

    b = Math.abs(b);


    while (
        b > 1e-12
    ) {

        const temp = b;

        b = a % b;

        a = temp;

    }


    return a;

}


/* =====================================================
   FRACTION
===================================================== */

function fraction(value) {

    if (
        Math.abs(value) <
        1e-10
    ) {
        return "0";
    }


    if (
        Number.isInteger(value)
    ) {
        return String(value);
    }


    let sign =
        value < 0
            ? "-"
            : "";


    value =
        Math.abs(value);


    const maxDenominator =
        10000;


    let bestNumerator =
        Math.round(value);

    let bestDenominator =
        1;


    let bestError =
        Math.abs(
            value -
            bestNumerator
        );


    for (
        let d = 1;
        d <= maxDenominator;
        d++
    ) {

        const n =
            Math.round(
                value * d
            );


        const error =
            Math.abs(
                value -
                n / d
            );


        if (
            error < bestError
        ) {

            bestError =
                error;

            bestNumerator =
                n;

            bestDenominator =
                d;

        }


        if (
            error < 1e-10
        ) {
            break;
        }

    }


    const divisor =
        gcd(
            bestNumerator,
            bestDenominator
        );


    bestNumerator /=
        divisor;

    bestDenominator /=
        divisor;


    if (
        bestDenominator === 1
    ) {

        return (
            sign +
            bestNumerator
        );

    }


    return (
        sign +
        bestNumerator +
        "/" +
        bestDenominator
    );

}


/* =====================================================
   FRACTION HTML
===================================================== */

function fractionHTML(value) {

    const text =
        fraction(value);


    if (
        !text.includes("/")
    ) {
        return text;
    }


    const negative =
        text.startsWith("-");


    const clean =
        negative
            ? text.substring(1)
            : text;


    const parts =
        clean.split("/");


    return `
        ${negative ? "-" : ""}
        <span class="fraction">
            <span class="top">${parts[0]}</span>
            <span class="bottom">${parts[1]}</span>
        </span>
    `;

}


/* =====================================================
   MATRIX HTML
===================================================== */

function matrixHTML(matrix) {

    let html = `
        <div class="matrix-result-wrapper">
            <div class="matrix-result">
    `;


    matrix.forEach(
        function (row) {

            html += `
                <div class="result-row">
            `;


            row.forEach(
                function (value) {

                    html += `
                        <span>
                            ${fractionHTML(value)}
                        </span>
                    `;

                }
            );


            html += `
                </div>
            `;

        }
    );


    html += `
            </div>
        </div>
    `;


    return html;

}


/* =====================================================
   AUGMENTED MATRIX HTML
===================================================== */

function augmentedHTML(
    matrix,
    dividerIndex
) {

    let html = `
        <div class="matrix-result-wrapper">
            <div class="augmented-matrix">
    `;


    matrix.forEach(
        function (row) {

            html += `
                <div class="aug-row">
            `;


            row.forEach(
                function (value, index) {

                    if (
                        index === dividerIndex
                    ) {

                        html += `
                            <div class="aug-divider"></div>
                        `;

                    }


                    html += `
                        <div class="aug-cell">
                            ${fractionHTML(value)}
                        </div>
                    `;

                }
            );


            html += `
                </div>
            `;

        }
    );


    html += `
            </div>
        </div>
    `;


    return html;

}


/* =====================================================
   SIZE CHECK
===================================================== */

function sameSize(A, B) {

    return (
        A.length === B.length &&
        A[0].length === B[0].length
    );

}


function square(A) {

    return (
        A.length === A[0].length
    );

}


/* =====================================================
   ADDITION
===================================================== */

function addMatrix(A, B) {

    if (
        !sameSize(A, B)
    ) {

        throw new Error(
            "Penjumlahan membutuhkan ukuran A dan B yang sama."
        );

    }


    return A.map(
        function (row, i) {

            return row.map(
                function (value, j) {

                    return (
                        value +
                        B[i][j]
                    );

                }
            );

        }
    );

}


/* =====================================================
   SUBTRACTION
===================================================== */

function subtractMatrix(
    A,
    B
) {

    if (
        !sameSize(A, B)
    ) {

        throw new Error(
            "Pengurangan membutuhkan ukuran A dan B yang sama."
        );

    }


    return A.map(
        function (row, i) {

            return row.map(
                function (value, j) {

                    return (
                        value -
                        B[i][j]
                    );

                }
            );

        }
    );

}


/* =====================================================
   MULTIPLICATION
===================================================== */

function multiplyMatrix(
    A,
    B
) {

    if (
        A[0].length !== B.length
    ) {

        throw new Error(
            "Perkalian membutuhkan jumlah kolom A sama dengan jumlah baris B."
        );

    }


    const result = [];


    for (
        let i = 0;
        i < A.length;
        i++
    ) {

        const row = [];


        for (
            let j = 0;
            j < B[0].length;
            j++
        ) {

            let sum = 0;


            for (
                let k = 0;
                k < A[0].length;
                k++
            ) {

                sum +=
                    A[i][k] *
                    B[k][j];

            }


            row.push(sum);

        }


        result.push(row);

    }


    return result;

}


/* =====================================================
   TRANSPOSE
===================================================== */

function transpose(A) {

    const result = [];


    for (
        let j = 0;
        j < A[0].length;
        j++
    ) {

        const row = [];


        for (
            let i = 0;
            i < A.length;
            i++
        ) {

            row.push(
                A[i][j]
            );

        }


        result.push(row);

    }


    return result;

}


/* =====================================================
   DETERMINANT
===================================================== */

function determinantDetailed(A) {

    if (
        !square(A)
    ) {

        throw new Error(
            "Determinan hanya dapat dihitung untuk matriks persegi."
        );

    }


    const steps = [];


    function recursive(M) {

        const n =
            M.length;


        if (
            n === 1
        ) {

            return M[0][0];

        }


        if (
            n === 2
        ) {

            const value =
                M[0][0] *
                M[1][1]
                -
                M[0][1] *
                M[1][0];


            steps.push({

                description:
                    "Gunakan rumus determinan matriks 2 × 2.",

                matrix:
                    M.map(
                        row => [...row]
                    ),

                explanation:
                    `det(A) = (${fraction(M[0][0])} × ${fraction(M[1][1])}) − (${fraction(M[0][1])} × ${fraction(M[1][0])}) = ${fraction(value)}`

            });


            return value;

        }


        let det = 0;


        for (
            let j = 0;
            j < n;
            j++
        ) {

            const sign =
                j % 2 === 0
                    ? 1
                    : -1;


            const minor = [];


            for (
                let i = 1;
                i < n;
                i++
            ) {

                const row = [];


                for (
                    let k = 0;
                    k < n;
                    k++
                ) {

                    if (
                        k !== j
                    ) {

                        row.push(
                            M[i][k]
                        );

                    }

                }


                minor.push(row);

            }


            const minorDet =
                recursive(
                    minor
                );


            const contribution =
                sign *
                M[0][j] *
                minorDet;


            det +=
                contribution;


            steps.push({

                description:
                    `Ekspansi kofaktor pada elemen baris pertama kolom ${j + 1}.`,

                matrix:
                    minor.map(
                        row => [...row]
                    ),

                explanation:
                    `a₁${j + 1} = ${fraction(M[0][j])}, kofaktor = ${sign === 1 ? "+" : "−"}(${fraction(minorDet)}), kontribusi = ${fraction(contribution)}.`

            });

        }


        steps.push({

            description:
                "Jumlahkan seluruh kontribusi kofaktor.",

            matrix:
                M.map(
                    row => [...row]
                ),

            explanation:
                `det(A) = ${fraction(det)}`

        });


        return det;

    }


    const value =
        recursive(A);


    return {
        value,
        steps
    };

}


/* =====================================================
   INVERSE
===================================================== */

function inverseDetailed(A) {

    if (
        !square(A)
    ) {

        throw new Error(
            "Invers membutuhkan matriks persegi."
        );

    }


    const n =
        A.length;


    const M =
        A.map(
            function (row, i) {

                return [
                    ...row,
                    ...Array.from(
                        {
                            length: n
                        },
                        function (_, j) {

                            return (
                                i === j
                                    ? 1
                                    : 0
                            );

                        }
                    )
                ];

            }
        );


    const steps = [];


    steps.push({

        description:
            "Gabungkan Matriks A dengan identitas I sehingga terbentuk [ A | I ].",

        matrix:
            M.map(
                row => [...row]
            ),

        divider: n,

        explanation:
            "Bagian kiri adalah A dan bagian kanan adalah matriks identitas I."

    });


    for (
        let col = 0;
        col < n;
        col++
    ) {

        let pivot = col;


        for (
            let row = col + 1;
            row < n;
            row++
        ) {

            if (
                Math.abs(
                    M[row][col]
                ) >
                Math.abs(
                    M[pivot][col]
                )
            ) {

                pivot = row;

            }

        }


        if (
            Math.abs(
                M[pivot][col]
            ) < 1e-10
        ) {

            throw new Error(
                "Matriks tidak memiliki invers karena determinannya bernilai 0."
            );

        }


        if (
            pivot !== col
        ) {

            [
                M[pivot],
                M[col]
            ] =
            [
                M[col],
                M[pivot]
            ];


            steps.push({

                description:
                    `Tukar baris R${col + 1} ↔ R${pivot + 1}.`,

                matrix:
                    M.map(
                        row => [...row]
                    ),

                divider: n

            });

        }


        const pivotValue =
            M[col][col];


        if (
            Math.abs(
                pivotValue - 1
            ) > 1e-10
        ) {

            for (
                let j = 0;
                j < 2 * n;
                j++
            ) {

                M[col][j] /=
                    pivotValue;

            }


            steps.push({

                description:
                    `Normalkan pivot: R${col + 1} ← R${col + 1} ÷ (${fraction(pivotValue)}).`,

                matrix:
                    M.map(
                        row => [...row]
                    ),

                divider: n

            });

        }


        for (
            let row = 0;
            row < n;
            row++
        ) {

            if (
                row === col
            ) {
                continue;
            }


            const factor =
                M[row][col];


            if (
                Math.abs(factor) < 1e-10
            ) {
                continue;
            }


            for (
                let j = 0;
                j < 2 * n;
                j++
            ) {

                M[row][j] -=
                    factor *
                    M[col][j];

            }


            steps.push({

                description:
                    `Hilangkan elemen pada R${row + 1}: R${row + 1} ← R${row + 1} − (${fraction(factor)})R${col + 1}.`,

                matrix:
                    M.map(
                        row => [...row]
                    ),

                divider: n

            });

        }

    }


    const inverse =
        M.map(
            row =>
                row.slice(n)
        );


    steps.push({

        description:
            "Bagian kiri telah menjadi I, sehingga bagian kanan merupakan A⁻¹.",

        matrix:
            M.map(
                row => [...row]
            ),

        divider: n,

        explanation:
            "[ I | A⁻¹ ] telah diperoleh."

    });


    return {
        inverse,
        steps
    };

}


/* =====================================================
   GAUSS
===================================================== */

function gaussDetailed(A) {

    const M =
        A.map(
            row => [...row]
        );


    const steps = [];


    const rows =
        M.length;

    const cols =
        M[0].length;


    let pivotRow = 0;


    steps.push({

        description:
            "Mulai dari matriks awal untuk proses Eliminasi Gauss.",

        matrix:
            M.map(
                row => [...row]
            )

    });


    for (
        let col = 0;
        col < cols &&
        pivotRow < rows;
        col++
    ) {

        let pivot =
            pivotRow;


        for (
            let i = pivotRow + 1;
            i < rows;
            i++
        ) {

            if (
                Math.abs(
                    M[i][col]
                ) >
                Math.abs(
                    M[pivot][col]
                )
            ) {

                pivot = i;

            }

        }


        if (
            Math.abs(
                M[pivot][col]
            ) < 1e-10
        ) {

            continue;

        }


        if (
            pivot !== pivotRow
        ) {

            [
                M[pivot],
                M[pivotRow]
            ] =
            [
                M[pivotRow],
                M[pivot]
            ];


            steps.push({

                description:
                    `Tukar R${pivotRow + 1} ↔ R${pivot + 1}.`,

                matrix:
                    M.map(
                        row => [...row]
                    )

            });

        }


        for (
            let i = pivotRow + 1;
            i < rows;
            i++
        ) {

            const factor =
                M[i][col] /
                M[pivotRow][col];


            if (
                Math.abs(factor) <
                1e-10
            ) {
                continue;
            }


            for (
                let j = col;
                j < cols;
                j++
            ) {

                M[i][j] -=
                    factor *
                    M[pivotRow][j];

            }


            steps.push({

                description:
                    `Eliminasi R${i + 1}: R${i + 1} ← R${i + 1} − (${fraction(factor)})R${pivotRow + 1}.`,

                matrix:
                    M.map(
                        row => [...row]
                    ),

                explanation:
                    `Elemen di bawah pivot kolom ${col + 1} dibuat menjadi 0.`

            });

        }


        pivotRow++;

    }


    return {
        matrix: M,
        steps
    };

}


/* =====================================================
   GAUSS-JORDAN
===================================================== */

function gaussJordanDetailed(A) {

    const M =
        A.map(
            row => [...row]
        );


    const steps = [];


    const rows =
        M.length;

    const cols =
        M[0].length;


    let pivotRow = 0;


    steps.push({

        description:
            "Mulai dari matriks awal. Tujuan Gauss-Jordan adalah mendapatkan bentuk RREF.",

        matrix:
            M.map(
                row => [...row]
            )

    });


    for (
        let col = 0;
        col < cols &&
        pivotRow < rows;
        col++
    ) {

        let pivot =
            pivotRow;


        for (
            let i = pivotRow + 1;
            i < rows;
            i++
        ) {

            if (
                Math.abs(
                    M[i][col]
                ) >
                Math.abs(
                    M[pivot][col]
                )
            ) {

                pivot = i;

            }

        }


        if (
            Math.abs(
                M[pivot][col]
            ) < 1e-10
        ) {

            continue;

        }


        if (
            pivot !== pivotRow
        ) {

            [
                M[pivot],
                M[pivotRow]
            ] =
            [
                M[pivotRow],
                M[pivot]
            ];


            steps.push({

                description:
                    `Tukar R${pivotRow + 1} ↔ R${pivot + 1}.`,

                matrix:
                    M.map(
                        row => [...row]
                    )

            });

        }


        const pivotValue =
            M[pivotRow][col];


        if (
            Math.abs(
                pivotValue - 1
            ) > 1e-10
        ) {

            for (
                let j = 0;
                j < cols;
                j++
            ) {

                M[pivotRow][j] /=
                    pivotValue;

            }


            steps.push({

                description:
                    `Normalkan pivot: R${pivotRow + 1} ← R${pivotRow + 1} ÷ (${fraction(pivotValue)}).`,

                matrix:
                    M.map(
                        row => [...row]
                    )

            });

        }


        for (
            let i = 0;
            i < rows;
            i++
        ) {

            if (
                i === pivotRow
            ) {
                continue;
            }


            const factor =
                M[i][col];


            if (
                Math.abs(factor) <
                1e-10
            ) {
                continue;
            }


            for (
                let j = 0;
                j < cols;
                j++
            ) {

                M[i][j] -=
                    factor *
                    M[pivotRow][j];

            }


            steps.push({

                description:
                    `Hilangkan elemen R${i + 1}: R${i + 1} ← R${i + 1} − (${fraction(factor)})R${pivotRow + 1}.`,

                matrix:
                    M.map(
                        row => [...row]
                    )

            });

        }


        pivotRow++;

    }


    return {
        matrix: M,
        steps
    };

}


/* =====================================================
   LU
===================================================== */

function luDetailed(A) {

    if (
        !square(A)
    ) {

        throw new Error(
            "Dekomposisi LU membutuhkan matriks persegi."
        );

    }


    const n =
        A.length;


    const L =
        Array.from(
            {
                length: n
            },
            function (_, i) {

                return Array.from(
                    {
                        length: n
                    },
                    function (_, j) {

                        return (
                            i === j
                                ? 1
                                : 0
                        );

                    }
                );

            }
        );


    const U =
        A.map(
            row => [...row]
        );


    const steps = [];


    for (
        let k = 0;
        k < n - 1;
        k++
    ) {

        if (
            Math.abs(
                U[k][k]
            ) < 1e-10
        ) {

            throw new Error(
                "LU tidak dapat dilakukan karena pivot utama bernilai 0."
            );

        }


        for (
            let i = k + 1;
            i < n;
            i++
        ) {

            const factor =
                U[i][k] /
                U[k][k];


            L[i][k] =
                factor;


            for (
                let j = k;
                j < n;
                j++
            ) {

                U[i][j] -=
                    factor *
                    U[k][j];

            }


            steps.push({

                description:
                    `Hitung faktor m = U${i + 1},${k + 1} / U${k + 1},${k + 1} = ${fraction(factor)}.`,

                matrix:
                    U.map(
                        row => [...row]
                    ),

                explanation:
                    `Simpan ${fraction(factor)} pada L${i + 1},${k + 1}, kemudian R${i + 1} ← R${i + 1} − (${fraction(factor)})R${k + 1}.`

            });

        }

    }


    return {
        L,
        U,
        steps
    };

}


/* =====================================================
   SPL
===================================================== */

function solveLinear(A) {

    if (
        A[0].length !==
        A.length + 1
    ) {

        throw new Error(
            "Untuk SPL, gunakan matriks augmented n × (n + 1). Contoh 3 persamaan = 3 × 4."
        );

    }


    const result =
        gaussJordanDetailed(A);


    const M =
        result.matrix;


    const n =
        M.length;


    for (
        let i = 0;
        i < n;
        i++
    ) {

        const allZero =
            M[i]
                .slice(0, n)
                .every(
                    value =>
                        Math.abs(value) <
                        1e-10
                );


        if (
            allZero &&
            Math.abs(M[i][n]) >
                1e-10
        ) {

            throw new Error(
                "Sistem persamaan tidak mempunyai solusi."
            );

        }

    }


    const solution =
        Array(n).fill(0);


    for (
        let i = 0;
        i < n;
        i++
    ) {

        let pivotCol = -1;


        for (
            let j = 0;
            j < n;
            j++
        ) {

            if (
                Math.abs(
                    M[i][j]
                ) > 1e-10
            ) {

                pivotCol = j;

                break;

            }

        }


        if (
            pivotCol !== -1
        ) {

            solution[pivotCol] =
                M[i][n];

        }

    }


    return {
        matrix: M,
        solution,
        steps: result.steps
    };

}


/* =====================================================
   BASIC STEPS
===================================================== */

function basicSteps(
    A,
    B,
    result,
    operator
) {

    const steps = [];


    for (
        let i = 0;
        i < result.length;
        i++
    ) {

        for (
            let j = 0;
            j < result[0].length;
            j++
        ) {

            steps.push({

                description:
                    `C${i + 1}${j + 1} = A${i + 1}${j + 1} ${operator} B${i + 1}${j + 1}.`,

                matrix:
                    result,

                explanation:
                    `${fraction(A[i][j])} ${operator} ${fraction(B[i][j])} = ${fraction(result[i][j])}.`

            });

        }

    }


    return steps;

}


/* =====================================================
   MULTIPLICATION STEPS
===================================================== */

function multiplicationSteps(
    A,
    B,
    result
) {

    const steps = [];


    for (
        let i = 0;
        i < result.length;
        i++
    ) {

        for (
            let j = 0;
            j < result[0].length;
            j++
        ) {

            const terms = [];


            for (
                let k = 0;
                k < A[0].length;
                k++
            ) {

                terms.push(
                    `(${fraction(A[i][k])} × ${fraction(B[k][j])})`
                );

            }


            steps.push({

                description:
                    `Hitung elemen C${i + 1}${j + 1} dari baris ${i + 1} A dan kolom ${j + 1} B.`,

                matrix:
                    result,

                explanation:
                    `C${i + 1}${j + 1} = ${terms.join(" + ")} = ${fraction(result[i][j])}.`

            });

        }

    }


    return steps;

}


/* =====================================================
   RENDER STEP
===================================================== */

function renderSteps(
    steps
) {

    if (
        !steps.length
    ) {

        return `
            <div class="step">

                <div class="step-header">
                    Proses
                </div>

                <div class="step-body">
                    Tidak ada langkah tambahan.
                </div>

            </div>
        `;

    }


    return steps
        .map(
            function (step, index) {

                const matrixView =
                    step.divider !== undefined
                        ? augmentedHTML(
                            step.matrix,
                            step.divider
                        )
                        : matrixHTML(
                            step.matrix
                        );


                return `
                    <div class="step">

                        <div class="step-header">
                            Langkah ${index + 1}
                        </div>

                        <div class="step-body">

                            <p class="step-description">
                                ${step.description}
                            </p>

                            ${matrixView}

                            ${
                                step.explanation
                                    ? `
                                        <div class="step-explanation">
                                            ${step.explanation}
                                        </div>
                                    `
                                    : ""
                            }

                        </div>

                    </div>
                `;

            }
        )
        .join("");

}


/* =====================================================
   CALCULATE BUTTON
===================================================== */

calculateButton.addEventListener(
    "click",
    function () {

        if (
            !currentOperation
        ) {

            showError(
                "Pilih operasi terlebih dahulu."
            );

            return;

        }


        try {

            hideError();


            const A =
                getMatrix(
                    matrixA
                );


            let B = null;


            if (
                [
                    "add",
                    "subtract",
                    "multiply"
                ].includes(
                    currentOperation
                )
            ) {

                B =
                    getMatrix(
                        matrixB
                    );

            }


            calculateOperation(
                A,
                B
            );

        } catch (error) {

            showError(
                error.message
            );

        }

    }
);


/* =====================================================
   CALCULATE OPERATION
===================================================== */

function calculateOperation(
    A,
    B
) {

    let result;
    let steps = [];


    switch (
        currentOperation
    ) {


        /* ==========================
           ADD
        =========================== */

        case "add":

            result =
                addMatrix(
                    A,
                    B
                );


            resultDescription.textContent =
                "Hasil A + B";


            resultContent.innerHTML = `

                <div class="result-title">
                    A + B
                </div>

                ${matrixHTML(result)}

            `;


            steps =
                basicSteps(
                    A,
                    B,
                    result,
                    "+"
                );

            break;


        /* ==========================
           SUBTRACT
        =========================== */

        case "subtract":

            result =
                subtractMatrix(
                    A,
                    B
                );


            resultDescription.textContent =
                "Hasil A − B";


            resultContent.innerHTML = `

                <div class="result-title">
                    A − B
                </div>

                ${matrixHTML(result)}

            `;


            steps =
                basicSteps(
                    A,
                    B,
                    result,
                    "−"
                );

            break;


        /* ==========================
           MULTIPLY
        =========================== */

        case "multiply":

            result =
                multiplyMatrix(
                    A,
                    B
                );


            resultDescription.textContent =
                "Hasil A × B";


            resultContent.innerHTML = `

                <div class="result-title">
                    A × B
                </div>

                ${matrixHTML(result)}

            `;


            steps =
                multiplicationSteps(
                    A,
                    B,
                    result
                );

            break;


        /* ==========================
           TRANSPOSE
        =========================== */

        case "transpose":

            result =
                transpose(A);


            resultDescription.textContent =
                "Transpose Matriks A";


            resultContent.innerHTML = `

                <div class="result-title">
                    Aᵀ
                </div>

                ${matrixHTML(result)}

            `;


            steps = [

                {
                    description:
                        "Tukar posisi baris dan kolom Matriks A.",

                    matrix:
                        A,

                    explanation:
                        "Elemen Aᵢⱼ menjadi Aᵀⱼᵢ."
                },

                {
                    description:
                        "Setelah seluruh baris dan kolom ditukar, diperoleh Aᵀ.",

                    matrix:
                        result
                }

            ];

            break;


        /* ==========================
           DETERMINANT
        =========================== */

        case "determinant":

            if (
                !square(A)
            ) {

                throw new Error(
                    "Determinan membutuhkan matriks persegi."
                );

            }


            const determinant =
                determinantDetailed(
                    A
                );


            resultDescription.textContent =
                "Nilai determinan Matriks A";


            resultContent.innerHTML = `

                <div class="result-title">
                    det(A) =
                    ${fractionHTML(
                        determinant.value
                    )}
                </div>

                ${matrixHTML(A)}

            `;


            steps =
                determinant.steps;

            break;


        /* ==========================
           INVERSE
        =========================== */

        case "inverse":

            const inverse =
                inverseDetailed(
                    A
                );


            resultDescription.textContent =
                "Invers Matriks A";


            resultContent.innerHTML = `

                <div class="result-title">
                    A⁻¹
                </div>

                ${matrixHTML(
                    inverse.inverse
                )}

            `;


            steps =
                inverse.steps;

            break;


        /* ==========================
           GAUSS
        =========================== */

        case "gauss":

            const gauss =
                gaussDetailed(
                    A
                );


            resultDescription.textContent =
                "Bentuk Eselon Baris";


            resultContent.innerHTML = `

                <div class="result-title">
                    Hasil Eliminasi Gauss
                </div>

                ${matrixHTML(
                    gauss.matrix
                )}

            `;


            steps =
                gauss.steps;

            break;


        /* ==========================
           GAUSS-JORDAN
        =========================== */

        case "gauss-jordan":

            const gaussJordan =
                gaussJordanDetailed(
                    A
                );


            resultDescription.textContent =
                "Reduced Row Echelon Form";


            resultContent.innerHTML = `

                <div class="result-title">
                    Hasil Gauss-Jordan
                </div>

                ${matrixHTML(
                    gaussJordan.matrix
                )}

            `;


            steps =
                gaussJordan.steps;

            break;


        /* ==========================
           LU
        =========================== */

        case "lu":

            const lu =
                luDetailed(
                    A
                );


            resultDescription.textContent =
                "Dekomposisi A = LU";


            resultContent.innerHTML = `

                <div class="result-title">
                    Matriks L
                </div>

                ${matrixHTML(lu.L)}

                <div class="result-title">
                    Matriks U
                </div>

                ${matrixHTML(lu.U)}

            `;


            steps =
                lu.steps;

            break;


        /* ==========================
           SPL
        =========================== */

        case "linear":

            const linear =
                solveLinear(
                    A
                );


            resultDescription.textContent =
                "Solusi sistem persamaan linear";


            let solutionHTML = `

                <div class="result-title">
                    Solusi
                </div>

                <div class="linear-equation">
            `;


            linear.solution.forEach(
                function (value, index) {

                    solutionHTML += `
                        x<sub>${index + 1}</sub>
                        =
                        ${fractionHTML(value)}
                        &nbsp;&nbsp;
                    `;

                }
            );


            solutionHTML += `
                </div>
            `;


            resultContent.innerHTML =
                solutionHTML;


            steps =
                linear.steps;

            break;

    }


    stepsContent.innerHTML =
        renderSteps(
            steps
        );


    resultSection.classList.remove(
        "hidden"
    );

    stepsSection.classList.remove(
        "hidden"
    );


    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================================
   CLEAR RESULT
===================================================== */

function clearResultOnly() {

    resultSection.classList.add(
        "hidden"
    );

    stepsSection.classList.add(
        "hidden"
    );


    resultContent.innerHTML = "";

    stepsContent.innerHTML = "";

}


/* =====================================================
   CLEAR INPUT
===================================================== */

clearButton.addEventListener(
    "click",
    function () {

        document
            .querySelectorAll(
                ".matrix-cell"
            )
            .forEach(
                function (input) {

                    input.value = "0";

                }
            );


        clearResultOnly();

        hideError();

    }
);


/* =====================================================
   ERROR
===================================================== */

function showError(
    message
) {

    errorBox.textContent =
        "⚠ " + message;


    errorBox.classList.add(
        "show"
    );


    errorBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


function hideError() {

    errorBox.classList.remove(
        "show"
    );

    errorBox.textContent = "";

}


/* =====================================================
   INITIALIZE
===================================================== */

createMatrices();

updateOperationInterface();
/* =========================================================
   FINAL FIX RREF 1 x 1 SAMPAI 1000 x 1000
   TEMPEL DI PALING BAWAH script.js
========================================================= */

(function () {

    "use strict";


    /* =====================================================
       KONFIGURASI
    ===================================================== */

    const RREF_MAX_SIZE = 1000;

    const NORMAL_MAX_SIZE = 5;

    const LARGE_MATRIX_LIMIT = 100;


    /* =====================================================
       ELEMENT
    ===================================================== */

    const rowsAElement =
        document.getElementById("rowsA");

    const colsAElement =
        document.getElementById("colsA");

    const rowsBElement =
        document.getElementById("rowsB");

    const colsBElement =
        document.getElementById("colsB");

    const matrixAElement =
        document.getElementById("matrixA");

    const matrixBElement =
        document.getElementById("matrixB");


    /* =====================================================
       BUAT OPTION 1 - 1000
    ===================================================== */

    function addSizeOptions(select) {

        if (!select) return;


        const currentValue =
            Number(select.value) || 3;


        /*
         * Tambahkan option 1 sampai 1000
         */

        const existing =
            new Set(
                Array.from(
                    select.options
                ).map(function (option) {

                    return Number(
                        option.value
                    );

                })
            );


        for (
            let i = 1;
            i <= RREF_MAX_SIZE;
            i++
        ) {

            if (
                !existing.has(i)
            ) {

                const option =
                    document.createElement(
                        "option"
                    );

                option.value =
                    String(i);

                option.textContent =
                    String(i);

                select.appendChild(
                    option
                );

            }

        }


        /*
         * Kembalikan nilai sebelumnya
         */

        select.value =
            String(currentValue);

    }


    /* =====================================================
       KEMBALIKAN OPTION KE 1 - 5
    ===================================================== */

    function restoreNormalOptions(select) {

        if (!select) return;


        const currentValue =
            Number(select.value) || 3;


        Array.from(
            select.options
        ).forEach(function (option) {

            if (
                Number(option.value) >
                NORMAL_MAX_SIZE
            ) {

                option.remove();

            }

        });


        /*
         * Jika sebelumnya 1000
         * lalu pindah operasi,
         * kembalikan ke 5.
         */

        if (
            currentValue >
            NORMAL_MAX_SIZE
        ) {

            select.value =
                "5";

        }

        else {

            select.value =
                String(currentValue);

        }

    }


    /* =====================================================
       UPDATE UKURAN BERDASARKAN OPERASI
    ===================================================== */

    function updateRREFSizeOptions() {

        const isRREF =
            typeof currentOperation !==
            "undefined" &&
            currentOperation ===
                "gauss-jordan";


        const selects = [

            rowsAElement,
            colsAElement,
            rowsBElement,
            colsBElement

        ];


        selects.forEach(function (select) {

            if (!select) return;


            if (isRREF) {

                addSizeOptions(
                    select
                );

            }

            else {

                restoreNormalOptions(
                    select
                );

            }

        });

    }


    /* =====================================================
       SNAPSHOT MATRIX
    ===================================================== */

    function rrefSnapshotMatrix(
        container
    ) {

        if (!container) {

            return [];

        }


        /*
         * MATRIX BESAR
         */

        if (
            container._largeRREF
        ) {

            return {

                __largeRREF: true,

                rows:
                    container._largeRREF.rows,

                cols:
                    container._largeRREF.cols,

                data:
                    new Float64Array(
                        container._largeRREF.data
                    )

            };

        }


        /*
         * MATRIX NORMAL
         */

        const inputs =
            container.querySelectorAll(
                ".matrix-cell"
            );


        if (!inputs.length) {

            return [];

        }


        const matrix = [];


        inputs.forEach(function (input) {

            const r =
                Number(
                    input.dataset.row
                );

            const c =
                Number(
                    input.dataset.col
                );


            if (!matrix[r]) {

                matrix[r] = [];

            }


            matrix[r][c] =
                input.value;

        });


        return matrix;

    }


    /* =====================================================
       CREATE MATRIX INPUTS
    ===================================================== */

    function rrefCreateMatrixInputs(
        container,
        rows,
        cols,
        oldValues,
        prefix
    ) {

        if (!container) {

            return;

        }


        /*
         * Hapus tampilan lama
         */

        container.innerHTML =
            "";


        container._largeRREF =
            null;


        /*
         * =================================================
         * MATRIX BESAR KHUSUS RREF
         * =================================================
         */

        if (
            currentOperation ===
                "gauss-jordan" &&
            rows * cols >
                LARGE_MATRIX_LIMIT
        ) {

            createLargeRREFMatrix(
                container,
                rows,
                cols,
                oldValues
            );

            return;

        }


        /*
         * =================================================
         * MATRIX NORMAL
         * =================================================
         */

        container.style.display =
            "grid";


        container.style.gridTemplateColumns =
            `repeat(${cols}, 62px)`;


        container.style.width =
            "";


        container.style.height =
            "";


        container.style.overflow =
            "";


        /*
         * =================================================
         * BUAT CELL
         * =================================================
         */

        for (
            let r = 0;
            r < rows;
            r++
        ) {

            for (
                let c = 0;
                c < cols;
                c++
            ) {

                const wrapper =
                    document.createElement(
                        "div"
                    );

                wrapper.className =
                    "cell-wrap";


                const input =
                    document.createElement(
                        "input"
                    );


                input.type =
                    "text";


                input.inputMode =
                    "decimal";


                input.autocomplete =
                    "off";


                input.spellcheck =
                    false;


                input.className =
                    "matrix-cell";


                input.dataset.row =
                    r;


                input.dataset.col =
                    c;


                /*
                 * Nilai lama
                 */

                if (
                    oldValues &&
                    !oldValues.__largeRREF &&
                    oldValues[r] &&
                    oldValues[r][c] !==
                        undefined
                ) {

                    input.value =
                        oldValues[r][c];

                }

                else {

                    input.value =
                        "0";

                }


                /*
                 * CONTROL
                 */

                const controls =
                    document.createElement(
                        "div"
                    );

                controls.className =
                    "cell-controls";


                const up =
                    document.createElement(
                        "button"
                    );

                up.type =
                    "button";

                up.textContent =
                    "▲";


                const down =
                    document.createElement(
                        "button"
                    );

                down.type =
                    "button";

                down.textContent =
                    "▼";


                up.addEventListener(
                    "mousedown",
                    function (event) {

                        event.preventDefault();


                        if (
                            typeof changeCellValue ===
                            "function"
                        ) {

                            changeCellValue(
                                input,
                                1
                            );

                        }

                    }
                );


                down.addEventListener(
                    "mousedown",
                    function (event) {

                        event.preventDefault();


                        if (
                            typeof changeCellValue ===
                            "function"
                        ) {

                            changeCellValue(
                                input,
                                -1
                            );

                        }

                    }
                );


                controls.appendChild(
                    up
                );

                controls.appendChild(
                    down
                );


                wrapper.appendChild(
                    input
                );

                wrapper.appendChild(
                    controls
                );


                container.appendChild(
                    wrapper
                );

            }

        }

    }


    /* =====================================================
       MATRIX BESAR RREF
    ===================================================== */

    function createLargeRREFMatrix(
        container,
        rows,
        cols,
        oldValues
    ) {

        /*
         * Jangan gunakan grid normal.
         */

        container.style.display =
            "block";


        container.style.gridTemplateColumns =
            "";


        container.style.width =
            "100%";


        container.style.overflow =
            "visible";


        const CELL_WIDTH = 70;

        const CELL_HEIGHT = 46;


        /*
         * Data matriks
         */

        const data =
            new Float64Array(
                rows * cols
            );


        /*
         * =================================================
         * COPY DATA LAMA
         * =================================================
         */

        if (
            oldValues &&
            oldValues.__largeRREF
        ) {

            const oldRows =
                oldValues.rows;

            const oldCols =
                oldValues.cols;


            const copyRows =
                Math.min(
                    rows,
                    oldRows
                );


            const copyCols =
                Math.min(
                    cols,
                    oldCols
                );


            for (
                let r = 0;
                r < copyRows;
                r++
            ) {

                for (
                    let c = 0;
                    c < copyCols;
                    c++
                ) {

                    data[
                        r * cols + c
                    ] =
                        oldValues.data[
                            r * oldCols + c
                        ];

                }

            }

        }


        /*
         * =================================================
         * COPY DARI MATRIX NORMAL
         * =================================================
         */

        else if (
            Array.isArray(
                oldValues
            )
        ) {

            for (
                let r = 0;
                r <
                Math.min(
                    rows,
                    oldValues.length
                );
                r++
            ) {

                if (
                    !oldValues[r]
                ) {

                    continue;

                }


                for (
                    let c = 0;
                    c <
                    Math.min(
                        cols,
                        oldValues[r].length
                    );
                    c++
                ) {

                    const value =
                        parseNumber(
                            oldValues[r][c]
                        );


                    if (
                        value !== null
                    ) {

                        data[
                            r * cols + c
                        ] =
                            value;

                    }

                }

            }

        }


        /*
         * Simpan data internal
         */

        container._largeRREF = {

            rows:
                rows,

            cols:
                cols,

            data:
                data

        };


        /*
         * =================================================
         * VIEWPORT
         * =================================================
         */

        const viewport =
            document.createElement(
                "div"
            );

        viewport.className =
            "rref-large-viewport";


        const content =
            document.createElement(
                "div"
            );

        content.className =
            "rref-large-content";


        content.style.width =
            `${cols * CELL_WIDTH}px`;


        content.style.height =
            `${rows * CELL_HEIGHT}px`;


        viewport.appendChild(
            content
        );


        container.appendChild(
            viewport
        );


        let renderPending =
            false;


        /* =================================================
           RENDER CELL YANG TERLIHAT
        ================================================= */

        function renderVisible() {

            renderPending =
                false;


            const scrollTop =
                viewport.scrollTop;


            const scrollLeft =
                viewport.scrollLeft;


            const width =
                viewport.clientWidth;


            const height =
                viewport.clientHeight;


            const firstRow =
                Math.max(
                    0,

                    Math.floor(
                        scrollTop /
                        CELL_HEIGHT
                    ) - 2
                );


            const firstCol =
                Math.max(
                    0,

                    Math.floor(
                        scrollLeft /
                        CELL_WIDTH
                    ) - 2
                );


            const rowCount =
                Math.ceil(
                    height /
                    CELL_HEIGHT
                ) + 4;


            const colCount =
                Math.ceil(
                    width /
                    CELL_WIDTH
                ) + 4;


            const lastRow =
                Math.min(
                    rows,

                    firstRow +
                    rowCount
                );


            const lastCol =
                Math.min(
                    cols,

                    firstCol +
                    colCount
                );


            content.innerHTML =
                "";


            /*
             * Hanya cell yang terlihat
             * yang dibuat.
             */

            for (
                let r = firstRow;
                r < lastRow;
                r++
            ) {

                for (
                    let c = firstCol;
                    c < lastCol;
                    c++
                ) {

                    const cell =
                        document.createElement(
                            "div"
                        );

                    cell.className =
                        "rref-large-cell";


                    cell.style.left =
                        `${c * CELL_WIDTH}px`;


                    cell.style.top =
                        `${r * CELL_HEIGHT}px`;


                    const input =
                        document.createElement(
                            "input"
                        );


                    input.type =
                        "text";


                    input.inputMode =
                        "decimal";


                    input.autocomplete =
                        "off";


                    input.spellcheck =
                        false;


                    input.className =
                        "matrix-cell";


                    input.dataset.row =
                        r;


                    input.dataset.col =
                        c;


                    const index =
                        r * cols + c;


                    input.value =
                        typeof formatInputNumber ===
                        "function"
                            ? formatInputNumber(
                                data[index]
                            )
                            : String(
                                data[index]
                            );


                    /*
                     * SIMPAN NILAI
                     */

                    input.addEventListener(
                        "change",
                        function () {

                            const value =
                                parseNumber(
                                    input.value
                                );


                            if (
                                value !== null
                            ) {

                                data[index] =
                                    value;

                            }

                            else {

                                input.value =
                                    typeof formatInputNumber ===
                                    "function"
                                        ? formatInputNumber(
                                            data[index]
                                        )
                                        : String(
                                            data[index]
                                        );

                            }

                        }
                    );


                    cell.appendChild(
                        input
                    );


                    content.appendChild(
                        cell
                    );

                }

            }

        }


        /*
         * Scroll
         */

        viewport.addEventListener(
            "scroll",
            function () {

                if (
                    renderPending
                ) {

                    return;

                }


                renderPending =
                    true;


                requestAnimationFrame(
                    renderVisible
                );

            }
        );


        /*
         * Render awal
         */

        setTimeout(
            function () {

                renderVisible();

            },
            0
        );

    }


    /* =====================================================
       OVERRIDE FUNGSI ASLI
    ===================================================== */

    window.snapshotMatrix =
        rrefSnapshotMatrix;


    window.createMatrixInputs =
        rrefCreateMatrixInputs;


    /*
     * createMatrices asli akan tetap
     * memanggil createMatrixInputs()
     * yang sekarang sudah diganti.
     */


    /* =====================================================
       UPDATE SAAT OPERASI DIGANTI
    ===================================================== */

    const operationButtons =
        document.querySelectorAll(
            ".operation"
        );


    operationButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    /*
                     * Handler asli sudah lebih dulu
                     * mengubah currentOperation.
                     */

                    setTimeout(
                        function () {

                            updateRREFSizeOptions();

                            /*
                             * Buat ulang matrix
                             * menggunakan ukuran baru.
                             */

                            if (
                                typeof createMatrices ===
                                "function"
                            ) {

                                createMatrices();

                            }

                        },
                        0
                    );

                }
            );

        }
    );


    /* =====================================================
       SAAT UKURAN DIUBAH
    ===================================================== */

    [
        rowsAElement,
        colsAElement,
        rowsBElement,
        colsBElement

    ].forEach(function (select) {

        if (!select) return;


        select.addEventListener(
            "change",
            function () {

                setTimeout(
                    function () {

                        updateRREFSizeOptions();

                    },
                    0
                );

            }
        );

    });


    /* =====================================================
       INITIAL
    ===================================================== */

    setTimeout(
        function () {

            updateRREFSizeOptions();

        },
        100
    );


})();
