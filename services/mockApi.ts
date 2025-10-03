import { UserRole, Milestone, TaskType, type User, type Task, type Activity, type Floor, type Attendance, type Achievement } from '../types';

let users: User[] = [
    { id: '1', name: 'Alex Johnson', email: 'alex.j@example.com', role: UserRole.Student, floor: 'Floor A', points: 1250, achievements: [{ id: 'a1', name: 'First Quest', description: 'Complete the onboarding process.', milestone: Milestone.Bronze, dateEarned: '2023-10-05' }], avatar: 'https://picsum.photos/seed/alex/100/100' },
    { id: '2', name: 'Brenda Smith', email: 'brenda.s@example.com', role: UserRole.Student, floor: 'Floor A', points: 1800, achievements: [{ id: 'a1', name: 'First Quest', description: 'Complete the onboarding process.', milestone: Milestone.Bronze, dateEarned: '2023-10-06' }, { id: 'a2', name: 'Team Player', description: 'Collaborate on a project.', milestone: Milestone.Silver, dateEarned: '2023-10-20' }], avatar: 'https://picsum.photos/seed/brenda/100/100' },
    { id: '3', name: 'Charlie Brown', email: 'charlie.b@example.com', role: UserRole.Student, floor: 'Floor C', points: 950, achievements: [], avatar: 'https://picsum.photos/seed/charlie/100/100' },
    { id: '4', name: 'Diana Prince', email: 'diana.p@example.com', role: UserRole.Student, floor: 'Floor D', points: 2100, achievements: [{ id: 'a3', name: 'Top Performer', description: 'Achieve top score on a test.', milestone: Milestone.Gold, dateEarned: '2023-11-01' }], avatar: 'https://picsum.photos/seed/diana/100/100' },
    { id: '5', name: 'Dr. Evelyn Reed', email: 'evelyn.r@example.com', role: UserRole.Mentor, floor: 'Floor A', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/evelyn/100/100' },
    { id: '6', name: 'Frank Castle', email: 'frank.c@example.com', role: UserRole.Floorwing, floor: 'Floor A', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/frank/100/100' },
    { id: '7', name: 'George Stacy', email: 'george.s@example.com', role: UserRole.Floorwing, floor: 'Floor B', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/george/100/100' },
    { id: '8', name: 'Admin User', email: 'admin@example.com', role: UserRole.Administrator, floor: 'N/A', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/admin/100/100' },
    { id: '9', name: 'Mentor C', email: 'mentor.c@example.com', role: UserRole.Mentor, floor: 'Floor C', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/mentorc/100/100' },
    { id: '10', name: 'Mentor D', email: 'mentor.d@example.com', role: UserRole.Mentor, floor: 'Floor D', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/mentord/100/100' },
    { id: '11', name: 'Floorwing C', email: 'floorwing.c@example.com', role: UserRole.Floorwing, floor: 'Floor C', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/fwc/100/100' },
    { id: '12', name: 'Floorwing D', email: 'floorwing.d@example.com', role: UserRole.Floorwing, floor: 'Floor D', points: 0, achievements: [], avatar: 'https://picsum.photos/seed/fwd/100/100' },

];

let tasks: Task[] = [
    { id: 't1', title: 'Complete Module 1', description: 'Finish all lessons in the first module.', points: 100, assignedTo: '1', assignedBy: '5', status: 'Approved', dueDate: '2023-10-15', taskType: TaskType.GENERAL },
    { id: 't2', title: 'Submit LeetCode Profile', description: 'Submit the link to your LeetCode profile.', points: 50, assignedTo: '1', assignedBy: '5', status: 'Pending', dueDate: '2023-11-30', taskType: TaskType.LINK },
    // FIX: Corrected property 'name' to 'title' to match the Task type definition.
    { id: 't3', title: 'Submit Project Proposal', description: 'Submit the proposal for the final project.', points: 150, assignedTo: '4', assignedBy: '5', status: 'Approved', dueDate: '2023-10-25', taskType: TaskType.FILE },
    { id: 't4', title: 'Hackathon Registration', description: 'Upload a screenshot of your hackathon registration confirmation.', points: 75, assignedTo: '2', assignedBy: '5', status: 'Submitted', dueDate: '2023-11-25', taskType: TaskType.FILE, submission: { content: 'hackathon_proof.png', submittedAt: new Date().toISOString() } },
    { id: 't5', title: 'LinkedIn Connections', description: 'Upload a screenshot showing 5 new relevant connections.', points: 50, assignedTo: '2', assignedBy: '5', status: 'Pending', dueDate: '2023-11-28', taskType: TaskType.FILE },
];

let activities: Activity[] = [
    { id: 'act1', userId: '1', description: 'Completed "Module 1"', points: 100, timestamp: '2023-10-14T10:00:00Z' },
    { id: 'act2', userId: '2', description: 'Attended Workshop', points: 75, timestamp: '2023-10-18T14:30:00Z' },
    { id: 'act3', userId: '4', description: 'Submitted "Project Proposal"', points: 150, timestamp: '2023-10-24T09:00:00Z' },
];

const floors: Floor[] = [
    { id: 'f1', name: 'Floor A' },
    { id: 'f2', name: 'Floor B' },
    { id: 'f3', name: 'Floor C' },
    { id: 'f4', name: 'Floor D' },
];

let attendance: Attendance[] = [
    { studentId: '1', date: '2023-11-01', status: { fn: 'Present', an: 'Present' } },
    { studentId: '1', date: '2023-11-02', status: { fn: 'Present', an: 'Absent' } },
    { studentId: '1', date: '2023-11-03', status: { fn: 'Absent', an: 'Absent' } },
    { studentId: '1', date: '2023-11-06', status: { fn: 'Present', an: 'Not Marked' } },
    { studentId: '2', date: '2023-11-01', status: { fn: 'Present', an: 'Present' } },
    { studentId: '2', date: '2023-11-02', status: { fn: 'Present', an: 'Present' } },
    { studentId: '4', date: '2023-11-01', status: { fn: 'Present', an: 'Not Marked' } },
];

const MILESTONE_POINTS: Record<Milestone, number> = {
    [Milestone.Bronze]: 500,
    [Milestone.Silver]: 1500,
    [Milestone.Gold]: 3000,
    [Milestone.Platinum]: 5000,
};

const ACHIEVEMENT_DETAILS: Record<Milestone, Omit<Achievement, 'id' | 'dateEarned'>> = {
    [Milestone.Bronze]: { name: 'Bronze Bloomer', description: 'You\'ve reached the first major milestone!', milestone: Milestone.Bronze },
    [Milestone.Silver]: { name: 'Silver Sprinter', description: 'Incredible progress! Keep it up.', milestone: Milestone.Silver },
    [Milestone.Gold]: { name: 'Golden Guru', description: 'You are a shining example of excellence.', milestone: Milestone.Gold },
    [Milestone.Platinum]: { name: 'Platinum Prodigy', description: 'You have reached the pinnacle of achievement!', milestone: Milestone.Platinum },
};


const simulateDelay = <T,>(data: T): Promise<T> =>
    new Promise(resolve => setTimeout(() => resolve(data), 500));


export const mockApi = {
    login: (email: string, floor?: string): Promise<User | undefined> => {
        const user = users.find(u => u.email === email);
        if (user) {
            if (user.role === UserRole.Student || user.role === UserRole.Mentor) {
                if (user.floor === floor) {
                    return simulateDelay(user);
                }
                return simulateDelay(undefined);
            }
            return simulateDelay(user);
        }
        return simulateDelay(undefined);
    },
    getUsers: (): Promise<User[]> => simulateDelay(users),
    getTasks: (): Promise<Task[]> => simulateDelay(tasks),
    getActivities: (): Promise<Activity[]> => simulateDelay(activities),
    getFloors: (): Promise<Floor[]> => simulateDelay(floors),
    
    getAttendanceForMonth: (studentId: string, year: number, month: number): Promise<Attendance[]> => {
        const monthString = (month + 1).toString().padStart(2, '0');
        const yearString = year.toString();
        const records = attendance.filter(a => 
            a.studentId === studentId && 
            a.date.startsWith(`${yearString}-${monthString}`)
        );
        return simulateDelay(records);
    },

    markAttendance: (studentId: string, status: 'Present' | 'Absent', date: string, session: 'fn' | 'an'): Promise<Attendance> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const existingIndex = attendance.findIndex(a => a.studentId === studentId && a.date === date);
                if (existingIndex > -1) {
                    attendance[existingIndex].status[session] = status;
                    resolve(attendance[existingIndex]);
                } else {
                    const newRecord: Attendance = { 
                        studentId, 
                        date, 
                        status: {
                            fn: 'Not Marked',
                            an: 'Not Marked'
                        } 
                    };
                    newRecord.status[session] = status;
                    attendance.push(newRecord);
                    resolve(newRecord);
                }
            }, 300);
        });
    },

    assignPoints: (studentId: string, points: number, reason: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const userIndex = users.findIndex(u => u.id === studentId);
                if (userIndex > -1) {
                    users[userIndex].points += points;
                    activities.unshift({
                        id: `act${Date.now()}`,
                        userId: studentId,
                        description: reason,
                        points: points,
                        timestamp: new Date().toISOString()
                    });
                    resolve();
                } else {
                    reject(new Error('User not found'));
                }
            }, 500);
        });
    },

    createTask: (taskData: Omit<Task, 'id' | 'status' | 'assignedBy'>, mentorId: string): Promise<Task> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newTask: Task = {
                    ...taskData,
                    id: `t${Date.now()}`,
                    status: 'Pending',
                    assignedBy: mentorId,
                };
                tasks.unshift(newTask);
                resolve(newTask);
            }, 500);
        });
    },
    
    createAndSubmitTask: (studentId: string, taskDetails: { title: string, description: string, points: number, taskType: TaskType }, submissionContent: string): Promise<Task> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const today = new Date();
                const dueDate = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0]; // Due end of month

                const newTask: Task = {
                    ...taskDetails,
                    id: `t${Date.now()}`,
                    assignedTo: studentId,
                    assignedBy: studentId, // Self-submitted
                    status: 'Submitted',
                    dueDate: dueDate,
                    submission: {
                        content: submissionContent,
                        submittedAt: new Date().toISOString()
                    }
                };
                tasks.unshift(newTask);
                resolve(newTask);
            }, 500);
        });
    },

    submitTask: (taskId: string, submissionContent: string): Promise<Task> => {
        return new Promise((resolve, reject) => {
             setTimeout(() => {
                const taskIndex = tasks.findIndex(t => t.id === taskId);
                if (taskIndex > -1) {
                    tasks[taskIndex].status = 'Submitted';
                    tasks[taskIndex].submission = {
                        content: submissionContent,
                        submittedAt: new Date().toISOString()
                    };
                    resolve(tasks[taskIndex]);
                } else {
                    reject(new Error('Task not found'));
                }
            }, 500);
        });
    },

    approveTask: (taskId: string): Promise<{ task: Task, newAchievement: Achievement | null }> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const taskIndex = tasks.findIndex(t => t.id === taskId);
                if (taskIndex === -1) return reject(new Error('Task not found'));
                
                const task = tasks[taskIndex];
                if (task.status === 'Approved') return resolve({ task, newAchievement: null });
                
                task.status = 'Approved';
                let newAchievement: Achievement | null = null;

                const userIndex = users.findIndex(u => u.id === task.assignedTo);
                if (userIndex > -1) {
                    const user = users[userIndex];
                    const oldPoints = user.points;
                    user.points += task.points;
                    
                    // Check for new achievement
                    for (const milestone of Object.values(Milestone).reverse()) {
                        const hasAchievement = user.achievements.some(a => a.milestone === milestone);
                        if (!hasAchievement && user.points >= MILESTONE_POINTS[milestone]) {
                            newAchievement = {
                                ...ACHIEVEMENT_DETAILS[milestone],
                                id: `ach-${Date.now()}`,
                                dateEarned: new Date().toISOString(),
                            };
                            user.achievements.push(newAchievement);
                            break; // Award only one achievement per approval
                        }
                    }

                    activities.unshift({
                        id: `act${Date.now()}`,
                        userId: task.assignedTo,
                        description: `Completed "${task.title}"`,
                        points: task.points,
                        timestamp: new Date().toISOString()
                    });
                }
                
                resolve({ task, newAchievement });
            }, 500);
        });
    }
};