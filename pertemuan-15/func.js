"use strict";
// 90-100 = A
// > 80 = B
// > 70 = C
// > 60 = D
// 0-59 = E
const gradeConverter = (score) => {
    if (score > 100 || score < 0)
        return "Hanya boleh angka 0-100";
    if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else if (score >= 70) {
        return "C";
    }
    else if (score >= 60) {
        return "D";
    }
    else {
        return "E";
    }
};
console.log(gradeConverter("1"));
