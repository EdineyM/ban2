package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Stand;
import com.udesc.eventmanager.model.Event;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StandRepository extends MongoRepository<Stand, String> {
    List<Stand> findByEvent(Event event);
    List<Stand> findByEventAndCategory(Event event, String category);
}
