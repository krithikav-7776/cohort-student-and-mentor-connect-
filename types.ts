// FIX: Removed a self-import of 'UserRole' which was causing a circular reference and a declaration conflict.
export enum UserRole {
    Student = 'Student',
    Mentor = 'Mentor',
    Floorwing = 'Floorwing',
    Administrator = 'Administrator',
}

export enum Milestone {
    Bronze = 'Bronze',
    Silver = 'Silver',
    Gold = 'Gold',
    Platinum = 'Platinum',
}

export enum TaskType {
    GENERAL = 'General',
    LINK = 'Link Submission',
    FILE = 'File Upload',
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    milestone: Milestone;
    dateEarned: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    floor: string;
    points: number;
    achievements: Achievement[];
    avatar: string;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    points: number;
    assignedTo: string; // studentId
    assignedBy: string; // mentorId
    status: 'Pending' | 'Submitted' | 'Approved';
    dueDate: string;
    taskType: TaskType;
    submission?: {
        content: string;
        submittedAt: string;
    };
}

export interface Activity {
    id: string;
    userId: string;
    description: string;
    points: number;
    timestamp: string;
}

export interface Floor {
    id: string;
    name: string;
}

export interface Attendance {
    studentId: string;
    date: string; // YYYY-MM-DD
    status: {
        fn: 'Present' | 'Absent' | 'Not Marked';
        an: 'Present' | 'Absent' | 'Not Marked';
    };
}