    const students = [
      { id: 1, name: "Ali Raza", subject: "Mathematics", marks: 85, age: 18 },
      { id: 2, name: "Sara Khan", subject: "Physics", marks: 72, age: 17 },
      { id: 3, name: "Ahmed Bilal", subject: "English", marks: 43, age: 18 },
      { id: 4, name: "Fatima Noor", subject: "Computer Science", marks: 91, age: 19 },
    ];

    const container = document.getElementById("container");

    const studentCards = students.map((std) => {
      const status = std.marks >= 50 ? "Pass" : "Fail";
      const statusClass = std.marks >= 50 ? "pass" : "fail";

      return `
        <div class="student">
          <h2>${std.name}</h2>
          <p><strong>Subject:</strong> ${std.subject}</p>
          <p><strong>Age:</strong> ${std.age}</p>
          <p><strong>Marks:</strong> ${std.marks}</p>
          <p><strong>Status:</strong> <span class="${statusClass}">${status}</span></p>
        </div>
      `;
    });

    container.innerHTML = studentCards.join("");