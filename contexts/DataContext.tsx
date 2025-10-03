
import React, { createContext, useState, useEffect, useMemo } from 'react';
import { type User, type Task, type Activity, type Floor } from '../types';
import { mockApi } from '../services/mockApi';

interface DataContextType {
    users: User[];
    tasks: Task[];
    activities: Activity[];
    floors: Floor[];
    loading: boolean;
    refreshData: () => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [users, setUsers] = useState<User[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [activities, setActivities] = useState<Activity[]>([]);
    const [floors, setFloors] = useState<Floor[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [usersData, tasksData, activitiesData, floorsData] = await Promise.all([
                mockApi.getUsers(),
                mockApi.getTasks(),
                mockApi.getActivities(),
                mockApi.getFloors()
            ]);
            setUsers(usersData);
            setTasks(tasksData);
            setActivities(activitiesData);
            setFloors(floorsData);
        } catch (error) {
            console.error("Failed to fetch data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    const value = useMemo(() => ({
        users,
        tasks,
        activities,
        floors,
        loading,
        refreshData: fetchData
    }), [users, tasks, activities, floors, loading]);

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
