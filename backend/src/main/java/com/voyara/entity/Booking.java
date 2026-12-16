package com.voyara.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 💡 CONCEPT: Booking Entity stores the confirmed reservation dossiers.
 */
@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "dossier_code", nullable = false, unique = true, length = 30)
    private String dossierCode; // e.g. "VY-2026-8812"

    @Column(name = "destination_title", nullable = false, length = 200)
    private String destinationTitle;

    @Column(name = "destination_location", nullable = false, length = 150)
    private String destinationLocation;

    @Column(name = "cover_image", nullable = false, length = 500)
    private String coverImage;

    @Column(nullable = false, length = 50)
    private String category;

    @Column(name = "check_in", nullable = false)
    private LocalDate checkIn;

    @Column(name = "check_out", nullable = false)
    private LocalDate checkOut;

    @Column(nullable = false)
    private Integer nights;

    @Column(nullable = false)
    private Integer guests;

    @Column(name = "guest_name", nullable = false, length = 100)
    private String guestName;

    @Column(name = "guest_email", nullable = false, length = 150)
    private String guestEmail;

    @Column(name = "total_investment", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalInvestment;

    @Column(nullable = false, length = 30)
    private String status = "CONFIRMED"; // 'CONFIRMED', 'CANCELLED', 'COMPLETED'

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    // Default No-Arg Constructor (Required by Hibernate)
    public Booking() {
    }

    // Full Parameterized Constructor
    public Booking(String dossierCode, String destinationTitle, String destinationLocation, 
                   String coverImage, String category, LocalDate checkIn, LocalDate checkOut, 
                   Integer nights, Integer guests, String guestName, String guestEmail, 
                   BigDecimal totalInvestment, String status) {
        this.dossierCode = dossierCode;
        this.destinationTitle = destinationTitle;
        this.destinationLocation = destinationLocation;
        this.coverImage = coverImage;
        this.category = category;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.nights = nights;
        this.guests = guests;
        this.guestName = guestName;
        this.guestEmail = guestEmail;
        this.totalInvestment = totalInvestment;
        this.status = status != null ? status : "CONFIRMED";
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDossierCode() {
        return dossierCode;
    }

    public void setDossierCode(String dossierCode) {
        this.dossierCode = dossierCode;
    }

    public String getDestinationTitle() {
        return destinationTitle;
    }

    public void setDestinationTitle(String destinationTitle) {
        this.destinationTitle = destinationTitle;
    }

    public String getDestinationLocation() {
        return destinationLocation;
    }

    public void setDestinationLocation(String destinationLocation) {
        this.destinationLocation = destinationLocation;
    }

    public String getCoverImage() {
        return coverImage;
    }

    public void setCoverImage(String coverImage) {
        this.coverImage = coverImage;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public LocalDate getCheckIn() {
        return checkIn;
    }

    public void setCheckIn(LocalDate checkIn) {
        this.checkIn = checkIn;
    }

    public LocalDate getCheckOut() {
        return checkOut;
    }

    public void setCheckOut(LocalDate checkOut) {
        this.checkOut = checkOut;
    }

    public Integer getNights() {
        return nights;
    }

    public void setNights(Integer nights) {
        this.nights = nights;
    }

    public Integer getGuests() {
        return guests;
    }

    public void setGuests(Integer guests) {
        this.guests = guests;
    }

    public String getGuestName() {
        return guestName;
    }

    public void setGuestName(String guestName) {
        this.guestName = guestName;
    }

    public String getGuestEmail() {
        return guestEmail;
    }

    public void setGuestEmail(String guestEmail) {
        this.guestEmail = guestEmail;
    }

    public BigDecimal getTotalInvestment() {
        return totalInvestment;
    }

    public void setTotalInvestment(BigDecimal totalInvestment) {
        this.totalInvestment = totalInvestment;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
