//created this at module 2 session 2
// defining the union

export interface Quiz {
    readonly id: string;
    kind: "quiz";
    title: string;
    correctAnswers:number;
    totalQuestions: number; 
}

export interface LabAssignment{
    readonly id: string;
    kind: "lab";
    title: string;
    functionalityScore: number;
    codeQualityScore: number;
}

export type Assessmentitem = Quiz | LabAssignment;

// function for the grade calculator

export function calculateGrade(item: Assessmentitem):number{
    switch (item.kind){
        case "quiz":
            return Math.round((item.correctAnswers/item.totalQuestions)*100);
        case "lab":
            return Math.round(item.functionalityScore*0.7+item.codeQualityScore*0.3);
    }
}