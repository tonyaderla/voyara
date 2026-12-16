package com.voyara.service;

import com.voyara.entity.Booking;
import com.voyara.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final Random random = new Random();

    @Autowired
    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    public Optional<Booking> getBookingByDossierCode(String dossierCode) {
        return bookingRepository.findByDossierCode(dossierCode);
    }

    public Booking createBooking(Booking booking) {
        // Automatically generate a prestigious Voyara Dossier ID if not present
        if (booking.getDossierCode() == null || booking.getDossierCode().trim().isEmpty()) {
            int currentYear = LocalDate.now().getYear();
            int uniqueDigits = 1000 + random.nextInt(9000);
            booking.setDossierCode("VY-" + currentYear + "-" + uniqueDigits);
        }

        if (booking.getStatus() == null) {
            booking.setStatus("CONFIRMED");
        }

        return bookingRepository.save(booking);
    }

    public boolean deleteBooking(Long id) {
        if (bookingRepository.existsById(id)) {
            bookingRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
