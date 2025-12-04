package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import com.udesc.eventmanager.model.Category;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EventRepository extends MongoRepository<Event, String> {
    List<Event> findByOrganizer(User organizer);
    List<Event> findByCategory(Category category);
    List<Event> findByStatus(Event.EventStatus status);
    List<Event> findByStartDateBetween(LocalDateTime start, LocalDateTime end);
    List<Event> findByCategoryAndStartDateBetween(Category category, LocalDateTime start, LocalDateTime end);
}
