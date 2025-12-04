package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import com.udesc.eventmanager.model.Category;
import com.udesc.eventmanager.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EventService {
    
    private final EventRepository eventRepository;
    
    public List<Event> findAll() {
        return eventRepository.findAll();
    }
    
    public Optional<Event> findById(String id) {
        return eventRepository.findById(id);
    }
    
    public List<Event> findByOrganizer(User organizer) {
        return eventRepository.findByOrganizer(organizer);
    }
    
    public List<Event> findByCategory(Category category) {
        return eventRepository.findByCategory(category);
    }
    
    public List<Event> findByStatus(Event.EventStatus status) {
        return eventRepository.findByStatus(status);
    }
    
    public List<Event> findByPeriod(LocalDateTime start, LocalDateTime end) {
        return eventRepository.findByStartDateBetween(start, end);
    }
    
    public List<Event> findByCategoryAndPeriod(Category category, LocalDateTime start, LocalDateTime end) {
        return eventRepository.findByCategoryAndStartDateBetween(category, start, end);
    }
    
    public Event save(Event event) {
        return eventRepository.save(event);
    }
    
    public void deleteById(String id) {
        eventRepository.deleteById(id);
    }
}
