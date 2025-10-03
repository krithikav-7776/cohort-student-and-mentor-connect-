import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import { type User, type Task, type Activity, type Floor, type Achievement } from '../types';
import { mockApi } from '../services/mockApi';

interface DataContextType {
    users: User[];
    tasks: Task[];
    activities: Activity[];
    floors: Floor[];
    loading: boolean;
    refreshData: () => void;
    unlockedAchievement: Achievement | null;
    showAchievementToast: (achievement: Achievement) => void;
    clearUnlockedAchievement: () => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [users, setUsers] = useState<User[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [activities, setActivities] = useState<Activity[]>([]);
    const [floors, setFloors] = useState<Floor[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);

    const fetchData = useCallback(async () => {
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
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const showAchievementToast = useCallback((achievement: Achievement) => {
        setUnlockedAchievement(achievement);
    }, []);
    
    const clearUnlockedAchievement = useCallback(() => {
        setUnlockedAchievement(null);
    }, []);
    
    const value = useMemo(() => ({
        users,
        tasks,
        activities,
        floors,
        loading,
        refreshData: fetchData,
        unlockedAchievement,
        showAchievementToast,
        clearUnlockedAchievement
    }), [users, tasks, activities, floors, loading, fetchData, unlockedAchievement, showAchievementToast, clearUnlockedAchievement]);

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};