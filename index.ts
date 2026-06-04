// MODULE 2 SESSION 1
// importing necessary types and functions from the models
import {Temporal} from "@js-temporal/polyfill";
import {Student, isStudent} from "./models/student.model";
import {parseStudent} from "./models/student.model";
import { Assessmentitem,calculateGrade } from "./models/assessment.model"; // imported in session 2 
import { EnrollmentStatus,describeEnrollment } from "./models/enrollment.models";
import { CourseStatus,describeCourse } from "./models/course.model";
import { ApiResponse, renderResponse} from "./models/api-response.model";
import { course } from "./models/course.model";

// Example of using the Student interface and type guard function
const student: Student = {
    id: "STU-001",
    name: "Hana Tadese",
    enrollmentDate: Temporal.Now.instant(),
}

/*
// Example of using the Student interface and type guard function
student.id= "STU-999";
console.log(student.gpa.toFixed(2));
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");
*/

// Type guard function to check if an unknown value is a Student
function processStudent(raw: unknown) {
    if (isStudent(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name}  ${gpaDisplay}`);
    } else {
        console.error("Invalid student data received");
    }
}

// testing the processStudent function with valid and invalid data
processStudent({id: "STU-001", name: "Hana Tadese", gpa: 3.7});

processStudent(42);

console.log(parseStudent({id: "STU-001", name: "Hana"}));

parseStudent({id: 42, name: "Test"});



// SESSION 2

const quiz: Assessmentitem={
    id:"QUIZ-001",
    kind:"quiz",
    title:"SQL Basics",
    correctAnswers:8,
    totalQuestions:10,
};

const lab: Assessmentitem={
    id: "LAB-001",
    kind: "lab",
    title: "REST API Project",
    functionalityScore: 85,
    codeQualityScore: 90,
};

console.log(`Quiz grade:${calculateGrade(quiz)}%`); //80
console.log(`Lab grade:${calculateGrade(lab)}%`); //87

//quiz.id="QUIZ-999";

//Testing the exhaustive handler

const pending:EnrollmentStatus={
    status:"PENDING",
    requestedAt: Temporal.Now.instant(),
    studentId: "STU-001",
    courseId: "CRS-101",
};

console.log(describeEnrollment(pending));

// testing the courses model and exaustive handler

const webDev: CourseStatus={
    status: "ACTIVE",
    enrolledCount:28,
    startDate: Temporal.PlainDate.from("2026-09-01"),
};
console.log(describeCourse(webDev));


//testing the api response model that i just made

const studentRes: ApiResponse<Student>={
    status: "success",
    data:{
        id: "STU-001",
        name: "Dawit Bekele",
        enrollmentDate: Temporal.Now.instant(),
        gpa: 3.4,
    },
    fetchedAt:Temporal.Now.instant(),
};

console.log(
    renderResponse(studentRes,(s)=>`${s.name} GPA: ${s.gpa?? "N/A"}`),
);

//testing with different data type

const courseListRes: ApiResponse<course[]>={
    status: "success",
    data:[
        {
            id: "CRS-101",
            title: "Web development Fundamentals",
            capacity: 30,
            startDate: Temporal.PlainDate.from("2026-09-01"),
        },
    ],
    fetchedAt: Temporal.Now.instant(),
};
console.log(
    renderResponse(courseListRes,(courses)=>courses.map((c)=>c.title).join(","),
),
);

//exercise 7 temporal timestamp
//1. record the exact moment an enrollment is approved(utc)
const approvedAt=Temporal.Now.instant();
console.log(`Approved at (UTC): ${approvedAt}`);

//2. Display the local Timezone
const addisTime=approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");
const londonTime=approvedAt.toZonedDateTimeISO("Europe/London");
console.log(`Addis:${addisTime.toPlainTime()}`);
console.log(`London:${londonTime.toPlainTime()}`);
//same moment different wall-clock time

//3. course start date(date only no time)
const courseStart=Temporal.PlainDate.from("2026-09-01");
const today=Temporal.Now.plainDateISO();
const daysUntilStart=today.until(courseStart).total({unit: "days"});
console.log(`${Math.floor(daysUntilStart)} days until course starts`);

//4. Assignment deadline duration
const deadline=Temporal.PlainDate.from("2026-12-15");
const remaining=today.until(deadline);
console.log(
    `${remaining.total({unit: "days"})} days until assignment is due`,
);