package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Registration;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RegistrationRepository extends MongoRepository<Registration, String> {
    List<Registration> findByEvent(Event event);
    List<Registration> findByParticipant(User participant);
    Optional<Registration> findByEventAndParticipant(Event event, User participant);
    List<Registration> findByStatus(Registration.RegistrationStatus status);
    Optional<Registration> findByQrCode(String qrCode);
    Long countByEvent(Event event);
    Long countByEventAndStatus(Event event, Registration.RegistrationStatus status);
}
