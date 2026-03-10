// Level 3: Get Notes Distribution

function getNotesDistribution(students) {
    return students
        .flatMap(student => student.notes)          // combine all notes
        .filter(note => note >= 1 && note <= 9)    // keep only valid notes
        .reduce((acc, note) => {
            acc[note] = (acc[note] || 0) + 1;
            return acc;
        }, {});
}

// Example usage:
const students = [
    { name: "Steve", notes: [5, 5, 3, -1, 6] },
    { name: "John", notes: [3, 2, 5, 0, -3] },
    { name: "charlotte", notes: [1,3,6,-1,7] },
    { name: "Mwenda", notes: [5,9,5,0,-10] }

];

console.log(getNotesDistribution(students));
