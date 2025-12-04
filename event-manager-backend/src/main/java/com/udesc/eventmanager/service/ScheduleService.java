package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Schedule;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.repository.ScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ScheduleService {
    
    private final ScheduleRepository scheduleRepository;
    
    public List<Schedule> findAll() {
        return scheduleRepository.findAll();
    }
    
    public Optional<Schedule> findById(String id) {
        return scheduleRepository.findById(id);
    }
    
    public List<Schedule> findByEvent(Event event) {
        return scheduleRepository.findByEventOrderByStartTimeAsc(event);
    }
    
    public Schedule save(Schedule schedule) {
        return scheduleRepository.save(schedule);
    }
    
    public void deleteById(String id) {
        scheduleRepository.deleteById(id);
    }
}
