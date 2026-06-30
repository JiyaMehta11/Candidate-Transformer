const skillMap = {

    js: "JavaScript",
    javascript: "JavaScript",

    react: "React",
    reactjs: "React",

    node: "Node.js",
    nodejs: "Node.js",

    express: "Express.js",
    expressjs: "Express.js",

    mongodb: "MongoDB",
    mongo: "MongoDB",

    html: "HTML",
    css: "CSS",

    java: "Java",
    python: "Python",

    c: "C",
    cpp: "C++",

    sql: "SQL",

    aws: "AWS",

    git: "Git",

    docker: "Docker"
};

function normalizeSkills(skills = []) {

    const normalized = skills.map(skill => {

        const lower = skill.trim().toLowerCase();

        return skillMap[lower] ||
            skill.charAt(0).toUpperCase() +
            skill.slice(1);
    });

    return [...new Set(normalized)];
}

module.exports = normalizeSkills;