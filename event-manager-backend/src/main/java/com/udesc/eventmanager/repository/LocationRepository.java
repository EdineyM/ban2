package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Location;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LocationRepository extends MongoRepository<Location, String> {
    List<Location> findByCity(String city);
    List<Location> findByState(String state);
}
