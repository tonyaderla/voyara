package com.voyara.config;

import com.voyara.entity.Booking;
import com.voyara.entity.Destination;
import com.voyara.repository.BookingRepository;
import com.voyara.repository.DestinationRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * 💡 CONCEPT: CommandLineRunner executes automatically when Spring Boot starts up.
 * If your database is empty, this seeds the 6 luxury enclaves and sample booking
 * so your React frontend has instant live data!
 */
@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initDatabase(DestinationRepository destRepo, BookingRepository bookingRepo) {
        return args -> {
            if (destRepo.count() == 0) {
                System.out.println("🌱 Seeding initial luxury enclaves into MySQL database...");

                destRepo.save(new Destination(
                        "Kyoto Bamboo Sanctuary", "Arashiyama, Kyoto, Japan", "CULTURAL",
                        new BigDecimal("450.00"), 4.9, 128,
                        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
                        "Architectural Enclave",
                        "Experience complete architectural serenity in this handpicked cultural sanctuary."
                ));

                destRepo.save(new Destination(
                        "Amalfi Cliffside Villa", "Positano, Amalfi Coast, Italy", "COASTAL",
                        new BigDecimal("680.00"), 4.8, 94,
                        "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
                        "Private Marina",
                        "Private clifftop villa overlooking the Tyrrhenian Sea with yacht charter access."
                ));

                destRepo.save(new Destination(
                        "Swiss Alpine Monolith", "Zermatt, Valais, Switzerland", "ALPINE",
                        new BigDecimal("820.00"), 5.0, 76,
                        "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
                        "Sovereign Retreat",
                        "High-altitude modernist estate with direct Matterhorn views and private ski trail access."
                ));

                destRepo.save(new Destination(
                        "Santorini Cliffside Haven", "Oia, Santorini, Greece", "ISLAND",
                        new BigDecimal("490.00"), 4.9, 142,
                        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
                        "Signature Suite",
                        "Sun-bleached cycladic cave suite suspended above the Aegean volcanic caldera."
                ));

                destRepo.save(new Destination(
                        "Sahara Starlit Pavilion", "Merzouga Dunes, Morocco", "DESERT",
                        new BigDecimal("390.00"), 4.7, 61,
                        "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
                        "Starlit Oasis",
                        "Architectural Berber pavilion nestled in deep amber dunes with astronomical observatory."
                ));

                destRepo.save(new Destination(
                        "Bali Rainforest Enclave", "Ubud, Bali, Indonesia", "CULTURAL",
                        new BigDecimal("340.00"), 4.8, 115,
                        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
                        "Wellness Sanctuary",
                        "Canopy-level villa floating over the Ayung River canyon with holistic Ayurvedic spa."
                ));

                System.out.println("✅ 6 Luxury Enclaves seeded successfully.");
            }

            if (bookingRepo.count() == 0) {
                bookingRepo.save(new Booking(
                        "VY-2026-8812",
                        "Santorini Cliffside Haven",
                        "Santorini, Greece",
                        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
                        "ISLAND",
                        LocalDate.of(2026, 11, 12),
                        LocalDate.of(2026, 11, 16),
                        4,
                        2,
                        "Alex Harrison",
                        "alex.harrison@voyara.com",
                        new BigDecimal("2025.00"),
                        "CONFIRMED"
                ));
                System.out.println("✅ Sample reservation dossier seeded successfully.");
            }
        };
    }
}
