package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Registration;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import com.udesc.eventmanager.repository.RegistrationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RegistrationService {
    
    private final RegistrationRepository registrationRepository;
    
    public List<Registration> findAll() {
        return registrationRepository.findAll();
    }
    
    public Optional<Registration> findById(String id) {
        return registrationRepository.findById(id);
    }
    
    public List<Registration> findByEvent(Event event) {
        return registrationRepository.findByEvent(event);
    }
    
    public List<Registration> findByParticipant(User participant) {
        return registrationRepository.findByParticipant(participant);
    }
    
    public Optional<Registration> findByQrCode(String qrCode) {
        return registrationRepository.findByQrCode(qrCode);
    }
    
    public Long countByEvent(Event event) {
        return registrationRepository.countByEvent(event);
    }

    public Registration registerParticipant(Registration registration) {

        registration.setQrCode(UUID.randomUUID().toString());
        registration.setStatus(Registration.RegistrationStatus.CONFIRMED);
        return registrationRepository.save(registration);
    }

    public Registration checkIn(String qrCode) {
        Optional<Registration> regOpt = registrationRepository.findByQrCode(qrCode);
        if (regOpt.isPresent()) {
            Registration registration = regOpt.get();
            registration.setStatus(Registration.RegistrationStatus.CHECKED_IN);
            registration.setCheckedInAt(LocalDateTime.now());
            return registrationRepository.save(registration);
        }
        throw new RuntimeException("Inscrição não encontrada");
    }

    public Registration issueCertificate(String registrationId, String certificateUrl) {
        Optional<Registration> regOpt = registrationRepository.findById(registrationId);
        if (regOpt.isPresent()) {
            Registration registration = regOpt.get();
            registration.setCertificateIssued(true);
            registration.setCertificateUrl(certificateUrl);
            return registrationRepository.save(registration);
        }
        throw new RuntimeException("Inscrição não encontrada");
    }
    
    public Registration save(Registration registration) {
        return registrationRepository.save(registration);
    }
    
    public void deleteById(String id) {
        registrationRepository.deleteById(id);
    }
}
