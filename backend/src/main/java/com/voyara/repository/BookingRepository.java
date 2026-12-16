package com.voyara.repository;

import com.voyara.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Retrieve newest bookings first
    List<Booking> findAllByOrderByCreatedAtDesc();

    // Look up by dossier tracking code (e.g. 'VY-2026-8812')
    Optional<Booking> findByDossierCode(String dossierCode);
}
