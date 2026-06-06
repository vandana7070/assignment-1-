const courses = ["HTML", "CSS", "JavaScript", "Node.js"];

const filtered = courses.filter(course =>
    course.includes("Java")
);

console.log(filtered);