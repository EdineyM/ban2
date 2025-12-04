package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Lead;
import com.udesc.eventmanager.model.Stand;
import com.udesc.eventmanager.model.User;
import com.udesc.eventmanager.model.Event;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeadRepository extends MongoRepository<Lead, String> {
    List<Lead> findByStand(Stand stand);
    List<Lead> findByEvent(Event event);
    List<Lead> findByParticipant(User participant);
    Long countByStand(Stand stand);
}
