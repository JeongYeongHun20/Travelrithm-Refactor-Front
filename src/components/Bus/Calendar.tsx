'use client';
import React, { useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

interface CalendarProps {
    onDateSelect: (date: Date) => void;
}

const CalendarWithDataStorage: React.FC<CalendarProps> = ({ onDateSelect }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<number | null>(null); 

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
        return new Date(year, month, 1).getDay();
    };

    const goToPreviousMonth = () => {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        const prevDate = new Date(currentDate);
        const prevMonth = prevDate.getMonth();
        const prevYear = prevDate.getFullYear();

        if (prevYear < currentYear || (prevYear === currentYear && prevMonth < currentMonth)) {
            return;
        }
        setCurrentDate(new Date(prevYear, prevMonth - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setMonth(newDate.getMonth() + 1);
            return newDate;
        });
    };

    const handleDateClick = (day: number) => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const clickedDate = new Date(year, month, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0); 

        if (clickedDate >= today) {
            setSelectedDate(day);
            console.log('선택된 날짜:', clickedDate.toISOString());
            onDateSelect(clickedDate);
        }
    };

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

    const calendarDays = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0); 

    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarDays.push(<Box key={`empty-${i}`} sx={{ width: '2.5rem', height: '2.5rem' }} />); 
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const currentDateForComparison = new Date(year, month, day);
        const isTodayOrFuture = currentDateForComparison >= today;
        const isSelected = day === selectedDate;

        calendarDays.push(
            <Box
                key={day}
                sx={{
                    width: '2.5rem', 
                    height: '2.5rem', 
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: isTodayOrFuture ? 'pointer' : 'default',
                    border: '1px solid #eee',
                    backgroundColor: isTodayOrFuture ? (isSelected ? '#bae1ff' : 'transparent') : '#f0f0f0', 
                    color: isTodayOrFuture ? 'black' : 'gray', 
                    '&:hover': isTodayOrFuture ? {
                        backgroundColor: 'rgb(52, 141, 230)',
                    } : {}
                }}
                onClick={() => handleDateClick(day)}
            >
                <Typography sx={{ fontSize: '0.9rem' }}>{day}</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: '0.9rem' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '0.8rem' }}>
                <IconButton onClick={goToPreviousMonth} size="small" disabled={currentDate.getFullYear() <= today.getFullYear() && currentDate.getMonth() <= today.getMonth()}>
                    <ArrowLeftIcon fontSize="small" />
                </IconButton>
                <Typography variant="h6" sx={{ fontSize: '1rem', margin: '0 0.5rem' }}>{`${year}년 ${monthNames[month]}`}</Typography>
                <IconButton onClick={goToNextMonth} size="small">
                    <ArrowRightIcon fontSize="small" />
                </IconButton>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 2.5rem)', gap: '0.3rem' }}>
                {['일', '월', '화', '수', '목', '금', '토'].map(day => (
                    <Typography key={day} sx={{ width: '2.5rem', height: '1.2rem', textAlign: 'center', fontSize: '0.8rem' }}>{day}</Typography>
                ))}
                {calendarDays}
            </Box>
        </Box>
    );
};

export default CalendarWithDataStorage;