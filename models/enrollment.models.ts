//session 1
// This file defines the EnrollmentRecord interface, which represents a record of a student's enrollment in a course.
import{Temporal} from "@js-temporal/polyfill";
// The EnrollmentRecord interface includes the student's ID, the course code, and the timestamp of when the enrollment occurred.
export interface EnrollmentRecord {
    readonly studentId: string;
    readonly courseCode: string;
    enrolledAt: Temporal.Instant;
}

//session 2
// modeling the enrollment lifecycle
export type EnrollmentStatus=
|{
    status:"PENDING";
    requestedAt: Temporal.Instant;
    studentId: string;
    courseId: string;
}
|{status: "APPROVED"; approvedBy:string; approvedAt: Temporal.Instant}
|{status: "ACTIVE"; startDate: Temporal.PlainDate; currentGrade?:number}
|{status: "COMPLETED"; finalGrade: number; completedAt: Temporal.Instant}
|{status: "DROPPED"; reason: string; droppedAt: Temporal.Instant};

// the exaustive handler

export function describeEnrollment(enrollment:EnrollmentStatus):string{
    switch(enrollment.status){
        case "PENDING":
            return `Awaiting approval since${enrollment.requestedAt}`
        case "APPROVED":
            return `Approved by ${enrollment.approvedBy}`
        case "ACTIVE":
            return enrollment.currentGrade !== undefined
            ?`in progress grade so far: ${enrollment.currentGrade}`
            :`in progress not yet graded`;
        case "COMPLETED":
            return `Finished with ${enrollment.finalGrade}`
        case "DROPPED":
            return `Droped: ${enrollment.reason}`
        default:{
            const _check: never=enrollment;
            throw new Error(`Unhandled status:${JSON.stringify(_check)}`)
        }
    }
}