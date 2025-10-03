import React, { useState, useEffect, useMemo } from 'react';
import { type User, type Attendance } from '../../types';
import { mockApi } from '../../services/mockApi';
import { ICONS } from '../../constants';
import Button from '../ui/Button';

interface MonthlyAttendanceModalProps {
    student: User;
    onClose: () => void;
    onSuccess: () => void;
}

const MonthlyAttendanceModal: React.FC<MonthlyAttendanceModalProps> = ({ student, onClose, onSuccess }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [attendanceData, setAttendanceData] = useState<Attendance[]>([]);
    const [loading, setLoading] = useState(true);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    useEffect(() => {
        setLoading(true);
        mockApi.getAttendanceForMonth(student.id, year, month)
            .then(data => {
                setAttendanceData(data);
                setLoading(false);
            });
    }, [student.id, year, month]);
    
    const handleMarkAttendance = async (session: 'fn' | 'an', status: 'Present' | 'Absent') => {
        const dateStr = selectedDate.toISOString().split('T')[0];
        try {
            const updatedRecord = await mockApi.markAttendance(student.id, status, dateStr, session);
            
            setAttendanceData(prevData => {
                const index = prevData.findIndex(a => a.date === dateStr);
                if (index > -1) {
                    const newData = [...prevData];
                    newData[index] = updatedRecord;
                    return newData;
                } else {
                    return [...prevData, updatedRecord];
                }
            });
            onSuccess(); // Refresh parent data
        } catch (error) {
            console.error("Failed to mark attendance", error);
        }
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const calendarGrid = useMemo(() => {
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const blanks = Array(firstDayOfMonth).fill(null);
        const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

        return [...blanks, ...days];
    }, [year, month]);

    const getStatusClass = (status: 'Present' | 'Absent' | 'Not Marked') => {
        switch(status) {
            case 'Present': return 'bg-success-500';
            case 'Absent': return 'bg-danger-500';
            default: return 'bg-gray-400';
        }
    };
    
    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-3xl h-auto flex flex-col">
                 <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Manage Attendance: {student.name}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        {ICONS.close}
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <Button onClick={handlePrevMonth}>&lt; Prev</Button>
                        <h4 className="text-lg font-semibold">{monthName} {year}</h4>
                        <Button onClick={handleNextMonth}>Next &gt;</Button>
                    </div>

                    {loading ? (
                        <div className="text-center p-8">Loading attendance...</div>
                    ) : (
                        <div className="grid grid-cols-7 gap-1 text-center">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="font-bold text-sm p-2 text-gray-600 dark:text-gray-300">{day}</div>
                            ))}
                            {calendarGrid.map((day, index) => {
                                const isSelected = day && new Date(year, month, day).toDateString() === selectedDate.toDateString();
                                const dayClasses = `h-24 p-1 border border-gray-200 dark:border-gray-700 rounded-md flex flex-col items-center transition-colors duration-200 ${
                                    !day ? 'bg-gray-50 dark:bg-gray-900' : 'bg-white dark:bg-gray-800 cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/50'
                                } ${
                                    isSelected ? 'ring-2 ring-primary-500' : ''
                                }`;

                                return (
                                <div key={index} className={dayClasses} onClick={() => day && setSelectedDate(new Date(year, month, day))}>
                                    {day && (
                                        <>
                                            <div className="font-semibold text-gray-800 dark:text-gray-200">{day}</div>
                                            <div className="mt-2 flex justify-center space-x-2">
                                                {(() => {
                                                    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                                    const record = attendanceData.find(a => a.date === dateStr);
                                                    const fnStatus = record?.status.fn || 'Not Marked';
                                                    const anStatus = record?.status.an || 'Not Marked';

                                                    return (
                                                        <>
                                                            <div className="flex flex-col items-center">
                                                                <span className="text-xs text-gray-500">FN</span>
                                                                <span title={`FN: ${fnStatus}`} className={`w-3 h-3 rounded-full mt-1 ${getStatusClass(fnStatus)}`}></span>
                                                            </div>
                                                            <div className="flex flex-col items-center">
                                                                <span className="text-xs text-gray-500">AN</span>
                                                                <span title={`AN: ${anStatus}`} className={`w-3 h-3 rounded-full mt-1 ${getStatusClass(anStatus)}`}></span>
                                                            </div>
                                                        </>
                                                    );
                                                })()}
                                            </div>
                                        </>
                                    )}
                                </div>
                                );
                            })}
                        </div>
                    )}

                    <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border dark:border-gray-700">
                        <h5 className="font-bold text-center mb-3">Mark Attendance for {selectedDate.toLocaleDateString('en-CA')}</h5>
                         {(() => {
                            const dateStr = selectedDate.toISOString().split('T')[0];
                            const record = attendanceData.find(a => a.date === dateStr);
                            const fnStatus = record?.status.fn || 'Not Marked';
                            const anStatus = record?.status.an || 'Not Marked';
                            return (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="text-center p-3 rounded-md bg-white dark:bg-gray-800">
                                        <p className="font-semibold mb-2">Forenoon</p>
                                        <div className="flex justify-center space-x-2">
                                            <Button variant={fnStatus === 'Present' ? 'success' : 'secondary'} onClick={() => handleMarkAttendance('fn', 'Present')} className="!px-3 !py-1 text-sm">{fnStatus === 'Present' ? '✔ Present' : 'Present'}</Button>
                                            <Button variant={fnStatus === 'Absent' ? 'danger' : 'secondary'} onClick={() => handleMarkAttendance('fn', 'Absent')} className="!px-3 !py-1 text-sm">{fnStatus === 'Absent' ? '✖ Absent' : 'Absent'}</Button>
                                        </div>
                                    </div>
                                    <div className="text-center p-3 rounded-md bg-white dark:bg-gray-800">
                                        <p className="font-semibold mb-2">Afternoon</p>
                                        <div className="flex justify-center space-x-2">
                                            <Button variant={anStatus === 'Present' ? 'success' : 'secondary'} onClick={() => handleMarkAttendance('an', 'Present')} className="!px-3 !py-1 text-sm">{anStatus === 'Present' ? '✔ Present' : 'Present'}</Button>
                                            <Button variant={anStatus === 'Absent' ? 'danger' : 'secondary'} onClick={() => handleMarkAttendance('an', 'Absent')} className="!px-3 !py-1 text-sm">{anStatus === 'Absent' ? '✖ Absent' : 'Absent'}</Button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })()}
                    </div>

                    <div className="mt-4 flex justify-center items-center space-x-4 text-sm">
                        <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-success-500 mr-2"></span> Present</div>
                        <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-danger-500 mr-2"></span> Absent</div>
                        <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-gray-400 mr-2"></span> Not Marked</div>
                    </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-b-lg flex justify-end">
                    <Button type="button" variant="secondary" onClick={onClose}>Close</Button>
                </div>
            </div>
        </div>
    );
};

export default MonthlyAttendanceModal;