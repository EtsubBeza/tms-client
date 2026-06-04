//session 1
// This file defines the Course interface, which represents a course in the system.
import {Temporal} from "@js-temporal/polyfill";
// The Course interface includes properties such as id, title, capacity, and an optional start date.
export interface course {
    readonly id: string;
    title: string;
    capacity: number;
    startDate?: Temporal.PlainDate;
}

//session 2
//modeling the course lifecycle

export type CourseStatus=
|{status: "DRAFT"; createdBy:string; createdAt:Temporal.Instant}
|{status: "PUBLISHED"; publishedAt:Temporal.Instant; syllabus:string}
|{
    status: "ACTIVE";
    enrolledCount:number;
    startDate: Temporal.PlainDate;
}
|{
    status: "ARCHIVED";
    archivedAt: Temporal.Instant;
    finalEnrollmentCount: number;
}
|{status: "CANCELLED"; reason:string; cancelledAt: Temporal.Instant};

// r=the exaustive handler for course written all by my self (:
export function describeCourse(course: CourseStatus):string{
    switch(course.status){
        case "DRAFT":
            return `Created and set to draft by ${course.createdBy}`
        case "PUBLISHED":
            return `published at ${course.publishedAt}`
        case "ACTIVE":
             return course.enrolledCount !== undefined
            ?`Active with ${course.enrolledCount} students since ${course.startDate}`
            :` not yet active`;
        case "ARCHIVED":
            return `Archived at ${course.archivedAt}`
        case "CANCELLED":
            return `Reason for cancellation ${course.reason}`
        default:{
            const _check: never=course;
            throw new Error(`Unhandled status: ${JSON.stringify(_check)}`)
        }
    }
}